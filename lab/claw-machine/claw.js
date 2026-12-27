(() => {
  const STORAGE_KEY = 'portfolio_lang';

  const TEXT = {
    en: {
      docLang: 'en',
      docTitle: 'Transparent Claw Machine | Interactive Lab',
      backLab: '← Interactive Lab',
      backMain: 'Portfolio',
      title: 'Transparent Claw Machine',
      left: '◀ Left',
      right: 'Right ▶',
      drop: 'Drop Claw',
      refill: 'Refill capsules',
      nextToy: 'Try Pelican Bicycle →',
      chute: 'CHUTE',
      ariaNav: 'Lab navigation',
      ariaLang: 'Language switch',
      ariaCanvas: 'Transparent claw machine canvas — drag horizontally or use Left/Right arrows and Space to drop',
      ariaControls: 'One-handed claw controls',
      ariaLeft: 'Move claw left (hold or press Enter/Space)',
      ariaDrop: 'Drop claw to grab capsule',
      ariaRight: 'Move claw right (hold or press Enter/Space)',
      ariaRefill: 'Refill all 6 capsules',
      ready: 'Hold ◀ / ▶ to align, then tap Drop.',
      lowering: 'Lowering claw…',
      grabbed: 'Capsule gripped! Carrying to chute…',
      missed: 'Missed — adjust horizontally and try again.',
      scored: 'Capsule collected in chute!',
      allDone: 'All 6 capsules collected! Tap Refill to play again.',
      caughtLabel: (n, t) => `Caught: ${n}/${t}`,
      triesLabel: (n) => `Tries: ${n}`,
    },
    zh: {
      docLang: 'zh-Hans',
      docTitle: '透明抓娃娃机 | 交互实验小馆',
      backLab: '← 交互实验小馆',
      backMain: '返回主站',
      title: '透明抓娃娃机',
      left: '◀ 左移',
      right: '右移 ▶',
      drop: '下爪抓取',
      refill: '重新补货',
      nextToy: '试试鹈鹕骑车 →',
      chute: '落物口',
      ariaNav: '交互实验小馆导航',
      ariaLang: '语言切换',
      ariaCanvas: '透明抓娃娃机交互画布：可左右拖拽，或使用左右方向键移动并按空格键下爪',
      ariaControls: '单手操作按钮组',
      ariaLeft: '向左移动机械爪（长按或按回车/空格键）',
      ariaDrop: '下爪抓取胶囊',
      ariaRight: '向右移动机械爪（长按或按回车/空格键）',
      ariaRefill: '重新补满 6 枚胶囊',
      ready: '按住 ◀ / ▶ 移动天车，再点下爪抓取。',
      lowering: '机械爪下降中…',
      grabbed: '抓住了！正运回落物口…',
      missed: '差一点，微调位置再试一次。',
      scored: '成功落入取物口！',
      allDone: '6 枚胶囊已全部抓完！点击“重新补货”再来一局。',
      caughtLabel: (n, t) => `已抓：${n}/${t}`,
      triesLabel: (n) => `次数：${n}`,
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

  const canvas = document.getElementById('claw-canvas');
  const ctx = canvas.getContext('2d');
  const msgEl = document.getElementById('claw-msg');
  const caughtEl = document.getElementById('claw-caught');
  const triesEl = document.getElementById('claw-tries');
  const btnLeft = document.getElementById('btn-left');
  const btnRight = document.getElementById('btn-right');
  const btnDrop = document.getElementById('btn-drop');
  const btnRefill = document.getElementById('btn-refill');

  const W = 360;
  const H = 390;
  const RAIL_Y = 48;
  const MIN_X = 68;
  const MAX_X = 316;
  const CHUTE_X = 64;
  const FLOOR_Y = 344;
  const MAX_ROPE = 248;

  const PALETTE = [
    { top: '#243b5a', bottom: '#e8eef6', label: '01' },
    { top: '#b86b19', bottom: '#fdf3e7', label: '02' },
    { top: '#2e6f73', bottom: '#e6f4f4', label: '03' },
    { top: '#3c5a82', bottom: '#edf2f8', label: '04' },
    { top: '#9c5221', bottom: '#f9efe6', label: '05' },
    { top: '#173454', bottom: '#e4edf7', label: '06' },
  ];

  let prizes = [];
  let state = 'idle'; // idle | lowering | closing | raising | returning | releasing
  let clawX = 196;
  let ropeLen = 28;
  let jawAngle = 0.55; // radians open
  let moveDir = 0;
  let heldPrize = null;
  let caughtCount = 0;
  let triesCount = 0;
  let msgKey = 'ready';
  let stateTimer = 0;

  function initPrizes() {
    const spots = [
      { x: 138, y: FLOOR_Y - 19 },
      { x: 184, y: FLOOR_Y - 19 },
      { x: 230, y: FLOOR_Y - 19 },
      { x: 278, y: FLOOR_Y - 19 },
      { x: 162, y: FLOOR_Y - 52 },
      { x: 254, y: FLOOR_Y - 52 },
    ];
    prizes = spots.map((pos, idx) => ({
      id: idx,
      x: pos.x,
      y: pos.y,
      r: 19,
      vx: 0,
      vy: 0,
      collected: false,
      fallingToChute: false,
      style: PALETTE[idx % PALETTE.length],
    }));
    heldPrize = null;
    caughtCount = 0;
    triesCount = 0;
    state = 'idle';
    clawX = 196;
    ropeLen = 28;
    jawAngle = 0.55;
    setMsg('ready');
    updateHud();
  }

  function setMsg(key) {
    msgKey = key;
    if (msgEl) msgEl.textContent = TEXT[lang][key] || '';
  }

  function updateHud() {
    const pack = TEXT[lang];
    caughtEl.textContent = pack.caughtLabel(caughtCount, prizes.length);
    triesEl.textContent = pack.triesLabel(triesCount);
    msgEl.textContent = pack[msgKey] || '';
  }

  function applyLang(nextLang, persist = false) {
    lang = normLang(nextLang) || 'en';
    const pack = TEXT[lang];
    document.documentElement.lang = pack.docLang;
    document.title = pack.docTitle;
    for (const el of document.querySelectorAll('[data-t]')) {
      const k = el.dataset.t;
      if (k in pack && typeof pack[k] === 'string') el.textContent = pack[k];
    }
    for (const el of document.querySelectorAll('[data-t-aria]')) {
      const k = el.dataset.tAria;
      if (k in pack && typeof pack[k] === 'string') el.setAttribute('aria-label', pack[k]);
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
    updateHud();
  }

  function triggerDrop() {
    if (state !== 'idle') return;
    if (caughtCount >= prizes.length) {
      initPrizes();
      return;
    }
    triesCount += 1;
    state = 'lowering';
    heldPrize = null;
    setMsg('lowering');
    updateHud();
  }

  function bindHoldButton(btn, dir) {
    let btnPointerId = null;
    const startPointer = (e) => {
      e.preventDefault();
      btnPointerId = e.pointerId;
      try {
        btn.setPointerCapture(e.pointerId);
      } catch {
        // Ignore browsers without pointer capture support
      }
      moveDir = dir;
      btn.classList.add('is-down');
    };
    const stop = () => {
      if (btnPointerId !== null) {
        try {
          if (btn.hasPointerCapture(btnPointerId)) btn.releasePointerCapture(btnPointerId);
        } catch {
          // Ignore release errors
        }
        btnPointerId = null;
      }
      if (moveDir === dir) moveDir = 0;
      btn.classList.remove('is-down');
    };
    btn.addEventListener('pointerdown', startPointer);
    btn.addEventListener('pointerup', stop);
    btn.addEventListener('pointerleave', stop);
    btn.addEventListener('pointercancel', stop);
    btn.addEventListener('keydown', (e) => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        moveDir = dir;
        btn.classList.add('is-down');
      }
    });
    btn.addEventListener('keyup', (e) => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        stop();
      }
    });
    btn.addEventListener('blur', stop);
  }

  bindHoldButton(btnLeft, -1);
  bindHoldButton(btnRight, 1);

  btnDrop.addEventListener('click', triggerDrop);
  btnRefill.addEventListener('click', initPrizes);

  // Also allow tapping/dragging horizontally inside the glass cabinet on touch or mouse
  let draggingCanvas = false;
  let canvasPointerId = null;

  function updateClawFromClientX(clientX) {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width) return;
    const x = ((clientX - rect.left) / rect.width) * W;
    clawX = Math.max(MIN_X, Math.min(MAX_X, x));
  }

  function stopCanvasDrag() {
    if (canvasPointerId !== null) {
      try {
        if (canvas.hasPointerCapture(canvasPointerId)) {
          canvas.releasePointerCapture(canvasPointerId);
        }
      } catch {
        // Ignore release errors
      }
      canvasPointerId = null;
    }
    draggingCanvas = false;
  }

  canvas.addEventListener('pointerdown', (e) => {
    if (state !== 'idle') return;
    draggingCanvas = true;
    canvasPointerId = e.pointerId;
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch {
      // Ignore browsers without pointer capture support
    }
    updateClawFromClientX(e.clientX);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!draggingCanvas || state !== 'idle') return;
    if (canvasPointerId !== null && e.pointerId !== canvasPointerId) return;
    updateClawFromClientX(e.clientX);
  });
  canvas.addEventListener('pointerup', stopCanvasDrag);
  canvas.addEventListener('pointercancel', stopCanvasDrag);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      moveDir = -1;
      btnLeft.classList.add('is-down');
    } else if (e.key === 'ArrowRight') {
      moveDir = 1;
      btnRight.classList.add('is-down');
    } else if (e.key === ' ' || e.key === 'Enter') {
      if (document.activeElement === document.body || document.activeElement === canvas) {
        e.preventDefault();
        triggerDrop();
      }
    } else if (e.key === 'r' || e.key === 'R') {
      initPrizes();
    }
  });
  window.addEventListener('keyup', (e) => {
    if (e.key === 'ArrowLeft') {
      if (moveDir === -1) moveDir = 0;
      btnLeft.classList.remove('is-down');
    } else if (e.key === 'ArrowRight') {
      if (moveDir === 1) moveDir = 0;
      btnRight.classList.remove('is-down');
    }
  });

  for (const btn of document.querySelectorAll('.lang-btn[data-lang]')) {
    btn.addEventListener('click', () => applyLang(btn.dataset.lang, true));
  }

  function clawTipY() {
    return RAIL_Y + 12 + ropeLen + 26;
  }

  function update(dt) {
    if (state === 'idle') {
      clawX = Math.max(MIN_X, Math.min(MAX_X, clawX + moveDir * 155 * dt));
      jawAngle += (0.58 - jawAngle) * Math.min(1, dt * 10);
    } else if (state === 'lowering') {
      ropeLen += 165 * dt;
      jawAngle += (0.68 - jawAngle) * Math.min(1, dt * 8);
      const tipY = clawTipY();
      let hit = null;
      for (const p of prizes) {
        if (p.collected || p.fallingToChute) continue;
        const dx = Math.abs(p.x - clawX);
        const dy = p.y - tipY;
        if (dx < p.r + 7 && dy <= p.r + 2 && dy >= -14) {
          hit = p;
          break;
        }
      }
      if (hit || ropeLen >= MAX_ROPE) {
        state = 'closing';
        stateTimer = 0.24;
        if (hit && Math.abs(hit.x - clawX) <= 18) {
          heldPrize = hit;
          setMsg('grabbed');
        }
      }
    } else if (state === 'closing') {
      jawAngle += (0.16 - jawAngle) * Math.min(1, dt * 16);
      stateTimer -= dt;
      if (stateTimer <= 0) {
        state = 'raising';
      }
    } else if (state === 'raising') {
      ropeLen = Math.max(28, ropeLen - 145 * dt);
      if (heldPrize) {
        heldPrize.x += (clawX - heldPrize.x) * Math.min(1, dt * 14);
        heldPrize.y = clawTipY() + 2;
      }
      if (ropeLen <= 28.5) {
        ropeLen = 28;
        if (heldPrize) {
          state = 'returning';
        } else {
          state = 'idle';
          setMsg('missed');
        }
      }
    } else if (state === 'returning') {
      const dx = CHUTE_X - clawX;
      const step = 150 * dt;
      if (Math.abs(dx) <= step) {
        clawX = CHUTE_X;
        state = 'releasing';
        stateTimer = 0.28;
      } else {
        clawX += Math.sign(dx) * step;
      }
      if (heldPrize) {
        heldPrize.x = clawX;
        heldPrize.y = clawTipY() + 2;
      }
    } else if (state === 'releasing') {
      jawAngle += (0.65 - jawAngle) * Math.min(1, dt * 14);
      if (heldPrize) {
        heldPrize.fallingToChute = true;
        heldPrize.vy = 20;
        heldPrize = null;
      }
      stateTimer -= dt;
      if (stateTimer <= 0) {
        state = 'idle';
      }
    }

    // Animate falling prizes into the chute
    for (const p of prizes) {
      if (p.fallingToChute && !p.collected) {
        p.vy += 640 * dt;
        p.y += p.vy * dt;
        if (p.y > FLOOR_Y + 34) {
          p.collected = true;
          p.fallingToChute = false;
          caughtCount += 1;
          setMsg(caughtCount >= prizes.length ? 'allDone' : 'scored');
          updateHud();
        }
      }
    }
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    // Subtle transparent acrylic blueprint cabinet backdrop
    ctx.fillStyle = '#f5f8fc';
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = 'rgba(23, 52, 84, 0.08)';
    ctx.lineWidth = 1;
    for (let x = 20; x < W; x += 24) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 20; y < H; y += 24) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    // Acrylic cabinet frame
    ctx.fillStyle = 'rgba(255, 255, 255, 0.52)';
    ctx.strokeStyle = '#9db0c5';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(18, 18, W - 36, H - 36, 10);
    ctx.fill();
    ctx.stroke();

    // Inner clear cabinet floor & chute divider
    ctx.fillStyle = '#e7edf5';
    ctx.fillRect(20, FLOOR_Y, W - 40, 26);

    // Chute box on left
    ctx.fillStyle = 'rgba(23, 52, 84, 0.1)';
    ctx.fillRect(26, 252, 76, FLOOR_Y - 252);
    ctx.strokeStyle = '#243b5a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(102, 252);
    ctx.lineTo(102, FLOOR_Y);
    ctx.stroke();

    ctx.fillStyle = '#4c5d70';
    ctx.font =
      lang === 'zh'
        ? '600 11px "PingFang SC", "Noto Sans SC", system-ui, sans-serif'
        : '600 10px ui-monospace, Menlo, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(TEXT[lang].chute, 64, 332);

    // Gantry top rail
    ctx.fillStyle = '#243b5a';
    ctx.fillRect(30, RAIL_Y - 4, W - 60, 6);

    // Trolley carriage
    ctx.fillStyle = '#173454';
    ctx.beginPath();
    ctx.roundRect(clawX - 18, RAIL_Y - 10, 36, 18, 4);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(clawX - 6, RAIL_Y - 4, 12, 5);

    // Steel cable
    ctx.strokeStyle = '#4c5d70';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(clawX, RAIL_Y + 8);
    ctx.lineTo(clawX, RAIL_Y + 12 + ropeLen);
    ctx.stroke();

    // Claw hub & two-prong articulated jaws
    const hubY = RAIL_Y + 12 + ropeLen;
    ctx.fillStyle = '#243b5a';
    ctx.beginPath();
    ctx.arc(clawX, hubY, 7, 0, Math.PI * 2);
    ctx.fill();

    const drawProng = (side) => {
      const upperAngle = Math.PI / 2 - side * jawAngle;
      const elbowX = clawX + Math.cos(upperAngle) * 20;
      const elbowY = hubY + Math.sin(upperAngle) * 20;
      const tipX = elbowX - side * 10;
      const tipY = elbowY + 15;
      ctx.strokeStyle = '#173454';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(clawX, hubY);
      ctx.lineTo(elbowX, elbowY);
      ctx.lineTo(tipX, tipY);
      ctx.stroke();
    };
    drawProng(-1);
    drawProng(1);

    // Capsule prizes
    for (const p of prizes) {
      if (p.collected) continue;
      ctx.save();
      ctx.translate(p.x, p.y);
      // Lower translucent half
      ctx.fillStyle = p.style.bottom;
      ctx.beginPath();
      ctx.arc(0, 0, p.r, 0, Math.PI * 2);
      ctx.fill();
      // Upper colored dome
      ctx.fillStyle = p.style.top;
      ctx.beginPath();
      ctx.arc(0, 0, p.r, Math.PI, Math.PI * 2);
      ctx.closePath();
      ctx.fill();
      // Rim & specular highlight
      ctx.strokeStyle = 'rgba(19, 32, 48, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, 0, p.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-p.r, 0);
      ctx.lineTo(p.r, 0);
      ctx.stroke();
      // Specular arc
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(-5, -5, p.r * 0.45, Math.PI * 1.1, Math.PI * 1.6);
      ctx.stroke();
      // Label
      ctx.fillStyle = '#132030';
      ctx.font = '700 10px ui-monospace, Menlo, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(p.style.label, 0, 12);
      ctx.restore();
    }

    // Transparent acrylic glass front sheen
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(19, 19, W - 38, H - 38, 9);
    ctx.clip();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.beginPath();
    ctx.moveTo(28, 18);
    ctx.lineTo(106, 18);
    ctx.lineTo(36, 220);
    ctx.lineTo(18, 220);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  let lastTs = performance.now();
  function frame(ts) {
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    update(dt);
    draw();
    window.requestAnimationFrame(frame);
  }

  initPrizes();
  applyLang(lang, false);
  window.requestAnimationFrame(frame);
})();
