(() => {
  const STORAGE_KEY = 'portfolio_lang';

  const TEXT = {
    en: {
      docLang: 'en',
      docTitle: 'Pelican on a Bicycle | Interactive Lab',
      backLab: '← Interactive Lab',
      backMain: 'Portfolio',
      title: 'Pelican on a Bicycle',
      honk: 'Flap & Honk',
      pedal: 'Pedal Boost',
      gear: (g) => `Gear ${g}`,
      cruiseOn: 'Cruise: On',
      cruiseOff: 'Cruise: Off',
      nextToy: 'Try Claw Machine →',
      hint: 'Tap or hold Pedal to speed up; tap Flap & Honk anytime.',
      honked: 'HONK! Pelican flapped along the waterfront viaduct.',
      bubble: 'HONK!',
    },
    zh: {
      docLang: 'zh-Hans',
      docTitle: '鹈鹕骑车 | 交互实验小馆',
      backLab: '← 交互实验小馆',
      backMain: '返回主站',
      title: '鹈鹕骑车',
      honk: '振翅鸣铃',
      pedal: '蹬车加速',
      gear: (g) => `${g} 挡齿比`,
      cruiseOn: '自动巡航：开',
      cruiseOff: '自动巡航：关',
      nextToy: '试试抓娃娃机 →',
      hint: '轻点或长按“蹬车加速”提速，随时可点“振翅鸣铃”。',
      honked: '嘎！鹈鹕正沿着海滨铁路高架振翅骑行。',
      bubble: '嘎！',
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

  const canvas = document.getElementById('pelican-canvas');
  const ctx = canvas.getContext('2d');
  const speedEl = document.getElementById('bike-speed');
  const distEl = document.getElementById('bike-dist');
  const msgEl = document.getElementById('bike-msg');
  const btnPedal = document.getElementById('btn-pedal');
  const btnHonk = document.getElementById('btn-honk');
  const btnGear = document.getElementById('btn-gear');
  const btnCruise = document.getElementById('btn-cruise');

  const W = 360;
  const H = 320;
  const ROAD_Y = 266;
  const GEAR_RATIOS = [0.75, 1.0, 1.4];

  let gearIdx = 1; // Gear 2
  let cruise = true;
  let holdingPedal = false;
  let speed = 15; // km/h
  let distance = 0; // meters
  let wheelAngle = 0;
  let crankAngle = 0;
  let scrollX = 0;
  let honkTimer = 0;
  let msgKey = 'hint';

  function updateHud() {
    const pack = TEXT[lang];
    speedEl.textContent = `${speed.toFixed(1)} km/h`;
    distEl.textContent = `${Math.floor(distance)} m`;
    btnGear.textContent = pack.gear(gearIdx + 1);
    btnCruise.textContent = cruise ? pack.cruiseOn : pack.cruiseOff;
    btnCruise.setAttribute('aria-pressed', String(cruise));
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

  function boostPedal() {
    speed = Math.min(38 * GEAR_RATIOS[gearIdx], speed + 6.5 * GEAR_RATIOS[gearIdx]);
    msgKey = 'hint';
  }

  function triggerHonk() {
    honkTimer = 0.85;
    msgKey = 'honked';
    updateHud();
  }

  btnPedal.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    holdingPedal = true;
    btnPedal.classList.add('is-down');
    boostPedal();
  });
  const releasePedal = () => {
    holdingPedal = false;
    btnPedal.classList.remove('is-down');
  };
  btnPedal.addEventListener('pointerup', releasePedal);
  btnPedal.addEventListener('pointerleave', releasePedal);
  btnPedal.addEventListener('pointercancel', releasePedal);

  btnHonk.addEventListener('click', triggerHonk);
  btnGear.addEventListener('click', () => {
    gearIdx = (gearIdx + 1) % 3;
    updateHud();
  });
  btnCruise.addEventListener('click', () => {
    cruise = !cruise;
    updateHud();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === ' ' || e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      if (document.activeElement === document.body || document.activeElement === canvas) {
        e.preventDefault();
        boostPedal();
      }
    } else if (e.key === 'h' || e.key === 'H') {
      triggerHonk();
    } else if (e.key === 'g' || e.key === 'G') {
      gearIdx = (gearIdx + 1) % 3;
      updateHud();
    }
  });

  for (const btn of document.querySelectorAll('.lang-btn[data-lang]')) {
    btn.addEventListener('click', () => applyLang(btn.dataset.lang, true));
  }

  function solveKnee(hipX, hipY, footX, footY, l1, l2) {
    const dx = footX - hipX;
    const dy = footY - hipY;
    const dist = Math.max(8, Math.min(l1 + l2 - 0.5, Math.hypot(dx, dy)));
    const baseAngle = Math.atan2(dy, dx);
    const cosA = (l1 * l1 + dist * dist - l2 * l2) / (2 * l1 * dist);
    const angleA = Math.acos(Math.max(-1, Math.min(1, cosA)));
    // Forward knee bend (to the right in screen coords)
    const kneeAngle = baseAngle - angleA;
    return {
      x: hipX + Math.cos(kneeAngle) * l1,
      y: hipY + Math.sin(kneeAngle) * l1,
    };
  }

  function drawWheel(cx, cy, r, angle) {
    ctx.save();
    ctx.translate(cx, cy);
    // Tire
    ctx.strokeStyle = '#132030';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();
    // Rim
    ctx.strokeStyle = '#6b8098';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, r - 3.5, 0, Math.PI * 2);
    ctx.stroke();
    // Spokes
    ctx.strokeStyle = '#9db0c5';
    ctx.lineWidth = 1;
    for (let i = 0; i < 8; i += 1) {
      const a = angle + (i * Math.PI) / 4;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * (r - 4), Math.sin(a) * (r - 4));
      ctx.stroke();
    }
    // Hub
    ctx.fillStyle = '#243b5a';
    ctx.beginPath();
    ctx.arc(0, 0, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawScene() {
    ctx.clearRect(0, 0, W, H);

    // Calm paper sky & blueprint horizon
    const sky = ctx.createLinearGradient(0, 0, 0, ROAD_Y);
    sky.addColorStop(0, '#eef3f9');
    sky.addColorStop(1, '#f9fafc');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, ROAD_Y);

    // Parallax distant hills & railway viaduct piers
    const viaductOffset = -(scrollX * 0.25) % 90;
    ctx.fillStyle = '#dce5f0';
    ctx.fillRect(0, 178, W, 8);
    for (let x = viaductOffset - 90; x < W + 90; x += 90) {
      ctx.fillRect(x, 186, 12, 80);
      ctx.beginPath();
      ctx.arc(x + 51, 206, 39, Math.PI, Math.PI * 2);
      ctx.strokeStyle = '#dce5f0';
      ctx.lineWidth = 4;
      ctx.stroke();
    }

    // Road deck & scrolling dashes
    ctx.fillStyle = '#e7edf5';
    ctx.fillRect(0, ROAD_Y, W, H - ROAD_Y);
    ctx.strokeStyle = '#b9c6d6';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, ROAD_Y);
    ctx.lineTo(W, ROAD_Y);
    ctx.stroke();

    const dashOffset = -(scrollX * 1.0) % 48;
    ctx.strokeStyle = '#8fa4ba';
    ctx.lineWidth = 2;
    for (let x = dashOffset - 48; x < W + 48; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, ROAD_Y + 22);
      ctx.lineTo(x + 22, ROAD_Y + 22);
      ctx.stroke();
    }

    // Bicycle geometry
    const rearX = 122;
    const frontX = 244;
    const wheelY = ROAD_Y - 36;
    const wheelR = 34;
    const bbX = 176;
    const bbY = wheelY + 2;
    const seatX = 152;
    const seatY = wheelY - 56;
    const headX = 220;
    const headY = wheelY - 58;

    // Ground shadow
    ctx.fillStyle = 'rgba(19, 32, 48, 0.1)';
    ctx.beginPath();
    ctx.ellipse(183, ROAD_Y + 3, 86, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Far leg (back pedal)
    const hipX = seatX + 2;
    const hipY = seatY - 12;
    const farFootX = bbX + Math.cos(crankAngle + Math.PI) * 18;
    const farFootY = bbY + Math.sin(crankAngle + Math.PI) * 18;
    const farKnee = solveKnee(hipX, hipY, farFootX, farFootY, 36, 36);
    ctx.strokeStyle = '#a05915';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(hipX, hipY);
    ctx.lineTo(farKnee.x, farKnee.y);
    ctx.lineTo(farFootX, farFootY);
    ctx.stroke();

    // Wheels
    drawWheel(rearX, wheelY, wheelR, wheelAngle);
    drawWheel(frontX, wheelY, wheelR, wheelAngle);

    // Classic slate-blue diamond frame
    ctx.strokeStyle = '#173454';
    ctx.lineWidth = 4;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(rearX, wheelY);
    ctx.lineTo(bbX, bbY);
    ctx.lineTo(headX, headY);
    ctx.lineTo(seatX, seatY);
    ctx.lineTo(rearX, wheelY);
    ctx.moveTo(seatX, seatY);
    ctx.lineTo(bbX, bbY);
    ctx.moveTo(frontX, wheelY);
    ctx.lineTo(headX, headY);
    ctx.stroke();

    // Saddle & drop handlebars
    ctx.strokeStyle = '#132030';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(seatX - 11, seatY - 6);
    ctx.lineTo(seatX + 12, seatY - 6);
    ctx.moveTo(headX, headY);
    ctx.lineTo(headX + 8, headY - 14);
    ctx.lineTo(headX + 24, headY - 14);
    ctx.arc(headX + 24, headY - 6, 8, -Math.PI / 2, Math.PI / 2);
    ctx.stroke();

    // Chainring
    ctx.strokeStyle = '#243b5a';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(bbX, bbY, 12, 0, Math.PI * 2);
    ctx.stroke();

    // Pelican body (bobbing subtly with cadence)
    const bob = Math.sin(crankAngle * 2) * 2.2;
    const flap = honkTimer > 0 ? Math.sin(honkTimer * 28) * 24 : Math.sin(crankAngle) * 3;
    const bodyX = seatX + 8;
    const bodyY = seatY - 30 + bob;

    // Tail feathers
    ctx.fillStyle = '#dde6f0';
    ctx.strokeStyle = '#243b5a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(bodyX - 28, bodyY - 2);
    ctx.lineTo(bodyX - 46, bodyY - 10);
    ctx.lineTo(bodyX - 42, bodyY + 6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Main white plumage torso
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#243b5a';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(bodyX, bodyY, 32, 20, -0.18, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Neck & head
    const headPX = bodyX + 28;
    const headPY = bodyY - 34;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(bodyX + 16, bodyY - 10);
    ctx.quadraticCurveTo(bodyX + 24, bodyY - 28, headPX - 4, headPY + 4);
    ctx.lineTo(headPX + 7, headPY + 8);
    ctx.quadraticCurveTo(bodyX + 34, bodyY - 14, bodyX + 26, bodyY + 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(headPX + 2, headPY, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Expressive eye
    ctx.fillStyle = '#132030';
    ctx.beginPath();
    ctx.arc(headPX + 6, headPY - 2, 2.5, 0, Math.PI * 2);
    ctx.fill();

    // Long pelican beak + elastic amber gular pouch
    const openMouth = honkTimer > 0 ? 5 : 0;
    ctx.fillStyle = '#d8852b';
    ctx.strokeStyle = '#8b4e10';
    ctx.lineWidth = 1.8;
    // Upper mandible
    ctx.beginPath();
    ctx.moveTo(headPX + 12, headPY - 4);
    ctx.lineTo(headPX + 54, headPY + 2 - openMouth * 0.4);
    ctx.lineTo(headPX + 12, headPY + 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Gular pouch
    ctx.fillStyle = '#f0b26a';
    ctx.beginPath();
    ctx.moveTo(headPX + 12, headPY + 4);
    ctx.lineTo(headPX + 50, headPY + 5 + openMouth);
    ctx.quadraticCurveTo(headPX + 30, headPY + 22 + openMouth, headPX + 10, headPY + 11);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Articulated wing reaching toward handlebars / flapping on honk
    ctx.fillStyle = '#edf3f9';
    ctx.strokeStyle = '#243b5a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(bodyX - 4, bodyY - 4);
    ctx.quadraticCurveTo(bodyX + 28, bodyY - 22 - flap, headX + 18, headY - 14 - flap * 0.8);
    ctx.quadraticCurveTo(bodyX + 24, bodyY + 8 - flap * 0.3, bodyX - 10, bodyY + 8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Near leg & crank arm
    const nearFootX = bbX + Math.cos(crankAngle) * 18;
    const nearFootY = bbY + Math.sin(crankAngle) * 18;
    const nearKnee = solveKnee(hipX, hipY + bob * 0.4, nearFootX, nearFootY, 36, 36);

    ctx.strokeStyle = '#243b5a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(bbX, bbY);
    ctx.lineTo(nearFootX, nearFootY);
    ctx.stroke();

    ctx.strokeStyle = '#b86b19';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(hipX, hipY + bob * 0.4);
    ctx.lineTo(nearKnee.x, nearKnee.y);
    ctx.lineTo(nearFootX, nearFootY);
    ctx.stroke();

    // Webbed foot on pedal
    ctx.fillStyle = '#b86b19';
    ctx.fillRect(nearFootX - 6, nearFootY - 2, 14, 5);

    // Honk speech bubble & acoustic ripple
    if (honkTimer > 0) {
      const alpha = Math.min(1, honkTimer * 2);
      ctx.save();
      ctx.globalAlpha = alpha;
      const bx = headPX + 60;
      const by = headPY - 26;
      ctx.fillStyle = '#173454';
      ctx.beginPath();
      ctx.roundRect(bx - 12, by - 14, 54, 24, 12);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 11px ui-monospace, Menlo, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(TEXT[lang].bubble, bx + 15, by + 2);
      ctx.restore();
    }
  }

  let lastTs = performance.now();
  let hudTick = 0;
  function frame(ts) {
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;

    const targetCruise = cruise ? 14 * GEAR_RATIOS[gearIdx] : 0;
    if (holdingPedal) {
      speed = Math.min(38 * GEAR_RATIOS[gearIdx], speed + 22 * dt);
    } else {
      speed += (targetCruise - speed) * Math.min(1, dt * 1.4);
    }
    if (speed < 0.05) speed = 0;

    const metersPerSec = speed / 3.6;
    distance += metersPerSec * dt;
    scrollX += metersPerSec * 22 * dt;
    wheelAngle += (metersPerSec * 22 * dt) / 34;
    crankAngle += (metersPerSec * 22 * dt) / (34 * GEAR_RATIOS[gearIdx]);

    if (honkTimer > 0) {
      honkTimer = Math.max(0, honkTimer - dt);
    }

    hudTick += dt;
    if (hudTick >= 0.12) {
      hudTick = 0;
      speedEl.textContent = `${speed.toFixed(1)} km/h`;
      distEl.textContent = `${Math.floor(distance)} m`;
    }

    drawScene();
    window.requestAnimationFrame(frame);
  }

  applyLang(lang, false);
  window.requestAnimationFrame(frame);
})();
