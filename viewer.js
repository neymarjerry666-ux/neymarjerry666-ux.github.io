const viewer = document.querySelector('#viewer');
const fullImage = document.querySelector('#full-image');
const title = document.querySelector('#viewer-title');
const caption = document.querySelector('#viewer-caption');
const scroller = viewer.querySelector('.pan');
let lastTrigger = null;

for (const link of document.querySelectorAll('[data-view]')) {
  link.addEventListener('click', (event) => {
    if (!viewer.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    lastTrigger = link;
    title.textContent = link.dataset.view;
    fullImage.src = link.href;
    const img = link.querySelector('img');
    fullImage.alt = img ? img.alt : link.dataset.view;
    if (link.dataset.caption) {
      caption.textContent = link.dataset.caption;
      caption.hidden = false;
    } else {
      caption.textContent = '';
      caption.hidden = true;
    }
    viewer.showModal();
    scroller.scrollTo(0, 0);
  });
}

document.querySelector('#close').addEventListener('click', () => viewer.close());

viewer.addEventListener('click', (event) => {
  if (event.target === viewer) viewer.close();
});

viewer.addEventListener('close', () => {
  if (lastTrigger && typeof lastTrigger.focus === 'function') {
    lastTrigger.focus();
  }
});

// Accessible evidence tab switcher
const tabs = [...document.querySelectorAll('.plate-tabs [role="tab"]')];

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
