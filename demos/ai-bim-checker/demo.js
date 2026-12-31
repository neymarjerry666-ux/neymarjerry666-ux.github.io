(() => {
  const STORAGE_KEY = 'portfolio_lang';

  // Authentic Harbour Tower (synthetic 16-storey office prototype) 3F scenarios
  const FINDINGS = {
    f1: {
      y: 200, // 3F
      code: '3F C-03 [O-01]',
      svgLabel: { en: '3F · CORRIDOR C-03 [O-01]', zh: '3F · 走廊 C-03 [规则 O-01]' },
      preLabel: { en: 'Pre-remediation', zh: '整改前实测' },
      postLabel: { en: 'Post-remediation', zh: '柜体收回后复算' },
      limitLabel: { en: 'Simulated project threshold', zh: '模拟项目阈值' },
      deltaLabel: { en: 'Deterministic status', zh: '确定性复算与来源' },
      pre: { en: '1,050 mm', zh: '1,050 mm' },
      post: { en: '1,250 mm', zh: '1,250 mm' },
      limit: { en: '≥ 1,200 mm', zh: '≥ 1,200 mm' },
      delta: {
        en: '+200 mm · HK-D source pending',
        zh: '+200 mm · HK-D 尺寸来源待补',
      },
      svgPreDim: {
        en: 'Pre-fix: 1,050 mm (200 mm cabinet)',
        zh: '整改前：1,050 mm（200 mm 柜体突入）',
      },
      svgPostDim: {
        en: 'Post-fix: 1,250 mm (cabinet recessed)',
        zh: '整改后：1,250 mm（柜体收回）',
      },
      svgLimitDim: {
        en: 'Sim. threshold: ≥ 1,200 mm · HK-D pending',
        zh: '模拟项目阈值：≥ 1,200 mm · HK-D 待补',
      },
      showCap: false,
      preRect: { x: 242, y: 78, w: 90, h: 72 },
      postRect: { x: 242, y: 72, w: 124, h: 78 },
      excerpt: {
        en: 'Harbour Tower 3F Corridor C-03 [Rule O-01 / HK-D]: Clear width is narrowed to 1,050 mm by a 200 mm cabinet projection. Recessing the cabinet restores clear width to 1,250 mm against the simulated project threshold of ≥ 1,200 mm. Dimension provenance remains flagged as pending confirmation (HK-D); Hong Kong statutory applicability is unverified.',
        zh: '海港中心 3F 走廊 C-03 [规则 O-01 / HK-D]：走廊净宽受 200 mm 柜体突入影响，整改前为 1,050 mm；柜体收回后复算净宽为 1,250 mm，满足模拟项目阈值（≥ 1,200 mm）。同时标注尺寸来源待补（HK-D），香港法例适用性未核定。',
      },
      defaultNote: {
        en: 'Verified 200 mm cabinet recess on 3F Corridor C-03 (1,050 mm -> 1,250 mm vs ≥ 1,200 mm simulated limit); HK-D dimension source remains open.',
        zh: '已核对 3F 走廊 C-03 柜体收回 200 mm 后的净宽复算（1,050 mm → 1,250 mm，模拟阈值 ≥ 1,200 mm）；尺寸来源待补（HK-D）仍需追踪。',
      },
    },
    f2: {
      y: 200, // 3F
      code: '3F R-08 [O-04]',
      svgLabel: { en: '3F · ROOM R-08 [O-04]', zh: '3F · 房间 R-08 [规则 O-04]' },
      preLabel: { en: 'Finished headroom (B21)', zh: '梁底 B21 完成面净高' },
      postLabel: { en: 'Post-lift bound (AC8 duct)', zh: '梁底抬升后受 AC8 限高' },
      limitLabel: { en: 'Statutory status', zh: '香港法例状态' },
      deltaLabel: { en: 'Clearance constraint', zh: '净高约束结论' },
      pre: { en: '2,350 mm', zh: '2,350 mm' },
      post: { en: '2,700 mm (AC8 cap)', zh: '2,700 mm（受 AC8 限高）' },
      limit: { en: 'Cap. 123F / APP-5 disabled', zh: '第 123F 章与 APP-5 未启用' },
      delta: {
        en: 'B21 raised; still capped at 2,700 mm by AC8',
        zh: 'B21 抬升后仍受风管 AC8 限高 2,700 mm 约束',
      },
      svgPreDim: {
        en: 'Pre-fix B21 soffit: 2,350 mm',
        zh: '整改前梁底 B21 净高：2,350 mm',
      },
      svgPostDim: {
        en: 'Post-lift cap (AC8 duct): 2,700 mm',
        zh: '抬升后受风管 AC8 限高：2,700 mm',
      },
      svgLimitDim: {
        en: 'HK Cap. 123F & APP-5 not enabled',
        zh: '香港第 123F 章与 APP-5 未启用',
      },
      showCap: true,
      capLabel: {
        en: 'AC8 duct cap: 2,700 mm',
        zh: '风管 AC8 限高：2,700 mm',
      },
      preRect: { x: 244, y: 104, w: 128, h: 48 },
      postRect: { x: 244, y: 74, w: 128, h: 78 },
      excerpt: {
        en: 'Harbour Tower 3F Room R-08 [Rule O-04]: Finished clear headroom under beam soffit B21 measures 2,350 mm. Even after raising beam B21, available headroom remains bounded at 2,700 mm by overhead duct AC8. Hong Kong Cap. 123F and APP-5 provisions are explicitly not enabled and are not substituted by this prototype check.',
        zh: '海港中心 3F 房间 R-08 [规则 O-04]：梁底 B21 处完成面净高为 2,350 mm，且梁底抬升后仍受风管 AC8 限高 2,700 mm 约束。本原型明确标注香港第 123F 章与 APP-5 法例未启用、不作法定合规替代。',
      },
      defaultNote: {
        en: 'Confirmed 3F Room R-08 headroom under beam B21 is 2,350 mm and bounded at 2,700 mm by duct AC8; HK Cap. 123F and APP-5 remain disabled.',
        zh: '已核查 3F 房间 R-08 梁底 B21 净高 2,350 mm 及抬升后风管 AC8 2,700 mm 限高约束；香港第 123F 章与 APP-5 法例未启用、不作替代。',
      },
    },
    f3: {
      y: 200, // 3F
      code: '3F D-07 [P-01 / HK-D]',
      svgLabel: { en: '3F · DOOR D-07 [P-01 / HK-D]', zh: '3F · 门 D-07 [P-01 / HK-D]' },
      preLabel: { en: 'Door schedule row 11', zh: '门表第 11 行状态' },
      postLabel: { en: 'Shared door type impact', zh: '共享门型影响范围' },
      limitLabel: { en: 'Provenance check', zh: '尺寸来源核查' },
      deltaLabel: { en: 'Deterministic finding', zh: '确定性核查结论' },
      pre: { en: 'Missing level field', zh: '缺失楼层字段' },
      post: { en: '16 instances affected', zh: '影响 16 个实例' },
      limit: { en: 'HK-D native source pending', zh: '原生尺寸生成来源待核查' },
      delta: {
        en: 'Schema gap + shared type review (×16)',
        zh: '楼层字段缺失与共享门型（16 实例）待复核',
      },
      svgPreDim: {
        en: 'Row 11 door schedule: level missing',
        zh: '第 11 行门表：缺失楼层字段',
      },
      svgPostDim: {
        en: 'Shared door type: 16 instances alert',
        zh: '共享门型提示：影响 16 个实例',
      },
      svgLimitDim: {
        en: 'HK-D: native dimension source pending',
        zh: 'HK-D：原生尺寸生成来源待核查',
      },
      showCap: false,
      preRect: { x: 254, y: 78, w: 62, h: 74 },
      postRect: { x: 254, y: 78, w: 112, h: 74 },
      excerpt: {
        en: 'Harbour Tower 3F Door D-07 [Rule P-01 / HK-D]: Row 11 of the door schedule is missing its level field, and native dimension generation provenance requires verification (HK-D). Because Door D-07 uses a shared door type across the synthetic 16-storey tower, any type-level edit impacts 16 instances.',
        zh: '海港中心 3F 门 D-07 [规则 P-01 / HK-D]：第 11 行门表缺失楼层字段，且原生尺寸生成来源待核查（HK-D）。该门采用共享门型定义，修改门型参数将联动影响全楼 16 个实例，须经人工核查确认。',
      },
      defaultNote: {
        en: 'Flagged row 11 missing level field on 3F Door D-07, HK-D native dimension provenance check, and shared door type scope across 16 instances.',
        zh: '已标记 3F 门 D-07 第 11 行门表缺失楼层字段与原生尺寸生成来源待核查（HK-D），并提示共享门型影响 16 个实例。',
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
      'badge.direct': 'Offline Prototype',
      'lang.aria': 'Language switch',
      kicker: 'Offline Research Prototype · Harbour Tower (Synthetic 16-Storey Office)',
      title: 'AI BIM Checker — Visitor Interactive Prototype',
      lead:
        'Offline interactive companion to the short paper on AI-assisted building model checking and conditions for professional sign-off. Inspect three Level 3F Harbour Tower synthetic scenarios covering deterministic recalculation, pre/post ghost geometry comparison, controlled clause tracing, and a human confirmation gate.',
      'boundary.aria': 'Mandatory scope boundaries',
      'b.synthetic': 'Synthetic 16-storey office prototype (Harbour Tower)',
      'b.hk': 'Hong Kong statutory applicability unverified',
      'b.exp': 'Independent four-group experiments in progress',
      'b.signoff': 'Does not constitute professional sign-off',
      'workspace.aria': 'Interactive prototype workspace',
      'stage.title': 'Harbour Tower 16-Storey Elevation · 3F Inspection',
      'stage.sub': 'Select a Level 3F synthetic scenario and toggle pre/post remediation ghost overlay',
      'ghost.aria': 'Geometry display mode',
      'ghost.pre': 'Pre-fix',
      'ghost.overlay': 'Ghost overlay',
      'ghost.post': 'Post-fix',
      'svg.aria': 'Harbour Tower synthetic 16-storey office elevation with 3F detail callout',
      'findings.aria': 'Harbour Tower 3F scenario selector',
      'f1.btn': '3F C-03 · O-01',
      'f2.btn': '3F R-08 · O-04',
      'f3.btn': '3F D-07 · P-01',
      'review.title': 'Deterministic Recalculation & Human Review Gate',
      'gate.pending': 'Pending human review',
      'gate.edited': 'Edited · Re-verify required',
      'gate.confirmed': 'Prototype review logged (non-statutory)',
      'clause.title': 'Controlled clause & provenance trace',
      'clause.unverified': 'HK statutory applicability unverified',
      'gate.noteLabel': 'Reviewer rationale (editing resets confirmation gate)',
      'gate.ack': 'I checked the deterministic result and understand this prototype does not constitute professional sign-off.',
      'gate.confirm': 'Record prototype review',
    },
    zh: {
      docLang: 'zh-Hans',
      docTitle: 'AI BIM Checker 访客演示（?demo）| 黄健睿',
      skip: '跳至演示区',
      back: '← 返回主站作品集',
      'badge.visitor': '访客演示模式（?demo）',
      'badge.direct': '离线交互原型',
      'lang.aria': '语言切换',
      kicker: '离线研究原型 · 海港中心（Harbour Tower 合成 16 层办公楼）',
      title: 'AI BIM Checker — 访客交互演示原型',
      lead:
        '面向“AI 辅助建筑模型校核与专业签核条件”短论文构建的离线交互原型。基于海港中心（Harbour Tower）合成 16 层办公楼 3F 的三项真实原型场景，演示确定性规则复算、整改前后虚影对比、受控条文/来源追溯与人工确认门控。',
      'boundary.aria': '强制研究边界声明',
      'b.synthetic': '合成 16 层办公楼原型（海港中心）',
      'b.hk': '香港法例适用性未核定',
      'b.exp': '独立四组对照实验进行中',
      'b.signoff': '不构成专业签核',
      'workspace.aria': '交互原型工作台',
      'stage.title': '海港中心 16 层立面 · 3F 场景核查',
      'stage.sub': '切换 3F 合成场景并对照整改前虚影与整改后几何约束',
      'ghost.aria': '几何叠加显示模式',
      'ghost.pre': '整改前',
      'ghost.overlay': '虚影叠加',
      'ghost.post': '整改后',
      'svg.aria': '海港中心合成 16 层办公楼立面与 3F 局部细节示意图',
      'findings.aria': '海港中心 3F 场景切换',
      'f1.btn': '3F 走廊 C-03 · O-01',
      'f2.btn': '3F 房间 R-08 · O-04',
      'f3.btn': '3F 门 D-07 · P-01',
      'review.title': '确定性规则复算与人工确认门控',
      'gate.pending': '待人工复核',
      'gate.edited': '已修改 · 须重新确认',
      'gate.confirmed': '已记录原型复核（非法定签核）',
      'clause.title': '受控条文与数据来源追溯',
      'clause.unverified': '香港法例适用性未核定',
      'gate.noteLabel': '审阅人备注（任意修改即重置确认门控）',
      'gate.ack': '我已核对确定性复算结果，并知悉本原型不构成专业签核。',
      'gate.confirm': '记录原型复核状态',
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

  // Per-finding reviewer state preserved across language switches and tab switches
  const reviewStates = {};
  for (const id of Object.keys(FINDINGS)) {
    reviewStates[id] = {
      customNote: null,
      ack: false,
      gateState: 'pending', // pending | edited | confirmed
      logKind: 'none', // none | reset | confirmed
      logStamp: '',
    };
  }

  let activeFinding = 'f1';
  let ghostMode = 'overlay';

  const floorBand = document.getElementById('svg-floor-band');
  const detailLabel = document.getElementById('svg-detail-label');
  const preGroup = document.getElementById('svg-pre-group');
  const postGroup = document.getElementById('svg-post-group');
  const capGroup = document.getElementById('svg-cap-group');
  const capLabel = document.getElementById('svg-cap-label');
  const preRectEl = preGroup.querySelector('rect');
  const postRectEl = postGroup.querySelector('rect');
  const preDim = document.getElementById('svg-pre-dim');
  const postDim = document.getElementById('svg-post-dim');
  const limitDim = document.getElementById('svg-limit-dim');

  const calcPreLabel = document.getElementById('calc-pre-label');
  const calcPostLabel = document.getElementById('calc-post-label');
  const calcLimitLabel = document.getElementById('calc-limit-label');
  const calcDeltaLabel = document.getElementById('calc-delta-label');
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
    const st = reviewStates[activeFinding];
    const f = FINDINGS[activeFinding];

    ackCheck.checked = st.ack;
    statusChip.classList.toggle('is-confirmed', st.gateState === 'confirmed');
    if (st.gateState === 'confirmed') {
      statusChip.textContent = pack['gate.confirmed'];
    } else if (st.gateState === 'edited') {
      statusChip.textContent = pack['gate.edited'];
    } else {
      statusChip.textContent = pack['gate.pending'];
    }

    if (st.logKind === 'confirmed') {
      gateLog.textContent =
        lang === 'zh'
          ? `已记录合成原型复核（${f.code} · ${st.logStamp}，非专业签核）`
          : `Logged synthetic review (${f.code} · ${st.logStamp} · non-statutory)`;
    } else if (st.logKind === 'reset') {
      gateLog.textContent =
        lang === 'zh'
          ? '检测到备注变更：确认门控已重置，请重新勾选并复核。'
          : 'Rationale modified: confirmation gate reset; re-verification required.';
    } else {
      gateLog.textContent = '';
    }

    confirmBtn.disabled = !st.ack || st.gateState === 'confirmed';
  }

  function renderFinding() {
    const f = FINDINGS[activeFinding];
    const st = reviewStates[activeFinding];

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

    preDim.textContent = f.svgPreDim[lang];
    postDim.textContent = f.svgPostDim[lang];
    limitDim.textContent = f.svgLimitDim[lang];

    if (f.showCap && f.capLabel) {
      capGroup.style.display = '';
      capLabel.textContent = f.capLabel[lang];
    } else {
      capGroup.style.display = 'none';
    }

    calcPreLabel.textContent = f.preLabel[lang];
    calcPostLabel.textContent = f.postLabel[lang];
    calcLimitLabel.textContent = f.limitLabel[lang];
    calcDeltaLabel.textContent = f.deltaLabel[lang];
    calcPre.textContent = f.pre[lang];
    calcPost.textContent = f.post[lang];
    calcLimit.textContent = f.limit[lang];
    calcDelta.textContent = f.delta[lang];
    clauseExcerpt.textContent = f.excerpt[lang];

    // Preserve reviewer's edited note across language switches; only swap default note if untouched
    noteInput.value = st.customNote !== null ? st.customNote : f.defaultNote[lang];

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

    renderFinding();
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
      renderFinding();
    });
  }

  noteInput.addEventListener('input', () => {
    const st = reviewStates[activeFinding];
    st.customNote = noteInput.value;
    if (st.gateState === 'confirmed' || st.ack) {
      st.ack = false;
      st.gateState = 'edited';
      st.logKind = 'reset';
    } else {
      st.gateState = 'edited';
    }
    renderGateStatus();
  });

  ackCheck.addEventListener('change', () => {
    const st = reviewStates[activeFinding];
    st.ack = ackCheck.checked;
    renderGateStatus();
  });

  confirmBtn.addEventListener('click', () => {
    const st = reviewStates[activeFinding];
    if (!st.ack) return;
    st.gateState = 'confirmed';
    st.logKind = 'confirmed';
    st.logStamp = new Date().toISOString().slice(0, 19).replace('T', ' ') + ' UTC';
    renderGateStatus();
  });

  for (const btn of document.querySelectorAll('.lang-btn[data-lang]')) {
    btn.addEventListener('click', () => applyLang(btn.dataset.lang, true));
  }

  applyLang(lang, false);
})();
