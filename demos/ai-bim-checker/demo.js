(() => {
  const STORAGE_KEY = 'portfolio_lang';

  const FINDINGS = {
    f1: {
      y: 158,
      svgLabel: { en: 'L06 · CORRIDOR SECTION', zh: 'L06 · 走廊净宽断面' },
      pre: '1,050 mm',
      post: '1,250 mm',
      limit: '≥ 1,200 mm',
      delta: { en: '+200 mm (meets synthetic limit)', zh: '+200 mm（满足合成阈值）' },
      preRect: { x: 252, y: 88, w: 84, h: 72 },
      postRect: { x: 252, y: 80, w: 114, h: 80 },
      excerpt: {
        en: 'Synthetic test clause [SYN-COR-06]: Office circulation corridor clear width in the synthetic 16-storey dataset shall not be less than 1,200 mm. Source parameter: Corridor_L06_East.width_mm. (Hong Kong statutory applicability unverified.)',
        zh: '合成测试条文 [SYN-COR-06]：合成 16 层办公楼数据集中，办公区主要走道净宽不应小于 1,200 mm。关联构件参数：Corridor_L06_East.width_mm。（香港法例适用性未核定。）',
      },
      defaultNote: {
        en: 'Widened east partition by 200 mm in synthetic model L06; deterministic delta verified against ghost overlay.',
        zh: '已在合成模型 L06 东侧隔墙外移 200 mm，并结合虚影对比核对确定性复算差值。',
      },
    },
    f2: {
      y: 88,
      svgLabel: { en: 'L11 · EXIT STAIR WIDTH', zh: 'L11 · 疏散楼梯净宽' },
      pre: '1,020 mm',
      post: '1,150 mm',
      limit: '≥ 1,100 mm',
      delta: { en: '+130 mm (meets synthetic limit)', zh: '+130 mm（满足合成阈值）' },
      preRect: { x: 256, y: 92, w: 78, h: 68 },
      postRect: { x: 256, y: 82, w: 104, h: 78 },
      excerpt: {
        en: 'Synthetic test clause [SYN-STR-11]: Protected staircase flight clear width in the synthetic 16-storey dataset is checked against a 1,100 mm synthetic threshold. Source parameter: Stair_CoreB_L11.clear_width_mm. (Hong Kong statutory applicability unverified.)',
        zh: '合成测试条文 [SYN-STR-11]：合成 16 层办公楼数据集中，疏散楼梯梯段净宽按 1,100 mm 合成阈值核查。关联构件参数：Stair_CoreB_L11.clear_width_mm。（香港法例适用性未核定。）',
      },
      defaultNote: {
        en: 'Adjusted Core B stair stringer offset by 130 mm on L11; awaiting independent reviewer check.',
        zh: '已在 L11 核心筒 B 调整楼梯斜梁偏距 130 mm，待独立审阅复核。',
      },
    },
    f3: {
      y: 46,
      svgLabel: { en: 'L14 · LOBBY HEADROOM', zh: 'L14 · 门厅净高断面' },
      pre: '2,280 mm',
      post: '2,520 mm',
      limit: '≥ 2,400 mm',
      delta: { en: '+240 mm (meets synthetic limit)', zh: '+240 mm（满足合成阈值）' },
      preRect: { x: 254, y: 100, w: 108, h: 60 },
      postRect: { x: 254, y: 74, w: 108, h: 86 },
      excerpt: {
        en: 'Synthetic test clause [SYN-CLR-14]: Lift lobby ceiling clear headroom in the synthetic 16-storey dataset is tested against 2,400 mm after service duct routing. Source parameter: Lobby_L14.clear_height_mm. (Hong Kong statutory applicability unverified.)',
        zh: '合成测试条文 [SYN-CLR-14]：合成 16 层办公楼数据集中，电梯厅管线综合后净高按 2,400 mm 合成阈值校核。关联构件参数：Lobby_L14.clear_height_mm。（香港法例适用性未核定。）',
      },
      defaultNote: {
        en: 'Raised branch duct soffit by 240 mm on L14 in synthetic model; visual ghost confirms soffit shift.',
        zh: '已在合成模型 L14 将支管底标高抬升 240 mm，虚影视图确认吊顶净高变化。',
      },
    },
  };

  const TEXT = {
    en: {
      docLang: 'en',
      docTitle: 'AI BIM Checker (?demo) | Jianrui Huang',
      skip: 'Skip to demo',
      back: '← Back to Portfolio',
      'badge.visitor': 'Visitor Demo (?demo)',
      'badge.direct': 'Staging Shell (add ?demo)',
      'lang.aria': 'Language switch',
      kicker: 'Offline Research Prototype · Staging Shell',
      title: 'AI BIM Checker — Visitor Interactive Shell',
      lead:
        'Interactive staging shell for the synthetic 16-storey office building prototype supporting the short paper on AI-assisted building model checking and conditions for professional sign-off. All paths are subpath-relative for GitHub Pages and ready for drop-in replacement by ai-bim-checker/web/.',
      'boundary.aria': 'Mandatory scope boundaries',
      'b.synthetic': 'Synthetic 16-storey office prototype',
      'b.hk': 'Hong Kong statutory applicability unverified',
      'b.exp': 'Independent four-group experiments in progress',
      'b.signoff': 'Does not constitute professional sign-off',
      'workspace.aria': 'Interactive prototype workspace',
      'stage.title': 'Synthetic 16-Storey Elevation · Ghost Comparison',
      'stage.sub': 'Select a synthetic finding and toggle pre/post remediation overlay',
      'ghost.aria': 'Geometry display mode',
      'ghost.pre': 'Pre-fix',
      'ghost.overlay': 'Ghost overlay',
      'ghost.post': 'Post-fix',
      'findings.aria': 'Synthetic finding selector',
      'f1.btn': 'L06 · Corridor',
      'f2.btn': 'L11 · Staircase',
      'f3.btn': 'L14 · Headroom',
      'review.title': 'Deterministic Recalculation & Human Review Gate',
      'gate.pending': 'Pending human review',
      'gate.edited': 'Edited · Re-verify required',
      'gate.confirmed': 'Prototype review logged (non-statutory)',
      'calc.pre': 'Pre-remediation',
      'calc.post': 'Post-remediation',
      'calc.limit': 'Synthetic rule threshold',
      'calc.delta': 'Deterministic delta',
      'clause.title': 'Controlled clause trace (synthetic test corpus)',
      'clause.unverified': 'HK statutory applicability unverified',
      'gate.noteLabel': 'Reviewer rationale (editing resets confirmation gate)',
      'gate.ack': 'I checked the synthetic delta and understand this is not professional sign-off.',
      'gate.confirm': 'Record prototype review',
      'mig.summary': 'Staging note · Drop-in checklist for ai-bim-checker/web/',
      'mig.desc':
        'This lightweight visitor shell occupies demos/ai-bim-checker/ so the main portfolio link (?demo) and static audits work end-to-end. When ready to replace with the full ai-bim-checker/web/ build, copy its static bundle into demos/ai-bim-checker/ using relative paths only (./...) and run node scripts/audit_site.mjs.',
    },
    zh: {
      docLang: 'zh-Hans',
      docTitle: 'AI BIM Checker 访客演示（?demo）| 黄健睿',
      skip: '跳至演示区',
      back: '← 返回主站作品集',
      'badge.visitor': '访客演示模式（?demo）',
      'badge.direct': '占位壳视图（可附 ?demo）',
      'lang.aria': '语言切换',
      kicker: '离线研究原型 · 访客占位壳',
      title: 'AI BIM Checker — 访客交互演示壳',
      lead:
        '面向“AI 辅助建筑模型校核与专业签核条件”课程短论文的合成 16 层办公楼交互演示占位壳。全部静态资源路径均为 GitHub Pages 子路径相对引用，可直接由 ai-bim-checker/web/ 静态产物平滑替换。',
      'boundary.aria': '强制研究边界声明',
      'b.synthetic': '合成 16 层办公楼原型',
      'b.hk': '香港法例适用性未核定',
      'b.exp': '独立四组对照实验进行中',
      'b.signoff': '不构成专业签核',
      'workspace.aria': '交互原型工作台',
      'stage.title': '合成 16 层办公楼立面 · 整改前后虚影对比',
      'stage.sub': '切换合成发现项并对照整改前虚线轮廓与整改后实体构件',
      'ghost.aria': '几何叠加显示模式',
      'ghost.pre': '整改前',
      'ghost.overlay': '虚影叠加',
      'ghost.post': '整改后',
      'findings.aria': '合成发现条目切换',
      'f1.btn': 'L06 · 走道净宽',
      'f2.btn': 'L11 · 疏散楼梯',
      'f3.btn': 'L14 · 门厅净高',
      'review.title': '确定性规则复算与人工确认门控',
      'gate.pending': '待人工复核',
      'gate.edited': '已修改 · 须重新确认',
      'gate.confirmed': '已记录原型复核（非法定签核）',
      'calc.pre': '整改前实测',
      'calc.post': '整改后复算',
      'calc.limit': '合成规则阈值',
      'calc.delta': '确定性复算差值',
      'clause.title': '受控条文追溯（合成测试语料）',
      'clause.unverified': '香港法例适用性未核定',
      'gate.noteLabel': '审阅人备注（任意修改即重置确认门控）',
      'gate.ack': '我已核对合成复算差值，并知悉本原型不构成专业签核。',
      'gate.confirm': '记录原型复核状态',
      'mig.summary': '迁入说明 · ai-bim-checker/web/ 替换清单',
      'mig.desc':
        '当前轻量访客壳部署于 demos/ai-bim-checker/，使主站「打开访客交互演示（?demo）」入口与静态巡检全链路可用。迁入完整 ai-bim-checker/web/ 产物时，只需保持子路径相对引用（./...）覆盖本目录并运行 node scripts/audit_site.mjs 校验即可。',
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
  const isVisitorDemo = params.has('demo');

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

  let activeFinding = 'f1';
  let ghostMode = 'overlay';
  let gateState = 'pending'; // pending | edited | confirmed

  const floorBand = document.getElementById('svg-floor-band');
  const detailLabel = document.getElementById('svg-detail-label');
  const preGroup = document.getElementById('svg-pre-group');
  const postGroup = document.getElementById('svg-post-group');
  const preRectEl = preGroup.querySelector('rect');
  const postRectEl = postGroup.querySelector('rect');
  const preDim = document.getElementById('svg-pre-dim');
  const postDim = document.getElementById('svg-post-dim');
  const limitDim = document.getElementById('svg-limit-dim');

  const calcPre = document.getElementById('calc-pre-val');
  const calcPost = document.getElementById('calc-post-val');
  const calcLimit = document.getElementById('calc-limit-val');
  const calcDelta = document.getElementById('calc-delta-val');
  const clauseExcerpt = document.getElementById('clause-excerpt');
  const noteInput = document.getElementById('reviewer-note');
  const ackCheck = document.getElementById('gate-ack');
  const confirmBtn = document.getElementById('gate-confirm-btn');
  const statusChip = document.getElementById('gate-status-chip');
  const gateLog = document.getElementById('gate-log');
  const modeBadge = document.getElementById('demo-mode-badge');

  function renderGhostVisibility() {
    preGroup.style.display = ghostMode === 'post' ? 'none' : '';
    postGroup.style.display = ghostMode === 'pre' ? 'none' : '';
    for (const btn of document.querySelectorAll('[data-ghost-mode]')) {
      btn.setAttribute('aria-pressed', String(btn.dataset.ghostMode === ghostMode));
    }
  }

  function renderGateStatus() {
    const pack = TEXT[lang];
    statusChip.classList.toggle('is-confirmed', gateState === 'confirmed');
    if (gateState === 'confirmed') {
      statusChip.textContent = pack['gate.confirmed'];
    } else if (gateState === 'edited') {
      statusChip.textContent = pack['gate.edited'];
    } else {
      statusChip.textContent = pack['gate.pending'];
    }
    confirmBtn.disabled = !ackCheck.checked || gateState === 'confirmed';
  }

  function renderFinding(resetNote = true) {
    const f = FINDINGS[activeFinding];
    floorBand.setAttribute('y', String(f.y));
    detailLabel.textContent = f.svgLabel[lang];
    preRectEl.setAttribute('x', String(f.preRect.x));
    preRectEl.setAttribute('y', String(f.preRect.y));
    preRectEl.setAttribute('width', String(f.preRect.w));
    preRectEl.setAttribute('height', String(f.preRect.h));
    postRectEl.setAttribute('x', String(f.postRect.x));
    postRectEl.setAttribute('y', String(f.postRect.y));
    postRectEl.setAttribute('width', String(f.postRect.w));
    postRectEl.setAttribute('height', String(f.postRect.h));

    preDim.textContent = (lang === 'zh' ? '整改前：' : 'Pre-fix: ') + f.pre;
    postDim.textContent = (lang === 'zh' ? '整改后：' : 'Post-fix: ') + f.post;
    limitDim.textContent = (lang === 'zh' ? '合成阈值：' : 'Synthetic threshold: ') + f.limit;

    calcPre.textContent = f.pre;
    calcPost.textContent = f.post;
    calcLimit.textContent = f.limit;
    calcDelta.textContent = f.delta[lang];
    clauseExcerpt.textContent = f.excerpt[lang];

    if (resetNote) {
      noteInput.value = f.defaultNote[lang];
      ackCheck.checked = false;
      gateState = 'pending';
      gateLog.textContent = '';
    }

    for (const btn of document.querySelectorAll('[data-finding]')) {
      btn.setAttribute('aria-pressed', String(btn.dataset.finding === activeFinding));
    }
    renderGhostVisibility();
    renderGateStatus();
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
    modeBadge.textContent = isVisitorDemo ? pack['badge.visitor'] : pack['badge.direct'];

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

    renderFinding(true);
  }

  for (const btn of document.querySelectorAll('[data-ghost-mode]')) {
    btn.addEventListener('click', () => {
      ghostMode = btn.dataset.ghostMode;
      renderGhostVisibility();
    });
  }

  for (const btn of document.querySelectorAll('[data-finding]')) {
    btn.addEventListener('click', () => {
      activeFinding = btn.dataset.finding;
      renderFinding(true);
    });
  }

  noteInput.addEventListener('input', () => {
    if (gateState === 'confirmed' || ackCheck.checked) {
      ackCheck.checked = false;
      gateState = 'edited';
      gateLog.textContent =
        lang === 'zh'
          ? '检测到备注变更：确认门控已重置，请重新勾选并复核。'
          : 'Rationale modified: confirmation gate reset; re-verification required.';
    } else {
      gateState = 'edited';
    }
    renderGateStatus();
  });

  ackCheck.addEventListener('change', () => {
    renderGateStatus();
  });

  confirmBtn.addEventListener('click', () => {
    if (!ackCheck.checked) return;
    gateState = 'confirmed';
    const stamp = new Date().toISOString().slice(0, 19).replace('T', ' ') + ' UTC';
    gateLog.textContent =
      lang === 'zh'
        ? `已记录合成原型复核（${activeFinding.toUpperCase()} · ${stamp}，非专业签核）`
        : `Logged synthetic review (${activeFinding.toUpperCase()} · ${stamp} · non-statutory)`;
    renderGateStatus();
  });

  for (const btn of document.querySelectorAll('.lang-btn[data-lang]')) {
    btn.addEventListener('click', () => applyLang(btn.dataset.lang, true));
  }

  applyLang(lang, false);
})();
