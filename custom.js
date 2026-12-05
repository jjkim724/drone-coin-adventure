// 드론 코인 대모험 — 나만의 드론 (직접 그리고 색칠하기)
// 디자인 공간은 240 x 160, 드론은 오른쪽을 바라봐요. 게임에서는 0.36배 크기로 그려져요.
const CUSTOM = (() => {
  'use strict';
  const KEY = 'droneCoin.custom';   // 이 기기에 저장되는 나만의 드론 목록
  const MAX = 35;                   // 최대 등록 개수
  const DW = 240, DH = 160, SC = 0.36;
  const ROTORS = [[40, 22], [200, 22]]; // 프로펠러 위치 (디자인 좌표)
  const OUTLINE = '#37474f';
  const PALETTE = ['#ff5252', '#ff9800', '#ffeb3b', '#8bc34a', '#4caf50', '#00bcd4', '#2196f3', '#3f51b5',
    '#9c27b0', '#e91e63', '#f8bbd0', '#795548', '#ffffff', '#9e9e9e', '#37474f', '#000000'];

  // ---------- 저장 ----------
  let list = [];
  try { const a = JSON.parse(localStorage.getItem(KEY) || '[]'); if (Array.isArray(a)) list = a; } catch (e) { list = []; }
  function persist() { try { localStorage.setItem(KEY, JSON.stringify(list)); return true; } catch (e) { return false; } }
  const get = (id) => list.find((d) => d.id === id);

  // ---------- 그리기 ----------
  function rr(g, x, y, w, h, r) {
    r = Math.max(0, Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2));
    g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
  }
  function shapePath(g, s) {
    const { x, y, w, h } = s;
    g.beginPath();
    switch (s.t) {
      case 'rect': g.rect(x, y, w, h); break;
      case 'rrect': rr(g, x, y, w, h, Math.min(w, h) * 0.3); break;
      case 'ellipse': g.ellipse(x + w / 2, y + h / 2, Math.max(0.5, w / 2), Math.max(0.5, h / 2), 0, 0, Math.PI * 2); break;
      case 'tri': g.moveTo(x + w / 2, y); g.lineTo(x + w, y + h); g.lineTo(x, y + h); g.closePath(); break;
      case 'star':
        for (let i = 0; i < 10; i++) {
          const a = -Math.PI / 2 + (i * Math.PI) / 5, k = i % 2 ? 0.45 : 1;
          g.lineTo(x + w / 2 + Math.cos(a) * (w / 2) * k, y + h / 2 + Math.sin(a) * (h / 2) * k);
        }
        g.closePath(); break;
      case 'heart':
        g.moveTo(x + w / 2, y + h); g.bezierCurveTo(x - w * 0.1, y + h * 0.55, x + w * 0.1, y - h * 0.15, x + w / 2, y + h * 0.28);
        g.bezierCurveTo(x + w * 0.9, y - h * 0.15, x + w * 1.1, y + h * 0.55, x + w / 2, y + h); g.closePath(); break;
      default: // line, path
        (s.pts || []).forEach(([px, py], i) => (i ? g.lineTo(px, py) : g.moveTo(px, py)));
    }
  }
  const isStroke = (s) => s.t === 'line' || s.t === 'path' || s.t === 'erase';
  function drawShape(g, s) {
    shapePath(g, s);
    g.lineJoin = 'round'; g.lineCap = 'round';
    if (s.t === 'erase') { // 지우개: 지나간 곳의 그림을 투명하게
      g.save(); g.globalCompositeOperation = 'destination-out'; g.strokeStyle = '#000'; g.lineWidth = s.lw; g.stroke(); g.restore();
      return;
    }
    if (s.fill && !isStroke(s)) { g.fillStyle = s.fill; g.fill(); }
    if (s.stroke) { g.strokeStyle = s.stroke; g.lineWidth = s.lw || 2.5; g.stroke(); }
  }
  function drawDesign(g, shapes) { (shapes || []).forEach((s) => drawShape(g, s)); }

  const cache = new Map();
  function sprite(d) {
    const key = `${d.id}:${d.v}`;
    if (cache.has(key)) return cache.get(key);
    const c = document.createElement('canvas'); c.width = DW * 2; c.height = DH * 2;
    const g = c.getContext('2d'); g.scale(2, 2); drawDesign(g, d.shapes);
    cache.set(key, c);
    return c;
  }
  function rotor(g, x, y, half, rot) {
    const s = Math.abs(Math.cos(rot));
    g.fillStyle = '#37474f'; g.fillRect(x - 3, y, 6, 5);
    g.fillStyle = 'rgba(200, 230, 255, 0.45)'; g.beginPath(); g.ellipse(x, y, half, 4, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#546e7a'; g.beginPath(); g.ellipse(x, y, half * s + 2, 2.5, 0, 0, Math.PI * 2); g.fill();
  }
  // 게임 화면에 그리기 (x, y = 드론 가운데)
  function draw(g, d, x, y, ang, rot) {
    g.save(); g.translate(x, y); g.rotate(ang);
    g.drawImage(sprite(d), -DW * SC / 2, -DH * SC / 2, DW * SC, DH * SC);
    if (d.rotors) ROTORS.forEach(([rx, ry], i) => rotor(g, (rx - DW / 2) * SC, (ry - DH / 2) * SC, 19, rot + i));
    g.restore();
  }
  const skinCache = new Map();
  function toSkin(d) {
    const key = `${d.id}:${d.v}`;
    if (!skinCache.has(key)) {
      skinCache.set(key, {
        id: d.id, name: d.name, custom: true, design: d,
        ability: DRONES.abilities[d.ability] || DRONES.abilities.bubble,
      });
    }
    return skinCache.get(key);
  }

  // ---------- 처음 시작용 스케치 (색칠하기 그림처럼 하얀 바탕 + 테두리) ----------
  const S = (t, x, y, w, h, fill = '#ffffff', extra = {}) => Object.assign({ t, x, y, w, h, fill, stroke: OUTLINE, lw: 2.5 }, extra);
  const L = (pts, lw = 3, stroke = OUTLINE) => Object.assign({ t: pts.length > 2 ? 'path' : 'line', pts, stroke, lw, fill: null }, bboxOf(pts));
  function bboxOf(pts) {
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    const x = Math.min(...xs), y = Math.min(...ys);
    return { x, y, w: Math.max(...xs) - x, h: Math.max(...ys) - y };
  }
  const TEMPLATES = {
    drone: { name: '기본 드론', make: () => [
      L([[84, 66], [42, 28]], 7), L([[156, 66], [198, 28]], 7),
      L([[92, 108], [84, 128]], 4), L([[148, 108], [156, 128]], 4), L([[66, 130], [104, 130]], 4), L([[136, 130], [174, 130]], 4),
      S('rrect', 64, 56, 112, 54),
      S('rrect', 122, 64, 44, 32),
      S('ellipse', 128, 70, 14, 16), S('ellipse', 146, 70, 14, 16),
      S('ellipse', 134, 76, 7, 8, OUTLINE), S('ellipse', 152, 76, 7, 8, OUTLINE),
    ] },
    cat: { name: '고양이', make: () => [
      L([[84, 70], [42, 28]], 7), L([[156, 70], [198, 28]], 7),
      L([[64, 100], [40, 96], [30, 80], [36, 66]], 6),
      S('tri', 76, 26, 32, 40), S('tri', 132, 26, 32, 40),
      S('ellipse', 60, 50, 120, 76),
      S('ellipse', 104, 70, 16, 18), S('ellipse', 134, 70, 16, 18),
      S('ellipse', 110, 76, 7, 9, OUTLINE), S('ellipse', 140, 76, 7, 9, OUTLINE),
      S('heart', 122, 94, 12, 10),
      L([[150, 98], [178, 92]], 2), L([[150, 104], [178, 106]], 2),
    ] },
    car: { name: '자동차', make: () => [
      L([[96, 54], [96, 26]], 5), L([[150, 54], [150, 26]], 5), L([[42, 26], [96, 26]], 4), L([[150, 26], [200, 26]], 4),
      S('rrect', 80, 52, 86, 40),
      S('rrect', 36, 84, 172, 40),
      S('rrect', 92, 60, 30, 26), S('rrect', 128, 60, 30, 26),
      S('ellipse', 56, 108, 36, 36), S('ellipse', 154, 108, 36, 36),
      S('ellipse', 194, 94, 12, 12),
    ] },
    fish: { name: '물고기', make: () => [
      S('tri', 20, 50, 48, 64),
      S('ellipse', 52, 46, 144, 76),
      S('tri', 104, 22, 40, 34),
      S('ellipse', 150, 66, 18, 20), S('ellipse', 157, 73, 8, 9, OUTLINE),
      L([[180, 96], [192, 92]], 3),
    ] },
    blank: { name: '빈 종이', make: () => [] },
  };

  // ---------- 편집기 ----------
  // root: 편집기를 넣을 요소, opts: { design (편집할 드론 또는 null), abilities: [[key, ab]], onSave(d), onCancel() }
  function openEditor(root, opts) {
    const editing = opts.design;
    let shapes = editing ? JSON.parse(JSON.stringify(editing.shapes)) : TEMPLATES.drone.make();
    let sel = -1, tool = 'select', color = '#ffeb3b', lw = 4, hover = null;
    const history = [];
    const snap = () => { history.push(JSON.stringify(shapes)); if (history.length > 40) history.shift(); };

    const TOOLS = [['select', '✋', '고르기'], ['fill', '🎨', '칠하기'], ['outline', '🖍️', '테두리'], ['pen', '✏️', '펜'], ['eraser', '🧽', '지우개'],
      ['line', '／', '선'], ['rect', '■', '네모'], ['rrect', '▢', '둥근네모'], ['ellipse', '●', '동그라미'], ['tri', '▲', '세모'], ['star', '★', '별'], ['heart', '♥', '하트']];
    const HINTS = {
      select: '✋ 도형을 눌러 고르고 끌어서 옮겨요 · 오른쪽 아래 □를 끌면 크기 조절 · 고른 뒤 색을 누르면 그 색으로 칠해져요',
      fill: '🎨 색을 고르고 도형 안을 누르면 도형 전체가 그 색으로 칠해져요 (선을 누르면 선 색이 바뀌어요)',
      outline: '🖍️ 색을 고르고 도형을 누르면 테두리 색이 바뀌어요 (✕ = 테두리 없애기)',
      pen: '✏️ 끌어서 자유롭게 그려요 (고른 색 · 굵기)', eraser: '🧽 문지르면 지나간 곳이 지워져요 · 굵기로 지우개 크기 조절',
      line: '／ 끌어서 곧은 선을 그려요', shape: '끌어서 도형을 그려요 (콕 누르면 기본 크기) · 안쪽은 고른 색으로 칠해져요',
    };
    const abilityOpts = opts.abilities.map(([k, ab]) => `<option value="${k}">${ab.icon} ${ab.name}</option>`).join('');
    root.innerHTML = `
      <div class="ed">
        <div class="edBar">
          ${TOOLS.map(([k, ic, lb]) => `<button class="edTool" data-tool="${k}" title="${lb}"><b>${ic}</b><span>${lb}</span></button>`).join('')}
          <span class="edSep"></span>
          <button class="edAct" data-act="undo" title="되돌리기"><b>↶</b><span>되돌리기</span></button>
          <button class="edAct" data-act="dup" title="복사"><b>⧉</b><span>복사</span></button>
          <button class="edAct" data-act="front" title="맨 앞으로"><b>⬆</b><span>앞으로</span></button>
          <button class="edAct" data-act="back" title="맨 뒤로"><b>⬇</b><span>뒤로</span></button>
          <button class="edAct" data-act="del" title="고른 도형 지우기"><b>🗑</b><span>삭제</span></button>
        </div>
        <div class="edMain">
          <div class="edCanvasWrap"><canvas class="edCanvas" width="720" height="480"></canvas>
            <div class="edHint"></div></div>
          <div class="edSide">
            <div class="edRow">지금 색 <span class="edCur"></span></div>
            <div class="edPal">${PALETTE.map((c) => `<button class="sw" data-c="${c}" style="background:${c}"></button>`).join('')}<button class="sw none" data-c="" title="없음">✕</button></div>
            <label class="edRow">굵기 <input type="range" class="edLw" min="1" max="14" value="4"></label>
            <div class="edRow edTpl">스케치: ${Object.entries(TEMPLATES).map(([k, t]) => `<button data-tpl="${k}">${t.name}</button>`).join('')}</div>
            <label class="edRow">이름 <input class="edName" maxlength="10" placeholder="나만의 드론"></label>
            <label class="edRow">특수 기능 <select class="edAb">${abilityOpts}</select></label>
            <label class="edRow"><input type="checkbox" class="edRot" checked> 프로펠러 달기</label>
            <div class="edPrevWrap"><canvas class="edPrev" width="360" height="160"></canvas><small>게임 속 크기</small></div>
          </div>
        </div>
      </div>`;
    const cv = root.querySelector('.edCanvas'), g = cv.getContext('2d');
    const pv = root.querySelector('.edPrev'), pg = pv.getContext('2d');
    const nameIn = root.querySelector('.edName'), abSel = root.querySelector('.edAb'), rotIn = root.querySelector('.edRot'), lwIn = root.querySelector('.edLw');
    const hintEl = root.querySelector('.edHint'), curEl = root.querySelector('.edCur');
    nameIn.value = editing ? editing.name : '';
    abSel.value = editing ? editing.ability : 'bubble';
    rotIn.checked = editing ? !!editing.rotors : true;
    // 그림은 따로 그린 뒤 배경 위에 얹음 (지우개가 배경 모눈까지 지우지 않도록)
    const layer = document.createElement('canvas'); layer.width = 720; layer.height = 480;
    const lg = layer.getContext('2d');
    const probe = document.createElement('canvas').getContext('2d'); // 눌린 곳이 도형 안인지 검사
    const eraserW = () => Math.max(6, lw * 2.5);

    function showCur() {
      curEl.style.background = color || '#fff'; curEl.textContent = color ? '' : '✕';
      hintEl.textContent = HINTS[tool] || HINTS.shape;
    }
    function render() {
      g.setTransform(3, 0, 0, 3, 0, 0);
      g.fillStyle = '#ffffff'; g.fillRect(0, 0, DW, DH);
      g.strokeStyle = '#eef2f6'; g.lineWidth = 0.5;
      for (let x = 0; x <= DW; x += 10) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, DH); g.stroke(); }
      for (let y = 0; y <= DH; y += 10) { g.beginPath(); g.moveTo(0, y); g.lineTo(DW, y); g.stroke(); }
      g.strokeStyle = '#cfd8dc'; g.setLineDash([3, 3]);
      g.beginPath(); g.moveTo(DW / 2, 0); g.lineTo(DW / 2, DH); g.moveTo(0, DH / 2); g.lineTo(DW, DH / 2); g.stroke();
      if (rotIn.checked) ROTORS.forEach(([x, y]) => { g.strokeStyle = '#90caf9'; g.beginPath(); g.ellipse(x, y, 52, 10, 0, 0, Math.PI * 2); g.stroke(); });
      g.setLineDash([]);
      lg.setTransform(1, 0, 0, 1, 0, 0); lg.clearRect(0, 0, 720, 480); lg.setTransform(3, 0, 0, 3, 0, 0);
      drawDesign(lg, shapes);
      g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(layer, 0, 0); g.setTransform(3, 0, 0, 3, 0, 0);
      if (sel >= 0 && shapes[sel]) {
        const s = shapes[sel];
        g.strokeStyle = '#ff6d00'; g.lineWidth = 1; g.setLineDash([4, 3]); g.strokeRect(s.x - 3, s.y - 3, s.w + 6, s.h + 6); g.setLineDash([]);
        g.fillStyle = '#ffffff'; g.strokeStyle = '#ff6d00'; g.lineWidth = 1.5; g.fillRect(s.x + s.w - 1, s.y + s.h - 1, 8, 8); g.strokeRect(s.x + s.w - 1, s.y + s.h - 1, 8, 8);
      }
      if (hover && tool === 'eraser') {
        g.strokeStyle = '#e53935'; g.lineWidth = 1; g.setLineDash([2, 2]);
        g.beginPath(); g.arc(hover[0], hover[1], eraserW() / 2, 0, Math.PI * 2); g.stroke(); g.setLineDash([]);
      }
      // 미리보기 (게임 속 크기 x2)
      pg.setTransform(1, 0, 0, 1, 0, 0); pg.clearRect(0, 0, pv.width, pv.height);
      pg.fillStyle = '#e3f2fd'; pg.fillRect(0, 0, pv.width, pv.height);
      pg.setTransform(2, 0, 0, 2, 0, 0);
      const tmp = { id: '_prev', v: Math.random(), shapes, rotors: rotIn.checked };
      draw(pg, tmp, 90, 42, 0, 0.6);
      cache.forEach((_, k) => { if (k.startsWith('_prev')) cache.delete(k); });
    }

    const toD = (e) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * DW, (e.clientY - r.top) / r.height * DH]; };
    // 눌린 곳에 있는 맨 위 도형 (모양 그대로 검사)
    function hit(px, py) {
      for (let i = shapes.length - 1; i >= 0; i--) {
        const s = shapes[i];
        if (s.t === 'erase') continue;
        shapePath(probe, s);
        if (isStroke(s)) { probe.lineWidth = Math.max(8, (s.lw || 3) + 4); probe.lineCap = 'round'; probe.lineJoin = 'round'; if (probe.isPointInStroke(px, py)) return i; }
        else if (probe.isPointInPath(px, py) || (s.stroke && (probe.lineWidth = (s.lw || 2.5) + 3, probe.isPointInStroke(px, py)))) return i;
      }
      return -1;
    }
    function moveShape(s, dx, dy) { s.x += dx; s.y += dy; if (s.pts) s.pts.forEach((p) => { p[0] += dx; p[1] += dy; }); }
    function resizeShape(s, nw, nh) {
      nw = Math.max(4, nw); nh = Math.max(4, nh);
      if (s.pts) { const kx = s.w ? nw / s.w : 1, ky = s.h ? nh / s.h : 1; s.pts.forEach((p) => { p[0] = s.x + (p[0] - s.x) * kx; p[1] = s.y + (p[1] - s.y) * ky; }); }
      s.w = nw; s.h = nh;
    }
    let drag = null;
    cv.addEventListener('pointerdown', (e) => {
      e.preventDefault(); cv.setPointerCapture(e.pointerId);
      const [x, y] = toD(e);
      if (tool === 'select') {
        const s = shapes[sel];
        if (s && Math.abs(x - (s.x + s.w + 3)) < 8 && Math.abs(y - (s.y + s.h + 3)) < 8) { snap(); drag = { kind: 'resize', x, y, w: s.w, h: s.h }; return; }
        sel = hit(x, y);
        if (sel >= 0) { snap(); drag = { kind: 'move', x, y }; }
        render(); return;
      }
      if (tool === 'fill' || tool === 'outline') {
        const i = hit(x, y);
        if (i >= 0) {
          const s = shapes[i]; snap();
          if (isStroke(s)) { if (color) s.stroke = color; }          // 선은 선 색을 바꿈
          else if (tool === 'fill') s.fill = color;                   // 도형 안 전체를 한 번에 칠하기
          else s.stroke = color;                                      // 테두리 색 (✕면 테두리 없음)
        }
        sel = -1; render(); return;
      }
      snap();
      if (tool === 'pen') shapes.push({ t: 'path', pts: [[x, y]], stroke: color || OUTLINE, lw, fill: null, x, y, w: 0, h: 0 });
      else if (tool === 'eraser') shapes.push({ t: 'erase', pts: [[x, y], [x + 0.1, y + 0.1]], lw: eraserW(), fill: null, x, y, w: 0, h: 0 });
      else if (tool === 'line') shapes.push({ t: 'line', pts: [[x, y], [x, y]], stroke: color || OUTLINE, lw, fill: null, x, y, w: 0, h: 0 });
      else shapes.push({ t: tool, x, y, w: 0, h: 0, fill: color, stroke: OUTLINE, lw: Math.min(lw, 4) });
      sel = tool === 'eraser' ? -1 : shapes.length - 1;
      drag = { kind: 'draw', x0: x, y0: y, idx: shapes.length - 1 };
      render();
    });
    cv.addEventListener('pointermove', (e) => {
      const [x, y] = toD(e);
      if (!drag) { if (tool === 'eraser') { hover = [x, y]; render(); } return; }
      hover = [x, y];
      const s = shapes[drag.kind === 'draw' ? drag.idx : sel];
      if (!s) return;
      if (drag.kind === 'move') { moveShape(s, x - drag.x, y - drag.y); drag.x = x; drag.y = y; }
      else if (drag.kind === 'resize') resizeShape(s, drag.w + (x - drag.x), drag.h + (y - drag.y));
      else if (s.t === 'path' || s.t === 'erase') { const l = s.pts[s.pts.length - 1]; if (Math.hypot(x - l[0], y - l[1]) > 1.5) { s.pts.push([x, y]); Object.assign(s, bboxOf(s.pts)); } }
      else if (s.t === 'line') { s.pts[1] = [x, y]; Object.assign(s, bboxOf(s.pts)); }
      else { s.x = Math.min(drag.x0, x); s.y = Math.min(drag.y0, y); s.w = Math.abs(x - drag.x0); s.h = Math.abs(y - drag.y0); }
      render();
    });
    cv.addEventListener('pointerleave', () => { if (hover && !drag) { hover = null; render(); } });
    const end = () => {
      if (drag && drag.kind === 'draw') {
        const s = shapes[drag.idx];
        if (s && !isStroke(s) && s.w < 4 && s.h < 4) { s.w = 44; s.h = 32; s.x -= 22; s.y -= 16; } // 콕 누르면 기본 크기
        if (s && s.t === 'path' && s.pts.length < 2) s.pts.push([s.pts[0][0] + 0.5, s.pts[0][1] + 0.5]);
        if (s && s.t === 'line' && s.w < 2 && s.h < 2) { s.pts[1] = [s.pts[0][0] + 40, s.pts[0][1]]; Object.assign(s, bboxOf(s.pts)); }
      }
      drag = null; render();
    };
    cv.addEventListener('pointerup', end);
    cv.addEventListener('pointercancel', end);

    root.querySelectorAll('.edTool').forEach((b) => b.addEventListener('click', () => {
      tool = b.dataset.tool; root.querySelectorAll('.edTool').forEach((x) => x.classList.toggle('on', x === b));
      if (tool !== 'select') sel = -1;
      cv.style.cursor = tool === 'fill' ? 'cell' : tool === 'select' ? 'pointer' : tool === 'eraser' ? 'none' : 'crosshair';
      showCur(); render();
    }));
    root.querySelector('.edTool[data-tool="select"]').classList.add('on');
    root.querySelectorAll('.sw').forEach((b) => b.addEventListener('click', () => {
      color = b.dataset.c || null;
      const s = shapes[sel];
      if (s && tool === 'select') { // 고른 도형이 있으면 바로 칠하기
        snap();
        if (isStroke(s)) { if (color) s.stroke = color; } else s.fill = color;
      }
      root.querySelectorAll('.sw').forEach((x) => x.classList.toggle('on', x === b));
      showCur(); render();
    }));
    lwIn.addEventListener('input', () => { lw = +lwIn.value; const s = shapes[sel]; if (s) s.lw = lw; render(); });
    lwIn.addEventListener('change', () => snap());
    root.querySelectorAll('[data-tpl]').forEach((b) => b.addEventListener('click', () => {
      snap(); shapes = TEMPLATES[b.dataset.tpl].make(); sel = -1; render();
    }));
    rotIn.addEventListener('change', render);
    root.querySelectorAll('.edAct').forEach((b) => b.addEventListener('click', () => {
      const s = shapes[sel];
      switch (b.dataset.act) {
        case 'undo': if (history.length) { shapes = JSON.parse(history.pop()); sel = -1; } break;
        case 'dup': if (s) { snap(); const c = JSON.parse(JSON.stringify(s)); moveShape(c, 10, 10); shapes.push(c); sel = shapes.length - 1; } break;
        case 'front': if (s) { snap(); shapes.splice(sel, 1); shapes.push(s); sel = shapes.length - 1; } break;
        case 'back': if (s) { snap(); shapes.splice(sel, 1); shapes.unshift(s); sel = 0; } break;
        case 'del': if (s) { snap(); shapes.splice(sel, 1); sel = -1; } break;
        default: break;
      }
      render();
    }));
    const onKey = (e) => {
      if ((e.key === 'Delete' || e.key === 'Backspace') && sel >= 0 && document.activeElement !== nameIn) { snap(); shapes.splice(sel, 1); sel = -1; render(); }
    };
    window.addEventListener('keydown', onKey);
    root.querySelector(`.sw[data-c="${color}"]`).classList.add('on');
    showCur(); render();

    return {
      // 저장: 성공하면 저장된 드론, 아니면 오류 문구
      save() {
        if (!shapes.some((x) => x.t !== 'erase')) return '그림이 비어 있어요! 무언가 그려 주세요.';
        if (!editing && list.length >= MAX) return `나만의 드론은 ${MAX}개까지 저장할 수 있어요.`;
        const d = {
          id: editing ? editing.id : `c_${Date.now().toString(36)}`,
          name: (nameIn.value || '').trim() || `나만의 드론 ${list.length + (editing ? 0 : 1)}`,
          shapes: JSON.parse(JSON.stringify(shapes)), ability: abSel.value, rotors: rotIn.checked, v: Date.now(),
        };
        const old = list.slice();
        if (editing) list[list.findIndex((x) => x.id === d.id)] = d; else list.push(d);
        if (!persist()) { list = old; return '저장 공간이 부족해서 저장하지 못했어요.'; }
        return d;
      },
      close() { window.removeEventListener('keydown', onKey); },
    };
  }

  return {
    MAX,
    list: () => list.slice(),
    get,
    remove(id) { list = list.filter((d) => d.id !== id); persist(); },
    draw, toSkin,
    openEditor,
  };
})();
