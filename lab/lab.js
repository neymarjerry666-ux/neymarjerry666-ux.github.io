(() => {
  const STORAGE_KEY = 'portfolio_lang';

  const ICONS = {
    claw: `
      <svg viewBox="0 0 280 150" width="280" height="150" aria-hidden="true">
        <rect x="40" y="12" width="200" height="126" rx="6" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.5)" stroke-width="1.5"/>
        <line x1="50" y1="28" x2="230" y2="28" stroke="#d7e3ef" stroke-width="2"/>
        <rect x="128" y="22" width="24" height="12" rx="2" fill="#ffffff"/>
        <line x1="140" y1="34" x2="140" y2="66" stroke="#d7e3ef" stroke-width="1.8" stroke-dasharray="3 2"/>
        <path d="M140 66L122 86L131 96M140 66L158 86L149 96" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="140" cy="112" r="14" fill="rgba(184,107,25,0.45)" stroke="#f0b26a" stroke-width="1.6"/>
        <circle cx="106" cy="118" r="12" fill="rgba(255,255,255,0.16)" stroke="#ffffff" stroke-width="1.3"/>
        <circle cx="176" cy="118" r="13" fill="rgba(255,255,255,0.12)" stroke="#d7e3ef" stroke-width="1.3"/>
        <rect x="46" y="96" width="32" height="36" fill="rgba(14,25,41,0.4)" stroke="rgba(255,255,255,0.35)"/>
      </svg>`,
    pelican: `
      <svg viewBox="0 0 280 150" width="280" height="150" aria-hidden="true">
        <line x1="18" y1="126" x2="262" y2="126" stroke="rgba(255,255,255,0.35)" stroke-width="1.5"/>
        <circle cx="96" cy="102" r="22" fill="none" stroke="#ffffff" stroke-width="2.2"/>
        <circle cx="188" cy="102" r="22" fill="none" stroke="#ffffff" stroke-width="2.2"/>
        <path d="M96 102L134 102L164 68L116 68Z M164 68L188 102 M164 68L174 58L184 58" fill="none" stroke="#d7e3ef" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
        <ellipse cx="130" cy="52" rx="22" ry="13" fill="rgba(255,255,255,0.18)" stroke="#ffffff" stroke-width="1.8"/>
        <circle cx="152" cy="36" r="9" fill="rgba(255,255,255,0.22)" stroke="#ffffff" stroke-width="1.8"/>
        <path d="M160 34L194 40L166 47Q158 46 158 39Z" fill="rgba(184,107,25,0.55)" stroke="#f0b26a" stroke-width="1.6"/>
        <path d="M134 65L142 88L134 102" fill="none" stroke="#f0b26a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`,
  };

  const TEXT = {
    en: {
      docLang: 'en',
      docTitle: 'Interactive Lab | Jianrui Huang',
      skip: 'Skip to lab items',
      back: '← Back to Portfolio',
      'lang.aria': 'Language switch',
      kicker: 'Side experiments · Zero dependencies',
      title: 'Interactive Lab',
      lead:
        'A quiet corner kept separate from formal digital engineering case studies. Each experiment is built with plain HTML5 Canvas/SVG and vanilla JavaScript, designed for one-handed portrait mobile play.',
      note:
        'Registry-driven mounting: adding a new standalone folder under lab/<slug>/index.html and registering it in lab/manifest.js automatically mounts a new card here with return navigation.',
    },
    zh: {
      docLang: 'zh-Hans',
      docTitle: '交互实验小馆（Interactive Lab）| 黄健睿',
      skip: '跳至实验列表',
      back: '← 返回主站作品集',
      'lang.aria': '语言切换',
      kicker: '零依赖互动小作品 · 独立子页',
      title: '交互实验小馆（Interactive Lab）',
      lead:
        '与正式数字工程作品集分离的轻松实验角落。所有小作品均采用纯原生 HTML5 Canvas / SVG 与零依赖 JavaScript 编写，专为手机竖屏单手触控优化。',
      note:
        '统一自动挂载：只需将新的零依赖静态作品放入 lab/<slug>/index.html 并在 lab/manifest.js 中登记，即可自动生成卡片与返回主站导航。',
    },
  };

  function normLang(val) {
    if (!val) return null;
    const s = String(val).trim().toLowerCase();
    if (s === 'zh' || s === 'zh-cn' || s === 'zh-hans') return 'zh';
    if (s === 'en' || s.startsWith('en-')) return 'en';
    return null;
  }

  const params = new URLSearchParams(window.location.search);
  let lang =
    normLang(params.get('lang')) ||
    (() => {
      try {
        return normLang(window.localStorage.getItem(STORAGE_KEY));
      } catch {
        return null;
      }
    })() ||
    'en';

  const grid = document.getElementById('lab-grid');

  function renderCards() {
    const works = Array.isArray(window.LAB_WORKS) ? window.LAB_WORKS : [];
    if (!grid || works.length === 0) return;

    grid.innerHTML = '';
    for (const item of works) {
      const card = document.createElement('article');
      card.className = 'lab-card';
      card.dataset.work = item.id;

      const preview = document.createElement('div');
      preview.className = 'lab-preview';
      preview.innerHTML = ICONS[item.icon] || ICONS.claw;

      const body = document.createElement('div');
      body.className = 'lab-card-body';

      const metaRow = document.createElement('div');
      metaRow.className = 'lab-meta-row';
      const tag = document.createElement('span');
      tag.className = 'lab-tag';
      tag.textContent = item.tag[lang] || item.tag.en;
      const kind = document.createElement('span');
      kind.className = 'lab-kind';
      kind.textContent = item.kind;
      metaRow.append(tag, kind);

      const h2 = document.createElement('h2');
      h2.textContent = item.title[lang] || item.title.en;

      const p = document.createElement('p');
      p.textContent = item.desc[lang] || item.desc.en;

      const actions = document.createElement('div');
      actions.className = 'lab-card-actions';
      const link = document.createElement('a');
      link.className = 'btn-primary';
      link.href = item.href;
      link.textContent = item.cta[lang] || item.cta.en;
      actions.appendChild(link);

      body.append(metaRow, h2, p, actions);
      card.append(preview, body);
      grid.appendChild(card);
    }
  }

  function applyLang(nextLang, persist = false) {
    lang = normLang(nextLang) || 'en';
    const pack = TEXT[lang];
    document.documentElement.lang = pack.docLang;
    document.title = pack.docTitle;

    for (const el of document.querySelectorAll('[data-t]')) {
      const k = el.dataset.t;
      if (k in pack) el.textContent = pack[k];
    }
    for (const el of document.querySelectorAll('[data-t-aria]')) {
      const k = el.dataset.tAria;
      if (k in pack) el.setAttribute('aria-label', pack[k]);
    }
    for (const btn of document.querySelectorAll('.lang-btn[data-lang]')) {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
    }

    if (persist) {
      try {
        window.localStorage.setItem(STORAGE_KEY, lang);
      } catch {
        // Ignore storage errors
      }
    }

    renderCards();
  }

  for (const btn of document.querySelectorAll('.lang-btn[data-lang]')) {
    btn.addEventListener('click', () => applyLang(btn.dataset.lang, true));
  }

  applyLang(lang, false);
})();
