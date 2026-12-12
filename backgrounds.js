// 드론 코인 대모험 — 단계별 배경 그림 (36단계) (캔버스로 직접 그린 게임풍 그림)
const BG = (() => {
  'use strict';
  const W = 960, H = 540, B = 492; // B = 땅 높이
  const PERIOD = 1920;             // 원경/명소 레이어 반복 길이
  let DPR = 1;

  // ---------- 공통 도우미 ----------
  function rng(seed) { let s = seed % 2147483647; if (s <= 0) s += 2147483646; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
  function layer(w, fn) {
    const c = document.createElement('canvas');
    c.width = Math.round(w * DPR); c.height = Math.round(H * DPR);
    const g = c.getContext('2d'); g.scale(DPR, DPR); fn(g, w);
    return { c, w };
  }
  function rr(g, x, y, w, h, r) {
    g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
  }
  // 끊김 없이 반복되는 언덕 (정수 파수만 사용)
  function hills(g, w, base, color, waves) {
    g.fillStyle = color; g.beginPath(); g.moveTo(0, H);
    for (let x = 0; x <= w; x += 6) {
      let y = base;
      for (const [k, a, p] of waves) y -= a * Math.sin((x / w) * Math.PI * 2 * k + p);
      g.lineTo(x, y);
    }
    g.lineTo(w, H); g.closePath(); g.fill();
  }
  function windows(g, x, y, w, h, color, cw = 7, ch = 9, gx = 14, gy = 16) {
    g.fillStyle = color;
    for (let yy = y + 10; yy < y + h - 14; yy += gy) for (let xx = x + 7; xx < x + w - cw - 3; xx += gx) g.fillRect(xx, yy, cw, ch);
  }
  function building(g, x, w, h, body, win) {
    g.fillStyle = body; g.fillRect(x, B - h, w, h);
    if (win) windows(g, x, B - h, w, h, win);
  }
  function cityFill(g, seed, x0, x1, minH, maxH, colors, win, skip = []) {
    const r = rng(seed); let x = x0;
    while (x < x1) {
      const w = 40 + r() * 50, h = minH + r() * (maxH - minH), col = colors[Math.floor(r() * colors.length)];
      if (x + w > x1) break;
      if (!skip.some(([a, b]) => x + w > a && x < b)) building(g, x, w, h, col, win);
      x += w + r() * 14;
    }
  }
  function tree(g, x, base, s = 1, col = '#4caf50') {
    g.fillStyle = '#8d6e63'; g.fillRect(x - 3 * s, base - 16 * s, 6 * s, 16 * s);
    g.fillStyle = col;
    g.beginPath(); g.arc(x, base - 26 * s, 14 * s, 0, Math.PI * 2); g.arc(x - 9 * s, base - 18 * s, 10 * s, 0, Math.PI * 2);
    g.arc(x + 9 * s, base - 18 * s, 10 * s, 0, Math.PI * 2); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.18)'; g.beginPath(); g.arc(x - 4 * s, base - 31 * s, 5 * s, 0, Math.PI * 2); g.fill();
  }
  function cloud(g, x, y, s) {
    g.fillStyle = 'rgba(255,255,255,0.92)';
    g.beginPath();
    g.arc(x, y, 22 * s, 0, Math.PI * 2); g.arc(x + 26 * s, y - 10 * s, 26 * s, 0, Math.PI * 2);
    g.arc(x + 54 * s, y, 20 * s, 0, Math.PI * 2); g.arc(x + 26 * s, y + 8 * s, 22 * s, 0, Math.PI * 2);
    g.fill();
  }
  function cloudsLayer(seed) {
    return layer(PERIOD, (g) => {
      const r = rng(seed);
      for (let i = 0; i < 9; i++) cloud(g, 80 + i * 200 + r() * 60, 80 + r() * 150, 0.6 + r() * 0.6);
    });
  }

  // ---------- 1단계: 서울 ----------
  function namsanTower(g, cx) {
    g.fillStyle = '#6db56f';
    g.beginPath(); g.moveTo(cx - 300, B); g.quadraticCurveTo(cx, B - 280, cx + 300, B); g.fill();
    for (let t = 0.08; t < 0.95; t += 0.07) {
      const x = cx - 300 + 600 * t, y = B - 2 * t * (1 - t) * 280;
      tree(g, x, y + 14, 0.8, t % 0.14 < 0.07 ? '#3f9a4a' : '#4fae55');
    }
    const base = B - 140;
    g.fillStyle = '#e0e0e0'; g.fillRect(cx - 26, base - 16, 52, 18);
    g.fillStyle = '#f7f7f7'; g.fillRect(cx - 7, base - 175, 14, 162);
    g.fillStyle = '#d3d3d3'; g.fillRect(cx, base - 175, 7, 162);
    const y = base - 200;
    g.fillStyle = '#f2f2f2'; rr(g, cx - 28, y, 56, 30, 9); g.fill();
    g.fillStyle = '#5b7fa6'; g.fillRect(cx - 26, y + 9, 52, 8);
    g.fillStyle = '#e6e6e6'; g.fillRect(cx - 18, y - 9, 36, 10);
    for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#ffffff' : '#e53935'; g.fillRect(cx - 2.5, y - 19 - i * 10, 5, 10); }
  }
  function lotteTower(g, cx) {
    const top = 52;
    g.fillStyle = '#d6dce4'; g.fillRect(cx - 120, B - 50, 240, 50);
    windows(g, cx - 120, B - 50, 240, 50, '#9fb6cc');
    const shape = () => {
      g.beginPath(); g.moveTo(cx - 44, B);
      g.bezierCurveTo(cx - 42, 300, cx - 26, 150, cx - 9, top + 34);
      g.lineTo(cx, top); g.lineTo(cx + 9, top + 34);
      g.bezierCurveTo(cx + 26, 150, cx + 42, 300, cx + 44, B); g.closePath();
    };
    const grd = g.createLinearGradient(cx - 44, 0, cx + 44, 0);
    grd.addColorStop(0, '#c8d6e5'); grd.addColorStop(0.45, '#f5f9fd'); grd.addColorStop(1, '#93a9c0');
    g.fillStyle = grd; shape(); g.fill();
    g.save(); shape(); g.clip();
    g.strokeStyle = 'rgba(120,145,170,0.35)'; g.lineWidth = 1;
    for (let y = top + 40; y < B; y += 9) { g.beginPath(); g.moveTo(cx - 50, y); g.lineTo(cx + 50, y); g.stroke(); }
    g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(cx, top + 8); g.lineTo(cx, B); g.stroke();
    g.restore();
    g.strokeStyle = '#7f95ab'; g.lineWidth = 1.5;
    for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(cx - 10 + i * 2, top + 34 + i * 6); g.lineTo(cx + 10 - i * 2, top + 34 + i * 6); g.stroke(); }
  }
  function hanokRoof(g, cx, y, w, h, col) {
    const hw = w / 2;
    g.fillStyle = col; g.beginPath();
    g.moveTo(cx - hw - 12, y - 14);
    g.quadraticCurveTo(cx - hw + 20, y + 3, cx - hw + 60, y);
    g.lineTo(cx + hw - 60, y);
    g.quadraticCurveTo(cx + hw - 20, y + 3, cx + hw + 12, y - 14);
    g.quadraticCurveTo(cx + hw - 30, y - h * 0.45, cx + hw - 52, y - h);
    g.lineTo(cx - hw + 52, y - h);
    g.quadraticCurveTo(cx - hw + 30, y - h * 0.45, cx - hw - 12, y - 14);
    g.fill();
    g.strokeStyle = 'rgba(255,255,255,0.12)'; g.lineWidth = 2;
    for (let x = cx - hw + 60; x < cx + hw - 50; x += 10) { g.beginPath(); g.moveTo(x, y - h + 4); g.lineTo(x, y - 2); g.stroke(); }
    g.fillStyle = '#2a2e37'; g.fillRect(cx - hw + 46, y - h - 6, w - 92, 8);
    g.beginPath(); g.moveTo(cx - hw + 46, y - h - 6); g.lineTo(cx - hw + 38, y - h - 14); g.lineTo(cx - hw + 54, y - h + 2); g.fill();
    g.beginPath(); g.moveTo(cx + hw - 46, y - h - 6); g.lineTo(cx + hw - 38, y - h - 14); g.lineTo(cx + hw - 54, y - h + 2); g.fill();
    g.fillStyle = '#2f8f6f'; g.fillRect(cx - hw + 44, y, w - 88, 5);
  }
  function gyeongbokgung(g, cx) {
    g.fillStyle = '#e3d3b0'; g.fillRect(cx - 320, B - 38, 640, 38);
    g.fillStyle = '#4a4f5a'; g.fillRect(cx - 326, B - 46, 652, 9);
    g.fillStyle = '#cfc8b8'; g.fillRect(cx - 185, B - 30, 370, 30);
    g.fillStyle = '#bdb5a3'; g.fillRect(cx - 155, B - 50, 310, 20);
    g.fillStyle = '#a99f8c'; g.fillRect(cx - 30, B - 50, 60, 50);
    const y1 = B - 50, y0 = B - 118;
    g.fillStyle = '#f3e6c4'; g.fillRect(cx - 130, y0, 260, y1 - y0);
    g.fillStyle = '#c98b4e';
    for (let i = 0; i < 7; i++) g.fillRect(cx - 120 + i * 36.5, y0 + 18, 24, y1 - y0 - 18);
    g.fillStyle = '#b8322a';
    for (let i = 0; i < 8; i++) g.fillRect(cx - 130 + i * 35.7, y0, 10, y1 - y0);
    g.fillStyle = '#2f8f6f'; g.fillRect(cx - 136, y0 - 8, 272, 10);
    hanokRoof(g, cx, y0 - 4, 350, 34, '#414652');
    const y2 = y0 - 38, y3 = y0 - 72;
    g.fillStyle = '#f3e6c4'; g.fillRect(cx - 92, y3, 184, y2 - y3);
    g.fillStyle = '#b8322a';
    for (let i = 0; i < 6; i++) g.fillRect(cx - 92 + i * 34.8, y3, 9, y2 - y3);
    g.fillStyle = '#2f8f6f'; g.fillRect(cx - 98, y3 - 8, 196, 10);
    hanokRoof(g, cx, y3 - 4, 270, 40, '#414652');
    // 궁궐 앞 해치/나무
    tree(g, cx - 260, B - 38, 0.9, '#3f9a4a'); tree(g, cx + 260, B - 38, 0.9, '#3f9a4a');
  }
  const seoul = {
    name: '서울', desc: '남산타워 · 롯데월드타워 · 경복궁',
    sky: ['#5ec0f5', '#d6f2ff'], sun: { x: 820, y: 95, r: 36, c: '#fff4b8' },
    far: (g, w) => {
      hills(g, w, 360, '#a9d6b4', [[2, 40, 0], [3, 22, 1.3], [7, 8, 2]]);
      hills(g, w, 420, '#8cc79a', [[3, 22, 0.6], [5, 12, 2], [11, 5, 1]]);
    },
    mid: (g, w) => {
      cityFill(g, 11, 20, w - 120, 50, 150, ['#c9d8e8', '#dcd0e6', '#d2e4d6', '#eadfca', '#f2d4c9'], 'rgba(255,255,255,0.75)',
        [[150, 750], [1290, 1780]]);
      namsanTower(g, 450);
      lotteTower(g, 1000);
      gyeongbokgung(g, 1530);
    },
    ground: (g, w) => {
      g.fillStyle = '#7cc56f'; g.fillRect(0, B - 4, w, 12);
      g.fillStyle = '#d8d4cc'; g.fillRect(0, B + 6, w, 5);
      g.fillStyle = '#6b6f78'; g.fillRect(0, B + 11, w, H - B - 11);
      g.fillStyle = '#ffd54f';
      for (let x = 10; x < w; x += 60) g.fillRect(x, B + 28, 32, 4);
      for (let x = 40; x < w; x += 160) tree(g, x, B + 4, 0.7, '#3f9a4a');
    },
  };

  // ---------- 2단계: 보스턴 ----------
  function bunkerHill(g, cx) {
    g.fillStyle = '#7fbf6a'; g.beginPath(); g.moveTo(cx - 110, B); g.quadraticCurveTo(cx, B - 60, cx + 110, B); g.fill();
    const base = B - 28;
    g.fillStyle = '#d5d0c4';
    g.beginPath(); g.moveTo(cx - 22, base); g.lineTo(cx - 14, 150); g.lineTo(cx, 120); g.lineTo(cx + 14, 150); g.lineTo(cx + 22, base); g.fill();
    g.fillStyle = '#b3ad9f';
    g.beginPath(); g.moveTo(cx, 120); g.lineTo(cx + 14, 150); g.lineTo(cx + 22, base); g.lineTo(cx + 4, base); g.lineTo(cx + 2, 150); g.fill();
    g.fillStyle = '#c7c1b3'; g.fillRect(cx - 30, base - 6, 60, 8);
  }
  function mitDome(g, cx) {
    g.fillStyle = '#ece6d8'; g.fillRect(cx - 160, B - 110, 320, 110);
    windows(g, cx - 160, B - 110, 85, 110, '#8aa1b8', 9, 12, 16, 22);
    windows(g, cx + 75, B - 110, 85, 110, '#8aa1b8', 9, 12, 16, 22);
    g.fillStyle = '#f7f3ea'; g.fillRect(cx - 80, B - 112, 160, 112);
    g.fillStyle = '#c9c1ae';
    for (let i = 0; i < 9; i++) g.fillRect(cx - 74 + i * 17.5, B - 100, 7, 80);
    g.fillStyle = '#e1dacb'; g.fillRect(cx - 86, B - 22, 172, 22);
    g.fillStyle = '#f7f3ea'; g.beginPath(); g.moveTo(cx - 90, B - 112); g.lineTo(cx, B - 140); g.lineTo(cx + 90, B - 112); g.fill();
    g.fillStyle = '#e8e2d4'; g.fillRect(cx - 58, B - 172, 116, 34);
    g.fillStyle = '#c9c1ae'; for (let i = 0; i < 7; i++) g.fillRect(cx - 52 + i * 17, B - 168, 5, 26);
    const dg = g.createLinearGradient(cx - 60, 0, cx + 60, 0);
    dg.addColorStop(0, '#d2cbbd'); dg.addColorStop(0.4, '#f4f0e8'); dg.addColorStop(1, '#b7ae9d');
    g.fillStyle = dg; g.beginPath(); g.arc(cx, B - 172, 60, Math.PI, 0); g.fill();
    g.fillStyle = '#e8e2d4'; g.fillRect(cx - 7, B - 244, 14, 14);
  }
  function harvard(g, cx) {
    g.fillStyle = '#b4533a'; g.fillRect(cx - 120, B - 90, 240, 90);
    g.fillStyle = '#ffffff';
    for (let x = cx - 108; x < cx + 108; x += 26) for (let y = B - 78; y < B - 14; y += 28) { g.fillRect(x - 2, y - 2, 16, 20); }
    g.fillStyle = '#4a6278';
    for (let x = cx - 108; x < cx + 108; x += 26) for (let y = B - 78; y < B - 14; y += 28) { g.fillRect(x, y, 12, 16); }
    g.fillStyle = '#8e3d2a'; g.beginPath(); g.moveTo(cx - 128, B - 90); g.lineTo(cx, B - 120); g.lineTo(cx + 128, B - 90); g.fill();
    g.fillStyle = '#fafafa'; g.fillRect(cx - 20, B - 175, 40, 70);
    g.fillStyle = '#f0f0f0'; g.fillRect(cx - 15, B - 205, 30, 32);
    g.fillStyle = '#4a6278'; g.fillRect(cx - 6, B - 198, 12, 20);
    g.fillStyle = '#fafafa'; g.beginPath(); g.moveTo(cx - 14, B - 205); g.lineTo(cx, B - 275); g.lineTo(cx + 14, B - 205); g.fill();
    g.fillStyle = '#ffcf40'; g.beginPath(); g.arc(cx, B - 150, 9, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#555'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(cx, B - 150); g.lineTo(cx, B - 156); g.moveTo(cx, B - 150); g.lineTo(cx + 4, B - 150); g.stroke();
    tree(g, cx - 150, B, 1.1, '#3d8b40'); tree(g, cx + 150, B, 1.1, '#3d8b40');
  }
  function hancock(g, cx) {
    const top = 66, w = 48;
    const grd = g.createLinearGradient(cx - w, top, cx + w, B);
    grd.addColorStop(0, '#9fd2f7'); grd.addColorStop(0.35, '#4e8fd0'); grd.addColorStop(0.6, '#a9dbff'); grd.addColorStop(1, '#3a75b5');
    g.fillStyle = grd; g.fillRect(cx - w, top, w * 2, B - top);
    g.fillStyle = '#2f62a0'; g.fillRect(cx + w - 10, top, 10, B - top);
    g.strokeStyle = 'rgba(255,255,255,0.25)'; g.lineWidth = 1;
    for (let y = top + 8; y < B; y += 10) { g.beginPath(); g.moveTo(cx - w, y); g.lineTo(cx + w - 10, y); g.stroke(); }
    g.fillStyle = 'rgba(255,255,255,0.35)';
    g.beginPath(); g.moveTo(cx - w, top + 80); g.lineTo(cx - w + 40, top + 30); g.lineTo(cx - w + 60, top + 30); g.lineTo(cx - w, top + 120); g.fill();
  }
  function prudential(g, cx) {
    g.fillStyle = '#a3afbb'; g.fillRect(cx - 30, 110, 60, B - 110);
    windows(g, cx - 30, 110, 60, B - 110, '#d7e1ea', 6, 7, 10, 12);
    g.fillStyle = '#8b97a3'; g.fillRect(cx - 34, 104, 68, 10);
    g.fillStyle = '#6f7a85'; g.fillRect(cx - 2, 50, 4, 56);
  }
  function mgh(g, cx) {
    g.fillStyle = '#f2ece0'; g.fillRect(cx - 130, B - 150, 260, 150);
    windows(g, cx - 130, B - 150, 260, 150, '#7f9db8', 8, 10, 15, 18);
    g.fillStyle = '#e4dccb'; g.fillRect(cx - 40, B - 190, 80, 42);
    g.fillStyle = '#d8cfba'; g.beginPath(); g.arc(cx, B - 190, 30, Math.PI, 0); g.fill();
    g.fillStyle = '#1e5bb8'; rr(g, cx + 60, B - 182, 40, 40, 8); g.fill();
    g.fillStyle = '#fff'; g.font = 'bold 30px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('H', cx + 80, B - 161);
    g.fillStyle = '#e53935'; g.fillRect(cx - 98, B - 182, 30, 10); g.fillRect(cx - 88, B - 192, 10, 30);
  }
  const boston = {
    name: '보스턴', desc: '존 핸콕 타워 · 벙커힐 기념탑 · MIT · 하버드 · 찰스강',
    sky: ['#79b6ea', '#e3f2ff'], sun: { x: 760, y: 85, r: 34, c: '#fff6c8' },
    far: (g, w) => {
      cityFill(g, 21, 10, w - 100, 80, 220, ['#b9cfe0', '#c4d6e6', '#adc4d8'], null);
    },
    mid: (g, w) => {
      cityFill(g, 22, 20, w - 120, 50, 110, ['#a8513e', '#b8694f', '#9b4a3a', '#c98466'], 'rgba(255,240,210,0.7)',
        [[30, 1000], [1100, 1380], [1460, 1780]]);
      bunkerHill(g, 140);
      mitDome(g, 450);
      harvard(g, 820);
      hancock(g, 1170);
      prudential(g, 1320);
      mgh(g, 1620);
    },
    ground: (g, w) => {
      g.fillStyle = '#86c66e'; g.fillRect(0, B - 4, w, 10);
      g.fillStyle = '#3f8fcf'; g.fillRect(0, B + 6, w, H - B - 6);
      g.strokeStyle = 'rgba(255,255,255,0.45)'; g.lineWidth = 2;
      for (let x = 0; x < w; x += 48) { g.beginPath(); g.moveTo(x, B + 22 + (x % 96 ? 10 : 0)); g.quadraticCurveTo(x + 12, B + 16 + (x % 96 ? 10 : 0), x + 24, B + 22 + (x % 96 ? 10 : 0)); g.stroke(); }
      for (const x of [120, 470, 780]) {
        g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(x, B + 22); g.lineTo(x, B - 22); g.lineTo(x + 24, B + 18); g.fill();
        g.fillStyle = '#ff7043'; g.beginPath(); g.moveTo(x - 2, B + 20); g.lineTo(x - 2, B - 8); g.lineTo(x - 18, B + 18); g.fill();
        g.fillStyle = '#5d4037'; g.beginPath(); g.moveTo(x - 24, B + 22); g.lineTo(x + 30, B + 22); g.lineTo(x + 22, B + 32); g.lineTo(x - 16, B + 32); g.fill();
      }
    },
  };

  // ---------- 3단계: 대전 ----------
  function hanbitTower(g, cx) {
    g.fillStyle = '#cfd8dc'; g.fillRect(cx - 70, B - 16, 140, 16);
    g.fillStyle = '#fafafa';
    g.beginPath(); g.moveTo(cx - 18, B - 16); g.lineTo(cx - 8, B - 300); g.lineTo(cx + 8, B - 300); g.lineTo(cx + 18, B - 16); g.fill();
    g.fillStyle = '#d9dfe3';
    g.beginPath(); g.moveTo(cx, B - 16); g.lineTo(cx, B - 300); g.lineTo(cx + 8, B - 300); g.lineTo(cx + 18, B - 16); g.fill();
    g.fillStyle = '#4a90c8'; for (let y = B - 280; y < B - 30; y += 40) g.fillRect(cx - 9, y, 18, 4);
    const oy = B - 330;
    g.fillStyle = '#9e9e9e'; g.fillRect(cx - 1.5, oy - 90, 3, 70);
    const og = g.createRadialGradient(cx - 10, oy - 10, 4, cx, oy, 32);
    og.addColorStop(0, '#fffbe0'); og.addColorStop(0.5, '#ffd54f'); og.addColorStop(1, '#f39c12');
    g.fillStyle = og; g.beginPath(); g.arc(cx, oy, 30, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#e53935'; g.lineWidth = 3.5;
    g.beginPath(); g.ellipse(cx, oy, 50, 13, -0.3, 0, Math.PI * 2); g.stroke();
    g.strokeStyle = '#1e88e5'; g.lineWidth = 3;
    g.beginPath(); g.ellipse(cx, oy, 50, 13, 0.4, 0, Math.PI * 2); g.stroke();
  }
  function expoBridge(g, x0, x1) {
    const dy = B - 36, mid = (x0 + x1) / 2;
    const P = [[mid - 20, dy], [mid - 10, dy - 120], [mid + 40, dy - 180], [mid + 20, dy - 250]];
    const bz = (t) => {
      const u = 1 - t;
      return [u * u * u * P[0][0] + 3 * u * u * t * P[1][0] + 3 * u * t * t * P[2][0] + t * t * t * P[3][0],
              u * u * u * P[0][1] + 3 * u * u * t * P[1][1] + 3 * u * t * t * P[2][1] + t * t * t * P[3][1]];
    };
    g.strokeStyle = 'rgba(255,255,255,0.95)'; g.lineWidth = 1.5;
    for (let i = 0; i < 9; i++) {
      const t = 0.35 + i * 0.075, [px, py] = bz(t);
      g.beginPath(); g.moveTo(px, py); g.lineTo(x0 + 30 + i * 22, dy); g.stroke();
      g.beginPath(); g.moveTo(px, py); g.lineTo(x1 - 30 - i * 22, dy); g.stroke();
    }
    g.strokeStyle = '#ffffff'; g.lineWidth = 11; g.lineCap = 'round';
    g.beginPath(); g.moveTo(...P[0]); g.bezierCurveTo(...P[1], ...P[2], ...P[3]); g.stroke();
    g.strokeStyle = '#cfd8dc'; g.lineWidth = 4;
    g.beginPath(); g.moveTo(P[0][0] + 3, P[0][1]); g.bezierCurveTo(P[1][0] + 3, P[1][1], P[2][0] + 3, P[2][1], P[3][0] + 3, P[3][1]); g.stroke();
    g.lineCap = 'butt';
    g.fillStyle = '#eceff1'; g.fillRect(x0, dy, x1 - x0, 10);
    g.fillStyle = '#90a4ae'; g.fillRect(x0, dy + 10, x1 - x0, 3);
    g.fillStyle = '#b0bec5'; for (const px of [x0 + 20, mid - 26, x1 - 30]) g.fillRect(px, dy + 13, 10, B - dy - 13);
  }
  function scienceMuseum(g, cx) {
    g.fillStyle = '#e3e9ed'; g.fillRect(cx - 120, B - 70, 240, 70);
    g.fillStyle = '#7fb3d5'; g.fillRect(cx - 120, B - 52, 240, 16);
    const dg = g.createLinearGradient(cx - 62, 0, cx + 62, 0);
    dg.addColorStop(0, '#b0bec5'); dg.addColorStop(0.4, '#f5f7f8'); dg.addColorStop(1, '#90a4ae');
    g.fillStyle = dg; g.beginPath(); g.arc(cx, B - 70, 62, Math.PI, 0); g.fill();
    g.strokeStyle = 'rgba(120,140,155,0.5)'; g.lineWidth = 1;
    for (let a = 1; a < 6; a++) { g.beginPath(); g.ellipse(cx, B - 70, 62 * Math.cos(a * Math.PI / 12), 62, 0, Math.PI, 0); g.stroke(); }
  }
  function rocket(g, cx) {
    g.fillStyle = '#9e9e9e'; g.fillRect(cx - 34, B - 16, 68, 16);
    g.fillStyle = '#e53935';
    g.beginPath(); g.moveTo(cx - 14, B - 70); g.lineTo(cx - 32, B - 18); g.lineTo(cx - 14, B - 30); g.fill();
    g.beginPath(); g.moveTo(cx + 14, B - 70); g.lineTo(cx + 32, B - 18); g.lineTo(cx + 14, B - 30); g.fill();
    g.fillStyle = '#fafafa'; g.fillRect(cx - 14, B - 210, 28, 190);
    g.fillStyle = '#e0e0e0'; g.fillRect(cx + 4, B - 210, 10, 190);
    g.fillStyle = '#e53935'; g.fillRect(cx - 14, B - 150, 28, 10);
    g.fillStyle = '#1e5bb8'; g.fillRect(cx - 14, B - 120, 28, 6);
    g.fillStyle = '#fafafa'; g.beginPath(); g.moveTo(cx - 14, B - 210); g.quadraticCurveTo(cx - 12, B - 250, cx, B - 268); g.quadraticCurveTo(cx + 12, B - 250, cx + 14, B - 210); g.fill();
    g.fillStyle = '#4fc3f7'; g.beginPath(); g.arc(cx, B - 185, 6, 0, Math.PI * 2); g.fill();
  }
  const daejeon = {
    name: '대전', desc: '엑스포 한빛탑 · 엑스포다리 · 갑천 · 계룡산',
    sky: ['#84d3f6', '#effbff'], sun: { x: 860, y: 100, r: 38, c: '#fff1a8' },
    far: (g, w) => {
      hills(g, w, 330, '#9cc5b4', [[2, 50, 0.3], [5, 30, 1.1], [9, 14, 2.2], [17, 6, 0.4]]);
      hills(g, w, 400, '#77ae92', [[3, 30, 1.8], [7, 16, 0.2], [13, 6, 1]]);
    },
    mid: (g, w) => {
      cityFill(g, 31, 20, w - 120, 100, 200, ['#efe5d2', '#e6dccb', '#f4ede0', '#dfe8ee'], 'rgba(140,160,185,0.6)',
        [[290, 470], [700, 1200], [1260, 1620]]);
      hanbitTower(g, 380);
      expoBridge(g, 720, 1180);
      scienceMuseum(g, 1380);
      rocket(g, 1560);
      for (const x of [250, 520, 660, 1240, 1700, 1820]) tree(g, x, B, 1.1, '#43a047');
    },
    ground: (g, w) => {
      g.fillStyle = '#8bc34a'; g.fillRect(0, B - 4, w, 12);
      g.fillStyle = '#4aa3df'; g.fillRect(0, B + 8, w, H - B - 8);
      g.fillStyle = 'rgba(255,255,255,0.35)';
      for (let x = 20; x < w; x += 70) g.fillRect(x, B + 22 + (x % 140 ? 8 : 0), 26, 3);
      g.strokeStyle = '#6d8f3a'; g.lineWidth = 2;
      for (let x = 5; x < w; x += 23) { g.beginPath(); g.moveTo(x, B + 8); g.lineTo(x - 4, B - 10); g.moveTo(x + 3, B + 8); g.lineTo(x + 6, B - 6); g.stroke(); }
      for (const x of [300, 720]) {
        g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(x, B + 26, 12, 7, 0, 0, Math.PI * 2); g.fill();
        g.beginPath(); g.arc(x - 9, B + 18, 6, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#ff9800'; g.beginPath(); g.moveTo(x - 15, B + 17); g.lineTo(x - 21, B + 19); g.lineTo(x - 15, B + 21); g.fill();
        g.fillStyle = '#222'; g.beginPath(); g.arc(x - 10, B + 16, 1.5, 0, Math.PI * 2); g.fill();
      }
    },
  };

  // ---------- 4단계: 뉴욕 ----------
  function liberty(g, cx) {
    g.fillStyle = '#6fbf73'; g.beginPath(); g.ellipse(cx, B, 110, 18, 0, Math.PI, 0); g.fill();
    g.fillStyle = '#c2ad84'; g.fillRect(cx - 60, B - 22, 120, 22);
    g.fillStyle = '#d4c19a';
    g.beginPath(); g.moveTo(cx - 36, B - 22); g.lineTo(cx - 28, B - 110); g.lineTo(cx + 28, B - 110); g.lineTo(cx + 36, B - 22); g.fill();
    g.fillStyle = '#b9a67f'; g.fillRect(cx - 32, B - 112, 64, 8); g.fillRect(cx - 30, B - 70, 60, 4);
    const green = '#5fb3a1', dark = '#468f80';
    g.fillStyle = green;
    g.beginPath(); g.moveTo(cx - 22, B - 112); g.lineTo(cx - 13, B - 210); g.lineTo(cx + 13, B - 210); g.lineTo(cx + 22, B - 112); g.fill();
    g.strokeStyle = dark; g.lineWidth = 1.5;
    for (const k of [-10, -2, 7]) { g.beginPath(); g.moveTo(cx + k, B - 200); g.lineTo(cx + k * 1.4, B - 114); g.stroke(); }
    g.fillStyle = dark; g.save(); g.translate(cx + 15, B - 180); g.rotate(0.2); g.fillRect(-6, -14, 12, 24); g.restore();
    g.strokeStyle = green; g.lineWidth = 9; g.lineCap = 'round';
    g.beginPath(); g.moveTo(cx - 9, B - 202); g.lineTo(cx - 22, B - 268); g.stroke(); g.lineCap = 'butt';
    g.fillStyle = dark; g.fillRect(cx - 27, B - 288, 10, 18);
    g.fillStyle = '#ffb300'; g.beginPath(); g.moveTo(cx - 30, B - 288); g.quadraticCurveTo(cx - 22, B - 316, cx - 14, B - 288); g.fill();
    g.fillStyle = '#ffe082'; g.beginPath(); g.moveTo(cx - 26, B - 288); g.quadraticCurveTo(cx - 22, B - 304, cx - 18, B - 288); g.fill();
    g.fillStyle = green; g.beginPath(); g.arc(cx, B - 220, 11, 0, Math.PI * 2); g.fill();
    for (let k = -3; k <= 3; k++) {
      const a = -Math.PI / 2 + k * 0.33, bx = cx + Math.cos(a) * 10, by = B - 222 + Math.sin(a) * 10;
      g.beginPath(); g.moveTo(bx - Math.sin(a) * 3, by + Math.cos(a) * 3); g.lineTo(cx + Math.cos(a) * 24, B - 222 + Math.sin(a) * 24);
      g.lineTo(bx + Math.sin(a) * 3, by - Math.cos(a) * 3); g.fill();
    }
  }
  function empireState(g, cx) {
    const levels = [[150, 110], [112, 262], [84, 300], [56, 330], [32, 352], [16, 374]];
    for (const [w, h] of levels) {
      g.fillStyle = '#d6d0c2'; g.fillRect(cx - w / 2, B - h, w, h);
      g.fillStyle = '#b3ac9c'; g.fillRect(cx + w / 2 - w * 0.25, B - h, w * 0.25, h);
      g.fillStyle = '#9d9686';
      for (let x = cx - w / 2 + 5; x < cx + w / 2 - 4; x += 8) g.fillRect(x, B - h + 6, 3, h - 10);
    }
    g.fillStyle = '#c4bdae'; g.beginPath(); g.moveTo(cx - 6, B - 374); g.lineTo(cx, B - 446); g.lineTo(cx + 6, B - 374); g.fill();
  }
  function chrysler(g, cx) {
    g.fillStyle = '#c3c9d1'; g.fillRect(cx - 40, B - 292, 80, 292);
    windows(g, cx - 40, B - 292, 80, 292, '#7d8b9b', 6, 8, 11, 13);
    g.fillStyle = '#aab2bc'; g.fillRect(cx - 48, B - 140, 96, 140);
    windows(g, cx - 48, B - 140, 96, 140, '#7d8b9b', 6, 8, 11, 13);
    for (let i = 0; i < 6; i++) {
      const r = 36 - i * 6, cy = B - 292 - i * 17;
      g.fillStyle = i % 2 ? '#dfe4ea' : '#eef1f5'; g.beginPath(); g.arc(cx, cy, r, Math.PI, 0); g.fill();
      g.fillStyle = '#4a5866';
      for (let k = -2; k <= 2; k++) {
        const a = -Math.PI / 2 + k * 0.45, tx = cx + Math.cos(a) * r * 0.65, ty = cy + Math.sin(a) * r * 0.65;
        g.beginPath(); g.moveTo(tx, ty - 4); g.lineTo(tx - 2.5, ty + 3); g.lineTo(tx + 2.5, ty + 3); g.fill();
      }
    }
    g.fillStyle = '#e8ecf0'; g.beginPath(); g.moveTo(cx - 5, B - 385); g.lineTo(cx, B - 440); g.lineTo(cx + 5, B - 385); g.fill();
  }
  function brooklynBridge(g, x0, x1) {
    const tA = x0 + 140, tB = x1 - 140, top = B - 240, dy = B - 72;
    g.fillStyle = '#7e6f63'; g.fillRect(x0, dy, x1 - x0, 12);
    g.fillStyle = '#5f544b'; g.fillRect(x0, dy + 12, x1 - x0, 3);
    const cable = (ax, ay, bx, by, cy) => {
      const cx = (ax + bx) / 2;
      g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo(cx, cy, bx, by); g.stroke();
      g.save(); g.lineWidth = 1; g.strokeStyle = 'rgba(80,70,60,0.6)';
      for (let x = ax + 10; x < bx - 4; x += 11) {
        const t = (x - ax) / (bx - ax), y = (1 - t) * (1 - t) * ay + 2 * t * (1 - t) * cy + t * t * by;
        g.beginPath(); g.moveTo(x, y); g.lineTo(x, dy); g.stroke();
      }
      g.restore();
    };
    g.strokeStyle = '#5a4f46'; g.lineWidth = 2.5;
    cable(x0, dy, tA, top + 6, dy - 30);
    cable(tA, top + 6, tB, top + 6, dy + 20);
    cable(tB, top + 6, x1, dy, dy - 30);
    for (const tx of [tA, tB]) {
      g.fillStyle = '#b9a07f'; g.fillRect(tx - 30, top, 60, B - top);
      g.fillStyle = '#a58c6c'; g.fillRect(tx + 14, top, 16, B - top);
      g.fillStyle = '#c9b391'; g.fillRect(tx - 34, top - 8, 68, 10);
      g.save(); g.globalCompositeOperation = 'destination-out';
      for (const ox of [-15, 15]) {
        g.beginPath(); g.moveTo(tx + ox - 8, dy - 4); g.lineTo(tx + ox - 8, top + 60);
        g.quadraticCurveTo(tx + ox - 8, top + 34, tx + ox, top + 26); g.quadraticCurveTo(tx + ox + 8, top + 34, tx + ox + 8, top + 60);
        g.lineTo(tx + ox + 8, dy - 4); g.fill();
      }
      g.restore();
    }
  }
  const newyork = {
    name: '뉴욕', desc: '자유의 여신상 · 엠파이어 스테이트 빌딩 · 브루클린 다리',
    sky: ['#5a8fd6', '#ffd9b0'], sun: { x: 780, y: 170, r: 52, c: '#ffcc80' },
    far: (g, w) => {
      cityFill(g, 41, 10, w - 100, 120, 300, ['#9fb3c8', '#a9bccf', '#93a8bf'], null);
    },
    mid: (g, w) => {
      cityFill(g, 42, 20, w - 120, 80, 200, ['#7f8fa3', '#8d99a8', '#6f8197', '#9a8f88'], 'rgba(255,230,150,0.7)',
        [[60, 330], [1210, 1840]]);
      liberty(g, 190);
      empireState(g, 620);
      chrysler(g, 940);
      brooklynBridge(g, 1230, 1820);
    },
    ground: (g, w) => {
      g.fillStyle = '#9e9e9e'; g.fillRect(0, B - 2, w, 8);
      g.fillStyle = '#44464f'; g.fillRect(0, B + 6, w, H - B - 6);
      g.fillStyle = '#ffd54f'; g.fillRect(0, B + 24, w, 3);
      g.fillStyle = '#ffffff'; for (let x = 0; x < w; x += 50) g.fillRect(x, B + 36, 26, 3);
      for (const x of [140, 560, 820]) {
        g.fillStyle = '#ffc107'; rr(g, x, B + 6, 64, 18, 5); g.fill();
        g.beginPath(); g.moveTo(x + 14, B + 6); g.lineTo(x + 20, B - 6); g.lineTo(x + 46, B - 6); g.lineTo(x + 52, B + 6); g.fill();
        g.fillStyle = '#b3e5fc'; g.fillRect(x + 22, B - 3, 10, 8); g.fillRect(x + 35, B - 3, 10, 8);
        g.fillStyle = '#222'; g.fillRect(x + 26, B - 10, 14, 4);
        g.beginPath(); g.arc(x + 14, B + 24, 6, 0, Math.PI * 2); g.arc(x + 50, B + 24, 6, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#333'; for (let k = 0; k < 5; k++) g.fillRect(x + 6 + k * 12, B + 12, 6, 3);
      }
    },
  };

  // ---------- 5단계: 놀이터 ----------
  function fence(g, w) {
    g.fillStyle = '#ffffff'; g.fillRect(0, B - 36, w, 5); g.fillRect(0, B - 16, w, 5);
    for (let x = 0; x < w; x += 22) {
      g.fillStyle = '#ffffff';
      g.beginPath(); g.moveTo(x, B); g.lineTo(x, B - 42); g.lineTo(x + 6, B - 48); g.lineTo(x + 12, B - 42); g.lineTo(x + 12, B); g.fill();
      g.fillStyle = 'rgba(0,0,0,0.08)'; g.fillRect(x + 9, B - 42, 3, 42);
    }
  }
  function slide(g, cx) {
    g.strokeStyle = '#ff7043'; g.lineWidth = 6;
    g.beginPath(); g.moveTo(cx - 72, B); g.lineTo(cx - 72, B - 160); g.moveTo(cx - 46, B); g.lineTo(cx - 46, B - 160); g.stroke();
    g.lineWidth = 4; for (let y = B - 18; y > B - 150; y -= 20) { g.beginPath(); g.moveTo(cx - 72, y); g.lineTo(cx - 46, y); g.stroke(); }
    g.strokeStyle = '#42a5f5'; g.lineWidth = 6; g.beginPath(); g.moveTo(cx - 14, B); g.lineTo(cx - 14, B - 150); g.stroke();
    g.fillStyle = '#ffca28'; g.fillRect(cx - 78, B - 156, 70, 10);
    g.fillStyle = '#ef5350'; g.beginPath(); g.moveTo(cx - 86, B - 196); g.lineTo(cx - 43, B - 236); g.lineTo(cx, B - 196); g.fill();
    g.strokeStyle = '#ffca28'; g.lineWidth = 4;
    g.beginPath(); g.moveTo(cx - 76, B - 196); g.lineTo(cx - 76, B - 156); g.moveTo(cx - 10, B - 196); g.lineTo(cx - 10, B - 156); g.stroke();
    g.strokeStyle = '#ab47bc'; g.lineWidth = 22; g.lineCap = 'round';
    g.beginPath(); g.moveTo(cx - 8, B - 150); g.bezierCurveTo(cx + 40, B - 140, cx + 50, B - 20, cx + 110, B - 12); g.stroke();
    g.strokeStyle = '#e1bee7'; g.lineWidth = 6;
    g.beginPath(); g.moveTo(cx - 8, B - 154); g.bezierCurveTo(cx + 40, B - 144, cx + 50, B - 24, cx + 110, B - 16); g.stroke();
    g.lineCap = 'butt';
  }
  function swings(g, cx) {
    g.strokeStyle = '#1e88e5'; g.lineWidth = 8; g.lineCap = 'round';
    for (const s of [-1, 1]) {
      g.beginPath(); g.moveTo(cx + s * 140, B); g.lineTo(cx + s * 118, B - 180); g.lineTo(cx + s * 96, B); g.stroke();
    }
    g.strokeStyle = '#1565c0'; g.lineWidth = 10; g.beginPath(); g.moveTo(cx - 122, B - 180); g.lineTo(cx + 122, B - 180); g.stroke();
    g.lineCap = 'butt';
    g.strokeStyle = '#757575'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(cx - 64, B - 176); g.lineTo(cx - 64, B - 58); g.moveTo(cx - 32, B - 176); g.lineTo(cx - 32, B - 58); g.stroke();
    g.fillStyle = '#ef5350'; rr(g, cx - 70, B - 60, 44, 9, 4); g.fill();
    g.beginPath(); g.moveTo(cx + 32, B - 176); g.lineTo(cx + 62, B - 66); g.moveTo(cx + 64, B - 176); g.lineTo(cx + 94, B - 66); g.stroke();
    g.fillStyle = '#ffca28'; g.save(); g.translate(cx + 78, B - 64); g.rotate(-0.26); rr(g, -24, -4, 48, 9, 4); g.fill(); g.restore();
  }
  function seesaw(g, cx) {
    g.fillStyle = '#7e57c2'; g.beginPath(); g.moveTo(cx - 20, B); g.lineTo(cx, B - 38); g.lineTo(cx + 20, B); g.fill();
    g.save(); g.translate(cx, B - 38); g.rotate(-0.2);
    g.fillStyle = '#66bb6a'; rr(g, -120, -6, 240, 12, 5); g.fill();
    g.fillStyle = '#ff7043'; g.fillRect(-100, -22, 6, 16); g.fillRect(94, -22, 6, 16);
    g.fillRect(-104, -24, 14, 5); g.fillRect(90, -24, 14, 5);
    g.restore();
    g.fillStyle = '#5c3a9e'; g.beginPath(); g.arc(cx, B - 38, 6, 0, Math.PI * 2); g.fill();
  }
  function jungleGym(g, cx) {
    const cols = ['#ef5350', '#ffca28', '#42a5f5', '#66bb6a'];
    g.lineWidth = 6; g.lineCap = 'round';
    for (let i = 0; i <= 4; i++) { g.strokeStyle = cols[i % 4]; g.beginPath(); g.moveTo(cx - 100 + i * 50, B); g.lineTo(cx - 100 + i * 50, B - 130); g.stroke(); }
    for (let j = 1; j <= 3; j++) { g.strokeStyle = cols[(j + 1) % 4]; g.beginPath(); g.moveTo(cx - 100, B - j * 43); g.lineTo(cx + 100, B - j * 43); g.stroke(); }
    g.lineCap = 'butt';
  }
  function sandbox(g, cx) {
    g.fillStyle = '#f6d98b'; g.beginPath(); g.ellipse(cx, B - 14, 110, 24, 0, Math.PI, 0); g.fill();
    g.fillStyle = '#a1887f'; g.fillRect(cx - 120, B - 18, 240, 18);
    g.fillStyle = '#8d6e63'; for (let x = cx - 116; x < cx + 116; x += 30) g.fillRect(x, B - 18, 3, 18);
    g.fillStyle = '#e8c070';
    g.fillRect(cx - 50, B - 70, 60, 46); g.fillRect(cx - 64, B - 92, 24, 68); g.fillRect(cx + 0, B - 92, 24, 68);
    for (const tx of [cx - 64, cx]) for (let k = 0; k < 3; k++) g.fillRect(tx + k * 9, B - 100, 6, 8);
    g.fillStyle = '#c99a4a'; g.beginPath(); g.arc(cx - 20, B - 24, 10, Math.PI, 0); g.fill();
    g.strokeStyle = '#5d4037'; g.lineWidth = 2; g.beginPath(); g.moveTo(cx + 12, B - 100); g.lineTo(cx + 12, B - 128); g.stroke();
    g.fillStyle = '#ef5350'; g.beginPath(); g.moveTo(cx + 12, B - 128); g.lineTo(cx + 30, B - 122); g.lineTo(cx + 12, B - 116); g.fill();
    g.fillStyle = '#29b6f6'; g.beginPath(); g.moveTo(cx + 46, B - 48); g.lineTo(cx + 76, B - 48); g.lineTo(cx + 72, B - 20); g.lineTo(cx + 50, B - 20); g.fill();
    g.strokeStyle = '#0277bd'; g.beginPath(); g.arc(cx + 61, B - 48, 13, Math.PI, 0); g.stroke();
    g.strokeStyle = '#ff7043'; g.lineWidth = 4; g.beginPath(); g.moveTo(cx + 88, B - 60); g.lineTo(cx + 98, B - 24); g.stroke();
    g.fillStyle = '#ff7043'; g.beginPath(); g.ellipse(cx + 99, B - 22, 7, 5, 0.3, 0, Math.PI * 2); g.fill();
  }
  function house(g, x, w, h, wall, roof) {
    g.fillStyle = wall; g.fillRect(x, B - h, w, h);
    g.fillStyle = roof; g.beginPath(); g.moveTo(x - 8, B - h); g.lineTo(x + w / 2, B - h - w * 0.45); g.lineTo(x + w + 8, B - h); g.fill();
    g.fillStyle = '#bde3ff'; g.fillRect(x + w * 0.2, B - h * 0.75, w * 0.22, w * 0.22); g.fillRect(x + w * 0.58, B - h * 0.75, w * 0.22, w * 0.22);
  }
  const playground = {
    name: '놀이터', desc: '미끄럼틀 · 그네 · 시소 · 모래놀이터',
    sky: ['#7fd8ff', '#fff7d6'], sun: { x: 840, y: 92, r: 40, c: '#ffe066', face: true },
    far: (g, w) => {
      hills(g, w, 380, '#b6e388', [[2, 30, 0.5], [4, 14, 2], [9, 5, 1]]);
      const r = rng(51);
      for (let x = 40; x < w - 120; x += 140 + r() * 80) {
        house(g, x, 60 + r() * 30, 50 + r() * 40, ['#ffe0b2', '#ffccbc', '#e1f5fe', '#f3e5f5'][Math.floor(r() * 4)], ['#e57373', '#64b5f6', '#81c784', '#ffb74d'][Math.floor(r() * 4)]);
      }
      hills(g, w, 450, '#9ad66b', [[3, 12, 1], [6, 6, 0]]);
    },
    mid: (g, w) => {
      for (const x of [100, 470, 860, 1150, 1480, 1800]) tree(g, x, B - 20, 1.7, '#43a047');
      fence(g, w);
      slide(g, 270);
      swings(g, 680);
      seesaw(g, 1020);
      jungleGym(g, 1320);
      sandbox(g, 1650);
    },
    ground: (g, w) => {
      g.fillStyle = '#7ccf5a'; g.fillRect(0, B - 4, w, 10);
      g.fillStyle = '#f3d58b'; g.fillRect(0, B + 6, w, H - B - 6);
      const r = rng(77);
      for (let i = 0; i < 70; i++) { g.fillStyle = r() < 0.5 ? '#e4c070' : '#fbe6a8'; g.beginPath(); g.arc(r() * w, B + 12 + r() * 40, 1.5 + r() * 2.5, 0, Math.PI * 2); g.fill(); }
      g.fillStyle = '#5bb33f';
      for (let x = 12; x < w; x += 37) { g.beginPath(); g.moveTo(x, B + 2); g.lineTo(x + 4, B - 10); g.lineTo(x + 8, B + 2); g.fill(); }
    },
  };

  // ---------- 6단계: 파리 ----------
  function haussmann(g, x, w, h, detail = true) {
    g.fillStyle = '#ecdfc6'; g.fillRect(x, B - h, w, h);
    g.fillStyle = '#7d8fa3';
    g.beginPath(); g.moveTo(x - 2, B - h); g.lineTo(x + 6, B - h - 18); g.lineTo(x + w - 6, B - h - 18); g.lineTo(x + w + 2, B - h); g.fill();
    g.fillStyle = '#b56d4e'; g.fillRect(x + 10, B - h - 26, 6, 10); g.fillRect(x + w - 18, B - h - 26, 6, 10);
    if (!detail) return;
    g.fillStyle = '#cfd8e3';
    for (let xx = x + 10; xx < x + w - 14; xx += 18) g.fillRect(xx, B - h - 14, 8, 9);
    for (let yy = B - h + 8; yy < B - 20; yy += 24) {
      for (let xx = x + 8; xx < x + w - 10; xx += 16) { g.fillStyle = '#5f7189'; g.fillRect(xx, yy, 7, 14); }
      g.fillStyle = '#4b4b4b'; g.fillRect(x + 4, yy + 14, w - 8, 2);
    }
    g.fillStyle = '#b54848'; g.fillRect(x, B - 18, w, 6);
  }
  function eiffel(g, cx) {
    const col = '#8b6a4c', lat = 'rgba(255,230,190,0.35)';
    const parts = [
      () => { g.beginPath(); g.moveTo(cx - 120, B); g.lineTo(cx - 74, B - 112); g.lineTo(cx + 74, B - 112); g.lineTo(cx + 120, B); g.lineTo(cx + 86, B); g.quadraticCurveTo(cx, B - 150, cx - 86, B); g.closePath(); },
      () => { g.beginPath(); g.moveTo(cx - 62, B - 112); g.lineTo(cx - 33, B - 228); g.lineTo(cx + 33, B - 228); g.lineTo(cx + 62, B - 112); g.lineTo(cx + 40, B - 112); g.quadraticCurveTo(cx, B - 170, cx - 40, B - 112); g.closePath(); },
      () => { g.beginPath(); g.moveTo(cx - 29, B - 228); g.lineTo(cx - 6, B - 400); g.lineTo(cx + 6, B - 400); g.lineTo(cx + 29, B - 228); g.closePath(); },
    ];
    for (const p of parts) {
      g.fillStyle = col; p(); g.fill();
      g.save(); p(); g.clip(); g.strokeStyle = lat; g.lineWidth = 1.5;
      for (let k = -320; k < 320; k += 11) {
        g.beginPath(); g.moveTo(cx + k, B); g.lineTo(cx + k + 300, B - 450); g.moveTo(cx + k, B); g.lineTo(cx + k - 300, B - 450); g.stroke();
      }
      g.restore();
    }
    g.fillStyle = '#6d5038'; g.fillRect(cx - 84, B - 120, 168, 10); g.fillRect(cx - 42, B - 234, 84, 8); g.fillRect(cx - 10, B - 406, 20, 8);
    g.beginPath(); g.moveTo(cx - 4, B - 406); g.lineTo(cx, B - 450); g.lineTo(cx + 4, B - 406); g.fill();
  }
  function arcTriomphe(g, cx) {
    const w = 150, h = 170;
    g.fillStyle = '#eadfc4'; g.fillRect(cx - w / 2, B - h, w, h);
    g.fillStyle = '#d9ccad'; g.fillRect(cx - w / 2 - 4, B - h, w + 8, 14); g.fillRect(cx - w / 2 - 2, B - h + 30, w + 4, 6);
    g.fillStyle = '#8a7d66'; g.fillRect(cx - 24, B - 72, 48, 72); g.beginPath(); g.arc(cx, B - 72, 24, Math.PI, 0); g.fill();
    g.fillStyle = '#cbbd9c'; g.fillRect(cx - 66, B - 112, 30, 42); g.fillRect(cx + 36, B - 112, 30, 42);
    g.fillStyle = '#e53935'; g.fillRect(cx - 3, B - h - 30, 2, 30);
    g.fillStyle = '#1e40af'; g.fillRect(cx - 1, B - h - 30, 6, 14); g.fillStyle = '#fff'; g.fillRect(cx + 5, B - h - 30, 6, 14); g.fillStyle = '#e53935'; g.fillRect(cx + 11, B - h - 30, 6, 14);
  }
  function louvre(g, cx) {
    haussmann(g, cx - 280, 180, 90); haussmann(g, cx + 100, 180, 90);
    const pw = 200, ph = 120;
    const shape = () => { g.beginPath(); g.moveTo(cx - pw / 2, B); g.lineTo(cx, B - ph); g.lineTo(cx + pw / 2, B); g.closePath(); };
    const gr = g.createLinearGradient(cx - pw / 2, 0, cx + pw / 2, 0);
    gr.addColorStop(0, '#cfe8f7'); gr.addColorStop(0.5, '#9fd0ee'); gr.addColorStop(1, '#6faed6');
    g.fillStyle = gr; shape(); g.fill();
    g.save(); shape(); g.clip(); g.strokeStyle = 'rgba(70,90,110,0.5)'; g.lineWidth = 1;
    for (let k = -240; k < 240; k += 12) {
      g.beginPath(); g.moveTo(cx + k, B); g.lineTo(cx + k + 200, B - 240); g.moveTo(cx + k, B); g.lineTo(cx + k - 200, B - 240); g.stroke();
    }
    g.restore();
    g.strokeStyle = '#4d6275'; g.lineWidth = 2; shape(); g.stroke();
  }
  const paris = {
    name: '파리', desc: '에펠탑 · 개선문 · 루브르 피라미드 · 센강',
    sky: ['#8ec5f0', '#ffe3ec'], sun: { x: 800, y: 90, r: 34, c: '#fff4c4' },
    far: (g, w) => {
      cityFill(g, 61, 10, w - 100, 60, 130, ['#ddd3e6', '#e6dbe9', '#d3cbe0'], null);
    },
    mid: (g, w) => {
      const r = rng(62); let x = 20;
      while (x < w - 200) {
        const bw = 90 + r() * 60;
        if (!(x + bw > 270 && x < 580) && !(x + bw > 800 && x < 1000) && !(x + bw > 1110 && x < 1510)) haussmann(g, x, bw, 70 + r() * 60);
        x += bw + 8 + r() * 20;
      }
      eiffel(g, 420);
      arcTriomphe(g, 900);
      louvre(g, 1310);
      for (const x2 of [250, 600, 1040, 1560]) tree(g, x2, B, 1, '#4caf50');
    },
    ground: (g, w) => {
      g.fillStyle = '#d9c9a5'; g.fillRect(0, B - 4, w, 14);
      g.fillStyle = '#5b9bd5'; g.fillRect(0, B + 10, w, H - B - 10);
      g.strokeStyle = 'rgba(255,255,255,0.4)'; g.lineWidth = 2;
      for (let x = 0; x < w; x += 40) { g.beginPath(); g.moveTo(x, B + 30); g.quadraticCurveTo(x + 10, B + 25, x + 20, B + 30); g.stroke(); }
      for (const x of [150, 620]) {
        g.fillStyle = '#f5f5f5'; g.beginPath(); g.moveTo(x, B + 14); g.lineTo(x + 130, B + 14); g.lineTo(x + 118, B + 30); g.lineTo(x + 8, B + 30); g.fill();
        g.fillStyle = 'rgba(180,220,245,0.9)'; rr(g, x + 20, B + 2, 90, 13, 5); g.fill();
        g.fillStyle = '#1e3a5f'; g.fillRect(x + 10, B + 20, 110, 3);
      }
    },
  };

  // ---------- 7단계: 런던 ----------
  function bigBen(g, cx) {
    const st = '#d4b97f', dk = '#a8925f';
    g.fillStyle = st; g.fillRect(cx - 24, B - 230, 48, 230);
    g.fillStyle = dk; for (let x = cx - 20; x < cx + 22; x += 8) g.fillRect(x, B - 225, 2, 220);
    g.fillStyle = st; g.fillRect(cx - 30, B - 292, 60, 62);
    g.fillStyle = '#fffbe6'; g.beginPath(); g.arc(cx, B - 261, 22, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#5d4b2a'; g.lineWidth = 3; g.stroke();
    g.lineWidth = 2; g.beginPath(); g.moveTo(cx, B - 261); g.lineTo(cx, B - 277); g.moveTo(cx, B - 261); g.lineTo(cx + 11, B - 261); g.stroke();
    g.fillStyle = st; g.fillRect(cx - 26, B - 324, 52, 32);
    g.fillStyle = '#5d4b2a'; for (const ox of [-15, 0, 15]) { g.fillRect(cx + ox - 4, B - 314, 8, 18); g.beginPath(); g.arc(cx + ox, B - 314, 4, Math.PI, 0); g.fill(); }
    g.fillStyle = '#4f5d57'; g.beginPath(); g.moveTo(cx - 28, B - 324); g.lineTo(cx, B - 404); g.lineTo(cx + 28, B - 324); g.fill();
    for (const ox of [-30, 24]) { g.beginPath(); g.moveTo(cx + ox, B - 324); g.lineTo(cx + ox + 3, B - 346); g.lineTo(cx + ox + 6, B - 324); g.fill(); }
    g.fillStyle = '#ffd54f'; g.fillRect(cx - 1.5, B - 420, 3, 18);
  }
  function parliament(g, x0, x1) {
    g.fillStyle = '#cdb27a'; g.fillRect(x0, B - 90, x1 - x0, 90);
    g.fillStyle = '#7d6a45'; for (let x = x0 + 6; x < x1 - 6; x += 12) g.fillRect(x, B - 78, 5, 60);
    g.fillStyle = '#cdb27a';
    for (let x = x0; x < x1; x += 28) { g.beginPath(); g.moveTo(x, B - 90); g.lineTo(x + 4, B - 112); g.lineTo(x + 8, B - 90); g.fill(); }
  }
  function londonEye(g, cx) {
    const cy = B - 160, R = 130;
    g.strokeStyle = '#e0e0e0'; g.lineWidth = 6;
    g.beginPath(); g.moveTo(cx - 80, B); g.lineTo(cx, cy); g.lineTo(cx - 30, B); g.stroke();
    g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 1;
    for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R); g.stroke(); }
    g.strokeStyle = '#fafafa'; g.lineWidth = 4; g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.stroke();
    g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, R - 9, 0, Math.PI * 2); g.stroke();
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      g.fillStyle = '#b3e5fc'; g.beginPath(); g.ellipse(cx + Math.cos(a) * (R + 6), cy + Math.sin(a) * (R + 6), 6, 4, a, 0, Math.PI * 2); g.fill();
    }
    g.fillStyle = '#9e9e9e'; g.beginPath(); g.arc(cx, cy, 8, 0, Math.PI * 2); g.fill();
  }
  function towerBridge(g, x0, x1) {
    const tA = x0 + 170, tB = x1 - 170, dy = B - 60, top = B - 230, blue = '#4f7cac';
    g.fillStyle = blue; g.fillRect(x0, dy, x1 - x0, 10);
    g.strokeStyle = blue; g.lineWidth = 5;
    g.beginPath(); g.moveTo(x0, dy); g.quadraticCurveTo((x0 + tA) / 2, dy - 10, tA - 32, top + 70); g.stroke();
    g.beginPath(); g.moveTo(x1, dy); g.quadraticCurveTo((x1 + tB) / 2, dy - 10, tB + 32, top + 70); g.stroke();
    g.fillStyle = blue; g.fillRect(tA, top + 40, tB - tA, 14);
    g.strokeStyle = '#88aed6'; g.lineWidth = 1.5;
    for (let x = tA; x < tB; x += 12) { g.beginPath(); g.moveTo(x, top + 40); g.lineTo(x + 12, top + 54); g.stroke(); }
    for (const tx of [tA, tB]) {
      g.fillStyle = '#dccfae'; g.fillRect(tx - 32, top + 30, 64, B - top - 30);
      g.fillStyle = '#8a7d63'; g.fillRect(tx - 16, dy - 52, 32, 52); g.beginPath(); g.arc(tx, dy - 52, 16, Math.PI, 0); g.fill();
      g.fillStyle = '#6b7e92'; for (const yy of [top + 60, top + 100]) { g.fillRect(tx - 6, yy, 12, 20); }
      g.fillStyle = '#5b6f86'; g.beginPath(); g.moveTo(tx - 34, top + 30); g.lineTo(tx, top - 24); g.lineTo(tx + 34, top + 30); g.fill();
      for (const ox of [-36, 26]) {
        g.fillStyle = '#dccfae'; g.fillRect(tx + ox, top + 4, 10, 28);
        g.fillStyle = '#5b6f86'; g.beginPath(); g.moveTo(tx + ox - 1, top + 4); g.lineTo(tx + ox + 5, top - 14); g.lineTo(tx + ox + 11, top + 4); g.fill();
      }
      g.fillStyle = '#ffd54f'; g.fillRect(tx - 1.5, top - 36, 3, 14);
    }
  }
  const london = {
    name: '런던', desc: '빅벤 · 런던아이 · 타워브리지 · 빨간 2층 버스',
    sky: ['#9fb8cf', '#e9eef3'], sun: { x: 820, y: 100, r: 30, c: '#fdf6dc' },
    far: (g, w) => {
      cityFill(g, 71, 10, w - 100, 70, 170, ['#c3c8d0', '#b9bec7', '#cfd2d8'], null);
    },
    mid: (g, w) => {
      cityFill(g, 72, 20, w - 120, 50, 120, ['#a7765a', '#b48a6a', '#9c6f55', '#c9b49a'], 'rgba(255,245,220,0.7)',
        [[180, 640], [740, 1060], [1180, 1880]]);
      parliament(g, 320, 620);
      bigBen(g, 270);
      londonEye(g, 920);
      towerBridge(g, 1200, 1860);
    },
    ground: (g, w) => {
      g.fillStyle = '#9e9e9e'; g.fillRect(0, B - 2, w, 8);
      g.fillStyle = '#55575f'; g.fillRect(0, B + 6, w, H - B - 6);
      g.fillStyle = '#ffffff'; for (let x = 0; x < w; x += 50) g.fillRect(x, B + 30, 26, 3);
      for (const x of [120, 560]) {
        g.fillStyle = '#d32f2f'; rr(g, x, B - 26, 84, 46, 6); g.fill();
        g.fillStyle = '#b3e5fc';
        for (let k = 0; k < 5; k++) { g.fillRect(x + 6 + k * 15, B - 21, 11, 10); g.fillRect(x + 6 + k * 15, B - 4, 11, 9); }
        g.fillStyle = '#fff'; g.fillRect(x, B - 8, 84, 2);
        g.fillStyle = '#222'; g.beginPath(); g.arc(x + 18, B + 20, 7, 0, Math.PI * 2); g.arc(x + 66, B + 20, 7, 0, Math.PI * 2); g.fill();
      }
      g.fillStyle = '#d32f2f'; g.fillRect(820, B - 34, 18, 40); g.fillStyle = '#b3e5fc';
      for (let k = 0; k < 3; k++) g.fillRect(823, B - 26 + k * 9, 12, 6);
    },
  };

  // ---------- 8단계: 시카고 ----------
  function willis(g, cx) {
    g.fillStyle = '#2b2f36';
    g.fillRect(cx - 60, B - 280, 120, 280); g.fillRect(cx - 60, B - 335, 84, 60); g.fillRect(cx - 20, B - 395, 60, 65);
    g.strokeStyle = 'rgba(120,135,150,0.35)'; g.lineWidth = 1;
    for (let y = B - 390; y < B; y += 6) { g.beginPath(); g.moveTo(cx - 60, y); g.lineTo(cx + 60, y); g.stroke(); }
    g.fillStyle = '#5a6270'; g.fillRect(cx - 60, B - 200, 120, 4); g.fillRect(cx - 60, B - 120, 120, 4);
    g.fillStyle = '#f5f5f5'; g.fillRect(cx - 8, B - 460, 4, 66); g.fillRect(cx + 24, B - 448, 4, 54);
  }
  function hancockChicago(g, cx) {
    const top = B - 360, hw = (y) => 58 - 22 * (B - y) / 360;
    g.fillStyle = '#262a30';
    g.beginPath(); g.moveTo(cx - 58, B); g.lineTo(cx - 36, top); g.lineTo(cx + 36, top); g.lineTo(cx + 58, B); g.fill();
    g.strokeStyle = '#7c8794'; g.lineWidth = 2;
    for (let k = 0; k < 5; k++) {
      const y0 = B - k * 72, y1 = y0 - 72;
      g.beginPath(); g.moveTo(cx - hw(y0), y0); g.lineTo(cx + hw(y1), y1); g.moveTo(cx + hw(y0), y0); g.lineTo(cx - hw(y1), y1);
      g.moveTo(cx - hw(y1), y1); g.lineTo(cx + hw(y1), y1); g.stroke();
    }
    g.fillStyle = '#eeeeee'; g.fillRect(cx - 16, top - 70, 4, 70); g.fillRect(cx + 12, top - 70, 4, 70);
  }
  function marinaCity(g, cx) {
    for (const tx of [cx - 40, cx + 40]) {
      g.fillStyle = '#d8d3c8'; g.fillRect(tx - 18, B - 250, 36, 250);
      g.fillStyle = '#b8b2a5'; g.fillRect(tx - 24, B - 80, 48, 80);
      g.fillStyle = '#9a9488'; for (let y = B - 74; y < B; y += 10) g.fillRect(tx - 24, y, 48, 3);
      for (let y = B - 86; y > B - 252; y -= 9) {
        g.fillStyle = '#f4f1ea'; g.beginPath(); g.ellipse(tx, y, 26, 5, 0, 0, Math.PI); g.fill();
      }
    }
  }
  function cloudGate(g, cx) {
    g.fillStyle = '#c9c9c9'; g.fillRect(cx - 130, B - 6, 260, 6);
    const shape = () => { g.beginPath(); g.moveTo(cx - 90, B - 6); g.bezierCurveTo(cx - 112, B - 84, cx + 112, B - 84, cx + 90, B - 6); g.quadraticCurveTo(cx, B - 44, cx - 90, B - 6); g.closePath(); };
    const gr = g.createLinearGradient(0, B - 70, 0, B);
    gr.addColorStop(0, '#f7f9fb'); gr.addColorStop(0.45, '#9aa5b1'); gr.addColorStop(0.7, '#e2e8ee'); gr.addColorStop(1, '#7d8996');
    g.fillStyle = gr; shape(); g.fill();
    g.save(); shape(); g.clip();
    g.fillStyle = 'rgba(40,50,60,0.35)'; for (let x = cx - 70; x < cx + 70; x += 14) g.fillRect(x, B - 52, 6, 10 + (x % 28 ? 8 : 0));
    g.fillStyle = 'rgba(255,255,255,0.7)'; g.beginPath(); g.ellipse(cx - 30, B - 58, 30, 6, -0.1, 0, Math.PI * 2); g.fill();
    g.restore();
  }
  function waterTower(g, cx) {
    g.fillStyle = '#e6d8b5'; g.fillRect(cx - 34, B - 70, 68, 70); g.fillRect(cx - 12, B - 170, 24, 100);
    g.fillStyle = '#cdbd95';
    for (let x = cx - 34; x < cx + 34; x += 12) g.fillRect(x, B - 78, 7, 8);
    for (const ox of [-34, 26]) { g.fillRect(cx + ox, B - 96, 8, 26); }
    g.fillStyle = '#7b7b7b'; g.beginPath(); g.moveTo(cx - 12, B - 170); g.lineTo(cx, B - 210); g.lineTo(cx + 12, B - 170); g.fill();
    g.fillStyle = '#8a7a58'; g.fillRect(cx - 5, B - 150, 10, 16); g.fillRect(cx - 9, B - 40, 18, 40);
  }
  const chicago = {
    name: '시카고', desc: '윌리스 타워 · 존 핸콕 센터 · 클라우드 게이트 · 미시간 호수',
    sky: ['#6fb0e8', '#dff1ff'], sun: { x: 850, y: 90, r: 36, c: '#fff4b8' },
    far: (g, w) => {
      cityFill(g, 81, 10, w - 100, 120, 300, ['#a9bdd2', '#b6c8da', '#9db3ca'], null);
    },
    mid: (g, w) => {
      cityFill(g, 82, 20, w - 120, 90, 230, ['#6f7f93', '#8796a8', '#7c8a9c', '#a59a8c'], 'rgba(255,240,190,0.65)',
        [[300, 460], [640, 800], [930, 1070], [1150, 1450], [1500, 1600]]);
      willis(g, 380);
      hancockChicago(g, 720);
      marinaCity(g, 1000);
      cloudGate(g, 1300);
      waterTower(g, 1550);
      for (const x of [1180, 1420, 1650]) tree(g, x, B, 1, '#43a047');
    },
    ground: (g, w) => {
      g.fillStyle = '#b0bec5'; g.fillRect(0, B - 2, w, 10);
      g.fillStyle = '#3aa0c8'; g.fillRect(0, B + 8, w, H - B - 8);
      g.strokeStyle = 'rgba(255,255,255,0.45)'; g.lineWidth = 2;
      for (let x = 0; x < w; x += 36) { g.beginPath(); g.moveTo(x, B + 26 + (x % 72 ? 8 : 0)); g.quadraticCurveTo(x + 9, B + 20 + (x % 72 ? 8 : 0), x + 18, B + 26 + (x % 72 ? 8 : 0)); g.stroke(); }
      const x = 500;
      g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(x, B + 12); g.lineTo(x + 110, B + 12); g.lineTo(x + 98, B + 30); g.lineTo(x + 8, B + 30); g.fill();
      g.fillStyle = '#1565c0'; g.fillRect(x + 14, B, 76, 12); g.fillStyle = '#b3e5fc';
      for (let k = 0; k < 6; k++) g.fillRect(x + 18 + k * 12, B + 3, 8, 6);
    },
  };

  // ---------- 9단계: LA ----------
  function palm(g, x, base, h) {
    g.strokeStyle = '#8d6e4a'; g.lineWidth = 7; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x, base); g.quadraticCurveTo(x + 14, base - h * 0.6, x + 8, base - h); g.stroke();
    g.strokeStyle = '#6d5436'; g.lineWidth = 1.5;
    for (let k = 0.1; k < 0.95; k += 0.08) { const yy = base - h * k, xx = x + 14 * 2 * k * (1 - k) + 8 * k * k; g.beginPath(); g.moveTo(xx - 4, yy); g.lineTo(xx + 4, yy - 2); g.stroke(); }
    g.strokeStyle = '#2e8b3e'; g.lineWidth = 5;
    const tx = x + 8, ty = base - h;
    for (let i = 0; i < 7; i++) {
      const a = -Math.PI + (i / 6) * Math.PI, ex = tx + Math.cos(a) * 34, ey = ty + Math.sin(a) * 12 + 14;
      g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo(tx + Math.cos(a) * 20, ty - 14, ex, ey); g.stroke();
    }
    g.lineCap = 'butt';
  }
  function griffith(g, cx) {
    g.fillStyle = '#b8977a'; g.beginPath(); g.moveTo(cx - 200, B); g.quadraticCurveTo(cx, B - 200, cx + 200, B); g.fill();
    const base = B - 96;
    g.fillStyle = '#fafafa'; g.fillRect(cx - 80, base - 34, 160, 34);
    g.fillStyle = '#e0e0e0'; for (let x = cx - 70; x < cx + 70; x += 14) g.fillRect(x, base - 28, 5, 26);
    g.fillStyle = '#4f6460'; g.beginPath(); g.arc(cx, base - 34, 30, Math.PI, 0); g.fill();
    g.beginPath(); g.arc(cx - 66, base - 34, 13, Math.PI, 0); g.arc(cx + 66, base - 34, 13, Math.PI, 0); g.fill();
    g.fillStyle = '#fafafa'; g.fillRect(cx - 34, base - 40, 68, 6);
  }
  function downtownLA(g, x0) {
    building(g, x0, 60, 220, '#8fb3d3', 'rgba(255,255,255,0.5)');
    building(g, x0 + 70, 70, 260, '#a9c4dc', 'rgba(255,255,255,0.5)');
    // US 뱅크 타워 느낌 (둥근 꼭대기)
    g.fillStyle = '#c2c9d1'; g.fillRect(x0 + 150, B - 320, 56, 320);
    g.fillStyle = '#d9dee3'; g.fillRect(x0 + 156, B - 340, 44, 20); g.fillRect(x0 + 164, B - 352, 28, 12);
    windows(g, x0 + 150, B - 320, 56, 320, '#8797a8', 6, 7, 10, 11);
    // 돛 모양 꼭대기 빌딩
    g.fillStyle = '#5f8fbf'; g.fillRect(x0 + 216, B - 300, 66, 300);
    g.beginPath(); g.moveTo(x0 + 216, B - 300); g.quadraticCurveTo(x0 + 270, B - 320, x0 + 282, B - 360); g.lineTo(x0 + 282, B - 300); g.fill();
    g.fillStyle = '#eceff1'; g.fillRect(x0 + 280, B - 400, 3, 42);
    windows(g, x0 + 216, B - 300, 66, 300, 'rgba(255,255,255,0.45)', 6, 7, 10, 11);
    building(g, x0 + 292, 60, 180, '#7ea3c4', 'rgba(255,255,255,0.5)');
  }
  function pier(g, x0, x1) {
    g.fillStyle = '#7a5a3a'; g.fillRect(x0, B - 40, x1 - x0, 8);
    for (let x = x0 + 6; x < x1; x += 26) g.fillRect(x, B - 32, 5, 32);
    const cx = x0 + 120, cy = B - 140, R = 82, cols = ['#ff5252', '#ffca28', '#66bb6a', '#42a5f5', '#ab47bc', '#ff7043'];
    g.strokeStyle = '#eceff1'; g.lineWidth = 5; g.beginPath(); g.moveTo(cx - 40, B - 40); g.lineTo(cx, cy); g.lineTo(cx + 40, B - 40); g.stroke();
    g.lineWidth = 1.5; g.strokeStyle = 'rgba(255,255,255,0.8)';
    for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R); g.stroke(); }
    g.lineWidth = 5;
    for (let i = 0; i < 6; i++) { g.strokeStyle = cols[i]; g.beginPath(); g.arc(cx, cy, R, (i / 6) * Math.PI * 2, ((i + 1) / 6) * Math.PI * 2); g.stroke(); }
    for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; g.fillStyle = cols[i % 6]; g.beginPath(); g.arc(cx + Math.cos(a) * R, cy + Math.sin(a) * R + 6, 5, 0, Math.PI * 2); g.fill(); }
    const rx0 = x0 + 230, rx1 = x1 - 10;
    g.strokeStyle = '#9e9e9e'; g.lineWidth = 2;
    const ty = (x) => B - 90 - Math.sin((x - rx0) / 30) * 30 - (x - rx0) * 0.05;
    for (let x = rx0; x <= rx1; x += 16) { g.beginPath(); g.moveTo(x, B - 40); g.lineTo(x, ty(x)); g.stroke(); }
    g.strokeStyle = '#e53935'; g.lineWidth = 5; g.beginPath();
    for (let x = rx0; x <= rx1; x += 4) { if (x === rx0) g.moveTo(x, ty(x)); else g.lineTo(x, ty(x)); }
    g.stroke();
  }
  const la = {
    name: 'LA', desc: '할리우드 사인 · 그리피스 천문대 · 야자수 · 산타모니카 해변',
    sky: ['#ff9e7a', '#ffe3a3'], sun: { x: 760, y: 180, r: 56, c: '#ffb74d' },
    far: (g, w) => {
      hills(g, w, 380, '#d9b48f', [[2, 40, 0.2], [5, 18, 1.4], [11, 6, 0.3]]);
      g.fillStyle = '#c99f78'; g.beginPath(); g.moveTo(300, B); g.quadraticCurveTo(640, 150, 980, B); g.fill();
      g.fillStyle = '#ffffff'; g.font = 'bold 30px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
      'HOLLYWOOD'.split('').forEach((ch, i) => g.fillText(ch, 530 + i * 28, 336 + (i % 2) * 3));
      hills(g, w, 450, '#b98f6a', [[3, 14, 1], [7, 6, 2]]);
    },
    mid: (g, w) => {
      griffith(g, 300);
      downtownLA(g, 620);
      pier(g, 1300, 1820);
      for (const x of [80, 540, 1000, 1090, 1180, 1250, 1860]) palm(g, x, B, 130 + (x % 3) * 20);
    },
    ground: (g, w) => {
      g.fillStyle = '#f2d49b'; g.fillRect(0, B - 4, w, 22);
      g.fillStyle = '#2fa4d8'; g.fillRect(0, B + 18, w, H - B - 18);
      g.fillStyle = '#ffffff';
      g.beginPath(); g.moveTo(0, B + 18);
      for (let x = 0; x <= w; x += 20) g.quadraticCurveTo(x + 10, B + 24, x + 20, B + 18);
      g.lineTo(w, B + 22); g.lineTo(0, B + 22); g.fill();
      for (const [x, c] of [[160, '#ff5252'], [520, '#42a5f5'], [800, '#ffca28']]) {
        g.strokeStyle = '#795548'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, B + 12); g.lineTo(x, B - 24); g.stroke();
        g.fillStyle = c; g.beginPath(); g.moveTo(x - 24, B - 16); g.quadraticCurveTo(x, B - 40, x + 24, B - 16); g.fill();
      }
      g.fillStyle = '#ff7043'; g.save(); g.translate(330, B + 4); g.rotate(-0.3); rr(g, -6, -22, 12, 40, 6); g.fill(); g.restore();
    },
  };

  // ---------- 10단계: 우주 ----------
  function planetEarth(g, x, y, r) {
    g.fillStyle = 'rgba(120,180,255,0.25)'; g.beginPath(); g.arc(x, y, r + 8, 0, Math.PI * 2); g.fill();
    g.save(); g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.clip();
    g.fillStyle = '#2f7fd8'; g.fillRect(x - r, y - r, r * 2, r * 2);
    g.fillStyle = '#4caf50';
    g.beginPath(); g.ellipse(x - 14, y - 10, 20, 14, 0.4, 0, Math.PI * 2); g.ellipse(x + 20, y + 16, 16, 22, -0.3, 0, Math.PI * 2); g.ellipse(x - 30, y + 28, 10, 8, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.7)'; g.beginPath(); g.ellipse(x + 4, y - 30, 24, 5, 0.1, 0, Math.PI * 2); g.ellipse(x - 10, y + 6, 18, 4, -0.2, 0, Math.PI * 2); g.fill();
    g.fillStyle = 'rgba(0,0,30,0.35)'; g.beginPath(); g.arc(x + r * 0.5, y + r * 0.3, r, 0, Math.PI * 2); g.fill();
    g.restore();
  }
  function saturn(g, x, y, r) {
    g.strokeStyle = '#e8d3a2'; g.lineWidth = 6;
    g.beginPath(); g.ellipse(x, y, r * 2, r * 0.45, -0.25, Math.PI, Math.PI * 2); g.stroke();
    const gr = g.createLinearGradient(x, y - r, x, y + r); gr.addColorStop(0, '#f3d9a4'); gr.addColorStop(1, '#c79a5b');
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
    g.fillStyle = 'rgba(160,110,60,0.35)'; g.fillRect(x - r, y - 6, r * 2, 5); g.fillRect(x - r, y + 10, r * 2, 4);
    g.strokeStyle = '#e8d3a2'; g.lineWidth = 6;
    g.beginPath(); g.ellipse(x, y, r * 2, r * 0.45, -0.25, 0, Math.PI); g.stroke();
  }
  function spaceStation(g, cx, cy) {
    g.fillStyle = '#9e9e9e'; g.fillRect(cx - 170, cy - 3, 340, 6);
    for (const sx of [-150, -100, 100, 150]) {
      for (const sy of [-44, 8]) {
        g.fillStyle = '#1e3a8a'; g.fillRect(cx + sx - 20, cy + sy, 40, 36);
        g.strokeStyle = '#60a5fa'; g.lineWidth = 1;
        for (let k = 1; k < 4; k++) { g.beginPath(); g.moveTo(cx + sx - 20 + k * 10, cy + sy); g.lineTo(cx + sx - 20 + k * 10, cy + sy + 36); g.stroke(); }
        g.beginPath(); g.moveTo(cx + sx - 20, cy + sy + 18); g.lineTo(cx + sx + 20, cy + sy + 18); g.stroke();
      }
    }
    g.fillStyle = '#eceff1'; rr(g, cx - 60, cy - 14, 120, 28, 12); g.fill();
    g.fillStyle = '#cfd8dc'; rr(g, cx - 14, cy - 40, 28, 80, 12); g.fill();
    g.fillStyle = '#90caf9'; for (const ox of [-40, -20, 20, 40]) { g.beginPath(); g.arc(cx + ox, cy, 4, 0, Math.PI * 2); g.fill(); }
  }
  function astronaut(g, x, y) {
    g.save(); g.translate(x, y); g.rotate(-0.3);
    g.fillStyle = '#cfd8dc'; rr(g, -18, -6, 12, 30, 4); g.fill();
    g.fillStyle = '#fafafa'; rr(g, -10, -4, 24, 30, 8); g.fill();
    g.fillRect(-16, 22, 10, 18); g.fillRect(4, 22, 10, 18);
    g.fillRect(12, 0, 16, 8); g.fillRect(-20, 4, 12, 8);
    g.beginPath(); g.arc(2, -16, 15, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#263238'; g.beginPath(); g.ellipse(5, -16, 10, 8, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.6)'; g.beginPath(); g.ellipse(1, -19, 3, 2, -0.5, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#e53935'; g.fillRect(-4, 4, 8, 5);
    g.restore();
  }
  function spaceRocket(g, x, y) {
    g.save(); g.translate(x, y); g.rotate(0.5);
    g.fillStyle = '#ff9800'; g.beginPath(); g.moveTo(-8, 40); g.lineTo(0, 70); g.lineTo(8, 40); g.fill();
    g.fillStyle = '#ffeb3b'; g.beginPath(); g.moveTo(-4, 40); g.lineTo(0, 58); g.lineTo(4, 40); g.fill();
    g.fillStyle = '#e53935'; g.beginPath(); g.moveTo(-12, 20); g.lineTo(-22, 42); g.lineTo(-12, 38); g.fill(); g.beginPath(); g.moveTo(12, 20); g.lineTo(22, 42); g.lineTo(12, 38); g.fill();
    g.fillStyle = '#fafafa'; g.beginPath(); g.moveTo(-12, 40); g.lineTo(-12, -10); g.quadraticCurveTo(0, -46, 12, -10); g.lineTo(12, 40); g.fill();
    g.fillStyle = '#4fc3f7'; g.beginPath(); g.arc(0, 0, 6, 0, Math.PI * 2); g.fill();
    g.restore();
  }
  const space = {
    name: '우주', desc: '지구 · 토성 · 우주정거장 · 달 표면',
    sky: ['#070b24', '#2a1b5e'], sun: null, noClouds: true, stars: true,
    far: (g, w) => {
      const r = rng(91);
      for (let i = 0; i < 220; i++) {
        g.fillStyle = `rgba(255,255,255,${0.3 + r() * 0.6})`;
        g.beginPath(); g.arc(r() * w, r() * 470, 0.6 + r() * 1.4, 0, Math.PI * 2); g.fill();
      }
      const neb = g.createRadialGradient(1000, 200, 10, 1000, 200, 180);
      neb.addColorStop(0, 'rgba(190,120,255,0.35)'); neb.addColorStop(1, 'rgba(190,120,255,0)');
      g.fillStyle = neb; g.fillRect(800, 0, 400, 400);
      planetEarth(g, 360, 150, 56);
      saturn(g, 1450, 190, 40);
      g.fillStyle = '#cfcfd6'; g.beginPath(); g.arc(1780, 90, 18, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#b0b0ba'; g.beginPath(); g.arc(1774, 85, 4, 0, Math.PI * 2); g.arc(1786, 96, 3, 0, Math.PI * 2); g.fill();
    },
    mid: (g, w) => {
      spaceStation(g, 620, 230);
      const sx = 1150, sy = 170;
      g.fillStyle = '#ffca28'; g.fillRect(sx - 14, sy - 12, 28, 24);
      g.fillStyle = '#1e3a8a'; g.fillRect(sx - 64, sy - 8, 44, 16); g.fillRect(sx + 20, sy - 8, 44, 16);
      g.strokeStyle = '#bdbdbd'; g.lineWidth = 2; g.beginPath(); g.moveTo(sx, sy - 12); g.lineTo(sx, sy - 30); g.stroke();
      g.fillStyle = '#e0e0e0'; g.beginPath(); g.arc(sx, sy - 32, 6, Math.PI, 0); g.fill();
      spaceRocket(g, 1500, 330);
      astronaut(g, 1760, 250);
      astronaut(g, 160, 300);
    },
    ground: (g, w) => {
      g.fillStyle = '#a4a4b0';
      g.beginPath(); g.moveTo(0, H);
      for (let x = 0; x <= w; x += 20) g.lineTo(x, B - 4 + Math.sin((x / w) * Math.PI * 2 * 6) * 4);
      g.lineTo(w, H); g.fill();
      const r = rng(97);
      for (let i = 0; i < 14; i++) {
        const x = 30 + r() * (w - 60), y = B + 12 + r() * 30, rw = 10 + r() * 22;
        g.fillStyle = '#8c8c99'; g.beginPath(); g.ellipse(x, y, rw, rw * 0.3, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#b8b8c4'; g.beginPath(); g.ellipse(x, y + 2, rw * 0.8, rw * 0.18, 0, 0, Math.PI); g.fill();
      }
      g.strokeStyle = '#eee'; g.lineWidth = 2; g.beginPath(); g.moveTo(700, B + 6); g.lineTo(700, B - 40); g.stroke();
      g.fillStyle = '#ff5252'; g.fillRect(701, B - 40, 22, 14);
    },
  };

  // ---------- 11단계: 샌프란시스코 ----------
  function goldenGate(g, x0, x1) {
    const red = '#c0392b', dark = '#962d22', tA = x0 + 170, tB = x1 - 170, top = B - 300, dy = B - 85;
    g.strokeStyle = red; g.lineWidth = 4;
    const cable = (ax, ay, cx, cy, bx, by) => {
      g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo(cx, cy, bx, by); g.stroke();
      g.save(); g.strokeStyle = 'rgba(150,40,30,0.7)'; g.lineWidth = 1;
      for (let x = Math.min(ax, bx) + 8; x < Math.max(ax, bx) - 4; x += 12) {
        const t = (x - ax) / (bx - ax);
        const y = (1 - t) * (1 - t) * ay + 2 * t * (1 - t) * cy + t * t * by;
        g.beginPath(); g.moveTo(x, y); g.lineTo(x, dy); g.stroke();
      }
      g.restore();
    };
    cable(x0, dy, (x0 + tA) / 2, dy - 10, tA, top + 12);
    cable(tA, top + 12, (tA + tB) / 2, dy + 70, tB, top + 12);
    cable(tB, top + 12, (tB + x1) / 2, dy - 10, x1, dy);
    g.fillStyle = red; g.fillRect(x0, dy, x1 - x0, 9);
    g.fillStyle = dark; g.fillRect(x0, dy + 9, x1 - x0, 6);
    g.strokeStyle = dark; g.lineWidth = 1.5;
    for (let x = x0; x < x1; x += 14) { g.beginPath(); g.moveTo(x, dy + 9); g.lineTo(x + 7, dy + 15); g.lineTo(x + 14, dy + 9); g.stroke(); }
    for (const tx of [tA, tB]) {
      g.fillStyle = red; g.fillRect(tx - 24, top, 14, B - top); g.fillRect(tx + 10, top, 14, B - top);
      g.fillStyle = dark; g.fillRect(tx + 18, top, 6, B - top);
      g.fillStyle = red; for (const y of [top, top + 60, top + 125, dy - 34]) g.fillRect(tx - 24, y, 48, 12);
      g.fillStyle = '#9e9e9e'; g.fillRect(tx - 30, B - 12, 60, 12);
    }
  }
  function transamerica(g, cx) {
    g.fillStyle = '#eef1f4'; g.beginPath(); g.moveTo(cx - 34, B); g.lineTo(cx - 4, B - 330); g.lineTo(cx + 4, B - 330); g.lineTo(cx + 34, B); g.fill();
    g.fillStyle = '#d5dbe1'; g.beginPath(); g.moveTo(cx, B - 330); g.lineTo(cx + 4, B - 330); g.lineTo(cx + 34, B); g.lineTo(cx, B); g.fill();
    g.fillStyle = '#e3e8ec';
    g.beginPath(); g.moveTo(cx - 22, B - 160); g.lineTo(cx - 30, B - 160); g.lineTo(cx - 12, B - 240); g.lineTo(cx - 10, B - 220); g.fill();
    g.beginPath(); g.moveTo(cx + 22, B - 160); g.lineTo(cx + 30, B - 160); g.lineTo(cx + 12, B - 240); g.lineTo(cx + 10, B - 220); g.fill();
    g.fillStyle = '#9fb0c0';
    for (let y = B - 310; y < B - 10; y += 9) { const hw = 34 * (B - y) / 330 - 4; for (let x = cx - hw; x < cx + hw; x += 6) g.fillRect(x, y, 2, 4); }
    g.fillStyle = '#cfd8dc'; g.fillRect(cx - 1, B - 368, 2, 40);
  }
  function paintedLady(g, x, w, h, col) {
    g.fillStyle = col; g.fillRect(x, B - h, w, h);
    g.fillStyle = '#fafafa'; g.fillRect(x - 2, B - h, w + 4, 5);
    g.fillStyle = col; g.beginPath(); g.moveTo(x - 4, B - h); g.lineTo(x + w / 2, B - h - 34); g.lineTo(x + w + 4, B - h); g.fill();
    g.strokeStyle = '#fafafa'; g.lineWidth = 3; g.stroke();
    g.fillStyle = '#ffffff'; g.fillRect(x + 6, B - h + 14, 22, h - 50);
    g.fillStyle = '#5c7a99'; g.fillRect(x + 9, B - h + 18, 7, 18); g.fillRect(x + 18, B - h + 18, 7, 18); g.fillRect(x + 9, B - h + 44, 7, 18); g.fillRect(x + 18, B - h + 44, 7, 18);
    g.fillRect(x + w - 20, B - h + 18, 10, 16); g.fillRect(x + w / 2 - 4, B - h - 20, 8, 12);
    g.fillStyle = '#6d4c41'; g.fillRect(x + w - 22, B - 30, 14, 30);
    g.fillStyle = '#fafafa'; g.fillRect(x + w - 26, B - 34, 22, 4);
  }
  function cableCar(g, x) {
    g.fillStyle = '#c62828'; rr(g, x, B - 30, 90, 26, 5); g.fill();
    g.fillStyle = '#fff3e0'; g.fillRect(x + 4, B - 26, 82, 10);
    g.fillStyle = '#5d4037'; for (let k = 0; k < 6; k++) g.fillRect(x + 8 + k * 13, B - 25, 8, 8);
    g.fillStyle = '#8d6e63'; g.fillRect(x - 4, B - 34, 98, 5);
    g.fillStyle = '#222'; g.beginPath(); g.arc(x + 18, B - 2, 5, 0, Math.PI * 2); g.arc(x + 72, B - 2, 5, 0, Math.PI * 2); g.fill();
  }
  const sanfrancisco = {
    name: '샌프란시스코', desc: '금문교 · 트랜스아메리카 피라미드 · 페인티드 레이디 · 케이블카',
    sky: ['#7fb9e6', '#e7f2fb'], sun: { x: 820, y: 95, r: 34, c: '#fff4c4' },
    far: (g, w) => {
      hills(g, w, 360, '#a7c4a0', [[2, 36, 0.4], [5, 16, 1.6], [9, 6, 0.3]]);
      g.fillStyle = 'rgba(255,255,255,0.55)';
      for (let x = 0; x < w; x += 160) { g.beginPath(); g.ellipse(x + 60, 390, 140, 22, 0, 0, Math.PI * 2); g.fill(); }
      hills(g, w, 430, '#93b48a', [[3, 14, 1], [7, 6, 2]]);
    },
    mid: (g, w) => {
      cityFill(g, 111, 1050, 1340, 60, 160, ['#d7d2c8', '#c9c4bb', '#e1ddd4'], 'rgba(120,140,160,0.6)');
      goldenGate(g, 120, 980);
      transamerica(g, 1200);
      ['#f8bbd0', '#b3e5fc', '#fff59d', '#c5e1a5', '#d1c4e9'].forEach((c, i) => paintedLady(g, 1370 + i * 72, 64, 120 + (i % 2) * 10, c));
      g.fillStyle = '#86b36e'; g.beginPath(); g.moveTo(1740, B); g.quadraticCurveTo(1830, B - 90, 1910, B); g.fill();
      g.fillStyle = '#f5f5f5'; g.fillRect(1818, B - 150, 22, 104); g.fillStyle = '#e0e0e0'; g.fillRect(1814, B - 156, 30, 8);
      g.fillStyle = '#90a4ae'; for (let k = 0; k < 4; k++) g.fillRect(1820 + k * 5, B - 148, 2, 10);
      cableCar(g, 1600);
    },
    ground: (g, w) => {
      g.fillStyle = '#9e9e9e'; g.fillRect(0, B - 2, w, 8);
      g.fillStyle = '#2f80c2'; g.fillRect(0, B + 6, w, H - B - 6);
      g.strokeStyle = 'rgba(255,255,255,0.45)'; g.lineWidth = 2;
      for (let x = 0; x < w; x += 40) { g.beginPath(); g.moveTo(x, B + 24 + (x % 80 ? 8 : 0)); g.quadraticCurveTo(x + 10, B + 18 + (x % 80 ? 8 : 0), x + 20, B + 24 + (x % 80 ? 8 : 0)); g.stroke(); }
      for (const x of [200, 640]) {
        g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(x, B + 14); g.lineTo(x + 70, B + 14); g.lineTo(x + 62, B + 26); g.lineTo(x + 6, B + 26); g.fill();
        g.fillStyle = '#ffca28'; g.fillRect(x + 14, B + 4, 40, 10);
      }
    },
  };

  // ---------- 12단계: 워싱턴 DC ----------
  function cherryTree(g, x, base, s = 1) {
    g.fillStyle = '#6d4c41'; g.fillRect(x - 3 * s, base - 20 * s, 6 * s, 20 * s);
    g.fillStyle = '#f8bbd0';
    g.beginPath(); g.arc(x, base - 30 * s, 16 * s, 0, Math.PI * 2); g.arc(x - 12 * s, base - 22 * s, 11 * s, 0, Math.PI * 2); g.arc(x + 12 * s, base - 22 * s, 11 * s, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#f48fb1'; for (const [dx, dy] of [[-6, -34], [8, -28], [-12, -20], [4, -20]]) { g.beginPath(); g.arc(x + dx * s, base + dy * s, 2.5 * s, 0, Math.PI * 2); g.fill(); }
  }
  function washingtonMonument(g, cx) {
    g.fillStyle = '#f3f1ea'; g.beginPath(); g.moveTo(cx - 18, B); g.lineTo(cx - 12, B - 380); g.lineTo(cx, B - 410); g.lineTo(cx + 12, B - 380); g.lineTo(cx + 18, B); g.fill();
    g.fillStyle = '#d9d5c8'; g.beginPath(); g.moveTo(cx, B - 410); g.lineTo(cx + 12, B - 380); g.lineTo(cx + 18, B); g.lineTo(cx + 2, B); g.fill();
    g.fillStyle = '#e8e2d2'; g.fillRect(cx - 14, B - 150, 30, 3);
    for (let k = -3; k <= 3; k++) {
      const x = cx + k * 16; g.strokeStyle = '#bbb'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, B); g.lineTo(x, B - 30); g.stroke();
      g.fillStyle = k % 2 ? '#e53935' : '#1e40af'; g.fillRect(x + 1, B - 30, 8, 5);
    }
  }
  function capitol(g, cx) {
    g.fillStyle = '#f7f5ef'; g.fillRect(cx - 230, B - 80, 460, 80);
    g.fillStyle = '#d9d4c7'; for (let x = cx - 222; x < cx + 222; x += 14) if (Math.abs(x - cx) > 92) g.fillRect(x, B - 70, 4, 56);
    g.fillStyle = '#ffffff'; g.fillRect(cx - 92, B - 112, 184, 112);
    g.fillStyle = '#d9d4c7'; for (let x = cx - 80; x < cx + 80; x += 16) g.fillRect(x, B - 100, 6, 74);
    g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(cx - 96, B - 112); g.lineTo(cx, B - 140); g.lineTo(cx + 96, B - 112); g.fill();
    g.fillStyle = '#f3f0e8'; g.fillRect(cx - 62, B - 190, 124, 52);
    g.fillStyle = '#d0cabc'; for (let x = cx - 56; x < cx + 56; x += 12) g.fillRect(x, B - 186, 5, 44);
    const dg = g.createLinearGradient(cx - 62, 0, cx + 62, 0); dg.addColorStop(0, '#e0dbcf'); dg.addColorStop(0.4, '#ffffff'); dg.addColorStop(1, '#c9c2b2');
    g.fillStyle = dg; g.beginPath(); g.ellipse(cx, B - 190, 62, 70, 0, Math.PI, 0); g.fill();
    g.strokeStyle = 'rgba(150,140,120,0.5)'; g.lineWidth = 1.2;
    for (const k of [0.3, 0.6, 0.85]) { g.beginPath(); g.ellipse(cx, B - 190, 62 * k, 70, 0, Math.PI, 0); g.stroke(); }
    g.fillStyle = '#f7f5ef'; g.fillRect(cx - 12, B - 278, 24, 20);
    g.beginPath(); g.arc(cx, B - 278, 12, Math.PI, 0); g.fill();
    g.fillStyle = '#8d8d8d'; g.fillRect(cx - 2, B - 304, 4, 16); g.beginPath(); g.arc(cx, B - 306, 4, 0, Math.PI * 2); g.fill();
  }
  function whiteHouse(g, cx) {
    g.fillStyle = '#fafafa'; g.fillRect(cx - 140, B - 84, 280, 84);
    g.fillStyle = '#9fb3c8';
    for (let x = cx - 128; x < cx + 128; x += 22) { if (Math.abs(x - cx + 4) < 46) continue; g.fillRect(x, B - 72, 10, 16); g.fillRect(x, B - 38, 10, 16); }
    g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(cx, B - 4, 50, 14, 0, Math.PI, 0); g.fill();
    g.fillStyle = '#e0e0e0'; for (let x = cx - 40; x <= cx + 36; x += 13) g.fillRect(x, B - 88, 6, 84);
    g.fillStyle = '#f0f0f0'; g.fillRect(cx - 52, B - 96, 104, 10); g.fillRect(cx - 144, B - 92, 288, 8);
    g.strokeStyle = '#bbb'; g.lineWidth = 2; g.beginPath(); g.moveTo(cx, B - 96); g.lineTo(cx, B - 130); g.stroke();
    for (let k = 0; k < 5; k++) { g.fillStyle = k % 2 ? '#fff' : '#e53935'; g.fillRect(cx + 1, B - 130 + k * 3, 22, 3); }
    g.fillStyle = '#1e40af'; g.fillRect(cx + 1, B - 130, 9, 9);
  }
  function lincolnMemorial(g, cx) {
    g.fillStyle = '#d9d4c7'; g.fillRect(cx - 120, B - 18, 240, 18); g.fillRect(cx - 108, B - 28, 216, 10);
    g.fillStyle = '#f5f2ea'; g.fillRect(cx - 100, B - 120, 200, 92);
    g.fillStyle = '#7c7466'; g.fillRect(cx - 90, B - 108, 180, 80);
    g.fillStyle = '#f5f2ea'; for (let i = 0; i < 12; i++) g.fillRect(cx - 96 + i * 16.6, B - 110, 9, 82);
    g.fillStyle = '#ece7dc'; g.fillRect(cx - 104, B - 140, 208, 22); g.fillRect(cx - 90, B - 158, 180, 18);
    g.fillStyle = '#c9c2b2'; g.fillRect(cx - 14, B - 64, 28, 30);
  }
  const washington = {
    name: '워싱턴 DC', desc: '국회의사당 · 워싱턴 기념탑 · 백악관 · 링컨 기념관 · 벚꽃',
    sky: ['#79b8ee', '#eaf5ff'], sun: { x: 820, y: 90, r: 34, c: '#fff5c8' },
    far: (g, w) => {
      hills(g, w, 420, '#a8d19e', [[2, 18, 0.4], [6, 8, 1.4]]);
      const r = rng(121); for (let x = 20; x < w; x += 40 + r() * 30) tree(g, x, 440, 0.9 + r() * 0.4, '#7cb86f');
    },
    mid: (g, w) => {
      washingtonMonument(g, 260);
      capitol(g, 720);
      whiteHouse(g, 1220);
      lincolnMemorial(g, 1640);
      for (const x of [90, 420, 480, 990, 1050, 1420, 1830, 1880]) cherryTree(g, x, B, 1.2);
    },
    ground: (g, w) => {
      g.fillStyle = '#8bc34a'; g.fillRect(0, B - 4, w, 12);
      g.fillStyle = '#cfd8dc'; g.fillRect(0, B + 8, w, 6);
      g.fillStyle = '#6fb3e0'; g.fillRect(0, B + 14, w, 22);
      g.fillStyle = 'rgba(255,255,255,0.35)'; for (let x = 10; x < w; x += 60) g.fillRect(x, B + 22, 26, 2);
      g.fillStyle = '#cfd8dc'; g.fillRect(0, B + 36, w, H - B - 36);
      g.fillStyle = '#f8bbd0'; for (let x = 7; x < w; x += 31) { g.beginPath(); g.arc(x, B + 4, 2, 0, Math.PI * 2); g.fill(); }
    },
  };

  // ---------- 13단계: 세종시 ----------
  function govComplex(g, x0, x1) {
    const r = rng(131); let x = x0, h = 60;
    while (x < x1) {
      const w = 70 + r() * 30; h = Math.max(45, Math.min(100, h + (r() - 0.5) * 30));
      g.fillStyle = '#e8eaed'; g.fillRect(x, B - h, w + 2, h);
      g.fillStyle = '#8fb0cc'; for (let yy = B - h + 14; yy < B - 8; yy += 12) g.fillRect(x + 4, yy, w - 6, 5);
      g.fillStyle = '#7cb342'; g.fillRect(x - 1, B - h - 7, w + 4, 8);
      for (let tx = x + 10; tx < x + w; tx += 22) { g.fillStyle = '#558b2f'; g.beginPath(); g.arc(tx, B - h - 10, 6, 0, Math.PI * 2); g.fill(); }
      x += w;
    }
  }
  function sejongLibrary(g, cx) {
    g.fillStyle = '#f5f5f5';
    g.beginPath(); g.moveTo(cx - 130, B); g.lineTo(cx - 130, B - 60); g.quadraticCurveTo(cx + 10, B - 60, cx + 130, B - 160); g.lineTo(cx + 130, B); g.closePath(); g.fill();
    g.strokeStyle = '#bdbdbd'; g.lineWidth = 3; g.beginPath(); g.moveTo(cx - 130, B - 60); g.quadraticCurveTo(cx + 10, B - 60, cx + 130, B - 160); g.stroke();
    g.fillStyle = '#90caf9'; g.fillRect(cx - 124, B - 46, 248, 30);
    g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 1; for (let x = cx - 120; x < cx + 124; x += 12) { g.beginPath(); g.moveTo(x, B - 46); g.lineTo(x, B - 16); g.stroke(); }
  }
  function ieungBridge(g, cx) {
    g.strokeStyle = '#b0bec5'; g.lineWidth = 4;
    for (let k = -4; k <= 4; k++) { const x = cx + k * 38; g.beginPath(); g.moveTo(x, B - 30); g.lineTo(x, B); g.stroke(); }
    g.strokeStyle = '#eceff1'; g.lineWidth = 12; g.beginPath(); g.ellipse(cx, B - 40, 180, 30, 0, 0, Math.PI * 2); g.stroke();
    g.strokeStyle = '#90a4ae'; g.lineWidth = 2; g.beginPath(); g.ellipse(cx, B - 46, 180, 30, 0, 0, Math.PI * 2); g.stroke();
    g.strokeStyle = '#4fc3f7'; g.lineWidth = 3; g.beginPath(); g.ellipse(cx, B - 34, 182, 31, 0, 0.1, Math.PI - 0.1); g.stroke();
  }
  function apartment(g, x, w, h, col, num) {
    g.fillStyle = col; g.fillRect(x, B - h, w, h);
    g.fillStyle = 'rgba(255,255,255,0.85)'; for (let yy = B - h + 10; yy < B - 6; yy += 10) g.fillRect(x + 4, yy, w - 8, 4);
    g.fillStyle = '#5d6d7e'; g.font = 'bold 13px sans-serif'; g.textAlign = 'center'; g.fillText(num, x + w / 2, B - h + 4 + 13);
  }
  const sejong = {
    name: '세종', desc: '정부세종청사 · 국립세종도서관 · 이응다리 · 세종호수공원',
    sky: ['#86cff5', '#effaff'], sun: { x: 830, y: 95, r: 36, c: '#fff1a8' },
    far: (g, w) => {
      hills(g, w, 370, '#94c3a0', [[2, 34, 0.9], [4, 18, 0.2], [9, 6, 1.4]]);
      hills(g, w, 430, '#7fb48b', [[3, 14, 1.7], [8, 5, 0.6]]);
    },
    mid: (g, w) => {
      govComplex(g, 40, 760);
      sejongLibrary(g, 940);
      ieungBridge(g, 1320);
      ['#f3e5d8', '#e3ecf3', '#efe7f5', '#e8f3e3'].forEach((c, i) => apartment(g, 1560 + i * 82, 62, 200 + (i % 2) * 40, c, `${101 + i}동`));
      for (const x of [800, 1100, 1530]) tree(g, x, B, 1.1, '#43a047');
    },
    ground: (g, w) => {
      g.fillStyle = '#8bc34a'; g.fillRect(0, B - 4, w, 14);
      g.fillStyle = '#4fb0e5'; g.fillRect(0, B + 10, w, H - B - 10);
      g.fillStyle = 'rgba(255,255,255,0.4)'; for (let x = 15; x < w; x += 55) g.fillRect(x, B + 24 + (x % 110 ? 8 : 0), 24, 3);
      for (const x of [260, 700]) {
        g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(x, B + 22, 16, 8, 0, 0, Math.PI * 2); g.fill();
        g.beginPath(); g.arc(x + 12, B + 12, 7, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#ff7043'; g.beginPath(); g.moveTo(x + 18, B + 11); g.lineTo(x + 25, B + 13); g.lineTo(x + 18, B + 15); g.fill();
      }
    },
  };

  // ---------- 14단계: 마드리드 ----------
  function royalPalace(g, cx) {
    g.fillStyle = '#efe7d6'; g.fillRect(cx - 230, B - 130, 460, 130);
    g.fillStyle = '#ddd1b8'; g.fillRect(cx - 230, B - 44, 460, 44);
    g.fillStyle = '#8fa3b5';
    for (let x = cx - 218; x < cx + 218; x += 26) { g.fillRect(x, B - 112, 12, 26); g.beginPath(); g.arc(x + 6, B - 112, 6, Math.PI, 0); g.fill(); g.fillRect(x, B - 74, 12, 22); }
    g.fillStyle = '#e3d8c2'; for (let x = cx - 224; x < cx + 224; x += 26) g.fillRect(x - 4, B - 124, 4, 80);
    g.fillStyle = '#f5efe1'; g.fillRect(cx - 236, B - 140, 472, 12);
    for (let x = cx - 230; x < cx + 230; x += 30) { g.fillStyle = '#d8ccb3'; g.fillRect(x, B - 154, 6, 14); g.beginPath(); g.arc(x + 3, B - 156, 4, 0, Math.PI * 2); g.fill(); }
    g.fillStyle = '#f5efe1'; g.fillRect(cx - 70, B - 160, 140, 30);
    g.beginPath(); g.moveTo(cx - 76, B - 160); g.lineTo(cx, B - 184); g.lineTo(cx + 76, B - 160); g.fill();
    g.fillStyle = '#c9a227'; g.beginPath(); g.arc(cx, B - 170, 6, 0, Math.PI * 2); g.fill();
  }
  function puertaAlcala(g, cx) {
    g.fillStyle = '#ddd0b2'; g.fillRect(cx - 130, B - 140, 260, 140);
    g.fillStyle = '#cfc09f'; g.fillRect(cx - 134, B - 150, 268, 12);
    g.fillStyle = '#5f5546';
    for (const ox of [-55, 0, 55]) { g.fillRect(cx + ox - 16, B - 90, 32, 90); g.beginPath(); g.arc(cx + ox, B - 90, 16, Math.PI, 0); g.fill(); }
    for (const ox of [-106, 106]) g.fillRect(cx + ox - 10, B - 70, 20, 70);
    g.fillStyle = '#e6dac0'; for (const ox of [-80, -28, 28, 80]) g.fillRect(cx + ox - 4, B - 138, 8, 138);
    g.fillStyle = '#ddd0b2'; g.fillRect(cx - 50, B - 182, 100, 32);
    g.beginPath(); g.moveTo(cx - 54, B - 182); g.lineTo(cx, B - 204); g.lineTo(cx + 54, B - 182); g.fill();
    g.fillStyle = '#b9a984'; g.beginPath(); g.arc(cx, B - 166, 12, 0, Math.PI * 2); g.fill();
  }
  function cibeles(g, cx) {
    g.fillStyle = '#90caf9'; g.beginPath(); g.ellipse(cx, B - 6, 70, 12, 0, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#cfd8dc'; g.lineWidth = 4; g.stroke();
    g.fillStyle = '#e0e0e0'; g.fillRect(cx - 30, B - 46, 60, 34);
    g.fillStyle = '#bdbdbd'; g.beginPath(); g.arc(cx - 20, B - 14, 9, 0, Math.PI * 2); g.arc(cx + 20, B - 14, 9, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#c8c8c8'; g.beginPath(); g.ellipse(cx - 44, B - 34, 16, 10, 0, 0, Math.PI * 2); g.ellipse(cx - 62, B - 40, 7, 7, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#e8e8e8'; g.beginPath(); g.moveTo(cx - 12, B - 46); g.lineTo(cx - 6, B - 86); g.lineTo(cx + 6, B - 86); g.lineTo(cx + 12, B - 46); g.fill();
    g.beginPath(); g.arc(cx, B - 92, 7, 0, Math.PI * 2); g.fill();
    g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 2;
    for (const k of [-1, 1]) { g.beginPath(); g.moveTo(cx + k * 34, B - 20); g.quadraticCurveTo(cx + k * 50, B - 44, cx + k * 60, B - 8); g.stroke(); }
  }
  function cuatroTorres(g, x0) {
    g.fillStyle = '#3d5a73'; g.fillRect(x0, B - 320, 18, 320); g.fillRect(x0 + 52, B - 320, 18, 320);
    g.fillStyle = '#8fb3d1'; g.fillRect(x0 + 18, B - 280, 34, 280); g.fillStyle = '#3d5a73'; g.fillRect(x0, B - 330, 70, 14);
    g.fillStyle = '#5f8fae'; rr(g, x0 + 100, B - 300, 70, 300, 18); g.fill();
    windows(g, x0 + 100, B - 300, 70, 300, 'rgba(255,255,255,0.4)', 6, 6, 10, 10);
    g.fillStyle = '#9ec6e3'; g.beginPath(); g.moveTo(x0 + 200, B); g.lineTo(x0 + 200, B - 300); g.lineTo(x0 + 270, B - 330); g.lineTo(x0 + 270, B); g.fill();
    g.fillStyle = '#66bb6a'; g.beginPath(); g.moveTo(x0 + 200, B - 300); g.lineTo(x0 + 270, B - 330); g.lineTo(x0 + 270, B - 322); g.lineTo(x0 + 200, B - 294); g.fill();
    g.fillStyle = '#c7d3dd'; g.beginPath(); g.moveTo(x0 + 300, B); g.lineTo(x0 + 300, B - 260); g.quadraticCurveTo(x0 + 335, B - 300, x0 + 370, B - 260); g.lineTo(x0 + 370, B); g.fill();
    windows(g, x0 + 300, B - 260, 70, 260, '#8ea3b5', 6, 6, 10, 10);
  }
  function bearTree(g, cx) {
    g.fillStyle = '#9e9e9e'; g.fillRect(cx - 34, B - 26, 68, 26);
    g.fillStyle = '#6d4c41'; g.fillRect(cx + 10, B - 90, 8, 64);
    g.fillStyle = '#388e3c'; g.beginPath(); g.arc(cx + 14, B - 104, 26, 0, Math.PI * 2); g.arc(cx + 30, B - 92, 16, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#e53935'; for (const [x, y] of [[0, -110], [24, -100], [14, -88], [34, -110], [6, -96]]) { g.beginPath(); g.arc(cx + x, B + y, 3.5, 0, Math.PI * 2); g.fill(); }
    g.fillStyle = '#5d4037'; g.beginPath(); g.ellipse(cx - 8, B - 52, 15, 26, 0.2, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(cx - 2, B - 82, 11, 0, Math.PI * 2); g.fill(); g.beginPath(); g.arc(cx - 8, B - 92, 4, 0, Math.PI * 2); g.arc(cx + 4, B - 92, 4, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#5d4037'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx - 2, B - 66); g.lineTo(cx + 10, B - 80); g.stroke(); g.lineCap = 'butt';
  }
  const madrid = {
    name: '마드리드', desc: '왕궁 · 알칼라 문 · 시벨레스 분수 · 쿠아트로 토레스',
    sky: ['#5fb0f0', '#fff0d0'], sun: { x: 800, y: 100, r: 40, c: '#ffe082' },
    far: (g, w) => {
      cityFill(g, 141, 10, w - 100, 50, 120, ['#e8d9c0', '#f0e2cc', '#dfcfb5'], null);
    },
    mid: (g, w) => {
      cityFill(g, 142, 20, w - 120, 50, 110, ['#e9c9a5', '#f3d8b6', '#d9b48f', '#f1e0c8'], 'rgba(120,90,70,0.45)',
        [[100, 600], [640, 1100], [1220, 1600], [1720, 1860]]);
      royalPalace(g, 350);
      puertaAlcala(g, 800);
      cibeles(g, 1050);
      cuatroTorres(g, 1230);
      bearTree(g, 1780);
    },
    ground: (g, w) => {
      g.fillStyle = '#e6d3b3'; g.fillRect(0, B - 4, w, H - B + 4);
      g.strokeStyle = 'rgba(160,130,90,0.4)'; g.lineWidth = 1;
      for (let x = 0; x < w; x += 24) { g.beginPath(); g.moveTo(x, B); g.lineTo(x - 10, H); g.stroke(); }
      for (let y = B + 10; y < H; y += 12) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
      for (const x of [120, 470, 820]) {
        g.fillStyle = '#795548'; g.fillRect(x, B - 4, 90, 10);
        g.fillStyle = '#e53935'; for (let k = 0; k < 9; k++) { g.beginPath(); g.arc(x + 6 + k * 10, B - 6, 4, 0, Math.PI * 2); g.fill(); }
        g.fillStyle = '#43a047'; for (let k = 0; k < 9; k++) g.fillRect(x + 5 + k * 10, B - 2, 3, 4);
      }
    },
  };

  // ---------- 15단계: 공룡시대 ----------
  function volcano(g, cx, base, w, h, col) {
    g.fillStyle = col; g.beginPath(); g.moveTo(cx - w, base); g.lineTo(cx - 24, base - h); g.lineTo(cx + 24, base - h); g.lineTo(cx + w, base); g.fill();
    g.fillStyle = '#ff7043'; g.beginPath(); g.ellipse(cx, base - h, 24, 6, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#ff5722';
    g.beginPath(); g.moveTo(cx - 10, base - h); g.quadraticCurveTo(cx - 20, base - h + 60, cx - 38, base - h + 110); g.lineTo(cx - 30, base - h + 110); g.quadraticCurveTo(cx - 12, base - h + 60, cx - 2, base - h); g.fill();
    g.fillStyle = 'rgba(120,110,110,0.55)';
    for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(cx + k * 14 - 6, base - h - 20 - k * 22, 14 + k * 5, 0, Math.PI * 2); g.fill(); }
  }
  function brachio(g, cx) {
    const c = '#7a9a62';
    g.fillStyle = c;
    g.beginPath(); g.ellipse(cx, B - 70, 70, 38, 0, 0, Math.PI * 2); g.fill();
    for (const ox of [-46, -22, 22, 46]) g.fillRect(cx + ox - 9, B - 50, 18, 50);
    g.beginPath(); g.moveTo(cx - 64, B - 80); g.quadraticCurveTo(cx - 130, B - 70, cx - 160, B - 30); g.lineTo(cx - 150, B - 26); g.quadraticCurveTo(cx - 120, B - 56, cx - 60, B - 60); g.fill();
    g.beginPath(); g.moveTo(cx + 40, B - 96); g.quadraticCurveTo(cx + 70, B - 200, cx + 100, B - 250); g.lineTo(cx + 120, B - 244); g.quadraticCurveTo(cx + 88, B - 190, cx + 66, B - 80); g.fill();
    g.beginPath(); g.ellipse(cx + 122, B - 252, 22, 12, 0.2, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#222'; g.beginPath(); g.arc(cx + 128, B - 256, 2.5, 0, Math.PI * 2); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.15)'; g.beginPath(); g.ellipse(cx - 10, B - 92, 40, 10, 0, 0, Math.PI * 2); g.fill();
  }
  function stego(g, cx) {
    g.fillStyle = '#ff8a65';
    for (let k = 0; k < 6; k++) { const x = cx - 50 + k * 20; g.beginPath(); g.moveTo(x - 9, B - 50); g.lineTo(x, B - 80 + Math.abs(k - 2.5) * 6); g.lineTo(x + 9, B - 50); g.fill(); }
    g.fillStyle = '#8d9f5a'; g.beginPath(); g.ellipse(cx, B - 36, 62, 26, 0, 0, Math.PI * 2); g.fill();
    for (const ox of [-36, -14, 16, 38]) g.fillRect(cx + ox - 7, B - 22, 14, 22);
    g.beginPath(); g.moveTo(cx - 58, B - 40); g.quadraticCurveTo(cx - 100, B - 40, cx - 116, B - 20); g.lineTo(cx - 56, B - 26); g.fill();
    g.beginPath(); g.ellipse(cx + 66, B - 28, 14, 9, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#222'; g.beginPath(); g.arc(cx + 72, B - 30, 2, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#fff3e0'; for (const x of [-112, -104]) { g.beginPath(); g.moveTo(cx + x, B - 22); g.lineTo(cx + x - 4, B - 34); g.lineTo(cx + x + 4, B - 24); g.fill(); }
  }
  function fern(g, x, base, s) {
    g.strokeStyle = '#2e7d32'; g.lineWidth = 3;
    for (let k = -3; k <= 3; k++) {
      const a = -Math.PI / 2 + k * 0.32;
      g.beginPath(); g.moveTo(x, base); g.quadraticCurveTo(x + Math.cos(a) * 30 * s, base + Math.sin(a) * 40 * s, x + Math.cos(a) * 55 * s, base + Math.sin(a) * 45 * s + 18 * s); g.stroke();
    }
  }
  function cycad(g, x, base, h) {
    g.fillStyle = '#795548'; g.fillRect(x - 6, base - h, 12, h);
    g.fillStyle = '#5d4037'; for (let y = base - h; y < base; y += 8) g.fillRect(x - 6, y, 12, 2);
    g.strokeStyle = '#388e3c'; g.lineWidth = 5;
    for (let k = 0; k < 8; k++) { const a = -Math.PI + (k / 7) * Math.PI; g.beginPath(); g.moveTo(x, base - h); g.quadraticCurveTo(x + Math.cos(a) * 26, base - h - 22, x + Math.cos(a) * 44, base - h + Math.sin(a) * 10 + 16); g.stroke(); }
  }
  const dinosaur = {
    name: '공룡시대', desc: '화산 · 브라키오사우루스 · 스테고사우루스 · 익룡 조심!',
    sky: ['#ff9966', '#ffe0b2'], sun: { x: 780, y: 110, r: 50, c: '#ffcc80' },
    far: (g, w) => {
      hills(g, w, 360, '#b58a7a', [[2, 40, 0.3], [5, 20, 1.2], [11, 8, 2]]);
      volcano(g, 520, 420, 220, 220, '#7a5a52');
      volcano(g, 1500, 420, 180, 170, '#86655c');
      hills(g, w, 440, '#9c7a63', [[3, 14, 0.5], [7, 6, 1.8]]);
    },
    mid: (g, w) => {
      brachio(g, 350);
      stego(g, 900);
      for (const [x, h] of [[120, 120], [560, 150], [640, 110], [1160, 140], [1650, 130], [1820, 100]]) cycad(g, x, B, h);
      for (const x of [220, 760, 1060, 1300, 1450, 1740]) fern(g, x, B, 1);
      g.fillStyle = '#f5f0e1'; for (const [x, y] of [[1380, -12], [1396, -10], [1388, -22]]) { g.beginPath(); g.ellipse(x, B + y, 8, 11, 0, 0, Math.PI * 2); g.fill(); }
      g.strokeStyle = '#8d6e63'; g.lineWidth = 4; g.beginPath(); g.ellipse(1390, B - 6, 26, 8, 0, 0, Math.PI); g.stroke();
    },
    ground: (g, w) => {
      g.fillStyle = '#8d6e4f'; g.fillRect(0, B - 4, w, H - B + 4);
      g.fillStyle = '#6d8f3a'; g.fillRect(0, B - 4, w, 6);
      g.strokeStyle = '#ff7043'; g.lineWidth = 3;
      for (const x of [140, 520, 830]) { g.beginPath(); g.moveTo(x, B + 14); g.lineTo(x + 20, B + 24); g.lineTo(x + 10, B + 36); g.lineTo(x + 34, B + 44); g.stroke(); }
      g.fillStyle = '#efe6d2';
      for (const x of [300, 690]) { g.fillRect(x, B + 22, 34, 6); g.beginPath(); g.arc(x, B + 25, 6, 0, Math.PI * 2); g.arc(x + 34, B + 25, 6, 0, Math.PI * 2); g.fill(); }
      g.fillStyle = '#5b8a32'; for (let x = 10; x < w; x += 29) { g.beginPath(); g.moveTo(x, B + 2); g.lineTo(x + 4, B - 12); g.lineTo(x + 8, B + 2); g.fill(); }
    },
  };

  // ---------- 16단계: 시드니 ----------
  function harbourBridge(g, x0, x1) {
    const steel = '#6d7b86', dy = B - 90, top = B - 240, mid = (x0 + x1) / 2;
    const archY = (x, lift) => { const t = (x - x0) / (x1 - x0); return dy + 30 - 4 * t * (1 - t) * (dy + 30 - top) - lift; };
    g.strokeStyle = steel; g.lineWidth = 7;
    for (const lift of [0, 26]) { g.beginPath(); for (let x = x0 + 40; x <= x1 - 40; x += 6) { const y = archY(x, lift); if (x === x0 + 40) g.moveTo(x, y); else g.lineTo(x, y); } g.stroke(); }
    g.lineWidth = 2;
    for (let x = x0 + 50; x < x1 - 40; x += 18) {
      g.beginPath(); g.moveTo(x, archY(x, 0)); g.lineTo(x + 9, archY(x + 9, 26)); g.stroke();
      const ya = archY(x, 0); if (ya < dy) { g.beginPath(); g.moveTo(x, ya); g.lineTo(x, dy); g.stroke(); }
    }
    g.fillStyle = steel; g.fillRect(x0, dy, x1 - x0, 12);
    g.fillStyle = '#4e5a63'; g.fillRect(x0, dy + 12, x1 - x0, 4);
    for (const px of [x0 + 10, x1 - 70]) {
      g.fillStyle = '#d7c9a7'; g.fillRect(px, B - 150, 60, 150);
      g.fillStyle = '#c4b590'; g.fillRect(px + 44, B - 150, 16, 150);
      g.fillStyle = '#b2a37f'; g.fillRect(px + 18, B - 120, 24, 40); g.beginPath(); g.arc(px + 30, B - 120, 12, Math.PI, 0); g.fill();
      g.fillStyle = '#e6dabd'; g.fillRect(px - 4, B - 158, 68, 10);
    }
    g.fillStyle = '#e53935'; g.fillRect(mid - 1, top - 30, 2, 22); g.fillStyle = '#1e40af'; g.fillRect(mid + 1, top - 30, 14, 9);
  }
  function operaHouse(g, cx) {
    g.fillStyle = '#d8c7a2'; g.fillRect(cx - 190, B - 40, 380, 40);
    g.fillStyle = '#c2b08a'; for (let x = cx - 186; x < cx + 186; x += 18) g.fillRect(x, B - 36, 10, 4);
    const shell = (bx, w, h, lean, shade) => {
      const gr = g.createLinearGradient(bx, B - 40 - h, bx + w, B - 40); gr.addColorStop(0, '#ffffff'); gr.addColorStop(1, shade);
      g.fillStyle = gr; g.beginPath(); g.moveTo(bx, B - 40); g.quadraticCurveTo(bx + w * 0.1 + lean, B - 40 - h * 1.1, bx + w + lean, B - 40 - h);
      g.quadraticCurveTo(bx + w * 0.85, B - 40 - h * 0.4, bx + w, B - 40); g.closePath(); g.fill();
      g.strokeStyle = 'rgba(160,160,160,0.5)'; g.lineWidth = 1;
      for (let k = 0.25; k < 1; k += 0.25) { g.beginPath(); g.moveTo(bx + w * k, B - 40); g.lineTo(bx + w * 0.6 + lean * k, B - 40 - h * (0.9 - k * 0.3)); g.stroke(); }
    };
    shell(cx - 170, 90, 90, 10, '#e7e3da'); shell(cx - 110, 100, 120, 14, '#eeeae1'); shell(cx - 40, 90, 100, 10, '#e7e3da');
    shell(cx + 30, 80, 80, 8, '#eeeae1'); shell(cx + 90, 70, 64, 6, '#e7e3da');
    g.fillStyle = '#8d6e63'; g.fillRect(cx - 150, B - 46, 300, 6);
  }
  function sydneyTower(g, cx) {
    g.fillStyle = '#b0bec5'; g.fillRect(cx - 5, B - 320, 10, 320);
    g.strokeStyle = '#90a4ae'; g.lineWidth = 1.5; for (let y = B - 310; y < B; y += 14) { g.beginPath(); g.moveTo(cx - 5, y); g.lineTo(cx + 5, y + 7); g.stroke(); }
    g.fillStyle = '#ffca28'; rr(g, cx - 24, B - 350, 48, 34, 10); g.fill();
    g.fillStyle = '#5d4037'; g.fillRect(cx - 22, B - 338, 44, 6);
    g.fillStyle = '#90a4ae'; g.fillRect(cx - 1.5, B - 400, 3, 52);
  }
  const sydney = {
    name: '시드니', desc: '오페라하우스 · 하버 브리지 · 시드니 타워 · 페리',
    sky: ['#5fb6f0', '#e4f4ff'], sun: { x: 820, y: 92, r: 36, c: '#fff3b8' },
    far: (g, w) => {
      hills(g, w, 410, '#8fc0a0', [[2, 20, 0.5], [5, 10, 1.3]]);
      cityFill(g, 161, 10, w - 100, 50, 160, ['#b7c9da', '#c4d4e3', '#aabfd2'], null);
    },
    mid: (g, w) => {
      cityFill(g, 162, 20, w - 120, 60, 170, ['#9fb4c8', '#b2c3d3', '#8ea6bd', '#d1c7b8'], 'rgba(255,255,255,0.55)', [[80, 900], [1120, 1520], [1600, 1700]]);
      harbourBridge(g, 90, 880);
      operaHouse(g, 1320);
      sydneyTower(g, 1650);
      for (const x of [1000, 1060, 1560, 1780]) tree(g, x, B, 1, '#43a047');
    },
    ground: (g, w) => {
      g.fillStyle = '#b0bec5'; g.fillRect(0, B - 2, w, 8);
      g.fillStyle = '#1f8ac9'; g.fillRect(0, B + 6, w, H - B - 6);
      g.strokeStyle = 'rgba(255,255,255,0.45)'; g.lineWidth = 2;
      for (let x = 0; x < w; x += 40) { g.beginPath(); g.moveTo(x, B + 26 + (x % 80 ? 8 : 0)); g.quadraticCurveTo(x + 10, B + 20 + (x % 80 ? 8 : 0), x + 20, B + 26 + (x % 80 ? 8 : 0)); g.stroke(); }
      for (const x of [220, 680]) {
        g.fillStyle = '#2e7d32'; g.beginPath(); g.moveTo(x, B + 12); g.lineTo(x + 100, B + 12); g.lineTo(x + 90, B + 28); g.lineTo(x + 10, B + 28); g.fill();
        g.fillStyle = '#fdd835'; g.fillRect(x + 14, B - 2, 72, 14); g.fillStyle = '#2e7d32'; g.fillRect(x + 30, B - 12, 40, 10);
        g.fillStyle = '#fff'; for (let k = 0; k < 6; k++) g.fillRect(x + 18 + k * 11, B + 2, 7, 6);
      }
    },
  };

  // ---------- 17단계: 두바이 ----------
  function burjKhalifa(g, cx) {
    const segs = [[64, 120], [54, 200], [44, 270], [34, 330], [26, 380], [18, 420], [10, 450]];
    for (const [w, h] of segs) {
      const gr = g.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0); gr.addColorStop(0, '#cfe3f2'); gr.addColorStop(0.5, '#f5fbff'); gr.addColorStop(1, '#9fbad0');
      g.fillStyle = gr; g.fillRect(cx - w / 2, B - h, w, h);
    }
    g.fillStyle = '#b8cfe0'; g.beginPath(); g.moveTo(cx - 4, B - 450); g.lineTo(cx, B - 488); g.lineTo(cx + 4, B - 450); g.fill();
    g.strokeStyle = 'rgba(120,150,175,0.35)'; g.lineWidth = 1;
    for (let y = B - 440; y < B; y += 8) { const w = segs.find(([, h]) => B - h <= y)[0]; g.beginPath(); g.moveTo(cx - w / 2, y); g.lineTo(cx + w / 2, y); g.stroke(); }
  }
  function burjAlArab(g, cx) {
    g.fillStyle = '#e8d6a8'; g.beginPath(); g.ellipse(cx, B - 6, 80, 12, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#f7f9fb'; g.beginPath(); g.moveTo(cx - 40, B - 10); g.lineTo(cx - 40, B - 300); g.quadraticCurveTo(cx + 70, B - 200, cx + 50, B - 10); g.closePath(); g.fill();
    g.strokeStyle = '#b0bec5'; g.lineWidth = 1.2;
    for (let k = 1; k < 6; k++) { g.beginPath(); g.moveTo(cx - 40, B - 10 - k * 48); g.quadraticCurveTo(cx + 10, B - 10 - k * 40, cx + 50 - k * 2, B - 10 - k * 20); g.stroke(); }
    g.strokeStyle = '#90a4ae'; g.lineWidth = 6; g.beginPath(); g.moveTo(cx - 44, B - 10); g.lineTo(cx - 44, B - 330); g.stroke();
    g.fillStyle = '#e0e0e0'; g.beginPath(); g.ellipse(cx - 20, B - 210, 22, 6, 0, 0, Math.PI * 2); g.fill();
  }
  function dubaiFrame(g, cx) {
    const gr = g.createLinearGradient(cx - 70, 0, cx + 70, 0); gr.addColorStop(0, '#c9a227'); gr.addColorStop(0.5, '#ffe082'); gr.addColorStop(1, '#b8860b');
    g.fillStyle = gr; g.fillRect(cx - 70, B - 230, 26, 230); g.fillRect(cx + 44, B - 230, 26, 230); g.fillRect(cx - 70, B - 250, 140, 26);
    g.strokeStyle = '#a07d10'; g.lineWidth = 1; for (let y = B - 220; y < B; y += 16) { g.strokeRect(cx - 66, y, 18, 10); g.strokeRect(cx + 48, y, 18, 10); }
  }
  function camel(g, x, base) {
    g.fillStyle = '#c69c6d';
    g.beginPath(); g.ellipse(x, base - 30, 26, 12, 0, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(x - 6, base - 40, 10, Math.PI, 0); g.arc(x + 12, base - 38, 8, Math.PI, 0); g.fill();
    for (const ox of [-18, -8, 10, 18]) g.fillRect(x + ox, base - 22, 4, 22);
    g.beginPath(); g.moveTo(x + 22, base - 34); g.quadraticCurveTo(x + 34, base - 40, x + 34, base - 54); g.lineTo(x + 40, base - 54); g.lineTo(x + 40, base - 48); g.quadraticCurveTo(x + 38, base - 34, x + 26, base - 28); g.fill();
  }
  const dubai = {
    name: '두바이', desc: '부르즈 할리파 · 부르즈 알 아랍 · 두바이 프레임 · 사막',
    sky: ['#7ec8f0', '#ffe9c4'], sun: { x: 800, y: 110, r: 42, c: '#ffe08a' },
    far: (g, w) => {
      hills(g, w, 430, '#e9c98e', [[2, 22, 0.3], [5, 12, 1.5], [9, 5, 0.7]]);
      cityFill(g, 171, 10, w - 100, 80, 220, ['#c6d6e3', '#d4e0ea', '#b9ccdc'], null);
    },
    mid: (g, w) => {
      cityFill(g, 172, 20, w - 120, 90, 250, ['#8fb3d3', '#a7c4dc', '#7ea3c4', '#d8cdb8'], 'rgba(255,255,255,0.55)', [[520, 680], [1080, 1300], [1400, 1600]]);
      burjKhalifa(g, 600);
      burjAlArab(g, 1190);
      dubaiFrame(g, 1500);
      for (const x of [420, 760, 1000, 1340, 1680]) palm(g, x, B, 110 + (x % 3) * 15);
    },
    ground: (g, w) => {
      g.fillStyle = '#efd39b'; g.fillRect(0, B - 4, w, H - B + 4);
      g.fillStyle = '#e3c07f';
      for (let x = 0; x < w; x += 160) { g.beginPath(); g.moveTo(x, H); g.quadraticCurveTo(x + 80, B + 4, x + 160, H); g.fill(); }
      camel(g, 300, B + 6); camel(g, 760, B + 6);
    },
  };

  // ---------- 18단계: 라스베가스 (밤) ----------
  function neon(g, col, blur = 12) { g.shadowColor = col; g.shadowBlur = blur; g.strokeStyle = col; g.fillStyle = col; }
  function welcomeSign(g, cx) {
    g.fillStyle = '#eceff1'; g.fillRect(cx - 4, B - 120, 8, 120); g.fillRect(cx - 34, B - 120, 6, 120); g.fillRect(cx + 28, B - 120, 6, 120);
    g.save(); g.translate(cx, B - 180);
    g.fillStyle = '#fff8e1'; g.beginPath(); g.moveTo(0, -70); g.lineTo(80, 0); g.lineTo(0, 64); g.lineTo(-80, 0); g.closePath(); g.fill();
    neon(g, '#ff4081'); g.lineWidth = 4; g.stroke();
    g.shadowBlur = 0; g.fillStyle = '#d81b60'; g.font = 'bold 15px sans-serif'; g.textAlign = 'center'; g.fillText('WELCOME', 0, -18);
    g.fillStyle = '#1565c0'; g.font = 'bold 20px sans-serif'; g.fillText('LAS VEGAS', 0, 10);
    g.fillStyle = '#ff6f00'; g.font = 'bold 12px sans-serif'; g.fillText('★ NEVADA ★', 0, 30);
    g.restore();
    g.shadowBlur = 0;
  }
  function neonTower(g, cx) {
    g.fillStyle = '#5c5470'; g.fillRect(cx - 8, B - 330, 16, 330);
    g.fillStyle = '#7e72a3'; rr(g, cx - 30, B - 370, 60, 40, 12); g.fill();
    neon(g, '#40c4ff', 14); g.lineWidth = 3; rr(g, cx - 30, B - 370, 60, 40, 12); g.stroke();
    g.fillRect(cx - 1.5, B - 430, 3, 60); g.shadowBlur = 0;
    g.fillStyle = '#ffee58'; for (let k = 0; k < 6; k++) g.fillRect(cx - 24 + k * 9, B - 356, 5, 8);
  }
  function pyramidBeam(g, cx) {
    g.fillStyle = 'rgba(255,255,255,0.18)'; g.beginPath(); g.moveTo(cx - 6, B - 170); g.lineTo(cx - 40, 0); g.lineTo(cx + 40, 0); g.lineTo(cx + 6, B - 170); g.fill();
    g.fillStyle = '#1c1830'; g.beginPath(); g.moveTo(cx - 150, B); g.lineTo(cx, B - 170); g.lineTo(cx + 150, B); g.fill();
    g.fillStyle = '#2a2440'; g.beginPath(); g.moveTo(cx, B - 170); g.lineTo(cx + 150, B); g.lineTo(cx, B); g.fill();
    g.fillStyle = 'rgba(255,214,0,0.7)'; for (let y = B - 140; y < B - 6; y += 18) { const hw = 150 * (B - y) / 170; for (let x = cx - hw + 8; x < cx + hw - 8; x += 16) g.fillRect(x, y, 3, 3); }
  }
  function neonHotel(g, x, w, h, col, label) {
    g.fillStyle = '#2b2445'; g.fillRect(x, B - h, w, h);
    g.fillStyle = 'rgba(255,230,140,0.6)'; for (let yy = B - h + 12; yy < B - 10; yy += 14) for (let xx = x + 6; xx < x + w - 8; xx += 12) if ((xx + yy) % 3) g.fillRect(xx, yy, 5, 6);
    neon(g, col, 14); g.lineWidth = 3; g.strokeRect(x + 2, B - h + 2, w - 4, h - 4);
    g.font = 'bold 18px sans-serif'; g.textAlign = 'center'; g.fillText(label, x + w / 2, B - h - 10);
    g.shadowBlur = 0;
  }
  function fountainShow(g, cx) {
    g.fillStyle = '#1565c0'; g.beginPath(); g.ellipse(cx, B - 6, 130, 12, 0, 0, Math.PI * 2); g.fill();
    neon(g, '#80d8ff', 10); g.lineWidth = 3;
    for (let k = -4; k <= 4; k++) { g.beginPath(); g.moveTo(cx + k * 26, B - 8); g.quadraticCurveTo(cx + k * 30, B - 160 + Math.abs(k) * 22, cx + k * 34 + (k < 0 ? -10 : 10), B - 8); g.stroke(); }
    g.shadowBlur = 0;
  }
  function bigWheel(g, cx) {
    const cy = B - 170, R = 140;
    g.strokeStyle = '#b0bec5'; g.lineWidth = 6; g.beginPath(); g.moveTo(cx - 60, B); g.lineTo(cx, cy); g.lineTo(cx + 60, B); g.stroke();
    neon(g, '#e040fb', 16); g.lineWidth = 4; g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.stroke();
    g.lineWidth = 1.2; for (let i = 0; i < 20; i++) { const a = (i / 20) * Math.PI * 2; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R); g.stroke(); }
    g.shadowBlur = 0;
    for (let i = 0; i < 20; i++) { const a = (i / 20) * Math.PI * 2; g.fillStyle = ['#ffeb3b', '#40c4ff', '#ff4081'][i % 3]; g.beginPath(); g.arc(cx + Math.cos(a) * R, cy + Math.sin(a) * R, 6, 0, Math.PI * 2); g.fill(); }
  }
  const lasvegas = {
    name: '라스베가스', desc: '반짝이는 밤거리 · 웰컴 사인 · 분수 쇼 · 대관람차',
    sky: ['#140c33', '#4a2470'], sun: null, noClouds: true, stars: true,
    far: (g, w) => {
      g.fillStyle = '#f5f5f5'; g.beginPath(); g.arc(1500, 90, 26, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#4a2470'; g.beginPath(); g.arc(1512, 84, 24, 0, Math.PI * 2); g.fill();
      hills(g, w, 410, '#2c1f4a', [[2, 40, 0.6], [5, 18, 1.4], [11, 6, 0.2]]);
      cityFill(g, 181, 10, w - 100, 70, 200, ['#2a2148', '#30264f', '#251d40'], 'rgba(255,220,120,0.35)');
    },
    mid: (g, w) => {
      neonHotel(g, 330, 90, 220, '#ff4081', '★ HOTEL');
      neonHotel(g, 1060, 110, 260, '#69f0ae', 'SHOW');
      neonHotel(g, 1190, 80, 190, '#ffd740', '♪ ♪');
      neonHotel(g, 1820, 80, 200, '#40c4ff', '★');
      welcomeSign(g, 170);
      neonTower(g, 560);
      pyramidBeam(g, 840);
      fountainShow(g, 1400);
      bigWheel(g, 1640);
    },
    ground: (g, w) => {
      g.fillStyle = '#2b2b38'; g.fillRect(0, B - 2, w, H - B + 2);
      g.fillStyle = '#ffd740'; g.fillRect(0, B + 24, w, 3);
      for (let x = 0; x < w; x += 70) { g.fillStyle = 'rgba(255,82,82,0.85)'; g.fillRect(x, B + 34, 36, 3); g.fillStyle = 'rgba(255,255,200,0.85)'; g.fillRect(x + 30, B + 12, 30, 3); }
    },
  };

  // ---------- 19단계: 바닷속 ----------
  function coral(g, x, base, col, s = 1) {
    g.strokeStyle = col; g.lineCap = 'round';
    const branch = (x0, y0, a, len, w, d) => {
      if (d === 0) return;
      const x1 = x0 + Math.cos(a) * len, y1 = y0 + Math.sin(a) * len;
      g.lineWidth = w; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
      branch(x1, y1, a - 0.45, len * 0.72, w * 0.72, d - 1); branch(x1, y1, a + 0.4, len * 0.72, w * 0.72, d - 1);
    };
    branch(x, base, -Math.PI / 2, 40 * s, 10 * s, 4);
    g.lineCap = 'butt';
  }
  function seaweed(g, x, base, h, col) {
    g.strokeStyle = col; g.lineWidth = 7; g.lineCap = 'round';
    for (let k = 0; k < 3; k++) {
      g.beginPath(); g.moveTo(x + k * 8, base);
      for (let y = 0; y <= h; y += 10) g.lineTo(x + k * 8 + Math.sin(y / 18 + k) * 8, base - y);
      g.stroke();
    }
    g.lineCap = 'butt';
  }
  function sunkenShip(g, cx) {
    g.save(); g.translate(cx, B - 30); g.rotate(-0.12);
    g.fillStyle = '#6d4c41'; g.beginPath(); g.moveTo(-150, -40); g.lineTo(150, -40); g.lineTo(120, 30); g.lineTo(-130, 30); g.fill();
    g.fillStyle = '#5d4037'; for (let x = -140; x < 140; x += 22) g.fillRect(x, -40, 3, 70);
    g.fillStyle = '#3e2723'; for (const x of [-90, -30, 30, 90]) { g.beginPath(); g.arc(x, -10, 8, 0, Math.PI * 2); g.fill(); }
    g.fillStyle = '#8d6e63'; g.fillRect(-10, -190, 10, 150); g.fillRect(-60, -150, 110, 6);
    g.fillStyle = 'rgba(240,240,230,0.7)'; g.beginPath(); g.moveTo(0, -180); g.lineTo(50, -150); g.lineTo(0, -110); g.fill();
    g.restore();
    g.fillStyle = '#795548'; rr(g, cx + 140, B - 34, 50, 34, 5); g.fill();
    g.fillStyle = '#ffca28'; g.fillRect(cx + 140, B - 22, 50, 5); g.fillRect(cx + 162, B - 34, 6, 34);
    g.fillStyle = '#ffd54f'; for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(cx + 146 + k * 9, B - 36, 4, 0, Math.PI * 2); g.fill(); }
  }
  function jellyfish(g, x, y, col) {
    g.fillStyle = col; g.beginPath(); g.arc(x, y, 22, Math.PI, 0); g.lineTo(x + 22, y + 4); g.lineTo(x - 22, y + 4); g.fill();
    g.strokeStyle = col; g.lineWidth = 2;
    for (let k = -16; k <= 16; k += 8) { g.beginPath(); g.moveTo(x + k, y + 4); g.quadraticCurveTo(x + k + 6, y + 24, x + k, y + 44); g.stroke(); }
  }
  function seaTurtle(g, x, y) {
    g.fillStyle = '#8bc34a'; g.beginPath(); g.ellipse(x - 34, y - 8, 14, 6, -0.6, 0, Math.PI * 2); g.ellipse(x + 26, y - 10, 14, 6, 0.6, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(x - 44, y, 10, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#558b2f'; g.beginPath(); g.ellipse(x, y, 34, 20, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.2)'; for (const [dx, dy] of [[-12, -4], [4, -8], [14, 2], [-2, 6]]) { g.beginPath(); g.arc(x + dx, y + dy, 6, 0, Math.PI * 2); g.fill(); }
    g.fillStyle = '#222'; g.beginPath(); g.arc(x - 48, y - 2, 2, 0, Math.PI * 2); g.fill();
  }
  const undersea = {
    name: '바닷속', desc: '산호초 · 가라앉은 배 · 보물상자 · 물고기를 피해요!',
    sky: ['#3fb6e8', '#0b3a66'], sun: null, noClouds: true, bubbles: true,
    far: (g, w) => {
      g.fillStyle = 'rgba(255,255,255,0.08)';
      for (let x = 60; x < w; x += 240) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 60, 0); g.lineTo(x + 200, 480); g.lineTo(x + 90, 480); g.fill(); }
      hills(g, w, 420, '#16507a', [[2, 40, 0.4], [6, 16, 1.7], [13, 6, 0.9]]);
      const r = rng(191); for (let x = 30; x < w; x += 70 + r() * 60) seaweed(g, x, 440, 70 + r() * 60, '#1f6b4f');
    },
    mid: (g, w) => {
      sunkenShip(g, 860);
      for (const [x, c, s] of [[120, '#ff7043', 1.1], [330, '#ec407a', 0.9], [560, '#ffca28', 1], [1220, '#ab47bc', 1.1], [1500, '#ff7043', 0.9], [1760, '#ec407a', 1]]) coral(g, x, B, c, s);
      for (const [x, h] of [[220, 120], [460, 90], [1120, 140], [1380, 100], [1640, 130], [1860, 90]]) seaweed(g, x, B, h, '#2e9d5a');
      jellyfish(g, 680, 170, 'rgba(244,143,177,0.75)'); jellyfish(g, 1600, 120, 'rgba(206,147,216,0.75)');
      seaTurtle(g, 1320, 230);
      g.fillStyle = '#e0c9a0'; for (const x of [250, 1440]) { g.beginPath(); g.arc(x, B - 14, 18, Math.PI, 0); g.fill(); g.strokeStyle = '#c7a873'; g.lineWidth = 2; for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(x, B - 14); g.lineTo(x + k * 8, B - 30); g.stroke(); } }
    },
    ground: (g, w) => {
      g.fillStyle = '#e8d3a2'; g.fillRect(0, B - 4, w, H - B + 4);
      g.fillStyle = '#d7bf8a'; for (let x = 0; x < w; x += 120) { g.beginPath(); g.ellipse(x + 60, B + 30, 60, 8, 0, 0, Math.PI * 2); g.fill(); }
      g.fillStyle = '#ff7043';
      for (const x of [150, 640]) { g.save(); g.translate(x, B + 10); for (let k = 0; k < 5; k++) { g.rotate((Math.PI * 2) / 5); g.beginPath(); g.ellipse(0, -8, 4, 9, 0, 0, Math.PI * 2); g.fill(); } g.restore(); }
      g.fillStyle = '#fafafa'; for (const x of [380, 860]) { g.beginPath(); g.arc(x, B + 16, 7, Math.PI, 0); g.fill(); }
    },
  };

  // ---------- 20단계: 사파리 ----------
  function acacia(g, x, base, s = 1) {
    g.strokeStyle = '#6d4c41'; g.lineWidth = 7 * s; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x, base); g.lineTo(x, base - 60 * s); g.lineTo(x - 26 * s, base - 96 * s); g.moveTo(x, base - 60 * s); g.lineTo(x + 30 * s, base - 98 * s); g.stroke();
    g.lineCap = 'butt';
    g.fillStyle = '#6b8e23'; g.beginPath(); g.ellipse(x, base - 104 * s, 80 * s, 16 * s, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#7da32a'; g.beginPath(); g.ellipse(x - 10 * s, base - 110 * s, 60 * s, 10 * s, 0, 0, Math.PI * 2); g.fill();
  }
  function giraffe(g, x, base) {
    g.fillStyle = '#e8b450';
    for (const ox of [-22, -12, 14, 24]) g.fillRect(x + ox, base - 70, 6, 70);
    g.beginPath(); g.ellipse(x, base - 80, 34, 18, -0.1, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.moveTo(x + 20, base - 90); g.lineTo(x + 40, base - 190); g.lineTo(x + 52, base - 188); g.lineTo(x + 36, base - 82); g.fill();
    g.beginPath(); g.ellipse(x + 52, base - 194, 16, 8, 0.4, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#8d5a2b';
    for (const [dx, dy] of [[-16, -84], [-2, -88], [12, -78], [-10, -74], [30, -120], [36, -150], [28, -100], [42, -170]]) { g.beginPath(); g.arc(x + dx, base + dy, 4.5, 0, Math.PI * 2); g.fill(); }
    g.fillRect(x + 42, base - 210, 3, 10); g.fillRect(x + 48, base - 212, 3, 10);
    g.fillStyle = '#222'; g.beginPath(); g.arc(x + 56, base - 197, 2, 0, Math.PI * 2); g.fill();
  }
  function elephant(g, x, base) {
    g.fillStyle = '#9e9e9e';
    for (const ox of [-34, -16, 12, 30]) g.fillRect(x + ox, base - 40, 14, 40);
    g.beginPath(); g.ellipse(x, base - 58, 52, 34, 0, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(x + 54, base - 70, 24, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#8a8a8a'; g.beginPath(); g.ellipse(x + 42, base - 68, 16, 22, 0, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#9e9e9e'; g.lineWidth = 11; g.lineCap = 'round'; g.beginPath(); g.moveTo(x + 72, base - 64); g.quadraticCurveTo(x + 86, base - 30, x + 78, base - 12); g.stroke(); g.lineCap = 'butt';
    g.strokeStyle = '#fafafa'; g.lineWidth = 4; g.beginPath(); g.moveTo(x + 66, base - 52); g.quadraticCurveTo(x + 80, base - 44, x + 84, base - 52); g.stroke();
    g.fillStyle = '#222'; g.beginPath(); g.arc(x + 62, base - 76, 2.5, 0, Math.PI * 2); g.fill();
  }
  function zebra(g, x, base) {
    g.save();
    g.beginPath(); g.ellipse(x, base - 44, 30, 15, 0, 0, Math.PI * 2);
    for (const ox of [-20, -10, 10, 20]) g.rect(x + ox, base - 40, 5, 40);
    g.moveTo(x + 22, base - 50); g.lineTo(x + 40, base - 74); g.lineTo(x + 50, base - 66); g.lineTo(x + 32, base - 40);
    g.fillStyle = '#fafafa'; g.fill(); g.clip();
    g.strokeStyle = '#222'; g.lineWidth = 3.5; for (let k = -40; k < 60; k += 8) { g.beginPath(); g.moveTo(x + k, base - 80); g.lineTo(x + k - 6, base); g.stroke(); }
    g.restore();
    g.fillStyle = '#222'; g.beginPath(); g.ellipse(x + 50, base - 66, 6, 5, 0.4, 0, Math.PI * 2); g.fill();
  }
  function lionOnRock(g, x) {
    g.fillStyle = '#8d7b6a'; g.beginPath(); g.moveTo(x - 90, B); g.lineTo(x - 60, B - 70); g.lineTo(x + 40, B - 90); g.lineTo(x + 100, B - 60); g.lineTo(x + 110, B); g.fill();
    const y = B - 90;
    g.fillStyle = '#d9a441'; g.beginPath(); g.ellipse(x - 4, y - 16, 30, 13, 0, 0, Math.PI * 2); g.fill();
    for (const ox of [-26, -14, 10, 20]) g.fillRect(x + ox, y - 8, 6, 12);
    g.fillStyle = '#8d4a1a'; g.beginPath(); g.arc(x + 30, y - 30, 18, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#e0b05a'; g.beginPath(); g.arc(x + 32, y - 30, 11, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#222'; g.beginPath(); g.arc(x + 36, y - 33, 1.8, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#d9a441'; g.lineWidth = 3; g.beginPath(); g.moveTo(x - 32, y - 14); g.quadraticCurveTo(x - 50, y - 10, x - 48, y + 4); g.stroke();
  }
  function jeep(g, x) {
    g.fillStyle = '#7cb342'; rr(g, x, B - 30, 96, 24, 5); g.fill();
    g.fillStyle = '#689f38'; g.fillRect(x + 20, B - 50, 56, 22);
    g.fillStyle = '#b3e5fc'; g.fillRect(x + 26, B - 46, 20, 14); g.fillRect(x + 52, B - 46, 20, 14);
    g.fillStyle = '#222'; g.beginPath(); g.arc(x + 20, B - 4, 10, 0, Math.PI * 2); g.arc(x + 76, B - 4, 10, 0, Math.PI * 2); g.fill();
  }
  const safari = {
    name: '사파리', desc: '아카시아 나무 · 기린 · 코끼리 · 얼룩말 · 사자',
    sky: ['#ffb26b', '#ffe8bf'], sun: { x: 760, y: 150, r: 58, c: '#ffcc66' },
    far: (g, w) => {
      g.fillStyle = '#b9927e'; g.beginPath(); g.moveTo(1100, 420); g.lineTo(1300, 250); g.lineTo(1340, 245); g.lineTo(1560, 420); g.fill();
      g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(1276, 270); g.lineTo(1300, 250); g.lineTo(1340, 245); g.lineTo(1364, 266); g.lineTo(1330, 262); g.lineTo(1310, 274); g.fill();
      hills(g, w, 420, '#d9b26b', [[2, 22, 0.8], [5, 10, 0.1]]);
      for (const x of [160, 520, 900, 1650]) { g.save(); g.globalAlpha = 0.55; acacia(g, x, 430, 0.6); g.restore(); }
    },
    mid: (g, w) => {
      acacia(g, 120, B, 1.2); acacia(g, 980, B, 1); acacia(g, 1700, B, 1.3);
      giraffe(g, 330, B); elephant(g, 640, B); zebra(g, 860, B); zebra(g, 940, B + 4);
      lionOnRock(g, 1280);
      jeep(g, 1500);
      for (let x = 20; x < w - 40; x += 46) { g.fillStyle = '#c9a24c'; g.beginPath(); g.moveTo(x, B); g.lineTo(x + 6, B - 18); g.lineTo(x + 12, B); g.fill(); }
    },
    ground: (g, w) => {
      g.fillStyle = '#d4a84f'; g.fillRect(0, B - 4, w, H - B + 4);
      g.fillStyle = '#b88a3c'; g.fillRect(0, B + 18, w, 16);
      g.fillStyle = '#c99a48'; for (let x = 0; x < w; x += 24) { g.beginPath(); g.moveTo(x, B + 2); g.lineTo(x + 4, B - 12); g.lineTo(x + 8, B + 2); g.fill(); }
    },
  };

  // ---------- 21단계: 제주도 ----------
  const HALLA_X = 760, HALLA_TOP = 236; // 원경 레이어 안 한라산 꼭대기 위치
  function hallasan(g) {
    const gr = g.createLinearGradient(0, HALLA_TOP, 0, 440); gr.addColorStop(0, '#6f8f7a'); gr.addColorStop(1, '#8fb39a');
    g.fillStyle = gr;
    g.beginPath(); g.moveTo(HALLA_X - 520, 440); g.quadraticCurveTo(HALLA_X - 200, HALLA_TOP + 20, HALLA_X - 46, HALLA_TOP);
    g.lineTo(HALLA_X + 46, HALLA_TOP); g.quadraticCurveTo(HALLA_X + 200, HALLA_TOP + 20, HALLA_X + 520, 440); g.fill();
    g.fillStyle = '#5c7a66'; g.beginPath(); g.ellipse(HALLA_X, HALLA_TOP + 2, 44, 7, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.75)';
    g.beginPath(); g.moveTo(HALLA_X - 46, HALLA_TOP); g.lineTo(HALLA_X - 80, HALLA_TOP + 18); g.lineTo(HALLA_X - 60, HALLA_TOP + 14); g.lineTo(HALLA_X - 40, HALLA_TOP + 22); g.lineTo(HALLA_X - 20, HALLA_TOP + 8); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(HALLA_X + 46, HALLA_TOP); g.lineTo(HALLA_X + 84, HALLA_TOP + 18); g.lineTo(HALLA_X + 60, HALLA_TOP + 15); g.lineTo(HALLA_X + 30, HALLA_TOP + 20); g.lineTo(HALLA_X + 18, HALLA_TOP + 8); g.closePath(); g.fill();
  }
  // 한라산 꼭대기 연기 (매 프레임 움직임)
  function hallaSmoke(ctx, t, off) {
    for (const base of [HALLA_X - off, HALLA_X - off + PERIOD]) {
      if (base < -200 || base > W + 200) continue;
      for (let k = 0; k < 7; k++) {
        const life = ((t * 0.35 + k / 7) % 1);
        const x = base + Math.sin(life * 5 + k) * 10 + life * 60, y = HALLA_TOP - 6 - life * 150, r = 10 + life * 34;
        ctx.fillStyle = `rgba(235,235,235,${0.55 * (1 - life)})`;
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      }
    }
  }
  function seongsan(g, cx) {
    g.fillStyle = '#7b8f5a'; g.beginPath(); g.moveTo(cx - 170, B); g.lineTo(cx - 120, B - 110); g.quadraticCurveTo(cx, B - 150, cx + 120, B - 110); g.lineTo(cx + 170, B); g.fill();
    g.fillStyle = '#93a96d'; for (let k = -100; k <= 100; k += 25) { g.beginPath(); g.moveTo(cx + k - 12, B - 118 + Math.abs(k) * 0.12); g.lineTo(cx + k, B - 150 + Math.abs(k) * 0.3); g.lineTo(cx + k + 12, B - 118 + Math.abs(k) * 0.12); g.fill(); }
    g.fillStyle = '#6b7f4c'; g.fillRect(cx - 130, B - 40, 260, 40);
  }
  function hareubang(g, x) {
    g.fillStyle = '#5f5f66';
    g.beginPath(); g.ellipse(x, B - 26, 15, 26, 0, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(x, B - 62, 14, 16, 0, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(x, B - 78, 13, 7, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#4a4a50'; g.beginPath(); g.ellipse(x - 5, B - 64, 3.5, 4, 0, 0, Math.PI * 2); g.ellipse(x + 5, B - 64, 3.5, 4, 0, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(x, B - 54, 4, 5, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#6e6e76'; g.fillRect(x - 12, B - 38, 24, 6);
    g.fillStyle = 'rgba(255,255,255,0.12)'; for (const [dx, dy] of [[-6, -20], [5, -30], [-2, -70]]) { g.beginPath(); g.arc(x + dx, B + dy, 2, 0, Math.PI * 2); g.fill(); }
  }
  function tangerineTree(g, x) {
    g.fillStyle = '#6d4c41'; g.fillRect(x - 3, B - 22, 6, 22);
    g.fillStyle = '#2e7d32'; g.beginPath(); g.arc(x, B - 36, 22, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#ff9800'; for (const [dx, dy] of [[-10, -40], [8, -30], [0, -50], [12, -44], [-12, -28]]) { g.beginPath(); g.arc(x + dx, B + dy, 4, 0, Math.PI * 2); g.fill(); }
  }
  function canola(g, x0, x1) {
    g.fillStyle = '#7cb342'; g.fillRect(x0, B - 16, x1 - x0, 16);
    g.fillStyle = '#ffeb3b'; for (let x = x0 + 3; x < x1; x += 7) { g.beginPath(); g.arc(x, B - 16 - (x % 3) * 2, 3.5, 0, Math.PI * 2); g.fill(); }
  }
  function stoneWall(g, x0, x1) {
    g.fillStyle = '#3e3e44';
    for (let x = x0; x < x1; x += 14) for (const y of [B - 10, B - 20]) { g.beginPath(); g.ellipse(x + (y % 20 ? 7 : 0), y, 7, 5, 0, 0, Math.PI * 2); g.fill(); }
  }
  function ponyHorse(g, x) {
    g.fillStyle = '#8d5a3b';
    g.beginPath(); g.ellipse(x, B - 30, 22, 11, 0, 0, Math.PI * 2); g.fill();
    for (const ox of [-14, -6, 8, 15]) g.fillRect(x + ox, B - 22, 4, 22);
    g.beginPath(); g.moveTo(x + 16, B - 36); g.lineTo(x + 30, B - 52); g.lineTo(x + 38, B - 46); g.lineTo(x + 24, B - 30); g.fill();
    g.fillStyle = '#4e342e'; g.fillRect(x + 22, B - 54, 4, 14); g.beginPath(); g.moveTo(x - 22, B - 32); g.lineTo(x - 30, B - 14); g.lineTo(x - 24, B - 14); g.fill();
  }
  const jeju = {
    name: '제주도', desc: '한라산 · 성산일출봉 · 돌하르방 · 귤나무 · 유채꽃',
    sky: ['#6cc3f2', '#e3f6ff'], sun: { x: 860, y: 90, r: 36, c: '#fff3b8' },
    far: (g, w) => { hills(g, w, 430, '#a7cfa8', [[2, 14, 0.2], [5, 8, 1.1]]); hallasan(g); },
    farAnim: hallaSmoke,
    mid: (g, w) => {
      canola(g, 20, 520); canola(g, 1180, 1500);
      stoneWall(g, 560, 900); stoneWall(g, 1520, 1860);
      seongsan(g, 1000);
      for (const x of [120, 1650]) hareubang(g, x);
      for (const x of [300, 380, 460, 1260, 1340]) tangerineTree(g, x);
      ponyHorse(g, 720); ponyHorse(g, 1740);
      for (const x of [620, 1420]) palm(g, x, B, 120);
    },
    ground: (g, w) => {
      g.fillStyle = '#2b2b30'; g.fillRect(0, B - 2, w, 12);
      g.fillStyle = '#1e9ad6'; g.fillRect(0, B + 10, w, H - B - 10);
      g.fillStyle = '#3a3a40'; for (let x = 10; x < w; x += 46) { g.beginPath(); g.ellipse(x, B + 8, 14, 7, 0, 0, Math.PI * 2); g.fill(); }
      g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 2;
      for (let x = 0; x < w; x += 40) { g.beginPath(); g.moveTo(x, B + 30 + (x % 80 ? 6 : 0)); g.quadraticCurveTo(x + 10, B + 24 + (x % 80 ? 6 : 0), x + 20, B + 30 + (x % 80 ? 6 : 0)); g.stroke(); }
    },
  };

  // ---------- 22단계: 도쿄 ----------
  function tokyoTower(g, cx) {
    const top = B - 330;
    g.strokeStyle = '#e53935'; g.lineWidth = 3;
    const leg = (s) => { g.beginPath(); g.moveTo(cx + s * 70, B); g.quadraticCurveTo(cx + s * 20, B - 140, cx + s * 4, top); g.stroke(); };
    leg(-1); leg(1);
    g.lineWidth = 1.5;
    for (let y = B - 20; y > top + 10; y -= 18) {
      const t = (B - y) / (B - top), hw = 70 * (1 - t) * (1 - t) + 4 + 30 * t * (1 - t);
      g.strokeStyle = (Math.floor((B - y) / 54) % 2) ? '#fafafa' : '#e53935';
      g.beginPath(); g.moveTo(cx - hw, y); g.lineTo(cx + hw, y - 18); g.moveTo(cx + hw, y); g.lineTo(cx - hw, y - 18); g.stroke();
    }
    g.fillStyle = '#fafafa'; g.fillRect(cx - 34, B - 140, 68, 12); g.fillRect(cx - 16, B - 240, 32, 10);
    g.fillStyle = '#e53935'; g.fillRect(cx - 2, top - 50, 4, 50);
  }
  function skytree(g, cx) {
    g.fillStyle = '#e8eef3'; g.beginPath(); g.moveTo(cx - 34, B); g.lineTo(cx - 9, B - 400); g.lineTo(cx + 9, B - 400); g.lineTo(cx + 34, B); g.fill();
    g.strokeStyle = '#b7c3cd'; g.lineWidth = 1;
    for (let y = B - 10; y > B - 400; y -= 14) { const hw = 34 - 25 * (B - y) / 400; g.beginPath(); g.moveTo(cx - hw, y); g.lineTo(cx + hw, y - 14); g.moveTo(cx + hw, y); g.lineTo(cx - hw, y - 14); g.stroke(); }
    g.fillStyle = '#cfd8dc'; g.fillRect(cx - 22, B - 300, 44, 16); g.fillRect(cx - 16, B - 360, 32, 12);
    g.fillStyle = '#90a4ae'; g.fillRect(cx - 2, B - 450, 4, 52);
  }
  function fuji(g, cx) {
    g.fillStyle = '#7d8fb3'; g.beginPath(); g.moveTo(cx - 300, 440); g.lineTo(cx - 40, 220); g.lineTo(cx + 40, 220); g.lineTo(cx + 300, 440); g.fill();
    g.fillStyle = '#fafafa'; g.beginPath(); g.moveTo(cx - 40, 220); g.lineTo(cx - 96, 268); g.lineTo(cx - 60, 262); g.lineTo(cx - 30, 280); g.lineTo(cx, 264); g.lineTo(cx + 30, 282); g.lineTo(cx + 64, 262); g.lineTo(cx + 98, 270); g.lineTo(cx + 40, 220); g.fill();
  }
  function templeGate(g, cx) {
    g.fillStyle = '#c62828'; g.fillRect(cx - 110, B - 120, 220, 120);
    g.fillStyle = '#3e2723'; g.beginPath(); g.moveTo(cx - 140, B - 118); g.quadraticCurveTo(cx, B - 150, cx + 140, B - 118); g.lineTo(cx + 120, B - 140); g.lineTo(cx - 120, B - 140); g.fill();
    g.beginPath(); g.moveTo(cx - 100, B - 140); g.quadraticCurveTo(cx, B - 175, cx + 100, B - 140); g.lineTo(cx + 80, B - 160); g.lineTo(cx - 80, B - 160); g.fill();
    g.fillStyle = '#5d4037'; g.fillRect(cx - 40, B - 100, 80, 100);
    g.fillStyle = '#e53935'; g.beginPath(); g.ellipse(cx, B - 80, 26, 32, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#212121'; g.fillRect(cx - 26, B - 114, 52, 6); g.fillRect(cx - 26, B - 52, 52, 6);
    g.fillStyle = '#ffeb3b'; g.fillRect(cx - 3, B - 92, 6, 22);
  }
  function shinkansen(g, x) {
    g.fillStyle = '#fafafa'; g.beginPath(); g.moveTo(x, B - 2); g.lineTo(x, B + 20); g.lineTo(x + 190, B + 20); g.quadraticCurveTo(x + 250, B + 18, x + 260, B + 8); g.quadraticCurveTo(x + 230, B - 4, x + 180, B - 2); g.fill();
    g.fillStyle = '#1565c0'; g.fillRect(x, B + 10, 200, 4); g.beginPath(); g.moveTo(x + 200, B + 10); g.lineTo(x + 250, B + 12); g.lineTo(x + 200, B + 14); g.fill();
    g.fillStyle = '#90caf9'; for (let k = 0; k < 12; k++) g.fillRect(x + 8 + k * 15, B + 2, 9, 5);
    g.fillStyle = '#263238'; g.beginPath(); g.moveTo(x + 214, B + 2); g.lineTo(x + 236, B + 6); g.lineTo(x + 214, B + 7); g.fill();
  }
  const tokyo = {
    name: '도쿄', desc: '도쿄 타워 · 도쿄 스카이트리 · 후지산 · 벚꽃 · 신칸센',
    sky: ['#7fbff0', '#ffe4ef'], sun: { x: 820, y: 96, r: 36, c: '#fff1d0' },
    far: (g, w) => { fuji(g, 1300); cityFill(g, 221, 10, w - 100, 70, 200, ['#c5d2e2', '#d2dcea', '#b8c8da'], null, [[1080, 1520]]); },
    mid: (g, w) => {
      cityFill(g, 222, 20, w - 120, 70, 220, ['#8fa7c2', '#a3b8cf', '#7f99b6', '#e0d6ca'], 'rgba(255,255,220,0.6)', [[230, 450], [740, 880], [1180, 1420]]);
      tokyoTower(g, 340);
      skytree(g, 810);
      templeGate(g, 1300);
      for (const x of [520, 600, 1060, 1500, 1580, 1800]) cherryTree(g, x, B, 1.2);
    },
    ground: (g, w) => {
      g.fillStyle = '#9e9e9e'; g.fillRect(0, B - 2, w, 6);
      g.fillStyle = '#5f6670'; g.fillRect(0, B + 4, w, H - B - 4);
      g.fillStyle = '#cfd8dc'; g.fillRect(0, B + 22, w, 3);
      g.fillStyle = '#8d6e63'; for (let x = 0; x < w; x += 18) g.fillRect(x, B + 25, 8, 4);
      shinkansen(g, 120); shinkansen(g, 600);
    },
  };

  // ---------- 23단계: 하와이 ----------
  function diamondHead(g) {
    g.fillStyle = '#9c8b6a'; g.beginPath(); g.moveTo(1150, 440); g.lineTo(1260, 300); g.quadraticCurveTo(1350, 270, 1440, 310); g.lineTo(1650, 440); g.fill();
    g.fillStyle = '#86765a'; for (let k = 0; k < 6; k++) { g.beginPath(); g.moveTo(1270 + k * 28, 305 - (k % 2) * 6); g.lineTo(1290 + k * 34, 440); g.lineTo(1284 + k * 34, 440); g.fill(); }
  }
  function hibiscus(g, x, y, c) {
    g.fillStyle = c;
    for (let k = 0; k < 5; k++) { const a = (k / 5) * Math.PI * 2; g.beginPath(); g.ellipse(x + Math.cos(a) * 7, y + Math.sin(a) * 7, 7, 5, a, 0, Math.PI * 2); g.fill(); }
    g.fillStyle = '#ffeb3b'; g.beginPath(); g.arc(x, y, 3, 0, Math.PI * 2); g.fill();
  }
  function hawaiiHotel(g, x, w, h) {
    g.fillStyle = '#f3e9dc'; g.fillRect(x, B - h, w, h);
    g.fillStyle = '#7ec8e3'; for (let yy = B - h + 10; yy < B - 8; yy += 12) g.fillRect(x + 4, yy, w - 8, 5);
  }
  function surfer(g, x, y) {
    g.save(); g.translate(x, y); g.rotate(-0.15);
    g.fillStyle = '#ff7043'; g.beginPath(); g.ellipse(0, 0, 30, 5, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#6d4c41'; g.fillRect(-4, -30, 8, 26); g.beginPath(); g.arc(0, -36, 6, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#6d4c41'; g.lineWidth = 3; g.beginPath(); g.moveTo(-14, -26); g.lineTo(14, -22); g.stroke();
    g.restore();
  }
  const hawaii = {
    name: '하와이', desc: '와이키키 해변 · 다이아몬드 헤드 · 야자수 · 무지개 · 코코넛 조심!',
    sky: ['#4fc3f7', '#e0f7ff'], sun: { x: 820, y: 100, r: 40, c: '#fff59d' },
    far: (g, w) => {
      g.lineWidth = 9;
      ['#ff5252', '#ffa726', '#ffee58', '#66bb6a', '#42a5f5', '#ab47bc'].forEach((c, i) => { g.strokeStyle = 'rgba(' + [255, 255, 255].join(',') + ',0)'; g.strokeStyle = c; g.globalAlpha = 0.45; g.beginPath(); g.arc(520, 470, 300 - i * 9, Math.PI, 0); g.stroke(); });
      g.globalAlpha = 1;
      hills(g, w, 430, '#5fa36a', [[2, 22, 0.9], [5, 10, 0.2]]);
      diamondHead(g);
    },
    mid: (g, w) => {
      for (const [x, wd, h] of [[300, 70, 160], [380, 80, 200], [470, 60, 140], [1500, 80, 180], [1590, 70, 150]]) hawaiiHotel(g, x, wd, h);
      for (const x of [80, 200, 600, 700, 900, 1050, 1250, 1400, 1700, 1850]) palm(g, x, B, 130 + (x % 4) * 15);
      for (const [x, c] of [[150, '#e91e63'], [650, '#ff5722'], [960, '#e91e63'], [1300, '#ff9800'], [1760, '#d81b60']]) { g.fillStyle = '#388e3c'; g.beginPath(); g.arc(x, B - 10, 16, Math.PI, 0); g.fill(); hibiscus(g, x, B - 18, c); }
    },
    ground: (g, w) => {
      g.fillStyle = '#f7e0a8'; g.fillRect(0, B - 4, w, 20);
      g.fillStyle = '#26c6da'; g.fillRect(0, B + 16, w, H - B - 16);
      g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(0, B + 16);
      for (let x = 0; x <= w; x += 24) g.quadraticCurveTo(x + 12, B + 23, x + 24, B + 16);
      g.lineTo(w, B + 20); g.lineTo(0, B + 20); g.fill();
      surfer(g, 300, B + 34); surfer(g, 760, B + 30);
    },
  };

  // ---------- 24단계: 베를린 ----------
  function brandenburg(g, cx) {
    g.fillStyle = '#e8dcc0'; g.fillRect(cx - 150, B - 30, 300, 30);
    g.fillStyle = '#f2e8d2'; for (let i = 0; i < 6; i++) g.fillRect(cx - 140 + i * 54, B - 150, 14, 120);
    g.fillStyle = '#d6c8a8'; for (let i = 0; i < 6; i++) g.fillRect(cx - 132 + i * 54, B - 150, 4, 120);
    g.fillStyle = '#e8dcc0'; g.fillRect(cx - 156, B - 176, 312, 28);
    g.fillStyle = '#d6c8a8'; for (let x = cx - 150; x < cx + 150; x += 12) g.fillRect(x, B - 170, 6, 6);
    g.fillStyle = '#e8dcc0'; g.fillRect(cx - 70, B - 200, 140, 26);
    g.fillStyle = '#4a7a6a';
    g.fillRect(cx - 34, B - 214, 68, 14);
    for (const ox of [-26, -10, 6, 22]) { g.beginPath(); g.ellipse(cx + ox, B - 222, 7, 9, 0, 0, Math.PI * 2); g.fill(); g.fillRect(cx + ox - 2, B - 238, 4, 14); }
    g.beginPath(); g.ellipse(cx, B - 250, 6, 12, 0, 0, Math.PI * 2); g.fill();
    g.fillRect(cx - 1, B - 272, 2, 18); g.fillRect(cx - 8, B - 270, 16, 2);
  }
  function fernsehturm(g, cx) {
    g.fillStyle = '#cfd4da'; g.beginPath(); g.moveTo(cx - 14, B); g.lineTo(cx - 6, B - 300); g.lineTo(cx + 6, B - 300); g.lineTo(cx + 14, B); g.fill();
    g.fillStyle = '#b0b8c1'; g.fillRect(cx, B - 300, 6, 300);
    const sg = g.createRadialGradient(cx - 10, B - 330, 4, cx, B - 320, 34); sg.addColorStop(0, '#ffffff'); sg.addColorStop(1, '#9aa5b1');
    g.fillStyle = sg; g.beginPath(); g.arc(cx, B - 322, 32, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#5c6b7a'; g.fillRect(cx - 30, B - 326, 60, 6);
    g.fillStyle = '#e53935'; g.fillRect(cx - 3, B - 400, 6, 46);
    g.fillStyle = '#fafafa'; for (let y = B - 396; y < B - 356; y += 12) g.fillRect(cx - 3, y, 6, 5);
  }
  function reichstag(g, cx) {
    g.fillStyle = '#d8ccb0'; g.fillRect(cx - 160, B - 100, 320, 100);
    g.fillStyle = '#c7b995'; for (const ox of [-160, 120]) g.fillRect(cx + ox, B - 120, 40, 120);
    g.fillStyle = '#e8dcc0'; for (let x = cx - 60; x <= cx + 50; x += 18) g.fillRect(x, B - 96, 8, 70);
    g.beginPath(); g.moveTo(cx - 70, B - 100); g.lineTo(cx, B - 126); g.lineTo(cx + 70, B - 100); g.fill();
    g.fillStyle = 'rgba(178,235,242,0.8)'; g.beginPath(); g.arc(cx, B - 120, 40, Math.PI, 0); g.fill();
    g.strokeStyle = '#78909c'; g.lineWidth = 1.5; for (let k = -30; k <= 30; k += 12) { g.beginPath(); g.moveTo(cx + k, B - 120); g.lineTo(cx + k * 0.3, B - 160); g.stroke(); }
    g.beginPath(); g.arc(cx, B - 120, 40, Math.PI, 0); g.stroke();
  }
  function berlinWall(g, x0) {
    const cols = ['#ff5252', '#ffeb3b', '#42a5f5', '#66bb6a', '#ab47bc', '#ff9800'];
    for (let i = 0; i < 6; i++) {
      const x = x0 + i * 46;
      g.fillStyle = '#cfcfcf'; g.fillRect(x, B - 90, 44, 90);
      g.fillStyle = '#bdbdbd'; g.beginPath(); g.arc(x + 22, B - 90, 22, Math.PI, 0); g.fill();
      g.fillStyle = cols[i]; g.beginPath(); g.ellipse(x + 22, B - 50, 16, 22, (i % 2 ? 0.5 : -0.4), 0, Math.PI * 2); g.fill();
      g.fillStyle = cols[(i + 2) % 6]; g.beginPath(); g.arc(x + 14, B - 24, 7, 0, Math.PI * 2); g.fill();
    }
  }
  function tram(g, x) {
    g.fillStyle = '#ffd600'; rr(g, x, B - 26, 130, 30, 8); g.fill();
    g.fillStyle = '#fafafa'; for (let k = 0; k < 7; k++) g.fillRect(x + 8 + k * 17, B - 20, 11, 11);
    g.strokeStyle = '#424242'; g.lineWidth = 2; g.beginPath(); g.moveTo(x + 60, B - 26); g.lineTo(x + 70, B - 44); g.lineTo(x + 90, B - 44); g.stroke();
  }
  const berlin = {
    name: '베를린', desc: '브란덴부르크 문 · TV 타워 · 국회의사당 돔 · 베를린 장벽',
    sky: ['#86b4dc', '#eef3f7'], sun: { x: 820, y: 96, r: 32, c: '#fff6d2' },
    far: (g, w) => { cityFill(g, 241, 10, w - 100, 60, 170, ['#c6ccd6', '#d0d5dd', '#bcc3ce'], null); },
    mid: (g, w) => {
      cityFill(g, 242, 20, w - 120, 60, 140, ['#c9b9a3', '#b8a891', '#d7cab6', '#a7b3bf'], 'rgba(255,255,255,0.55)', [[130, 470], [600, 700], [960, 1320], [1440, 1740]]);
      brandenburg(g, 300);
      fernsehturm(g, 650);
      reichstag(g, 1140);
      berlinWall(g, 1460);
      for (const x of [520, 860, 1380, 1810]) tree(g, x, B, 1.1, '#558b2f');
    },
    ground: (g, w) => {
      g.fillStyle = '#9e9e9e'; g.fillRect(0, B - 2, w, 8);
      g.fillStyle = '#585c63'; g.fillRect(0, B + 6, w, H - B - 6);
      g.fillStyle = '#9e9e9e'; g.fillRect(0, B + 24, w, 2); g.fillRect(0, B + 34, w, 2);
      tram(g, 200); tram(g, 680);
    },
  };

  // ---------- 25단계: 정글 ----------
  function jungleTree(g, x, h, col) {
    g.fillStyle = '#5d4037'; g.fillRect(x - 10, B - h, 20, h);
    g.fillStyle = col;
    for (const [dx, dy, r] of [[0, -h, 46], [-36, -h + 20, 34], [36, -h + 18, 36], [-10, -h - 30, 32], [24, -h - 20, 28]]) { g.beginPath(); g.arc(x + dx, B + dy, r, 0, Math.PI * 2); g.fill(); }
    g.strokeStyle = '#2e7d32'; g.lineWidth = 3;
    for (const dx of [-30, 10, 34]) { g.beginPath(); g.moveTo(x + dx, B - h + 10); g.quadraticCurveTo(x + dx + 8, B - h + 90, x + dx - 4, B - h + 160); g.stroke(); }
  }
  function bigLeaf(g, x, base, s, ang) {
    g.save(); g.translate(x, base); g.rotate(ang);
    g.fillStyle = '#2e7d32'; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(30 * s, -30 * s, 0, -80 * s); g.quadraticCurveTo(-30 * s, -30 * s, 0, 0); g.fill();
    g.strokeStyle = '#1b5e20'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -76 * s); g.stroke();
    g.restore();
  }
  function waterfall(g, cx) {
    g.fillStyle = '#6d6d6d'; g.beginPath(); g.moveTo(cx - 120, B); g.lineTo(cx - 90, B - 240); g.lineTo(cx + 90, B - 250); g.lineTo(cx + 120, B); g.fill();
    const gr = g.createLinearGradient(0, B - 240, 0, B); gr.addColorStop(0, '#e1f5fe'); gr.addColorStop(1, '#81d4fa');
    g.fillStyle = gr; g.fillRect(cx - 40, B - 240, 80, 240);
    g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 2; for (let x = cx - 34; x < cx + 36; x += 10) { g.beginPath(); g.moveTo(x, B - 240); g.lineTo(x + 3, B); g.stroke(); }
    g.fillStyle = 'rgba(255,255,255,0.7)'; for (const dx of [-40, -16, 10, 34]) { g.beginPath(); g.arc(cx + dx, B - 6, 14, 0, Math.PI * 2); g.fill(); }
  }
  function junglePyramid(g, cx) {
    g.fillStyle = '#8d8a6e';
    for (let k = 0; k < 6; k++) { const w = 220 - k * 32; g.fillRect(cx - w / 2, B - 30 - k * 30, w, 30); }
    g.fillStyle = '#6f6c55'; g.fillRect(cx - 14, B - 210, 28, 30); g.fillRect(cx - 10, B - 180, 20, 180);
    g.fillStyle = '#558b2f'; for (const [dx, dy] of [[-90, -24], [70, -60], [-40, -120], [30, -150]]) { g.beginPath(); g.arc(cx + dx, B + dy, 12, 0, Math.PI * 2); g.fill(); }
  }
  function parrot(g, x, y) {
    g.fillStyle = '#e53935'; g.beginPath(); g.ellipse(x, y, 9, 14, 0.2, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#1e88e5'; g.beginPath(); g.ellipse(x + 4, y + 4, 5, 11, 0.3, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#fdd835'; g.beginPath(); g.moveTo(x, y + 12); g.lineTo(x - 3, y + 30); g.lineTo(x + 4, y + 14); g.fill();
    g.fillStyle = '#fafafa'; g.beginPath(); g.arc(x - 3, y - 9, 3, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#424242'; g.beginPath(); g.moveTo(x - 8, y - 7); g.lineTo(x - 14, y - 3); g.lineTo(x - 7, y - 3); g.fill();
  }
  const jungle = {
    name: '정글', desc: '울창한 나무 · 폭포 · 오래된 신전 · 코인 40개를 모으면… 재규어 등장!',
    sky: ['#7cc8a0', '#e6f7d9'], sun: { x: 820, y: 90, r: 34, c: '#fff8c4' },
    far: (g, w) => {
      hills(g, w, 360, '#4f8f5f', [[2, 40, 0.3], [5, 24, 1.6], [11, 10, 0.4]]);
      const r = rng(251); for (let x = 20; x < w; x += 50 + r() * 50) { g.fillStyle = r() < 0.5 ? '#3f7a4d' : '#467f52'; g.beginPath(); g.arc(x, 400 - r() * 40, 30 + r() * 25, 0, Math.PI * 2); g.fill(); }
    },
    mid: (g, w) => {
      junglePyramid(g, 620);
      waterfall(g, 1250);
      for (const [x, h, c] of [[90, 230, '#388e3c'], [330, 270, '#2e7d32'], [880, 250, '#43a047'], [1020, 210, '#388e3c'], [1520, 260, '#2e7d32'], [1780, 240, '#43a047']]) jungleTree(g, x, h, c);
      for (const [x, s, a] of [[200, 1, -0.4], [240, 0.8, 0.3], [460, 1.1, -0.2], [780, 0.9, 0.4], [1120, 1, -0.3], [1400, 1.2, 0.2], [1660, 0.9, -0.5], [1880, 1, 0.3]]) bigLeaf(g, x, B, s, a);
      parrot(g, 360, B - 230); parrot(g, 1540, B - 250);
    },
    ground: (g, w) => {
      g.fillStyle = '#4e342e'; g.fillRect(0, B - 4, w, H - B + 4);
      g.fillStyle = '#33691e'; g.fillRect(0, B - 4, w, 8);
      for (let x = 10; x < w; x += 34) { g.fillStyle = x % 68 ? '#558b2f' : '#689f38'; g.beginPath(); g.moveTo(x, B + 2); g.quadraticCurveTo(x + 6, B - 22, x + 14, B - 18); g.quadraticCurveTo(x + 10, B - 4, x + 18, B + 2); g.fill(); }
      g.fillStyle = '#795548'; for (const x of [200, 640]) { g.beginPath(); g.ellipse(x, B + 26, 40, 8, 0, 0, Math.PI * 2); g.fill(); }
    },
  };

  // ---------- 26단계: 부산 ----------
  function busanTower(g, cx) {
    g.fillStyle = '#7cb36f'; g.beginPath(); g.ellipse(cx, B, 150, 70, 0, Math.PI, 0); g.fill();
    g.fillStyle = '#e8e8ec'; g.fillRect(cx - 9, B - 270, 18, 220);
    g.fillStyle = '#cfd3da'; g.fillRect(cx + 2, B - 270, 7, 220);
    g.fillStyle = '#f2f2f5'; rr(g, cx - 26, B - 300, 52, 34, 8); g.fill();
    g.fillStyle = '#5c7fa3'; for (let x = cx - 21; x < cx + 20; x += 9) g.fillRect(x, B - 292, 6, 18);
    g.fillStyle = '#d9d9de'; g.fillRect(cx - 3, B - 340, 6, 42);
    g.fillStyle = '#e53935'; g.beginPath(); g.arc(cx, B - 342, 4, 0, Math.PI * 2); g.fill();
  }
  function gwanganBridge(g, x0, x1) {
    const dy = B - 90, tw = [x0 + (x1 - x0) * 0.33, x0 + (x1 - x0) * 0.67], top = B - 230;
    g.fillStyle = '#cfd8dc'; g.fillRect(x0, dy, x1 - x0, 10); g.fillRect(x0, dy + 16, x1 - x0, 6);
    g.fillStyle = '#90a4ae'; for (let x = x0 + 40; x < x1; x += 120) g.fillRect(x - 5, dy + 22, 10, B - dy - 22);
    g.strokeStyle = '#eceff1'; g.lineWidth = 1.4;
    for (const tx of tw) {
      g.fillStyle = '#eceff1'; g.fillRect(tx - 7, top, 14, dy - top + 22);
      for (let k = 1; k <= 9; k++) {
        g.beginPath(); g.moveTo(tx, top + 8); g.lineTo(tx - k * 22, dy); g.stroke();
        g.beginPath(); g.moveTo(tx, top + 8); g.lineTo(tx + k * 22, dy); g.stroke();
      }
    }
    // 다리 조명
    const cols = ['#ff80ab', '#80d8ff', '#b9f6ca', '#ffe57f'];
    for (let x = x0 + 6, i = 0; x < x1; x += 18, i++) { g.fillStyle = cols[i % 4]; g.fillRect(x, dy + 11, 8, 3); }
  }
  function busanApt(g, x, w, h, col) {
    g.fillStyle = col; g.fillRect(x, B - h, w, h);
    g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(x + w - 10, B - h, 10, h);
    windows(g, x, B - h, w, h, 'rgba(120,170,220,0.8)', 6, 7, 11, 12);
  }
  function gamcheon(g, x0) {
    const cols = ['#ffab91', '#81d4fa', '#fff59d', '#a5d6a7', '#ce93d8', '#ffcc80', '#80cbc4'];
    const r = rng(261);
    for (let row = 0; row < 4; row++) {
      for (let k = 0; k < 7 - row; k++) {
        const x = x0 + row * 22 + k * 40, y = B - 30 - row * 34;
        g.fillStyle = cols[Math.floor(r() * cols.length)]; g.fillRect(x, y, 36, 30);
        g.fillStyle = '#5d4037'; g.fillRect(x + 6, y + 10, 8, 8); g.fillRect(x + 20, y + 10, 8, 8);
        g.fillStyle = r() < 0.5 ? '#e57373' : '#4fc3f7'; g.fillRect(x - 2, y - 4, 40, 5);
      }
    }
  }
  function seagull(g, x, y, s = 1) {
    g.strokeStyle = '#ffffff'; g.lineWidth = 3 * s; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x - 12 * s, y); g.quadraticCurveTo(x - 6 * s, y - 8 * s, x, y); g.quadraticCurveTo(x + 6 * s, y - 8 * s, x + 12 * s, y); g.stroke();
    g.lineCap = 'butt';
  }
  const busan = {
    name: '부산', desc: '광안대교 · 해운대 · 부산타워 · 감천문화마을 · 갈매기',
    sky: ['#4fb0ec', '#dff3ff'], sun: { x: 830, y: 100, r: 38, c: '#fff3b8' },
    far: (g, w) => {
      hills(g, w, 400, '#7fa7b8', [[2, 30, 0.8], [4, 16, 1.9], [9, 6, 0.3]]);
      cityFill(g, 262, 10, w - 60, 60, 160, ['#b0c4d4', '#a3b8ca', '#c0d0de'], null);
    },
    mid: (g, w) => {
      for (const [x, h] of [[30, 250], [100, 300], [170, 230], [1560, 280], [1630, 320], [1700, 240]]) busanApt(g, x, 60, h, '#e0e6ee');
      gwanganBridge(g, 260, 1100);
      busanTower(g, 1300);
      gamcheon(g, 1760);
      for (const [x, y] of [[420, 140], [470, 120], [900, 170], [1450, 130], [1500, 150]]) seagull(g, x, y, 1);
    },
    ground: (g, w) => {
      g.fillStyle = '#f3dfae'; g.fillRect(0, B - 4, w, 22);
      g.fillStyle = '#1e88e5'; g.fillRect(0, B + 18, w, H - B - 18);
      g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 2;
      for (let x = 0; x < w; x += 48) { g.beginPath(); g.moveTo(x, B + 30); g.quadraticCurveTo(x + 12, B + 22, x + 24, B + 30); g.stroke(); }
      for (const [x, c] of [[120, '#ef5350'], [380, '#42a5f5'], [640, '#ffca28'], [860, '#66bb6a']]) {
        g.fillStyle = '#8d6e63'; g.fillRect(x - 1, B - 30, 3, 30);
        g.fillStyle = c; g.beginPath(); g.moveTo(x - 24, B - 26); g.quadraticCurveTo(x, B - 46, x + 24, B - 26); g.fill();
      }
    },
  };

  // ---------- 27단계: 베네치아 ----------
  function venicePalace(g, x, w, h, col) {
    g.fillStyle = col; g.fillRect(x, B - h, w, h);
    g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(x, B - h, w, 6);
    g.fillStyle = '#5d4037';
    for (let yy = B - h + 20; yy < B - 40; yy += 34) for (let xx = x + 10; xx < x + w - 16; xx += 22) {
      g.beginPath(); g.moveTo(xx, yy + 20); g.lineTo(xx, yy + 6); g.arc(xx + 6, yy + 6, 6, Math.PI, 0); g.lineTo(xx + 12, yy + 20); g.fill();
    }
    g.fillStyle = '#8d6e63'; g.fillRect(x + w / 2 - 10, B - 30, 20, 30);
  }
  function campanile(g, cx) {
    g.fillStyle = '#c0694a'; g.fillRect(cx - 22, B - 300, 44, 300);
    g.fillStyle = '#a95a3e'; g.fillRect(cx + 8, B - 300, 14, 300);
    g.fillStyle = '#efe6d6'; g.fillRect(cx - 26, B - 340, 52, 42);
    g.fillStyle = '#6d4c41'; for (const dx of [-18, -4, 10]) { g.beginPath(); g.moveTo(dx + cx, B - 302); g.lineTo(dx + cx, B - 326); g.arc(cx + dx + 4, B - 326, 4, Math.PI, 0); g.lineTo(cx + dx + 8, B - 302); g.fill(); }
    g.fillStyle = '#e0d6c4'; g.fillRect(cx - 22, B - 360, 44, 20);
    g.fillStyle = '#4caf8f'; g.beginPath(); g.moveTo(cx - 22, B - 360); g.lineTo(cx, B - 420); g.lineTo(cx + 22, B - 360); g.fill();
    g.fillStyle = '#ffd54f'; g.beginPath(); g.arc(cx, B - 424, 5, 0, Math.PI * 2); g.fill();
  }
  function rialto(g, cx) {
    g.fillStyle = '#eee3cf';
    g.beginPath(); g.moveTo(cx - 140, B); g.quadraticCurveTo(cx, B - 120, cx + 140, B); g.lineTo(cx + 110, B); g.quadraticCurveTo(cx, B - 80, cx - 110, B); g.fill();
    g.fillRect(cx - 40, B - 120, 80, 36);
    g.fillStyle = '#d7c9af'; for (const dx of [-30, -10, 10]) { g.beginPath(); g.moveTo(cx + dx, B - 86); g.lineTo(cx + dx, B - 106); g.arc(cx + dx + 6, B - 106, 6, Math.PI, 0); g.lineTo(cx + dx + 12, B - 86); g.fill(); }
    g.fillStyle = '#c0694a'; g.beginPath(); g.moveTo(cx - 46, B - 120); g.lineTo(cx, B - 140); g.lineTo(cx + 46, B - 120); g.fill();
  }
  function gondola(g, x, y) {
    g.fillStyle = '#1b1b1b';
    g.beginPath(); g.moveTo(x - 50, y - 10); g.quadraticCurveTo(x, y + 12, x + 52, y - 12); g.lineTo(x + 46, y - 4); g.quadraticCurveTo(x, y + 4, x - 44, y - 4); g.fill();
    g.fillRect(x + 46, y - 22, 4, 12);
    g.fillStyle = '#e53935'; g.fillRect(x - 6, y - 14, 18, 8);
    // 뱃사공
    g.fillStyle = '#fafafa'; g.fillRect(x - 30, y - 34, 10, 18);
    g.strokeStyle = '#e53935'; g.lineWidth = 2; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(x - 30, y - 30 + k * 5); g.lineTo(x - 20, y - 30 + k * 5); g.stroke(); }
    g.fillStyle = '#ffcc80'; g.beginPath(); g.arc(x - 25, y - 39, 5, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#fbc02d'; g.fillRect(x - 32, y - 46, 14, 4);
    g.strokeStyle = '#6d4c41'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x - 36, y - 36); g.lineTo(x - 52, y + 4); g.stroke();
  }
  const venice = {
    name: '베네치아', desc: '운하 · 곤돌라 · 리알토 다리 · 산마르코 종탑',
    sky: ['#79b9e8', '#fde7c9'], sun: { x: 800, y: 120, r: 40, c: '#ffe0a0' },
    far: (g, w) => {
      cityFill(g, 271, 10, w - 60, 70, 150, ['#e8c9a8', '#dcb394', '#f0d6b8'], null);
    },
    mid: (g, w) => {
      const cols = ['#e57355', '#f2b36b', '#e8c27a', '#d98b6a', '#f0d9b5', '#c97b63'];
      let x = 10, i = 0;
      while (x < w - 60) {
        const ww = 90 + (i * 37) % 60, hh = 150 + (i * 53) % 110;
        if (!(x + ww > 520 && x < 820) && !(x + ww > 1150 && x < 1270)) venicePalace(g, x, ww, hh, cols[i % cols.length]);
        x += ww + 6; i++;
      }
      rialto(g, 670);
      campanile(g, 1210);
    },
    ground: (g, w) => {
      g.fillStyle = '#c9b48d'; g.fillRect(0, B - 2, w, 8);
      g.fillStyle = '#2e8b8b'; g.fillRect(0, B + 6, w, H - B - 6);
      g.strokeStyle = 'rgba(255,255,255,0.45)'; g.lineWidth = 2;
      for (let x = 0; x < w; x += 44) { g.beginPath(); g.moveTo(x, B + 26); g.quadraticCurveTo(x + 11, B + 20, x + 22, B + 26); g.stroke(); }
      for (const x of [60, 300, 560, 820]) { g.fillStyle = '#1565c0'; g.fillRect(x, B - 30, 5, 40); g.fillStyle = '#fafafa'; g.fillRect(x, B - 26, 5, 4); g.fillRect(x, B - 14, 5, 4); }
      gondola(g, 200, B + 24); gondola(g, 680, B + 30);
    },
  };

  // ---------- 28단계: 모스크바 ----------
  function onionDome(g, cx, y, r, c1, c2) {
    g.fillStyle = c1;
    g.beginPath(); g.moveTo(cx - r, y); g.quadraticCurveTo(cx - r * 1.25, y - r * 1.1, cx, y - r * 2.1); g.quadraticCurveTo(cx + r * 1.25, y - r * 1.1, cx + r, y); g.fill();
    if (c2) { g.strokeStyle = c2; g.lineWidth = r * 0.28; for (let k = -1; k <= 1; k++) { g.beginPath(); g.moveTo(cx + k * r * 0.55, y); g.quadraticCurveTo(cx + k * r * 0.9, y - r, cx, y - r * 2.05); g.stroke(); } }
    g.fillStyle = '#ffd54f'; g.fillRect(cx - 1.5, y - r * 2.6, 3, r * 0.6);
  }
  function stBasil(g, cx) {
    g.fillStyle = '#c0392b'; g.fillRect(cx - 120, B - 90, 240, 90);
    g.fillStyle = '#f5f5f5'; for (let x = cx - 110; x < cx + 110; x += 20) g.fillRect(x, B - 86, 10, 4);
    const towers = [[-90, 120, 18, '#2e7d32', '#ffeb3b'], [-45, 160, 22, '#1565c0', '#ffffff'], [0, 230, 20, '#ffb300', '#43a047'], [45, 160, 22, '#e53935', '#ffffff'], [90, 120, 18, '#00897b', '#ffca28']];
    for (const [dx, h, r, c1, c2] of towers) {
      g.fillStyle = dx === 0 ? '#d84315' : '#c62828'; g.fillRect(cx + dx - r * 0.7, B - h, r * 1.4, h - 80);
      g.fillStyle = '#f5f5f5'; g.fillRect(cx + dx - r * 0.7, B - h, r * 1.4, 4);
      if (dx === 0) { g.fillStyle = '#ef6c00'; g.beginPath(); g.moveTo(cx - r * 0.7, B - h); g.lineTo(cx, B - h - 60); g.lineTo(cx + r * 0.7, B - h); g.fill(); onionDome(g, cx, B - h - 56, 9, c1, c2); }
      else onionDome(g, cx + dx, B - h, r, c1, c2);
    }
  }
  function spasskaya(g, cx) {
    g.fillStyle = '#b23a2e'; g.fillRect(cx - 34, B - 200, 68, 200);
    g.fillStyle = '#9c2f25'; g.fillRect(cx + 14, B - 200, 20, 200);
    g.fillStyle = '#fafafa'; g.beginPath(); g.arc(cx, B - 150, 18, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#212121'; g.lineWidth = 2; g.beginPath(); g.moveTo(cx, B - 150); g.lineTo(cx, B - 162); g.moveTo(cx, B - 150); g.lineTo(cx + 9, B - 150); g.stroke();
    g.fillStyle = '#b23a2e'; g.fillRect(cx - 24, B - 250, 48, 50);
    g.fillStyle = '#2e7d32'; g.beginPath(); g.moveTo(cx - 26, B - 250); g.lineTo(cx, B - 330); g.lineTo(cx + 26, B - 250); g.fill();
    g.fillStyle = '#e53935'; g.beginPath();
    for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rr2 = k % 2 ? 5 : 12; g.lineTo(cx + Math.cos(a) * rr2, B - 344 + Math.sin(a) * rr2); }
    g.fill();
    g.fillStyle = '#5d4037'; g.beginPath(); g.moveTo(cx - 14, B); g.lineTo(cx - 14, B - 34); g.arc(cx, B - 34, 14, Math.PI, 0); g.lineTo(cx + 14, B); g.fill();
  }
  function kremlinWall(g, x0, x1) {
    g.fillStyle = '#b23a2e'; g.fillRect(x0, B - 60, x1 - x0, 60);
    for (let x = x0; x < x1 - 10; x += 22) { g.beginPath(); g.moveTo(x, B - 60); g.lineTo(x, B - 72); g.lineTo(x + 5, B - 66); g.lineTo(x + 10, B - 72); g.lineTo(x + 10, B - 60); g.fill(); }
  }
  const moscow = {
    name: '모스크바', desc: '성 바실리 대성당 · 크렘린 · 스파스카야 탑 · 붉은 광장',
    sky: ['#8fb4d9', '#eef3f8'], sun: { x: 820, y: 110, r: 34, c: '#fff8dc' },
    far: (g, w) => {
      cityFill(g, 281, 10, w - 60, 60, 170, ['#c7cdd6', '#b8c0cb', '#d3d8df'], null);
      for (const [x, c] of [[300, '#ffd54f'], [1000, '#ffd54f'], [1600, '#ffd54f']]) { g.fillStyle = '#e8e2d4'; g.fillRect(x - 30, 380, 60, 70); onionDome(g, x, 380, 22, c, null); }
    },
    mid: (g, w) => {
      kremlinWall(g, 0, 900); kremlinWall(g, 1500, w);
      stBasil(g, 1200);
      spasskaya(g, 420);
      for (const x of [140, 760, 1700]) { g.fillStyle = '#b23a2e'; g.fillRect(x - 16, B - 130, 32, 130); g.fillStyle = '#2e7d32'; g.beginPath(); g.moveTo(x - 18, B - 130); g.lineTo(x, B - 180); g.lineTo(x + 18, B - 130); g.fill(); }
    },
    ground: (g, w) => {
      g.fillStyle = '#5d5d66'; g.fillRect(0, B - 2, w, H - B + 2);
      g.fillStyle = '#4a4a52'; for (let x = 0; x < w; x += 24) for (let y = B + 4; y < H; y += 12) g.fillRect(x + ((y / 12) % 2) * 12, y, 20, 9);
    },
  };

  // ---------- 29단계: 상하이 ----------
  function pearlTower(g, cx) {
    g.strokeStyle = '#b0bec5'; g.lineWidth = 7;
    for (const dx of [-40, 0, 40]) { g.beginPath(); g.moveTo(cx + dx * 1.4, B); g.lineTo(cx + dx * 0.3, B - 150); g.stroke(); }
    g.fillStyle = '#cfd8dc'; g.fillRect(cx - 6, B - 380, 12, 300);
    const ball = (y, r) => { const gr = g.createRadialGradient(cx - r * 0.3, y - r * 0.3, 2, cx, y, r); gr.addColorStop(0, '#f8bbd0'); gr.addColorStop(1, '#c2185b'); g.fillStyle = gr; g.beginPath(); g.arc(cx, y, r, 0, Math.PI * 2); g.fill(); };
    ball(B - 140, 36); ball(B - 300, 26);
    for (const y of [B - 200, B - 230, B - 255]) { g.fillStyle = '#ec407a'; g.beginPath(); g.arc(cx, y, 9, 0, Math.PI * 2); g.fill(); }
    ball(B - 385, 12);
    g.fillStyle = '#b0bec5'; g.fillRect(cx - 2, B - 450, 4, 66);
  }
  function shanghaiTower(g, cx) {
    g.fillStyle = '#90a4ae';
    g.beginPath(); g.moveTo(cx - 44, B); g.quadraticCurveTo(cx - 40, B - 250, cx - 14, B - 440); g.lineTo(cx + 22, B - 450); g.quadraticCurveTo(cx + 34, B - 250, cx + 44, B); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.25)'; g.beginPath(); g.moveTo(cx + 10, B); g.quadraticCurveTo(cx + 14, B - 250, cx + 22, B - 450); g.lineTo(cx + 44, B); g.fill();
    g.strokeStyle = 'rgba(55,71,79,0.4)'; g.lineWidth = 1; for (let y = B - 20; y > B - 440; y -= 18) { g.beginPath(); g.moveTo(cx - 44, y); g.lineTo(cx + 44, y); g.stroke(); }
  }
  function jinmao(g, cx) {
    g.fillStyle = '#78909c';
    for (let k = 0; k < 8; k++) { const w = 60 - k * 6, y = B - 60 - k * 40; g.fillRect(cx - w / 2, y, w, 44); }
    g.fillRect(cx - 32, B - 60, 64, 60);
    g.fillStyle = '#b0bec5'; g.beginPath(); g.moveTo(cx - 6, B - 380); g.lineTo(cx, B - 420); g.lineTo(cx + 6, B - 380); g.fill();
  }
  function swfc(g, cx) {
    g.fillStyle = '#9fb3c4'; g.beginPath(); g.moveTo(cx - 40, B); g.lineTo(cx - 26, B - 400); g.lineTo(cx + 26, B - 400); g.lineTo(cx + 40, B); g.fill();
    g.save(); g.globalCompositeOperation = 'destination-out'; g.fillRect(cx - 14, B - 392, 28, 26); g.restore();
    windows(g, cx - 34, B - 360, 68, 360, 'rgba(255,255,255,0.35)', 5, 6, 10, 12);
  }
  const shanghai = {
    name: '상하이', desc: '동방명주 · 상하이 타워 · 진마오 타워 · 황푸강',
    sky: ['#6fa8dc', '#ffe1c7'], sun: { x: 820, y: 120, r: 38, c: '#ffcf9e' },
    far: (g, w) => {
      cityFill(g, 291, 10, w - 60, 90, 230, ['#b7c7d6', '#a9bbcd', '#c5d2de'], null);
    },
    mid: (g, w) => {
      cityFill(g, 292, 20, w - 60, 90, 220, ['#7f93a8', '#8fa3b6', '#6f8499', '#9aa9b8'], 'rgba(255,240,180,0.6)', [[300, 820], [1300, 1560]]);
      pearlTower(g, 400);
      jinmao(g, 560);
      swfc(g, 660);
      shanghaiTower(g, 760);
      // 와이탄 옛 건물
      for (const [x, w2, h] of [[1310, 70, 110], [1385, 60, 130], [1450, 90, 100]]) { g.fillStyle = '#d7ccb5'; g.fillRect(x, B - h, w2, h); g.fillStyle = '#8d8270'; windows(g, x, B - h, w2, h, '#8d8270', 5, 9, 12, 16); }
      g.fillStyle = '#5d8c6a'; g.beginPath(); g.moveTo(1380, B - 130); g.lineTo(1415, B - 160); g.lineTo(1450, B - 130); g.fill();
    },
    ground: (g, w) => {
      g.fillStyle = '#9e9e9e'; g.fillRect(0, B - 2, w, 8);
      g.fillStyle = '#5b7f8f'; g.fillRect(0, B + 6, w, H - B - 6);
      g.strokeStyle = 'rgba(255,255,255,0.4)'; g.lineWidth = 2;
      for (let x = 0; x < w; x += 50) { g.beginPath(); g.moveTo(x, B + 28); g.lineTo(x + 24, B + 28); g.stroke(); }
      for (const x of [180, 620]) { g.fillStyle = '#fafafa'; rr(g, x, B + 8, 110, 16, 6); g.fill(); g.fillStyle = '#e53935'; g.fillRect(x + 20, B - 6, 70, 14); g.fillStyle = '#ffeb3b'; for (let k = 0; k < 6; k++) g.fillRect(x + 24 + k * 11, B - 3, 7, 6); }
    },
  };

  // ---------- 30단계: 뉴욕 맨해튼 ----------
  function oneWTC(g, cx) {
    const top = B - 400, base = 56;
    g.fillStyle = '#8fb1cc';
    g.beginPath(); g.moveTo(cx - base, B); g.lineTo(cx - base, B - 60); g.lineTo(cx - 24, top); g.lineTo(cx + 24, top); g.lineTo(cx + base, B - 60); g.lineTo(cx + base, B); g.fill();
    g.fillStyle = '#b9d3e6'; g.beginPath(); g.moveTo(cx, B - 60); g.lineTo(cx - 24, top); g.lineTo(cx + 24, top); g.fill();
    g.fillStyle = '#6f93b0'; g.beginPath(); g.moveTo(cx, B - 60); g.lineTo(cx + 24, top); g.lineTo(cx + base, B - 60); g.fill();
    g.fillStyle = '#cfd8dc'; g.fillRect(cx - 2, top - 70, 4, 70); g.fillRect(cx - 12, top - 6, 24, 6);
  }
  const manhattan = {
    name: '뉴욕 맨해튼', desc: '세계무역센터 · 엠파이어 스테이트 · 크라이슬러 · 브루클린 다리 · 코인 50개면… 외계인!',
    sky: ['#4f94e0', '#d7ecff'], sun: { x: 840, y: 100, r: 40, c: '#fff6c8' },
    far: (g, w) => {
      cityFill(g, 301, 10, w - 60, 140, 320, ['#a9bdd1', '#b6c8da', '#9cb2c8'], null);
    },
    mid: (g, w) => {
      cityFill(g, 302, 20, w - 60, 110, 260, ['#7b8ea4', '#8a9bb0', '#6c8097', '#98a6b6'], 'rgba(255,240,180,0.65)', [[140, 460], [600, 760], [1050, 1800]]);
      oneWTC(g, 300);
      empireState(g, 680);
      chrysler(g, 990);
      brooklynBridge(g, 1180, 1760);
    },
    ground: (g, w) => {
      g.fillStyle = '#90a4ae'; g.fillRect(0, B - 2, w, 8);
      g.fillStyle = '#2f6f9f'; g.fillRect(0, B + 6, w, H - B - 6);
      g.strokeStyle = 'rgba(255,255,255,0.45)'; g.lineWidth = 2;
      for (let x = 0; x < w; x += 46) { g.beginPath(); g.moveTo(x, B + 24); g.quadraticCurveTo(x + 11, B + 18, x + 22, B + 24); g.stroke(); }
      for (const x of [140, 600]) { g.fillStyle = '#ff8f00'; rr(g, x, B + 10, 120, 18, 6); g.fill(); g.fillStyle = '#fafafa'; g.fillRect(x + 20, B - 4, 80, 14); g.fillStyle = '#4fc3f7'; for (let k = 0; k < 6; k++) g.fillRect(x + 24 + k * 13, B - 1, 8, 6); }
    },
  };

  // ---------- 31단계: 빙하기 ----------
  function iceberg(g, cx, base, w, h) {
    g.fillStyle = '#e3f6fd'; g.beginPath(); g.moveTo(cx - w / 2, base); g.lineTo(cx - w * 0.3, base - h * 0.6); g.lineTo(cx - w * 0.1, base - h); g.lineTo(cx + w * 0.15, base - h * 0.7); g.lineTo(cx + w * 0.35, base - h * 0.85); g.lineTo(cx + w / 2, base); g.fill();
    g.fillStyle = '#b3e5fc'; g.beginPath(); g.moveTo(cx - w * 0.1, base - h); g.lineTo(cx + w * 0.05, base); g.lineTo(cx + w / 2, base); g.lineTo(cx + w * 0.35, base - h * 0.85); g.lineTo(cx + w * 0.15, base - h * 0.7); g.fill();
  }
  function mammoth(g, x, base) {
    g.fillStyle = '#6d4c41';
    g.beginPath(); g.ellipse(x, base - 46, 46, 32, 0, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(x - 40, base - 62, 24, 0, Math.PI * 2); g.fill();
    for (const ox of [-28, -10, 14, 30]) g.fillRect(x + ox - 7, base - 30, 14, 30);
    g.strokeStyle = '#6d4c41'; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - 56, base - 56); g.quadraticCurveTo(x - 70, base - 30, x - 60, base - 12); g.stroke();
    g.strokeStyle = '#fff8e1'; g.lineWidth = 5; g.beginPath(); g.moveTo(x - 50, base - 48); g.quadraticCurveTo(x - 78, base - 40, x - 74, base - 66); g.stroke(); g.lineCap = 'butt';
    g.fillStyle = '#4e342e'; g.beginPath(); g.ellipse(x - 26, base - 70, 10, 14, -0.3, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#111'; g.beginPath(); g.arc(x - 46, base - 68, 2.5, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#fafafa'; g.beginPath(); g.ellipse(x - 4, base - 76, 30, 6, 0, 0, Math.PI * 2); g.fill();
  }
  function snowFall(ctx, t) {
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    for (let k = 0; k < 60; k++) {
      const sp = 30 + (k * 37) % 50, x = ((k * 97.3 + Math.sin(t + k) * 20 - t * 20) % W + W) % W, y = ((k * 61.7 + t * sp) % H);
      ctx.beginPath(); ctx.arc(x, y, 1.5 + (k % 3), 0, Math.PI * 2); ctx.fill();
    }
  }
  const iceage = {
    name: '빙하기', desc: '얼음 산 · 빙하 · 매머드 · 펭귄 · 눈보라',
    sky: ['#9ccbe8', '#f1fbff'], sun: { x: 820, y: 110, r: 32, c: '#fffde7' },
    far: (g, w) => {
      g.fillStyle = '#d6ecf7';
      for (let x = -100; x < w; x += 300) { g.beginPath(); g.moveTo(x, 440); g.lineTo(x + 150, 230 + (x % 600 ? 40 : 0)); g.lineTo(x + 300, 440); g.fill(); }
      g.fillStyle = '#fafdff'; for (let x = -100; x < w; x += 300) { const ty = 230 + (x % 600 ? 40 : 0); g.beginPath(); g.moveTo(x + 150, ty); g.lineTo(x + 110, ty + 60); g.lineTo(x + 150, ty + 50); g.lineTo(x + 190, ty + 60); g.fill(); }
    },
    farAnim: snowFall,
    mid: (g, w) => {
      for (const [x, ww, h] of [[150, 260, 200], [700, 200, 150], [1150, 320, 240], [1700, 240, 170]]) iceberg(g, x, B, ww, h);
      mammoth(g, 450, B); mammoth(g, 1460, B);
      for (const x of [880, 910, 1880]) { g.fillStyle = '#263238'; g.beginPath(); g.ellipse(x, B - 16, 9, 16, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = '#fafafa'; g.beginPath(); g.ellipse(x + 2, B - 13, 5, 11, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = '#ffb300'; g.fillRect(x + 6, B - 26, 6, 3); }
    },
    ground: (g, w) => {
      g.fillStyle = '#f5fbff'; g.fillRect(0, B - 4, w, H - B + 4);
      g.fillStyle = '#cfe8f5'; for (let x = 0; x < w; x += 120) { g.beginPath(); g.ellipse(x + 60, B + 22, 50, 8, 0, 0, Math.PI * 2); g.fill(); }
      g.strokeStyle = '#b3d9ec'; g.lineWidth = 2; for (let x = 30; x < w; x += 160) { g.beginPath(); g.moveTo(x, B + 6); g.lineTo(x + 20, B + 16); g.lineTo(x + 12, B + 30); g.stroke(); }
    },
  };

  // ---------- 32단계: 크리스마스 이브 (밤) ----------
  function xmasTree(g, x, base, s = 1) {
    g.fillStyle = '#5d4037'; g.fillRect(x - 6 * s, base - 20 * s, 12 * s, 20 * s);
    g.fillStyle = '#1b5e20';
    for (let k = 0; k < 3; k++) { const w = (60 - k * 14) * s, y = base - 20 * s - k * 32 * s; g.beginPath(); g.moveTo(x - w / 2, y); g.lineTo(x, y - 52 * s); g.lineTo(x + w / 2, y); g.fill(); }
    const cols = ['#ff5252', '#ffeb3b', '#40c4ff', '#ff80ab'];
    for (let k = 0; k < 12; k++) { g.fillStyle = cols[k % 4]; g.beginPath(); g.arc(x + Math.sin(k * 2.3) * 20 * s * (1 - k / 14), base - 30 * s - k * 8 * s, 3 * s, 0, Math.PI * 2); g.fill(); }
    g.fillStyle = '#ffd600'; g.beginPath();
    for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 4 * s : 10 * s; g.lineTo(x + Math.cos(a) * r, base - 136 * s + Math.sin(a) * r); }
    g.fill();
  }
  function snowHouse(g, x, w, h, wall) {
    g.fillStyle = wall; g.fillRect(x, B - h, w, h);
    g.fillStyle = '#5d4037'; g.beginPath(); g.moveTo(x - 10, B - h); g.lineTo(x + w / 2, B - h - 50); g.lineTo(x + w + 10, B - h); g.fill();
    g.fillStyle = '#fafafa'; g.beginPath(); g.moveTo(x - 12, B - h + 2); g.lineTo(x + w / 2, B - h - 52); g.lineTo(x + w + 12, B - h + 2); g.lineTo(x + w + 4, B - h + 2); g.lineTo(x + w / 2, B - h - 40); g.lineTo(x - 4, B - h + 2); g.fill();
    g.fillStyle = '#ffe082'; g.fillRect(x + 12, B - h + 20, 22, 22); g.fillRect(x + w - 34, B - h + 20, 22, 22);
    g.fillStyle = '#6d4c41'; g.fillRect(x + w / 2 - 10, B - 40, 20, 40);
    g.fillStyle = '#2e7d32'; g.beginPath(); g.arc(x + w / 2, B - 52, 8, 0, Math.PI * 2); g.fill(); g.fillStyle = '#e53935'; g.beginPath(); g.arc(x + w / 2, B - 46, 3, 0, Math.PI * 2); g.fill();
    const cols = ['#ff5252', '#ffeb3b', '#69f0ae', '#40c4ff'];
    for (let k = 0; k <= 10; k++) { const t = k / 10; g.fillStyle = cols[k % 4]; g.beginPath(); g.arc(x - 6 + t * (w / 2 + 6), B - h - t * 48 + 4, 3, 0, Math.PI * 2); g.arc(x + w / 2 + t * (w / 2 + 6), B - h - 48 + t * 48 + 4, 3, 0, Math.PI * 2); g.fill(); }
    g.fillStyle = '#8d6e63'; g.fillRect(x + w * 0.7, B - h - 46, 14, 28); g.fillStyle = '#fafafa'; g.fillRect(x + w * 0.7 - 2, B - h - 50, 18, 6);
  }
  function snowman(g, x) {
    g.fillStyle = '#fafafa'; g.beginPath(); g.arc(x, B - 22, 22, 0, Math.PI * 2); g.arc(x, B - 56, 15, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#212121'; g.beginPath(); g.arc(x - 5, B - 60, 2, 0, Math.PI * 2); g.arc(x + 5, B - 60, 2, 0, Math.PI * 2); g.fill();
    g.fillRect(x - 12, B - 76, 24, 4); g.fillRect(x - 8, B - 92, 16, 16);
    g.fillStyle = '#ff7043'; g.beginPath(); g.moveTo(x, B - 56); g.lineTo(x + 12, B - 54); g.lineTo(x, B - 52); g.fill();
    g.fillStyle = '#e53935'; g.fillRect(x - 14, B - 44, 28, 6);
  }
  const xmas = {
    name: '크리스마스 이브', desc: '반짝이는 트리 · 눈 덮인 마을 · 눈사람 · 썰매 탄 산타가 선물을 던져 줘요!',
    sky: ['#0d1b3d', '#3b4f8a'], sun: null, noClouds: true, stars: true,
    far: (g, w) => {
      g.fillStyle = '#fffde7'; g.beginPath(); g.arc(1500, 100, 30, 0, Math.PI * 2); g.fill();
      hills(g, w, 420, '#c5d3ea', [[2, 26, 0.5], [5, 14, 1.2], [11, 5, 0.3]]);
      const r = rng(321); for (let x = 30; x < w; x += 40 + r() * 40) { g.fillStyle = '#1f3d33'; g.beginPath(); g.moveTo(x - 12, 430); g.lineTo(x, 380 - r() * 30); g.lineTo(x + 12, 430); g.fill(); }
    },
    farAnim: snowFall,
    mid: (g, w) => {
      snowHouse(g, 80, 130, 110, '#c62828'); snowHouse(g, 560, 150, 130, '#1565c0'); snowHouse(g, 1100, 120, 100, '#6a1b9a'); snowHouse(g, 1560, 150, 120, '#2e7d32');
      xmasTree(g, 380, B, 1.6); xmasTree(g, 900, B, 1.1); xmasTree(g, 1420, B, 1.4); xmasTree(g, 1820, B, 1);
      snowman(g, 260); snowman(g, 1320);
    },
    ground: (g, w) => {
      g.fillStyle = '#eef4ff'; g.fillRect(0, B - 4, w, H - B + 4);
      g.fillStyle = '#d4e1f7'; for (let x = 0; x < w; x += 140) { g.beginPath(); g.ellipse(x + 70, B + 26, 56, 8, 0, 0, Math.PI * 2); g.fill(); }
      for (const [x, c] of [[160, '#e53935'], [420, '#1e88e5'], [700, '#43a047']]) { g.fillStyle = c; g.fillRect(x, B - 6, 22, 18); g.fillStyle = '#ffd600'; g.fillRect(x + 9, B - 6, 4, 18); g.fillRect(x, B + 1, 22, 4); }
    },
  };

  // ---------- 33단계: 사막 ----------
  function cactus(g, x, base, h) {
    g.fillStyle = '#4caf50'; rr(g, x - 9, base - h, 18, h, 9); g.fill();
    rr(g, x - 30, base - h * 0.7, 12, h * 0.35, 6); g.fill(); g.fillRect(x - 30, base - h * 0.4, 24, 10);
    rr(g, x + 18, base - h * 0.85, 12, h * 0.4, 6); g.fill(); g.fillRect(x + 6, base - h * 0.5, 24, 10);
    g.strokeStyle = '#388e3c'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, base - h + 6); g.lineTo(x, base - 4); g.stroke();
  }
  function pyramid(g, cx, w, h) {
    g.fillStyle = '#e6c27a'; g.beginPath(); g.moveTo(cx - w / 2, B); g.lineTo(cx, B - h); g.lineTo(cx + w / 2, B); g.fill();
    g.fillStyle = '#c9a25c'; g.beginPath(); g.moveTo(cx, B - h); g.lineTo(cx + w / 2, B); g.lineTo(cx + w * 0.1, B); g.fill();
    g.strokeStyle = 'rgba(150,110,50,0.35)'; g.lineWidth = 1;
    for (let k = 1; k < 10; k++) { const y = B - h + (h * k) / 10, hw = (w / 2) * (k / 10); g.beginPath(); g.moveTo(cx - hw, y); g.lineTo(cx + hw, y); g.stroke(); }
  }
  function mesa(g, x, w, h) {
    g.fillStyle = '#c96b3c'; g.beginPath(); g.moveTo(x, 440); g.lineTo(x + 30, 440 - h); g.lineTo(x + w - 30, 440 - h); g.lineTo(x + w, 440); g.fill();
    g.fillStyle = '#b25a30'; for (let k = 1; k < 4; k++) g.fillRect(x + 20, 440 - h + k * (h / 4), w - 40, 4);
  }
  function heatWave(ctx, t) {
    ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 2;
    for (let k = 0; k < 6; k++) {
      const y = 380 + k * 18; ctx.beginPath();
      for (let x = 0; x <= W; x += 20) ctx.lineTo(x, y + Math.sin(x / 40 + t * 3 + k) * 3);
      ctx.stroke();
    }
  }
  const desert = {
    name: '사막', desc: '모래 언덕 · 선인장 · 피라미드 · 낙타 · 뜨거운 햇볕',
    sky: ['#f7b267', '#fff1cc'], sun: { x: 820, y: 100, r: 50, c: '#ffe066', face: true },
    far: (g, w) => {
      mesa(g, 100, 260, 120); mesa(g, 1100, 320, 150);
      hills(g, w, 440, '#eccb8a', [[2, 24, 0.6], [5, 12, 1.4]]);
    },
    farAnim: heatWave,
    mid: (g, w) => {
      pyramid(g, 620, 360, 220); pyramid(g, 900, 220, 140); pyramid(g, 1600, 300, 190);
      for (const [x, h] of [[120, 120], [300, 90], [1100, 140], [1300, 100], [1880, 110]]) cactus(g, x, B, h);
      camel(g, 420, B); camel(g, 470, B); camel(g, 1400, B);
    },
    ground: (g, w) => {
      g.fillStyle = '#f2d595'; g.fillRect(0, B - 4, w, H - B + 4);
      g.fillStyle = '#e8c477';
      for (let x = 0; x < w; x += 200) { g.beginPath(); g.moveTo(x, H); g.quadraticCurveTo(x + 100, B + 2, x + 200, H); g.fill(); }
      g.fillStyle = '#d7b06a'; for (const x of [120, 520, 820]) { g.beginPath(); g.ellipse(x, B + 8, 10, 5, 0, 0, Math.PI * 2); g.fill(); }
    },
  };

  // ---------- 34단계: 숲 ----------
  function pine(g, x, base, h, col) {
    g.fillStyle = '#5d4037'; g.fillRect(x - 6, base - 30, 12, 30);
    g.fillStyle = col;
    for (let k = 0; k < 4; k++) { const w = (h * 0.6) * (1 - k * 0.18), y = base - 24 - k * h * 0.2; g.beginPath(); g.moveTo(x - w / 2, y); g.lineTo(x, y - h * 0.35); g.lineTo(x + w / 2, y); g.fill(); }
  }
  function oak(g, x, base, s) { tree(g, x, base, s, '#43a047'); }
  function deer(g, x, base) {
    g.fillStyle = '#a1662f';
    g.beginPath(); g.ellipse(x, base - 40, 26, 13, 0, 0, Math.PI * 2); g.fill();
    for (const ox of [-18, -10, 12, 20]) g.fillRect(x + ox - 2, base - 30, 4, 30);
    g.beginPath(); g.moveTo(x + 18, base - 46); g.lineTo(x + 28, base - 70); g.lineTo(x + 36, base - 66); g.lineTo(x + 26, base - 42); g.fill();
    g.beginPath(); g.ellipse(x + 36, base - 72, 9, 6, 0.3, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#fff8e1'; for (const [dx, dy] of [[-8, -44], [2, -46], [-14, -38]]) { g.beginPath(); g.arc(x + dx, base + dy, 2, 0, Math.PI * 2); g.fill(); }
    g.strokeStyle = '#6d4c41'; g.lineWidth = 2.5;
    g.beginPath(); g.moveTo(x + 32, base - 76); g.lineTo(x + 28, base - 94); g.moveTo(x + 29, base - 88); g.lineTo(x + 22, base - 94); g.moveTo(x + 36, base - 77); g.lineTo(x + 40, base - 94); g.moveTo(x + 39, base - 88); g.lineTo(x + 46, base - 92); g.stroke();
  }
  function mushroom(g, x, base, c) {
    g.fillStyle = '#fff3e0'; g.fillRect(x - 4, base - 14, 8, 14);
    g.fillStyle = c; g.beginPath(); g.ellipse(x, base - 14, 12, 9, 0, Math.PI, 0); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(x - 4, base - 18, 2, 0, Math.PI * 2); g.arc(x + 5, base - 17, 1.6, 0, Math.PI * 2); g.fill();
  }
  const forest = {
    name: '숲', desc: '키 큰 나무 · 사슴 · 버섯 · 시냇물 · 다람쥐',
    sky: ['#86c5e8', '#e8f6df'], sun: { x: 820, y: 90, r: 34, c: '#fff8c4' },
    far: (g, w) => {
      hills(g, w, 400, '#7fb886', [[2, 30, 0.4], [4, 18, 1.8], [9, 6, 0.2]]);
      const r = rng(341); for (let x = 10; x < w; x += 30 + r() * 30) pine(g, x, 420 + r() * 10, 90 + r() * 60, r() < 0.5 ? '#4f8f5a' : '#5a9a64');
    },
    mid: (g, w) => {
      const r = rng(342);
      for (let x = 20; x < w; x += 90 + r() * 80) { if (r() < 0.55) pine(g, x, B, 200 + r() * 120, r() < 0.5 ? '#2e7d32' : '#388e3c'); else oak(g, x, B, 2 + r()); }
      deer(g, 520, B); deer(g, 1460, B);
      for (const [x, c] of [[300, '#e53935'], [330, '#ff7043'], [980, '#e53935'], [1200, '#8d6e63'], [1720, '#e53935']]) mushroom(g, x, B, c);
      // 다람쥐
      for (const x of [760, 1640]) { g.fillStyle = '#a0522d'; g.beginPath(); g.ellipse(x, B - 12, 9, 12, 0, 0, Math.PI * 2); g.arc(x - 2, B - 28, 7, 0, Math.PI * 2); g.fill(); g.beginPath(); g.ellipse(x + 12, B - 22, 7, 16, 0.4, 0, Math.PI * 2); g.fill(); }
    },
    ground: (g, w) => {
      g.fillStyle = '#558b2f'; g.fillRect(0, B - 4, w, H - B + 4);
      g.fillStyle = '#4fc3f7'; g.beginPath(); g.moveTo(0, B + 22);
      for (let x = 0; x <= w; x += 40) g.lineTo(x, B + 22 + Math.sin((x / w) * Math.PI * 4) * 6);
      g.lineTo(w, B + 40); for (let x = w; x >= 0; x -= 40) g.lineTo(x, B + 40 + Math.sin((x / w) * Math.PI * 4) * 6); g.fill();
      g.fillStyle = '#9e9e9e'; for (const x of [80, 330, 610, 880]) { g.beginPath(); g.ellipse(x, B + 30, 12, 6, 0, 0, Math.PI * 2); g.fill(); }
      g.fillStyle = '#7cb342'; for (let x = 6; x < w; x += 16) { g.beginPath(); g.moveTo(x, B); g.lineTo(x + 3, B - 10); g.lineTo(x + 6, B); g.fill(); }
    },
  };

  // ---------- 35단계: 놀이동산 ----------
  function coaster(g, x0, x1) {
    const pts = []; for (let x = x0; x <= x1; x += 10) { const t = (x - x0) / (x1 - x0); pts.push([x, B - 120 - Math.sin(t * Math.PI * 3) * 90 - Math.sin(t * Math.PI) * 120]); }
    g.strokeStyle = '#90a4ae'; g.lineWidth = 3;
    for (let k = 0; k < pts.length; k += 3) { g.beginPath(); g.moveTo(pts[k][0], pts[k][1]); g.lineTo(pts[k][0], B); g.stroke(); }
    g.strokeStyle = '#e53935'; g.lineWidth = 7; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke();
    g.strokeStyle = '#ffcdd2'; g.lineWidth = 2; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y + 6) : g.moveTo(x, y + 6))); g.stroke();
    // 열차
    const k0 = Math.floor(pts.length * 0.55);
    for (let k = 0; k < 4; k++) { const [x, y] = pts[k0 + k * 2]; g.fillStyle = ['#ffeb3b', '#40c4ff', '#69f0ae', '#ff80ab'][k]; rr(g, x - 9, y - 16, 18, 12, 3); g.fill(); }
  }
  function carousel(g, cx) {
    g.fillStyle = '#f8bbd0'; g.fillRect(cx - 80, B - 20, 160, 20);
    g.fillStyle = '#fff59d'; for (let x = cx - 70; x <= cx + 70; x += 35) g.fillRect(x - 2, B - 110, 4, 90);
    for (let k = 0; k < 4; k++) { const x = cx - 52 + k * 35; g.fillStyle = ['#fafafa', '#ffe0b2', '#e1bee7', '#b3e5fc'][k]; g.beginPath(); g.ellipse(x + 2, B - 60 + (k % 2) * 12, 14, 8, 0, 0, Math.PI * 2); g.fill(); }
    g.fillStyle = '#e91e63'; g.beginPath(); g.moveTo(cx - 92, B - 110); g.lineTo(cx, B - 160); g.lineTo(cx + 92, B - 110); g.fill();
    g.fillStyle = '#fff'; for (let x = cx - 88; x < cx + 88; x += 16) { g.beginPath(); g.arc(x + 8, B - 110, 8, 0, Math.PI); g.fill(); }
    g.fillStyle = '#ffd600'; g.beginPath(); g.arc(cx, B - 164, 6, 0, Math.PI * 2); g.fill();
  }
  function fairyCastle(g, cx) {
    g.fillStyle = '#f3e5f5'; g.fillRect(cx - 80, B - 140, 160, 140);
    for (const [dx, h] of [[-80, 200], [80, 200], [-30, 260], [30, 240]]) {
      g.fillStyle = '#ede7f6'; g.fillRect(cx + dx - 16, B - h, 32, h);
      g.fillStyle = '#7e57c2'; g.beginPath(); g.moveTo(cx + dx - 20, B - h); g.lineTo(cx + dx, B - h - 60); g.lineTo(cx + dx + 20, B - h); g.fill();
      g.fillStyle = '#ff4081'; g.beginPath(); g.moveTo(cx + dx, B - h - 60); g.lineTo(cx + dx + 14, B - h - 54); g.lineTo(cx + dx, B - h - 48); g.fill();
    }
    g.fillStyle = '#5e35b1'; g.beginPath(); g.moveTo(cx - 18, B); g.lineTo(cx - 18, B - 40); g.arc(cx, B - 40, 18, Math.PI, 0); g.lineTo(cx + 18, B); g.fill();
  }
  function balloons(g, x, y) {
    const cols = ['#ff5252', '#ffeb3b', '#40c4ff', '#69f0ae', '#e040fb'];
    for (let k = 0; k < 5; k++) {
      const bx = x + (k - 2) * 12, by = y - Math.abs(k - 2) * 6;
      g.strokeStyle = 'rgba(80,80,80,0.6)'; g.lineWidth = 1; g.beginPath(); g.moveTo(bx, by + 12); g.lineTo(x, y + 60); g.stroke();
      g.fillStyle = cols[k]; g.beginPath(); g.ellipse(bx, by, 9, 12, 0, 0, Math.PI * 2); g.fill();
    }
  }
  const themepark = {
    name: '놀이동산', desc: '롤러코스터 · 대관람차 · 회전목마 · 동화 성 · 풍선',
    sky: ['#7ec8f5', '#ffe9f3'], sun: { x: 820, y: 100, r: 38, c: '#fff1b0', face: true },
    far: (g, w) => {
      hills(g, w, 430, '#a8d5a2', [[2, 20, 0.2], [5, 10, 1.1]]);
    },
    mid: (g, w) => {
      coaster(g, 40, 640);
      g.save(); bigWheel(g, 900); g.restore(); g.shadowBlur = 0;
      carousel(g, 1200);
      fairyCastle(g, 1560);
      balloons(g, 720, B - 160); balloons(g, 1820, B - 180);
    },
    ground: (g, w) => {
      g.fillStyle = '#f1e0c5'; g.fillRect(0, B - 4, w, H - B + 4);
      g.fillStyle = '#e8cfa8'; for (let x = 0; x < w; x += 40) g.fillRect(x, B + 18, 30, 3);
      for (const [x, c] of [[120, '#ff7043'], [520, '#42a5f5'], [820, '#ab47bc']]) {
        g.fillStyle = '#fafafa'; g.fillRect(x - 24, B - 40, 48, 40);
        g.fillStyle = c; g.beginPath(); g.moveTo(x - 30, B - 40); g.lineTo(x, B - 62); g.lineTo(x + 30, B - 40); g.fill();
        for (let k = 0; k < 4; k++) { g.fillStyle = k % 2 ? c : '#fff'; g.fillRect(x - 24 + k * 12, B - 40, 12, 8); }
      }
    },
  };

  // ---------- 36단계: 세계 여행 (도시 ↔ 바다를 오가요) ----------
  const ocean = {
    name: '바다', desc: '넓은 바다',
    sky: ['#5fb4ee', '#e6f6ff'], sun: { x: 820, y: 110, r: 40, c: '#fff3b8' },
    far: (g, w) => {
      g.fillStyle = '#3a8fd0'; g.fillRect(0, 430, w, 110);
      g.fillStyle = 'rgba(255,255,255,0.25)'; for (let x = 0; x < w; x += 60) g.fillRect(x, 440 + (x % 120 ? 10 : 0), 30, 2);
    },
    mid: (g, w) => {
      g.fillStyle = '#2f80c4'; g.fillRect(0, 460, w, 80);
      // 멀리 보이는 배
      for (const x of [400, 1300]) { g.fillStyle = '#fafafa'; g.beginPath(); g.moveTo(x - 30, 456); g.lineTo(x + 30, 456); g.lineTo(x + 22, 466); g.lineTo(x - 22, 466); g.fill(); g.fillStyle = '#e53935'; g.fillRect(x - 4, 440, 8, 16); }
    },
    ground: (g, w) => {
      g.fillStyle = '#1e6fb0'; g.fillRect(0, B - 10, w, H - B + 10);
      g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = 2;
      for (let x = 0; x < w; x += 40) { g.beginPath(); g.moveTo(x, B + 8 + (x % 80 ? 12 : 0)); g.quadraticCurveTo(x + 10, B + (x % 80 ? 12 : 0), x + 20, B + 8 + (x % 80 ? 12 : 0)); g.stroke(); }
    },
  };
  const worldtour = {
    name: '세계 여행', desc: '서울 → 보스턴 → LA → 마드리드 → 도쿄 → 뉴욕 맨해튼 · 바다를 건너요!',
    tour: true,
    sky: ocean.sky, sun: ocean.sun, far: ocean.far, mid: ocean.mid, ground: ocean.ground,
  };

  const STAGES = [seoul, boston, daejeon, newyork, playground, paris, london, chicago, la, space,
    sanfrancisco, washington, sejong, madrid, dinosaur, sydney, dubai, lasvegas, undersea, safari,
    jeju, tokyo, hawaii, berlin, jungle,
    busan, venice, moscow, shanghai, manhattan, iceage, xmas, desert, forest, themepark, worldtour];
  const ALL = [...STAGES, ocean];   // 단계 목록 밖의 장면(바다)은 뒤에 붙여요
  const SCENE = { seoul: 0, boston: 1, la: 8, madrid: 13, tokyo: 21, manhattan: 29, ocean: ALL.length - 1 };
  const cache = [];
  const TWINKLE = (() => { const r = rng(5); return Array.from({ length: 60 }, () => ({ x: r() * W, y: r() * 440, r: 1 + r() * 1.8, sp: 1 + r() * 3, ph: r() * 6 })); })();

  function build(i) {
    const s = ALL[i];
    cache[i] = {
      clouds: s.noClouds ? null : cloudsLayer(100 + i),
      far: layer(PERIOD, s.far),
      mid: layer(PERIOD, s.mid),
      ground: layer(W, s.ground),
    };
    return cache[i];
  }
  function tile(ctx, L, offset) {
    const o = ((offset % L.w) + L.w) % L.w;
    ctx.drawImage(L.c, -o, 0, L.w, H);
    if (L.w - o < W) ctx.drawImage(L.c, L.w - o, 0, L.w, H);
  }
  function drawSun(ctx, s, t) {
    ctx.save();
    ctx.fillStyle = 'rgba(255,255,220,0.35)'; ctx.beginPath(); ctx.arc(s.x, s.y, s.r * 1.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = s.c; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
    if (s.face) {
      ctx.strokeStyle = '#ffb300'; ctx.lineWidth = 4; ctx.lineCap = 'round';
      for (let k = 0; k < 12; k++) {
        const a = (k / 12) * Math.PI * 2 + t * 0.3;
        ctx.beginPath(); ctx.moveTo(s.x + Math.cos(a) * (s.r + 8), s.y + Math.sin(a) * (s.r + 8));
        ctx.lineTo(s.x + Math.cos(a) * (s.r + 20), s.y + Math.sin(a) * (s.r + 20)); ctx.stroke();
      }
      ctx.fillStyle = '#5d4037';
      ctx.beginPath(); ctx.arc(s.x - 12, s.y - 6, 4, 0, Math.PI * 2); ctx.arc(s.x + 12, s.y - 6, 4, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#5d4037'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(s.x, s.y + 4, 13, 0.2, Math.PI - 0.2); ctx.stroke();
      ctx.fillStyle = 'rgba(255,120,120,0.5)';
      ctx.beginPath(); ctx.arc(s.x - 22, s.y + 6, 5, 0, Math.PI * 2); ctx.arc(s.x + 22, s.y + 6, 5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  return {
    stages: STAGES.map((s) => ({ name: s.name, desc: s.desc })),
    scene: SCENE,
    init(dpr) { DPR = dpr || 1; },
    draw(ctx, i, scroll, t) {
      const s = ALL[i], L = cache[i] || build(i);
      const grd = ctx.createLinearGradient(0, 0, 0, H);
      grd.addColorStop(0, s.sky[0]); grd.addColorStop(1, s.sky[1]);
      ctx.fillStyle = grd; ctx.fillRect(0, 0, W, H);
      if (s.stars) {
        for (const st of TWINKLE) {
          ctx.globalAlpha = 0.35 + 0.65 * Math.abs(Math.sin(t * st.sp + st.ph));
          ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
      if (s.sun) drawSun(ctx, s.sun, t);
      if (s.bubbles) {
        ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 1.5;
        for (const b of TWINKLE) {
          const y = ((b.y * 1.2 - t * 40 * b.sp) % 540 + 540) % 540;
          ctx.beginPath(); ctx.arc(b.x, y, b.r * 2.2, 0, Math.PI * 2); ctx.stroke();
        }
      }
      if (L.clouds) tile(ctx, L.clouds, scroll * 0.06 + t * 8);
      tile(ctx, L.far, scroll * 0.15);
      if (s.farAnim) s.farAnim(ctx, t, (((scroll * 0.15) % PERIOD) + PERIOD) % PERIOD);
      tile(ctx, L.mid, scroll * 0.35);
      tile(ctx, L.ground, scroll);
    },
  };
})();
