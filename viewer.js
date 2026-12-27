const viewer = document.querySelector('#viewer');
const fullImage = document.querySelector('#full-image');
const title = document.querySelector('#viewer-title');
const caption = document.querySelector('#viewer-caption');
const scroller = viewer.querySelector('.pan');
let lastTrigger = null;

function openLightbox(link, returnFocusEl = link) {
  if (!link || !viewer.showModal) return;
  lastTrigger = returnFocusEl;
  title.textContent = link.dataset.view || '';
  fullImage.src = link.href;
  const img = link.querySelector('img');
  fullImage.alt = img ? img.alt : link.dataset.view || '';
  if (link.dataset.caption) {
    caption.textContent = link.dataset.caption;
    caption.hidden = false;
  } else {
    caption.textContent = '';
    caption.hidden = true;
  }
  viewer.showModal();
  scroller.scrollTo(0, 0);
}

for (const link of document.querySelectorAll('[data-view]')) {
  link.addEventListener('click', (event) => {
    if (!viewer.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    openLightbox(link, link);
  });
}

for (const closeBtn of document.querySelectorAll('[data-close-viewer]')) {
  closeBtn.addEventListener('click', () => viewer.close());
}

viewer.addEventListener('click', (event) => {
  if (event.target === viewer) viewer.close();
});

viewer.addEventListener('close', () => {
  if (lastTrigger && typeof lastTrigger.focus === 'function') {
    lastTrigger.focus();
  }
});

// Accessible evidence tab switchers (scoped per tablist)
for (const tablist of document.querySelectorAll('.plate-tabs[role="tablist"]')) {
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];

  function activateTab(nextTab, moveFocus = false) {
    for (const tab of tabs) {
      const selected = tab === nextTab;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      const panel = document.getElementById(tab.getAttribute('aria-controls'));
      if (panel) panel.hidden = !selected;
    }
    if (moveFocus) nextTab.focus();
  }

  for (const tab of tabs) {
    tab.addEventListener('click', () => activateTab(tab));
    tab.addEventListener('keydown', (event) => {
      const idx = tabs.indexOf(tab);
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        activateTab(tabs[(idx + 1) % tabs.length], true);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        activateTab(tabs[(idx - 1 + tabs.length) % tabs.length], true);
      } else if (event.key === 'Home') {
        event.preventDefault();
        activateTab(tabs[0], true);
      } else if (event.key === 'End') {
        event.preventDefault();
        activateTab(tabs[tabs.length - 1], true);
      }
    });
  }
}

// R Station interactive manual vs batch-generated comparison slider
const compareRoot = document.getElementById('r-station-compare');
const compareStage = compareRoot ? compareRoot.querySelector('[data-compare-stage]') : null;
const compareSlider = document.getElementById('compare-slider');
const compareReadout = document.getElementById('compare-readout');
const presetButtons = compareRoot ? [...compareRoot.querySelectorAll('[data-split-preset]')] : [];
const zoomManualLink = document.getElementById('zoom-manual');
const zoomGeneratedLink = document.getElementById('zoom-generated');

let splitPct = 50;

function updateSplitA11y() {
  if (!compareSlider) return;
  const rounded = Math.round(splitPct);
  compareSlider.setAttribute('aria-valuenow', String(rounded));
  const valueText = window.siteI18n
    ? window.siteI18n.formatSplitValueText(rounded)
    : `${rounded}% manual baseline, ${100 - rounded}% batch-generated`;
  compareSlider.setAttribute('aria-valuetext', valueText);
}

function setSplit(nextPct) {
  splitPct = Math.max(0, Math.min(100, Math.round(nextPct)));
  if (compareRoot) {
    compareRoot.style.setProperty('--split', `${splitPct}%`);
  }
  if (compareReadout) {
    compareReadout.textContent = `${splitPct}%`;
  }
  for (const btn of presetButtons) {
    const presetVal = Number(btn.dataset.splitPreset);
    btn.classList.toggle('is-active', presetVal === splitPct);
  }
  updateSplitA11y();
}

if (compareRoot && compareStage && compareSlider) {
  setSplit(50);

  let pointerActive = false;
  let pointerId = null;
  let startX = 0;
  let moved = false;
  let startedOnHandle = false;

  const pctFromClientX = (clientX) => {
    const rect = compareStage.getBoundingClientRect();
    if (!rect.width) return splitPct;
    return ((clientX - rect.left) / rect.width) * 100;
  };

  compareStage.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return;
    pointerActive = true;
    pointerId = event.pointerId;
    startX = event.clientX;
    moved = false;
    startedOnHandle = event.target === compareSlider || compareSlider.contains(event.target);
    compareRoot.classList.add('is-dragging');
    try {
      compareStage.setPointerCapture(pointerId);
    } catch {
      // Ignore synthetic events without active pointer capture
    }
    if (startedOnHandle) {
      setSplit(pctFromClientX(event.clientX));
    }
  });

  compareStage.addEventListener('pointermove', (event) => {
    if (!pointerActive || event.pointerId !== pointerId) return;
    if (!moved && Math.abs(event.clientX - startX) >= 6) {
      moved = true;
    }
    if (moved || startedOnHandle) {
      setSplit(pctFromClientX(event.clientX));
    }
  });

  const finishPointer = (event) => {
    if (!pointerActive || event.pointerId !== pointerId) return;
    const wasClickWithoutDrag = !moved && !startedOnHandle;
    const clickPct = pctFromClientX(event.clientX);
    pointerActive = false;
    pointerId = null;
    compareRoot.classList.remove('is-dragging');
    try {
      if (compareStage.hasPointerCapture(event.pointerId)) {
        compareStage.releasePointerCapture(event.pointerId);
      }
    } catch {
      // Ignore
    }
    if (wasClickWithoutDrag) {
      const targetLink = clickPct <= splitPct ? zoomManualLink : zoomGeneratedLink;
      if (targetLink) openLightbox(targetLink, compareSlider);
    }
  };

  compareStage.addEventListener('pointerup', finishPointer);
  compareStage.addEventListener('pointercancel', () => {
    pointerActive = false;
    pointerId = null;
    compareRoot.classList.remove('is-dragging');
  });

  compareSlider.addEventListener('keydown', (event) => {
    const step = event.shiftKey ? 1 : 5;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
      event.preventDefault();
      setSplit(splitPct - step);
    } else if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
      event.preventDefault();
      setSplit(splitPct + step);
    } else if (event.key === 'PageDown') {
      event.preventDefault();
      setSplit(splitPct - 15);
    } else if (event.key === 'PageUp') {
      event.preventDefault();
      setSplit(splitPct + 15);
    } else if (event.key === 'Home') {
      event.preventDefault();
      setSplit(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      setSplit(100);
    }
  });

  for (const btn of presetButtons) {
    btn.addEventListener('click', () => {
      setSplit(Number(btn.dataset.splitPreset));
    });
  }
}

// R Station 7-item design code verification ledger filter
const codeLedger = document.getElementById('code-check-ledger');
const filterButtons = codeLedger ? [...codeLedger.querySelectorAll('[data-code-filter]')] : [];
const codeRows = codeLedger ? [...codeLedger.querySelectorAll('tbody tr[data-code-std]')] : [];
const codeCountEl = document.getElementById('code-visible-count');
let activeCodeFilter = 'all';

function applyCodeFilter(filterValue) {
  activeCodeFilter = filterValue || 'all';
  let shown = 0;
  for (const row of codeRows) {
    const match = activeCodeFilter === 'all' || row.dataset.codeStd === activeCodeFilter;
    row.hidden = !match;
    if (match) shown += 1;
  }
  for (const btn of filterButtons) {
    btn.setAttribute('aria-pressed', String(btn.dataset.codeFilter === activeCodeFilter));
  }
  if (codeCountEl) {
    codeCountEl.textContent = window.siteI18n
      ? window.siteI18n.formatCodeCount(shown, codeRows.length, activeCodeFilter)
      : `Showing ${shown} of ${codeRows.length} selected parameters`;
  }
}

if (codeLedger && filterButtons.length > 0) {
  for (const btn of filterButtons) {
    btn.addEventListener('click', () => {
      applyCodeFilter(btn.dataset.codeFilter);
    });
  }
  applyCodeFilter('all');
}

// Re-sync dynamic ARIA/count strings when language changes
document.addEventListener('site:langchange', () => {
  updateSplitA11y();
  if (codeLedger && filterButtons.length > 0) {
    applyCodeFilter(activeCodeFilter);
  }
});
