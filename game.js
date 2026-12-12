// 드론 코인 대모험 — 게임 로직
(() => {
  'use strict';

  const W = 960, H = 540;

  // ===== 조정 가능한 수치 =====
  const CONFIG = {
    playTop: 62,          // 5층 위쪽 경계
    playBottom: 492,      // 1층 아래쪽 경계 (땅)
    lanes: 5,
    droneX: 190,
    droneHalfH: 20,
    gravity: 1100,        // 손 뗐을 때 떨어지는 가속도
    lift: 1450,           // 누르고 있을 때 올라가는 가속도
    maxUp: 380,
    maxDown: 420,
    campTime: 2.0,        // 5층에 이 시간(초) 이상 머물면 5층 코인 안 나옴
    hearts: 3,            // 기본 하트 개수 (초록 드론은 +1)
    invulnTime: 1.6,      // 부딪힌 뒤 잠깐 무적인 시간(초)
    abilityUses: 3,       // 특수 기능 사용 횟수 (한 판에)
    abilityFromStage: 8,  // 특수 기능을 쓸 수 있는 첫 단계 (1~7단계는 사용 불가)
    unlockAllStages: false, // true면 모든 기기에서 모든 단계를 잠금 없이 고를 수 있음
    unlockAllDrones: false, // true면 모든 기기에서 36종 드론을 처음부터 고를 수 있음
    // 특정 기기만 전체 열기: 게임 주소 뒤에 ?unlock=<아래 코드> 를 붙여 한 번 열면
    // 그 기기(그 브라우저)에서만 단계·드론이 모두 열림. ?lock 을 붙여 열면 다시 잠금.
    deviceUnlockCode: 'dca-open-7319',
    // 새가 갑자기 쌩! 빨라지는 돌진: 이 단계들에서만, 한 판에 dashPerGame[0]~[1]번 (코인 진행에 맞춰 고르게 나옴)
    dashStages: [21, 36],
    dashPerGame: [3, 7],
    stages: [
      // target: 클리어 코인, speed: 흐르는 속도, interval: 새 무리 간격(초)
      // edge: 새 한 마리가 1층/5층에 나올 확률, box: 랜덤박스 확률
      // move: [아래층, 위층] 새가 위아래로 움직이는 범위, zigzag: 새가 대각선으로 날 확률
      // gift: 선물박스 확률, star: 별 확률, dino: 익룡 단계, meteorAt: 운석이 떨어지는 코인 수
      // alienAt: 외계인이 나타나는 코인 수, santa: 산타가 선물을 던지는 단계, tour: 세계 여행(도시↔바다)
      { target: 20, speed: 210, interval: 1.6,  birdsMin: 1, birdsMax: 2, edge: 0.00, box: 0.00 },
      { target: 25, speed: 230, interval: 1.5,  birdsMin: 1, birdsMax: 2, edge: 0.15, box: 0.00 },
      { target: 30, speed: 250, interval: 1.4,  birdsMin: 1, birdsMax: 3, edge: 0.25, box: 0.22 },
      { target: 35, speed: 270, interval: 1.3,  birdsMin: 2, birdsMax: 3, edge: 0.35, box: 0.24 },
      { target: 40, speed: 290, interval: 1.2,  birdsMin: 2, birdsMax: 3, edge: 0.45, box: 0.26 },
      { target: 45, speed: 280, interval: 1.5,  birdsMin: 1, birdsMax: 2, move: [2, 4], box: 0.24, gift: 0.08 },
      { target: 50, speed: 290, interval: 1.45, birdsMin: 1, birdsMax: 2, move: [1, 5], box: 0.24, gift: 0.08 },
      { target: 55, speed: 295, interval: 1.4,  birdsMin: 1, birdsMax: 2, move: [1, 5], box: 0.25, gift: 0.08, star: 0.04 },
      { target: 60, speed: 300, interval: 1.35, birdsMin: 2, birdsMax: 2, move: [1, 5], box: 0.25, gift: 0.08, star: 0.04 },
      { target: 60, speed: 310, interval: 1.3,  birdsMin: 2, birdsMax: 3, move: [1, 5], box: 0.26, gift: 0.08, star: 0.05 },
      { target: 60, speed: 305, interval: 1.3,  birdsMin: 2, birdsMax: 3, move: [1, 5], zigzag: 0.5, box: 0.26, gift: 0.09, star: 0.05 },
      { target: 60, speed: 310, interval: 1.3,  birdsMin: 2, birdsMax: 3, move: [1, 5], zigzag: 0.5, box: 0.26, gift: 0.09, star: 0.05 },
      { target: 60, speed: 315, interval: 1.25, birdsMin: 2, birdsMax: 3, move: [1, 5], zigzag: 0.55, box: 0.27, gift: 0.09, star: 0.05 },
      { target: 60, speed: 320, interval: 1.25, birdsMin: 2, birdsMax: 3, move: [1, 5], zigzag: 0.6, box: 0.27, gift: 0.09, star: 0.05 },
      { target: 60, speed: 320, interval: 1.3,  birdsMin: 2, birdsMax: 3, move: [1, 5], zigzag: 0.5, box: 0.27, gift: 0.09, star: 0.06, dino: true, meteorAt: 40 },
      // 16~20단계: 11~14단계 규칙 + 클리어 코인 65개 (배경만 달라요, 19단계는 물고기)
      { target: 65, speed: 315, interval: 1.25, birdsMin: 2, birdsMax: 3, move: [1, 5], zigzag: 0.55, box: 0.27, gift: 0.09, star: 0.05 },
      { target: 65, speed: 315, interval: 1.25, birdsMin: 2, birdsMax: 3, move: [1, 5], zigzag: 0.55, box: 0.27, gift: 0.09, star: 0.05 },
      { target: 65, speed: 315, interval: 1.25, birdsMin: 2, birdsMax: 3, move: [1, 5], zigzag: 0.55, box: 0.27, gift: 0.09, star: 0.05 },
      { target: 65, speed: 315, interval: 1.25, birdsMin: 2, birdsMax: 3, move: [1, 5], zigzag: 0.55, box: 0.27, gift: 0.09, star: 0.05, sea: true },
      { target: 65, speed: 315, interval: 1.25, birdsMin: 2, birdsMax: 3, move: [1, 5], zigzag: 0.55, box: 0.27, gift: 0.09, star: 0.05 },
      // 21~25단계: 클리어 코인 65개, 가끔 새가 1초 동안 갑자기 빨라짐(아래 dashStages). 23단계는 코코넛, 25단계는 재규어
      { target: 65, speed: 320, interval: 1.25, birdsMin: 2, birdsMax: 3, move: [1, 5], zigzag: 0.55, box: 0.27, gift: 0.09, star: 0.05 },
      { target: 65, speed: 320, interval: 1.25, birdsMin: 2, birdsMax: 3, move: [1, 5], zigzag: 0.55, box: 0.27, gift: 0.09, star: 0.05 },
      { target: 65, speed: 320, interval: 1.25, birdsMin: 2, birdsMax: 3, move: [1, 5], zigzag: 0.55, box: 0.27, gift: 0.09, star: 0.05, coconut: 0.4 },
      { target: 65, speed: 320, interval: 1.25, birdsMin: 2, birdsMax: 3, move: [1, 5], zigzag: 0.55, box: 0.27, gift: 0.09, star: 0.05 },
      { target: 65, speed: 320, interval: 1.25, birdsMin: 2, birdsMax: 3, move: [1, 5], zigzag: 0.55, box: 0.27, gift: 0.09, star: 0.05, jaguarAt: 40 },
      // 26~36단계: 21~25단계 규칙 그대로(클리어 코인 65개, 돌진 새). 30단계는 외계인, 32단계는 산타, 36단계는 세계 여행
      { target: 65, speed: 320, interval: 1.25, birdsMin: 2, birdsMax: 3, move: [1, 5], zigzag: 0.55, box: 0.27, gift: 0.09, star: 0.05 },
      { target: 65, speed: 320, interval: 1.25, birdsMin: 2, birdsMax: 3, move: [1, 5], zigzag: 0.55, box: 0.27, gift: 0.09, star: 0.05 },
      { target: 65, speed: 320, interval: 1.25, birdsMin: 2, birdsMax: 3, move: [1, 5], zigzag: 0.55, box: 0.27, gift: 0.09, star: 0.05 },
      { target: 65, speed: 320, interval: 1.25, birdsMin: 2, birdsMax: 3, move: [1, 5], zigzag: 0.55, box: 0.27, gift: 0.09, star: 0.05 },
      { target: 65, speed: 320, interval: 1.25, birdsMin: 2, birdsMax: 3, move: [1, 5], zigzag: 0.55, box: 0.27, gift: 0.09, star: 0.05, alienAt: 50 },
      { target: 65, speed: 320, interval: 1.25, birdsMin: 2, birdsMax: 3, move: [1, 5], zigzag: 0.55, box: 0.27, gift: 0.09, star: 0.05 },
      { target: 65, speed: 320, interval: 1.25, birdsMin: 2, birdsMax: 3, move: [1, 5], zigzag: 0.55, box: 0.27, gift: 0.09, star: 0.05, santa: true },
      { target: 65, speed: 320, interval: 1.25, birdsMin: 2, birdsMax: 3, move: [1, 5], zigzag: 0.55, box: 0.27, gift: 0.09, star: 0.05 },
      { target: 65, speed: 320, interval: 1.25, birdsMin: 2, birdsMax: 3, move: [1, 5], zigzag: 0.55, box: 0.27, gift: 0.09, star: 0.05 },
      { target: 65, speed: 320, interval: 1.25, birdsMin: 2, birdsMax: 3, move: [1, 5], zigzag: 0.55, box: 0.27, gift: 0.09, star: 0.05 },
      // 36단계 세계 여행: legs = 들르는 도시(BG.scene 이름), at = 다음 도시로 떠나는 코인 수, seaTime = 바다를 건너는 시간(초)
      { target: 65, speed: 320, interval: 1.25, birdsMin: 2, birdsMax: 3, move: [1, 5], zigzag: 0.55, box: 0.27, gift: 0.09, star: 0.05,
        tour: { legs: ['seoul', 'boston', 'la', 'madrid', 'tokyo', 'manhattan'], at: [7, 15, 30, 45, 60], seaTime: 6,
          names: ['서울', '보스턴', 'LA', '마드리드', '도쿄', '뉴욕 맨해튼'], to: ['서울로', '보스턴으로', 'LA로', '마드리드로', '도쿄로', '뉴욕 맨해튼으로'] } },
    ],
    maxGiftsPerRun: 2,    // 한 판에 선물박스가 나오는 최대 횟수
    maxStarsPerRun: 1,    // 한 판에 별이 나오는 최대 횟수 (가끔만!)
    goldCost: 300,        // 골드 드론을 얻는 누적 코인 수
  };
  const LAST = CONFIG.stages.length - 1;
  const LANE_H = (CONFIG.playBottom - CONFIG.playTop) / CONFIG.lanes;
  const laneY = (lane) => CONFIG.playBottom - (lane - 0.5) * LANE_H;
  const laneOf = (y) => Math.max(1, Math.min(5, Math.ceil((CONFIG.playBottom - y) / LANE_H)));
  const FONT = "'Jua', 'Malgun Gothic', 'Apple SD Gothic Neo', sans-serif";
  const BIRD_COLORS = ['#4f86f7', '#ef5b7a', '#8e6cf0', '#22b07d', '#f08a24'];
  const PTERO_COLORS = ['#8d6e63', '#7c8f55', '#a1887f', '#6d7f8f', '#9c6b5a'];
  const FISH_COLORS = ['#ff7043', '#ffca28', '#7e57c2', '#26a69a', '#ef5350', '#ec407a'];
  const SPACE_STAGE = 9;

  // ===== 캔버스 =====
  const canvas = document.getElementById('game');
  const ctx = canvas.getContext('2d');
  const DPR = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = W * DPR; canvas.height = H * DPR;
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  BG.init(DPR);

  const rand = (a, b) => a + Math.random() * (b - a);
  const randInt = (a, b) => Math.floor(rand(a, b + 1));
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function rr(g, x, y, w, h, r) {
    g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
  }

  // ===== 저장 (진행도 / 드론) =====
  const store = {
    read(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } },
    write(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* 무시 */ } },
  };
  // unlocked = 지금까지 깬 진행도 (단계로 열리는 드론, 이어하기에 사용)
  let unlocked = Math.max(1, Math.min(CONFIG.stages.length, parseInt(store.read('droneCoin.unlocked', '1'), 10) || 1));
  let owned = new Set();
  try { owned = new Set(JSON.parse(store.read('droneCoin.owned', '[]'))); } catch (e) { owned = new Set(); }
  const saveOwned = () => store.write('droneCoin.owned', JSON.stringify([...owned]));
  // 기기마다 깬 단계·얻은 드론이 브라우저에 저장됨. 브라우저가 저장 공간 정리 때 지우지 않도록 '영구 저장'을 요청.
  // (저장 키 droneCoin.* 는 업데이트해도 바꾸지 않아야 기록이 유지됨)
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) { /* 무시 */ }
  // 이 기기만 전체 열기 (주소의 ?unlock=코드 / ?lock 으로 켜고 끔)
  try {
    const q = new URLSearchParams(location.search);
    if (q.get('unlock') === CONFIG.deviceUnlockCode) store.write('droneCoin.deviceUnlock', '1');
    if (q.has('lock')) store.write('droneCoin.deviceUnlock', '0');
    if (q.has('unlock') || q.has('lock')) history.replaceState(null, '', location.pathname);
  } catch (e) { /* 무시 */ }
  const deviceUnlock = store.read('droneCoin.deviceUnlock', '0') === '1';
  const allDrones = CONFIG.unlockAllDrones || deviceUnlock;
  const allStages = CONFIG.unlockAllStages || deviceUnlock;
  const canUse = (s) => allDrones || DRONES.isAvailable(s, unlocked, owned);
  const stageOpen = (i) => allStages || i + 1 <= unlocked;
  // 누적 코인 (모든 단계에서 모은 코인의 합, 기기마다 저장) → 300개면 골드 드론
  // 누적 코인 초기화 (한 번만): 2026-12 업데이트에서 모든 기기의 누적 코인을 0부터 다시 셈
  if (store.read('droneCoin.coinReset', '') !== '2026-12') {
    store.write('droneCoin.totalCoins', '0'); store.write('droneCoin.coinReset', '2026-12');
  }
  let totalCoins = Math.max(0, parseInt(store.read('droneCoin.totalCoins', '0'), 10) || 0);
  // 골드 드론은 전체 열기 기기에서도 누적 코인 300개를 모아야 열림
  const goldOK = () => totalCoins >= CONFIG.goldCost;
  // 드론 찾기: 기본 36종 + 골드 드론 + 나만의 드론
  function findSkin(id) {
    if (id === 'gold') return DRONES.gold;
    if (id && id.startsWith('c_')) { const d = CUSTOM.get(id); if (d) return CUSTOM.toSkin(d); }
    return DRONES.get(id);
  }
  const usable = (s) => (s.id === 'gold' ? goldOK() : s.custom ? true : canUse(s));
  function drawSkin(g, s, x, y, ang, rot, t) {
    if (s.custom) CUSTOM.draw(g, s.design, x, y, ang, rot); else DRONES.draw(g, s, x, y, ang, rot, t);
  }
  let skinId = store.read('droneCoin.skin', 'orange');
  if (findSkin(skinId).id !== skinId || !usable(findSkin(skinId))) skinId = 'orange';
  const skin = () => { const s = findSkin(skinId); if (s.id !== skinId) skinId = 'orange'; return s; };
  const maxHearts = () => CONFIG.hearts + (skin().bonusHeart || 0);
  let newSkins = [];   // 방금 단계를 깨서 새로 열린 드론
  let gotSkins = [];   // 이번 판에 선물박스/별로 얻은 드론

  // ===== 사운드 (Web Audio) =====
  const Sound = {
    ac: null, muted: false,
    init() {
      if (!this.ac) { try { this.ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; } }
      if (this.ac.state === 'suspended') this.ac.resume();
    },
    tone(freq, dur, type = 'sine', vol = 0.12, slideTo = 0, delay = 0) {
      if (this.muted || !this.ac) return;
      const t0 = this.ac.currentTime + delay;
      const o = this.ac.createOscillator(), gn = this.ac.createGain();
      o.type = type; o.frequency.setValueAtTime(freq, t0);
      if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
      gn.gain.setValueAtTime(vol, t0); gn.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
      o.connect(gn).connect(this.ac.destination); o.start(t0); o.stop(t0 + dur + 0.02);
    },
    coin() { this.tone(988, 0.07, 'square', 0.06); this.tone(1319, 0.16, 'square', 0.06, 0, 0.06); },
    box(n) {
      if (n === 0) { this.tone(300, 0.18, 'triangle', 0.12, 180); this.tone(220, 0.3, 'triangle', 0.12, 120, 0.16); return; }
      [523, 659, 784, 1047, 1319].slice(0, n + 1).forEach((f, i) => this.tone(f, 0.14, 'square', 0.06, 0, i * 0.07));
    },
    special() { [784, 988, 1175, 1568, 1976].forEach((f, i) => this.tone(f, 0.22, 'triangle', 0.1, 0, i * 0.09)); },
    skill() { this.tone(330, 0.25, 'sawtooth', 0.08, 1200); this.tone(660, 0.2, 'triangle', 0.08, 0, 0.1); },
    pop() { this.tone(700, 0.1, 'square', 0.06, 200); },
    hit() { this.tone(420, 0.25, 'square', 0.1, 140); },
    thunder() { this.tone(1200, 0.15, 'square', 0.12, 200); this.tone(80, 1.2, 'sawtooth', 0.2, 30, 0.05); },
    boom() { this.tone(160, 0.9, 'sawtooth', 0.18, 30); this.tone(90, 1, 'square', 0.12, 25, 0.05); },
    crash() { this.tone(500, 0.5, 'sawtooth', 0.12, 60); this.tone(180, 0.4, 'square', 0.06, 50, 0.05); },
    clear() { [523, 659, 784, 1047, 784, 1047].forEach((f, i) => this.tone(f, 0.2, 'square', 0.07, 0, i * 0.12)); },
    go() { this.tone(660, 0.12, 'triangle', 0.1); this.tone(990, 0.2, 'triangle', 0.1, 0, 0.12); },
  };
  const muteBtn = document.getElementById('muteBtn');
  muteBtn.addEventListener('click', () => { Sound.muted = !Sound.muted; muteBtn.textContent = Sound.muted ? '🔇' : '🔊'; Sound.init(); });

  // ===== 게임 상태 =====
  let state = 'title';     // title, intro, playing, crashing, clear, cleared, over
  let stageIdx = 0;
  let drone, objs, particles, texts, banner, projs, bolts, pendingShots;
  let coins = 0, spawnT = 0, nextBirds = true, prevFree = [1, 2, 3, 4, 5];
  let campT = 0, camping = false, scroll = 0, phaseT = 0, time = 0;
  let hearts = CONFIG.hearts, invuln = 0, playT = 0, giftSpawned = 0, starSpawned = 0;
  let abUses = CONFIG.abilityUses, fx;
  let meteor = null, rage = false, shakeT = 0, flash = 0;
  let jaguar = null, jaguarDone = false;   // 25단계 정글의 재규어
  let alien = null, alienDone = false;     // 30단계 뉴욕 맨해튼의 외계인
  let santa = null, santaT = 0;            // 32단계 크리스마스 이브의 산타 (santaT = 다음 산타까지 남은 시간)
  let tourLeg = 0, tourSea = 0;            // 36단계 세계 여행: 지금 도시 순서, 바다를 건너는 남은 시간
  let dashPlan = [], dashPending = 0;      // 21~36단계: 새가 돌진하는 코인 수 목록, 지금 기다리는 돌진 수

  function resetFx() {
    fx = { shield: 0, shieldLook: '', magnet: 0, slow: 0, double: 0, dash: 0, warp: 0, rainbow: 0, cone: null, swipe: null, ring: null, beam: null, booms: [] };
  }
  function isDashStage() {
    const [a, b] = CONFIG.dashStages, n = stageIdx + 1;
    return n >= a && n <= b;
  }
  // 한 판에 3~7번: 클리어 코인 구간을 똑같이 나눠 구간마다 한 번씩 돌진할 코인 수를 정함
  function makeDashPlan() {
    if (!isDashStage()) return [];
    const n = randInt(CONFIG.dashPerGame[0], CONFIG.dashPerGame[1]);
    const lo = 3, hi = CONFIG.stages[stageIdx].target - 5, w = (hi - lo) / n, plan = [];
    for (let k = 0; k < n; k++) plan.push(Math.round(lo + w * k + Math.random() * w * 0.8));
    return plan;
  }
  function resetStage(i) {
    stageIdx = i;
    drone = { y: laneY(3), vy: 0, angle: 0, rot: 0, spin: 0 };
    objs = []; particles = []; texts = []; banner = null; projs = []; bolts = []; pendingShots = [];
    coins = 0; spawnT = 0.5; nextBirds = true; prevFree = [1, 2, 3, 4, 5];
    campT = 0; camping = false; phaseT = 0;
    hearts = maxHearts(); invuln = 0; playT = 0; giftSpawned = 0; starSpawned = 0;
    abUses = CONFIG.abilityUses; resetFx();
    meteor = null; rage = false; shakeT = 0; flash = 0;
    jaguar = null; jaguarDone = false;
    alien = null; alienDone = false; santa = null; santaT = 5; tourLeg = 0; tourSea = 0;
    dashPlan = makeDashPlan(); dashPending = 0;
    gotSkins = [];
    updateSkillBtn();
  }

  // ===== 입력 =====
  const pointers = new Set();
  let keyHeld = false;
  const holding = () => pointers.size > 0 || keyHeld;
  const upBtn = document.getElementById('upBtn');
  const skillBtn = document.getElementById('skillBtn');

  function pDown(e) {
    if (state !== 'playing' && state !== 'intro') return;
    Sound.init();
    pointers.add(e.pointerId);
    upBtn.classList.add('pressed');
    try { e.target.setPointerCapture(e.pointerId); } catch (_) { /* 무시 */ }
    e.preventDefault();
  }
  function pUp(e) { pointers.delete(e.pointerId); if (!holding()) upBtn.classList.remove('pressed'); }
  [upBtn, canvas].forEach((el) => {
    el.addEventListener('pointerdown', pDown);
    el.addEventListener('pointerup', pUp);
    el.addEventListener('pointercancel', pUp);
    el.addEventListener('contextmenu', (e) => e.preventDefault());
  });
  skillBtn.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); Sound.init(); useSkill(); });
  skillBtn.addEventListener('contextmenu', (e) => e.preventDefault());

  const UP_KEYS = ['Space', 'ArrowUp', 'KeyW'];
  const SKILL_KEYS = ['KeyX', 'KeyF', 'KeyZ'];
  window.addEventListener('keydown', (e) => {
    if (UP_KEYS.includes(e.code)) {
      e.preventDefault();
      if (state === 'playing' || state === 'intro') { Sound.init(); keyHeld = true; upBtn.classList.add('pressed'); }
    } else if (SKILL_KEYS.includes(e.code)) {
      if (!e.repeat) useSkill();
    } else if (e.code === 'Enter' && overlay.classList.contains('show')) {
      const b = panel.querySelector('.btn.primary'); if (b) b.click();
    }
  });
  window.addEventListener('keyup', (e) => { if (UP_KEYS.includes(e.code)) { keyHeld = false; if (!holding()) upBtn.classList.remove('pressed'); } });
  window.addEventListener('blur', () => { keyHeld = false; pointers.clear(); upBtn.classList.remove('pressed'); });

  function updateSkillBtn() {
    const ab = skin().ability, on = stageIdx + 1 >= CONFIG.abilityFromStage;
    skillBtn.querySelector('.ic').textContent = on ? ab.icon : '🔒';
    skillBtn.querySelector('.cnt').textContent = on ? abUses : `${CONFIG.abilityFromStage}`;
    skillBtn.title = on ? `${ab.name} (X 키)` : `특수 기능은 ${CONFIG.abilityFromStage}단계부터`;
    skillBtn.classList.toggle('empty', on && abUses <= 0);
    skillBtn.classList.toggle('locked', !on);
    skillBtn.classList.toggle('hanja', on && ab.icon === '火');
  }
  const showButtons = (on) => { upBtn.classList.toggle('show', on); skillBtn.classList.toggle('show', on); };

  // ===== 오버레이 =====
  const overlay = document.getElementById('overlay');
  const panel = document.getElementById('panel');
  function showPanel(html, buttons = []) {
    panel.innerHTML = html;
    panel.classList.remove('wide', 'editorPanel');
    if (buttons.length) {
      const box = document.createElement('div'); box.className = 'btns';
      buttons.forEach((b) => {
        const el = document.createElement('button');
        el.className = 'btn' + (b.primary ? ' primary' : '');
        el.textContent = b.label;
        el.addEventListener('click', () => { Sound.init(); b.onClick(); });
        box.appendChild(el);
      });
      panel.appendChild(box);
    }
    overlay.classList.add('show');
    showButtons(false);
  }
  function hidePanel() { overlay.classList.remove('show'); }

  function showTitle() {
    state = 'title';
    resetStage(0);
    const info = BG.stages;
    let stageHtml = '<div class="stages">';
    for (let i = 0; i < info.length; i++) {
      const locked = !stageOpen(i);
      stageHtml += `<button class="stageBtn" data-s="${i}" ${locked ? 'disabled' : ''}>
        <b>${locked ? '🔒' : i + 1}</b>${info[i].name}</button>`;
    }
    stageHtml += '</div>';
    const cont = Math.min(unlocked, CONFIG.stages.length);
    showPanel(`
      <h1>🚁 드론 코인 대모험</h1>
      <div class="howto">
        <p class="big"><b>▲ 위로</b> 버튼을 누르면 올라가고, 손을 떼면 내려가요! <b>✨특수 기능</b>(X 키)은 8단계부터!</p>
        <p>🐦 새를 피하고 💰 코인을 모아요. 💗 하트는 3개! 새와 3번 부딪히면 끝나요.</p>
      </div>
      ${stageHtml}
      <p><small>💾 이 기기의 기록: <b>${Math.min(unlocked, CONFIG.stages.length)}단계</b>까지 열림 · 얻은 선물/별 드론 <b>${owned.size}개</b> · 💰 누적 코인 <b>${totalCoins}</b>${goldOK() ? ' (골드 드론 ✔)' : ` / ${CONFIG.goldCost}`} · 🎨 나만의 드론 <b>${CUSTOM.list().length}</b>${deviceUnlock ? ' · 🔓 이 기기는 전체 열림' : ''}</small></p>
    `, [{ label: cont > 1 ? `${cont}단계 이어하기` : '게임 시작!', primary: true, onClick: () => showDroneSelect(cont - 1) }]);
    panel.classList.add('wide');
    panel.querySelectorAll('.stageBtn').forEach((b) => b.addEventListener('click', () => { Sound.init(); showDroneSelect(+b.dataset.s); }));
  }

  // ===== 드론 고르기 화면 =====
  function lockLabel(s) {
    if (s.stage) return `🔒 ${s.stage}단계`;
    return s.source === 'gift' ? '🎁 선물박스' : '⭐ 별';
  }
  function abilityText(s) {
    const ab = s.ability;
    return `<b>${s.name}</b> · ${ab.icon} <b>${ab.name}</b>: ${ab.desc} (${CONFIG.abilityFromStage}단계부터, 한 판에 ${CONFIG.abilityUses}번)${s.bonusHeart ? ` · 💗 하트 ${CONFIG.hearts + s.bonusHeart}개` : ''}`;
  }
  // 페이지: 'basic' = 기본 드론 36종, 'special' = 골드 드론·나만의 드론, 'mine' = 나만의 드론 목록
  let selectPage = 'basic';
  function pickSkin(s) {
    Sound.init(); Sound.coin();
    skinId = s.id; store.write('droneCoin.skin', skinId);
    const info = panel.querySelector('#abInfo'); if (info) info.innerHTML = abilityText(s);
    panel.querySelectorAll('[data-pick]').forEach((c) => c.classList.toggle('selected', c.dataset.pick === s.id));
  }
  function previewCanvas(card, s, w = 240, h = 124, x = 60, y = 35) {
    const cv = card.querySelector('canvas'); if (!cv) return;
    cv.width = w; cv.height = h;
    const g = cv.getContext('2d'); g.scale(2, 2);
    drawSkin(g, s, x, y, 0, 0.6, 0.2);
  }
  function showDroneSelect(startIdx, page = selectPage) {
    state = 'title';
    selectPage = page;
    const tabs = `<div class="selTabs">
      <button class="selTab${page === 'basic' ? ' on' : ''}" data-page="basic">🚁 드론 36종 <small>(${DRONES.skins.filter(canUse).length} 열림)</small></button>
      <button class="selTab${page !== 'basic' ? ' on' : ''}" data-page="special">✨ 특별 드론 (골드 · 나만의 드론)</button></div>`;
    let body = '';
    if (page === 'basic') {
      body = `<div class="droneGrid">${DRONES.skins.map((s) => {
        const locked = !canUse(s);
        return `<button class="droneCard${s.id === skinId ? ' selected' : ''}${s.special ? ' special' : ''}" data-pick="${s.id}" ${locked ? 'disabled' : ''}>
          <canvas width="240" height="150"></canvas><span>${locked ? lockLabel(s) : s.name}</span></button>`;
      }).join('')}</div>`;
    } else if (page === 'special') {
      const gOK = goldOK(), pct = Math.min(100, Math.round((totalCoins / CONFIG.goldCost) * 100));
      const mine = CUSTOM.list();
      body = `<div class="specialRow">
        <button class="bigCard gold${skinId === 'gold' ? ' selected' : ''}" data-pick="gold" ${gOK ? '' : 'disabled'}>
          <canvas width="360" height="200"></canvas>
          <b>💰 골드 드론</b>
          ${gOK ? '<span>황금 초록 드론 · 하트 4개</span>'
            : `<span>🔒 누적 코인 <b>${totalCoins}</b> / ${CONFIG.goldCost}</span><span class="bar"><i style="width:${pct}%"></i></span>`}
        </button>
        <div class="bigCard mineCard">
          <canvas width="360" height="200"></canvas>
          <b>🎨 나만의 드론</b>
          <span>직접 그리고 색칠한 드론 · ${mine.length} / ${CUSTOM.MAX}</span>
          <button class="btn primary goMine">나만의 드론 보기 ▶</button>
        </div>
      </div>
      <p><small>💰 지금까지 모은 코인(누적): <b>${totalCoins}</b>개 · 코인 ${CONFIG.goldCost}개를 모으면 골드 드론!</small></p>`;
    } else {
      const mine = CUSTOM.list();
      body = `<div class="droneGrid mineGrid">${mine.map((d) => `
        <div class="droneCard mine${d.id === skinId ? ' selected' : ''}" data-pick="${d.id}">
          <canvas width="240" height="150"></canvas><span>${escapeHtml(d.name)}</span>
          <div class="mineBtns"><button class="mEdit" data-id="${d.id}" title="고치기">✏️</button><button class="mDel" data-id="${d.id}" title="지우기">🗑</button></div>
        </div>`).join('')}
        ${mine.length < CUSTOM.MAX ? '<button class="droneCard newCard"><b>＋</b><span>새로 만들기</span></button>' : ''}
      </div>
      <p><small>🎨 나만의 드론 ${mine.length} / ${CUSTOM.MAX} · 카드를 누르면 골라지고, ✏️로 고치고 🗑로 지워요</small></p>`;
    }
    showPanel(`
      <h2>🚁 ${startIdx + 1}단계 · 내 드론을 골라요!</h2>${tabs}
      <p class="abInfo" id="abInfo">${abilityText(skin())}</p>
      ${body}
    `, [
      { label: '이 드론으로 출발! ▶', primary: true, onClick: () => startStage(startIdx) },
      ...(page === 'mine' ? [{ label: '◀ 특별 드론', onClick: () => showDroneSelect(startIdx, 'special') }] : []),
      { label: '뒤로', onClick: showTitle },
    ]);
    panel.classList.add('wide');
    panel.querySelectorAll('.selTab').forEach((b) => b.addEventListener('click', () => { Sound.init(); showDroneSelect(startIdx, b.dataset.page); }));
    // 카드 미리보기와 고르기
    panel.querySelectorAll('[data-pick]').forEach((card) => {
      const s = findSkin(card.dataset.pick);
      if (card.classList.contains('bigCard')) previewCanvas(card, s, 360, 200, 90, 50); else previewCanvas(card, s);
      card.addEventListener('click', (e) => { if (e.target.closest('.mineBtns')) return; if (!card.disabled) pickSkin(s); });
    });
    const mineCard = panel.querySelector('.mineCard');
    if (mineCard) {
      const mine = CUSTOM.list(), sel = mine.find((d) => d.id === skinId) || mine[mine.length - 1];
      const cv = mineCard.querySelector('canvas'), g = cv.getContext('2d'); g.scale(2, 2);
      if (sel) drawSkin(g, CUSTOM.toSkin(sel), 90, 50, 0, 0.6, 0.2);
      else { g.font = '40px sans-serif'; g.textAlign = 'center'; g.fillText('🖌️', 90, 64); }
      mineCard.querySelector('.goMine').addEventListener('click', () => { Sound.init(); showDroneSelect(startIdx, 'mine'); });
    }
    const nc = panel.querySelector('.newCard');
    if (nc) nc.addEventListener('click', () => { Sound.init(); showEditor(startIdx, null); });
    panel.querySelectorAll('.mEdit').forEach((b) => b.addEventListener('click', () => { Sound.init(); showEditor(startIdx, b.dataset.id); }));
    panel.querySelectorAll('.mDel').forEach((b) => b.addEventListener('click', () => {
      const d = CUSTOM.get(b.dataset.id);
      if (!d || !window.confirm(`'${d.name}'을(를) 지울까요? 지우면 되돌릴 수 없어요.`)) return;
      CUSTOM.remove(d.id);
      if (skinId === d.id) { skinId = 'orange'; store.write('droneCoin.skin', skinId); }
      showDroneSelect(startIdx, 'mine');
    }));
  }

  // 🎨 나만의 드론 만들기 화면
  let editor = null;
  function showEditor(startIdx, id) {
    state = 'title';
    const design = id ? CUSTOM.get(id) : null;
    const abilities = Object.entries(DRONES.abilities).filter(([k]) => k !== 'goldRush' && k !== 'fire');
    showPanel(`<h2>🎨 ${design ? '나만의 드론 고치기' : '나만의 드론 만들기'} <small>(${CUSTOM.list().length} / ${CUSTOM.MAX})</small></h2>
      <div id="edRoot"></div><p class="edMsg" id="edMsg"></p>`, [
      { label: '💾 저장하기', primary: true, onClick: () => {
        const r = editor.save();
        if (typeof r === 'string') { panel.querySelector('#edMsg').textContent = r; return; }
        editor.close(); editor = null;
        skinId = r.id; store.write('droneCoin.skin', skinId);
        showDroneSelect(startIdx, 'mine');
      } },
      { label: '취소', onClick: () => { editor.close(); editor = null; showDroneSelect(startIdx, 'mine'); } },
    ]);
    panel.classList.add('wide', 'editorPanel');
    editor = CUSTOM.openEditor(panel.querySelector('#edRoot'), { design, abilities });
  }
  const escapeHtml = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function startStage(i) {
    resetStage(i);
    hidePanel();
    state = 'intro';
    showButtons(true);
    keyHeld = false; pointers.clear(); upBtn.classList.remove('pressed');
  }

  const gotHtml = () => (gotSkins.length
    ? `<p class="big">🎁 이번에 얻은 드론: <b>${gotSkins.map((s) => s.name).join(', ')}</b></p>` : '');

  function gameOver() {
    state = 'over';
    const st = CONFIG.stages[stageIdx];
    showPanel(`
      <h2>앗! 하트를 모두 잃었어요 💔</h2>
      <p class="big">${stageIdx + 1}단계 · ${BG.stages[stageIdx].name}</p>
      <p class="big">모은 코인: 💰 ${coins} / ${st.target}</p>
      ${gotHtml()}
      <p>괜찮아요! 다시 도전해 봐요!</p>
    `, [
      { label: '다시 하기', primary: true, onClick: () => startStage(stageIdx) },
      { label: '드론 바꾸기', onClick: () => showDroneSelect(stageIdx) },
      { label: '처음 화면', onClick: showTitle },
    ]);
  }

  // 다음 단계 안내 문구 (방금 깬 단계 번호 기준)
  const NEXT_TIPS = {
    1: '⚠️ 2단계부터는 맨 아래(1층)와 맨 위(5층)에도 새가 나타나요!',
    2: '🎁 3단계부터는 <b>랜덤박스</b>가 나와요! 코인이 0~5개 들어 있어요.',
    5: `🐦 6단계부터는 새가 <b>위아래로 움직여요!</b> 🎁 빨간 <b>선물박스</b>를 잡으면 ${allDrones ? '코인 보너스!' : '새 드론을 얻어요!'}`,
    6: '🐦 7단계부터는 새가 1층~5층 전체를 위아래로 움직여요!',
    7: `✨ 8단계부터 <b>특수 기능 버튼</b>을 쓸 수 있어요! ⭐ 가끔 <b>별</b>도 나와요! 별을 잡으면 ${allDrones ? '코인 보너스!' : '반짝이는 특별한 드론을 얻어요!'}`,
    9: '👨‍🚀 10단계는 <b>우주</b>! 새들도 우주복을 입었어요!',
    10: '↗️ 11단계부터는 새가 <b>대각선</b>으로도 날아요!',
    14: '🦖 15단계는 <b>공룡시대</b>! 코인 40개를 모으면… 무슨 일이 생길까요?',
    15: '🌏 16단계부터는 새로운 세계 여행! 클리어 코인은 <b>65개</b>예요.',
    18: '🐠 19단계는 <b>바닷속</b>! 새 대신 <b>물고기</b>를 피해요!',
    19: '🦒 20단계는 <b>사파리</b>!',
    20: '⚡ 21단계부터는 가끔 새가 <b>갑자기 쌩!</b> 빨라져요. 머리 위에 <b>!</b>가 뜨면 조심!',
    22: '🥥 23단계 하와이에서는 새와 함께 <b>코코넛</b>도 날아와요!',
    24: '🐆 25단계는 <b>정글</b>! 코인 40개를 모으면 <b>재규어</b>가 나타나요. 특수 기능으로 물리쳐요!',
    25: '🌊 26단계 <b>부산</b>부터 새로운 여행이 시작돼요!',
    29: '👽 30단계 <b>뉴욕 맨해튼</b>! 코인 50개를 모으면 하늘에서 <b>외계인</b>이 레이저를 쏴요. 빨간 점선을 피하고, 특수 기능을 쓰면 외계인이 돌아가요!',
    30: '🧊 31단계는 꽁꽁 <b>빙하기</b>! 매머드를 만나요.',
    31: '🎅 32단계 <b>크리스마스 이브</b>! 썰매 탄 산타가 가끔 <b>선물</b>을 던져 줘요. 잡으면 코인 보너스!',
    34: '🎢 35단계는 신나는 <b>놀이동산</b>!',
    35: '🌍 마지막 36단계는 <b>세계 여행</b>! 서울 → 보스턴 → LA → 마드리드 → 도쿄 → 뉴욕 맨해튼. 바다를 건널 때는 새도 코인도 없어요!',
  };

  function stageCleared() {
    state = 'cleared';
    if (stageIdx === LAST) {
      showPanel(`
        <h1>🏆 GAME CLEAR! 🏆</h1>
        <p class="big">${CONFIG.stages.length}단계를 모두 깼어요! 서울에서 시작해 온 세계를 날아다닌 최고의 드론 조종사예요! 🎉</p>
        <p>${BG.stages.map((x) => x.name).join(' → ')}</p>
        ${gotHtml()}
        <p>모은 드론: <b>${DRONES.skins.filter(canUse).length} / ${DRONES.skins.length}</b> · 다시 하면서 드론을 모두 모아 봐요!</p>
      `, [
        { label: '처음 화면', primary: true, onClick: showTitle },
        { label: `${LAST + 1}단계 다시`, onClick: () => showDroneSelect(LAST) },
      ]);
    } else {
      const next = BG.stages[stageIdx + 1];
      const tip = NEXT_TIPS[stageIdx + 1];
      showPanel(`
        <h1>🎉 ${stageIdx + 1}단계 클리어!</h1>
        <p class="big">코인 ${coins}개를 모았어요! 다음은 <b>${stageIdx + 2}단계 · ${next.name}</b> ✈️</p>
        ${tip ? `<p>${tip}</p>` : ''}
        ${newSkins.length ? `<p class="big">🔓 새 드론이 열렸어요: <b>${newSkins.map((s) => s.name).join(', ')}</b></p>` : ''}
        ${gotHtml()}
      `, [
        { label: '다음 단계 ▶', primary: true, onClick: () => startStage(stageIdx + 1) },
        { label: '드론 바꾸기', onClick: () => showDroneSelect(stageIdx + 1) },
        { label: '처음 화면', onClick: showTitle },
      ]);
    }
  }

  // ===== 생성 =====
  function newBird(extra) {
    const st = CONFIG.stages[stageIdx];
    return Object.assign({
      type: 'bird', x: W + 40, phase: Math.random() * 6,
      color: pick(st.dino ? PTERO_COLORS : st.sea ? FISH_COLORS : BIRD_COLORS), ptero: !!st.dino, fish: !!st.sea, puff: Math.random() < 0.3, coconut: !!(st.coconut && Math.random() < st.coconut), fire: !!(st.dino && rage),
      shootCd: rand(0.2, 0.9), shots: 0,
    }, extra);
  }

  function spawnBirds() {
    const st = CONFIG.stages[stageIdx];
    if (st.move) {
      // 위아래로 움직이는 새 (6단계~), 대각선으로 나는 새 (11단계~)
      const [lo, hi] = st.move, used = [];
      const n = randInt(st.birdsMin, st.birdsMax);
      for (let k = 0; k < n; k++) {
        const pool = []; for (let l = lo; l <= hi; l++) if (!used.includes(l)) pool.push(l);
        const a = pick(pool); used.push(a);
        if (st.zigzag && Math.random() < st.zigzag) {
          const vy = (a >= 4 ? 1 : a <= 2 ? -1 : (Math.random() < 0.5 ? -1 : 1)) * rand(90, 150);
          objs.push(newBird({ zig: true, x: W + 40 + k * 24, y: laneY(a), vy }));
          continue;
        }
        const span = randInt(1, 2);
        let b = Math.max(lo, Math.min(hi, a + (Math.random() < 0.5 ? -span : span)));
        if (b === a) b = a < hi ? a + 1 : a - 1;
        const ya = laneY(a), yb = laneY(b), ph = Math.random() * 6, w = rand(1.6, 2.6);
        const mid = (ya + yb) / 2, amp = Math.abs(ya - yb) / 2;
        objs.push(newBird({ move: true, x: W + 40 + k * 24, mid, amp, w, phase: ph, y: mid + Math.sin(ph * w) * amp }));
      }
      prevFree = [1, 2, 3, 4, 5];
      return;
    }
    let lanes, free;
    for (let tries = 0; tries < 15; tries++) {
      const n = randInt(st.birdsMin, st.birdsMax);
      lanes = [];
      for (let k = 0; k < n; k++) {
        const useEdge = st.edge > 0 && Math.random() < st.edge;
        let pool = (useEdge ? [1, 5] : [2, 3, 4]).filter((l) => !lanes.includes(l));
        if (!pool.length) pool = (st.edge > 0 ? [1, 2, 3, 4, 5] : [2, 3, 4]).filter((l) => !lanes.includes(l));
        if (pool.length) lanes.push(pick(pool));
      }
      free = [1, 2, 3, 4, 5].filter((l) => !lanes.includes(l));
      // 이전 무리의 빈 층에서 한 칸 이내로 갈 수 있는 빈 층이 있어야 함 (항상 피할 길 보장)
      const ok = free.some((f) => prevFree.some((p) => Math.abs(f - p) <= 1));
      if (ok) break;
    }
    prevFree = free;
    lanes.forEach((l) => objs.push(newBird({ y: laneY(l), base: laneY(l) })));
  }

  function addItem(type, lane, dx = 0) {
    objs.push({ type, lane, x: W + 40 + dx, y: laneY(lane), base: laneY(lane), phase: Math.random() * 6 });
  }

  function spawnCoins() {
    const st = CONFIG.stages[stageIdx];
    const lanes = shuffle([1, 2, 3, 4, 5].filter((l) => !(camping && l === 5)));
    const groups = Math.random() < 0.4 ? 2 : 1;
    for (let g = 0; g < groups; g++) {
      const l = lanes[g];
      if (g === 1 && st.box > 0 && Math.random() < st.box) { addItem('box', l); continue; }
      const n = randInt(1, 3);
      for (let k = 0; k < n; k++) {
        objs.push({ type: 'coin', lane: l, x: W + 40 + (k - (n - 1) / 2) * 46, y: laneY(l), base: laneY(l), phase: k * 0.6 });
      }
    }
    if (groups === 1 && st.box > 0 && Math.random() < st.box * 0.5) addItem('box', lanes[1]);
    // 🎁 선물박스 (6단계~)
    if (st.gift && giftSpawned < CONFIG.maxGiftsPerRun && playT > 6 && Math.random() < st.gift) {
      addItem('gift', lanes[2]); giftSpawned++;
    }
    // ⭐ 별 (8단계~, 가끔만)
    if (st.star && starSpawned < CONFIG.maxStarsPerRun && playT > 10 && Math.random() < st.star) {
      addItem('star', lanes[3]); starSpawned++;
    }
  }

  // 선물박스/별을 잡았을 때: 아직 없는 드론 1개 획득
  function grantSkin(kind, o) {
    // 드론이 모두 열려 있으면 대신 코인 보너스
    const pool = allDrones ? [] : DRONES.skins.filter((s) => s.source === kind && !owned.has(s.id));
    burst(o.x, o.y, ['#ffd700', '#ffffff', '#ff80ab', '#80d8ff', '#b9f6ca'], 30, 300);
    if (pool.length) {
      const s = pick(pool);
      owned.add(s.id); saveOwned(); gotSkins.push(s);
      Sound.special();
      banner = { skin: s, kind, life: 2.4 };
    } else {
      const n = kind === 'star' ? 5 : 3;
      addCoins(n); Sound.box(n);
      floatText(o.x, o.y - 26, `${kind === 'star' ? '⭐ 별' : '🎁 선물'} 보너스! +${n}개`, '#ff6d00', 30);
    }
  }
  const addCoins = (n) => {
    const m = fx.double > 0 ? n * 2 : n;
    coins += m;
    if (m > 0) {
      const before = totalCoins;
      totalCoins += m; store.write('droneCoin.totalCoins', String(totalCoins));
      if (before < CONFIG.goldCost && totalCoins >= CONFIG.goldCost) {
        Sound.special(); banner = { skin: DRONES.gold, kind: 'gold', life: 3, max: 3 };
      }
    }
  };

  // ===== 효과 =====
  function burst(x, y, colors, n = 12, speed = 220, size = [3, 6], grav = 300) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, s = rand(speed * 0.3, speed);
      particles.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: rand(0.4, 0.8), max: 0.8, color: pick(colors), size: rand(size[0], size[1]), grav });
    }
  }
  function floatText(x, y, text, color, size = 30) { texts.push({ x, y, text, color, size, life: 1.1 }); }

  // ===== 특수 기능 =====
  // 특수 기능별로 새가 당하는 모습이 달라요
  const HIT_STYLE = {
    wind: 'wind', ufoBeam: 'abduct', bubbles: 'bubble', pollen: 'sleep', smoke: 'smoke', warp: 'warp',
    uniBeam: 'sparkle', fire: 'burn', firestorm: 'burn', juice: 'juice', wave: 'wash', ice: 'frozen',
    ink: 'inked', lightning: 'zap', laser: 'zap',
  };
  Object.entries(DRONES.abilities).forEach(([k, ab]) => { ab.key = k; ab.hit = HIT_STYLE[k] || 'dizzy'; });
  const HIT_TEXT = {
    dizzy: ['퇴치!', '#7c4dff'], burn: ['앗 뜨거!', '#e64a19'], frozen: ['꽁꽁!', '#0288d1'], sleep: ['쿨쿨…', '#ad1457'],
    bubble: ['뽀글!', '#0097a7'], inked: ['먹물!', '#4a148c'], juice: ['끈적!', '#ef6c00'], zap: ['찌릿!', '#f9a825'],
    smoke: ['콜록!', '#616161'], wind: ['휘이잉~', '#039be5'], wash: ['첨벙!', '#0277bd'], abduct: ['슈우웅~', '#2e7d32'],
    warp: ['사라졌다!', '#5e35b1'], sparkle: ['반짝!', '#d81b60'],
  };
  const abilityOn = () => stageIdx + 1 >= CONFIG.abilityFromStage;

  const isEnemy = (o) => (o.type === 'bird' && !o.flee) || (o.type === 'fireball' && !o.dead);
  function defeat(o, style = 'dizzy') {
    if (o.type === 'fireball') { o.dead = true; burst(o.x, o.y, ['#ffeb3b', '#ff9800', '#ff5722'], 10, 160); return; }
    o.flee = true; o.defeated = true; o.style = style; o.fleeT = 0; o.vyF = 0; o.scale = 1;
    const colors = {
      burn: ['#ff5722', '#ffeb3b', '#424242'], frozen: ['#e1f5fe', '#81d4fa', '#ffffff'], sleep: ['#f8bbd0', '#fff59d'],
      bubble: ['#b3e5fc', '#ffffff'], inked: ['#4a148c', '#7b1fa2'], juice: ['#ff9800', '#ffcc80'], zap: ['#fff176', '#ffffff'],
      smoke: ['#9e9e9e', '#bdbdbd'], wind: ['#ffffff', '#e1f5fe'], wash: ['#4fc3f7', '#ffffff'], abduct: ['#69f0ae', '#ffffff'],
      warp: ['#7c4dff', '#b388ff', '#ffffff'], sparkle: ['#ff5252', '#ffeb3b', '#69f0ae', '#40c4ff', '#e040fb'],
    }[style] || ['#ffffff', '#ffe082', o.color];
    burst(o.x, o.y, colors, 12, 200);
    const [txt, col] = HIT_TEXT[style] || HIT_TEXT.dizzy;
    floatText(o.x, o.y - 24, txt, col, 22);
    Sound.pop();
  }
  function spawnProj(ab, ang) {
    projs.push({
      x: CONFIG.droneX + (ab.look === 'flame' ? 0 : 34), y: drone.y, vx: Math.cos(ang) * ab.speed, vy: Math.sin(ang) * ab.speed,
      r: ab.r, look: ab.look, pierce: !!ab.pierce, bomb: ab.bomb || 0, boomerang: !!ab.boomerang, t: 0, spin: 0, hit: ab.hit,
    });
  }
  function useSkill() {
    if (state !== 'playing') return;
    if (!abilityOn()) { floatText(CONFIG.droneX + 40, drone.y - 46, `🔒 특수 기능은 ${CONFIG.abilityFromStage}단계부터!`, '#555', 22); return; }
    if (abUses <= 0) return;
    const ab = skin().ability;
    abUses--; updateSkillBtn(); Sound.skill();
    if (jaguar && jaguar.mode !== 'down') knockJaguar(); // 어떤 특수 기능이든 재규어를 쓰러뜨림
    if (alien && alien.mode !== 'leave') sendAlienHome(); // 외계인은 특수 기능을 쓰면 돌아가요
    const dx0 = CONFIG.droneX;
    floatText(dx0 + 30, drone.y - 46, `${ab.icon} ${ab.name}!`, '#6a1b9a', 24);
    switch (ab.type) {
      case 'shield': fx.shield = ab.dur; fx.shieldLook = ab.look; break;
      case 'heal':
        hearts = Math.min(maxHearts(), hearts + 1);
        for (let i = 0; i < 10; i++) particles.push({ x: dx0 + rand(-30, 30), y: drone.y + rand(-10, 20), vx: rand(-30, 30), vy: -rand(60, 140), life: 1.2, max: 1.2, color: pick(['#ff4d6d', '#ff8fab']), size: rand(6, 10), grav: 0, kind: 'heart' });
        break;
      case 'magnet': case 'slow': case 'double': case 'dash': fx[ab.type] = ab.dur; break;
      case 'proj':
        for (let v = 0; v < (ab.volleys || 1); v++) ab.shots.forEach((a, i) => pendingShots.push({ t: v * 0.35 + (ab.burst || 0) * i, ab, ang: a + v * 0.2 }));
        break;
      case 'cone': fx.cone = { t: ab.dur, max: ab.dur, len: ab.len, look: ab.look, hit: ab.hit }; break;
      case 'swipe': fx.swipe = { t: ab.dur, max: ab.dur, r: ab.radius }; break;
      case 'ring': fx.ring = { t: 0, max: 0.7, R: ab.radius }; break;
      case 'beam': fx.beam = { t: ab.dur, max: ab.dur, look: ab.look, hit: ab.hit }; break;
      case 'lightning': {
        if (CONFIG.stages[stageIdx].dino && skin().id === 'dragon') { superLightning(); break; }
        const targets = objs.filter((o) => isEnemy(o) && o.x > dx0 - 40 && o.x < W)
          .sort((a, b) => Math.hypot(a.x - dx0, a.y - drone.y) - Math.hypot(b.x - dx0, b.y - drone.y)).slice(0, ab.count);
        targets.forEach((o) => { bolts.push({ x1: dx0 + 20, y1: drone.y, x2: o.x, y2: o.y, t: 0.35, max: 0.35 }); defeat(o, 'zap'); });
        if (!targets.length) floatText(dx0 + 60, drone.y, '새가 없어요!', '#555', 20);
        break;
      }
      case 'clear':
        fx.warp = 0.9;
        objs.forEach((o) => { if (isEnemy(o) && o.x < W + 20) defeat(o, 'warp'); });
        break;
      case 'tocoins':
        fx.rainbow = 1.2;
        objs.forEach((o) => {
          if (o.type === 'bird' && !o.flee && o.x < W + 20) {
            o.dead = true; burst(o.x, o.y, ['#ff5252', '#ffeb3b', '#66bb6a', '#42a5f5', '#ab47bc'], 10, 160);
            objs.push({ type: 'coin', x: o.x, y: o.y, base: o.y, phase: 0 });
          } else if (o.type === 'fireball') o.dead = true;
        });
        break;
      default: break;
    }
  }

  // ⚡ 15단계 공룡시대에서만: 용 드론의 대번개 (화면의 익룡·불덩이 전멸 + 운석 파괴)
  function superLightning() {
    const dx0 = CONFIG.droneX;
    flash = Math.max(flash, 0.8); shakeT = 0.5; Sound.thunder();
    bolts.push({ x1: dx0, y1: drone.y - 10, x2: dx0 + rand(-20, 20), y2: 0, t: 0.6, max: 0.6, big: true });
    let n = 0;
    objs.forEach((o) => {
      if (isEnemy(o) && o.x < W + 30) {
        bolts.push({ x1: o.x + rand(-60, 60), y1: 0, x2: o.x, y2: o.y, t: 0.6, max: 0.6, big: true });
        defeat(o, 'zap'); n++;
      }
    });
    if (meteor && !meteor.done) {
      bolts.push({ x1: meteor.x + rand(-40, 40), y1: 0, x2: meteor.x, y2: meteor.y, t: 0.7, max: 0.7, big: true });
      bolts.push({ x1: dx0 + 20, y1: drone.y, x2: meteor.x, y2: meteor.y, t: 0.7, max: 0.7, big: true });
      shatterMeteor();
    }
    floatText(W / 2, 150, `⚡ 용의 대번개! ${n ? `${n}마리 퇴치!` : ''}`, '#f9a825', 36);
  }

  function inCone(o, dx0, len) {
    const d = o.x - (dx0 + 24);
    return d > -10 && d < len && Math.abs(o.y - drone.y) < 30 + d * 0.3;
  }
  // 내뿜기 종류마다 다른 입자
  function emitCone(c, dx0, y) {
    const P = (o) => particles.push(Object.assign({ x: dx0 + 30, y: y + rand(-5, 5), grav: 0, vr: rand(-6, 6), rot: rand(0, 6) }, o));
    const ang = () => rand(-0.28, 0.28);
    switch (c.look) {
      case 'juice':
        for (let i = 0; i < 3; i++) { const a = rand(-0.32, 0.05), sp = rand(420, 560); P({ vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0.6, max: 0.6, color: pick(['#ff9800', '#ffa726', '#ffcc80']), size: rand(4, 7), grav: 520, kind: 'drop' }); }
        break;
      case 'smoke':
        for (let i = 0; i < 2; i++) { const a = ang(), sp = rand(180, 280); P({ vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 20, life: 1, max: 1, color: pick(['#757575', '#9e9e9e', '#616161']), size: rand(8, 13), grav: -40, grow: 26, kind: 'puff' }); }
        break;
      case 'wind':
        for (let i = 0; i < 2; i++) { const a = ang(), sp = rand(520, 680); P({ vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0.45, max: 0.45, color: '#ffffff', size: rand(10, 18), vr: rand(10, 16), kind: 'arc' }); }
        break;
      case 'pollen':
        for (let i = 0; i < 3; i++) { const a = ang(), sp = rand(200, 320); P({ vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0.9, max: 0.9, color: pick(['#f48fb1', '#fff176', '#ffffff', '#ce93d8']), size: rand(3, 6), kind: 'spark' }); }
        if (Math.random() < 0.15) P({ vx: rand(150, 220), vy: -40, life: 1, max: 1, color: '#ad1457', size: 16, kind: 'z' });
        break;
      case 'ice':
        for (let i = 0; i < 2; i++) { const a = ang(), sp = rand(360, 470); P({ vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0.6, max: 0.6, color: pick(['#e1f5fe', '#81d4fa', '#ffffff']), size: rand(5, 9), vr: rand(-4, 4), kind: 'flake' }); }
        break;
      case 'ink':
        for (let i = 0; i < 2; i++) { const a = ang(), sp = rand(280, 400); P({ vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0.7, max: 0.7, color: pick(['#311b92', '#4a148c', '#1a0033']), size: rand(6, 11), grav: 160, kind: 'blob' }); }
        break;
      default:
        for (let i = 0; i < 4; i++) { const a = ang(), sp = rand(380, 520); P({ vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0.5, max: 0.5, color: pick(['#ff5722', '#ff9800', '#ffeb3b']), size: rand(5, 9), kind: 'flame' }); }
    }
  }

  function updateAbilities(dt) {
    const dx0 = CONFIG.droneX;
    for (const k of ['shield', 'magnet', 'slow', 'double', 'dash', 'warp', 'rainbow']) if (fx[k] > 0) fx[k] -= dt;
    // 연속 발사 대기열
    for (const p of pendingShots) { p.t -= dt; if (p.t <= 0) spawnProj(p.ab, p.ang); }
    pendingShots = pendingShots.filter((p) => p.t > 0);
    // 발사체
    for (const p of projs) {
      p.t += dt; p.spin += dt * 14;
      if (p.boomerang) p.vx -= 1500 * dt;
      p.x += p.vx * dt; p.y += p.vy * dt;
      if (p.look === 'flame') particles.push({ x: p.x, y: p.y, vx: -p.vx * 0.15, vy: -p.vy * 0.15 - 20, life: 0.3, max: 0.3, color: pick(['#ff9800', '#ffeb3b', '#ff5722']), size: rand(4, 7), grav: 0, kind: 'flame', rot: 0, vr: 0 });
      if (p.look === 'bigseed') particles.push({ x: p.x - 8, y: p.y, vx: -60, vy: rand(-20, 20), life: 0.25, max: 0.25, color: '#a1887f', size: 3, grav: 0 });
      if (p.bomb && p.t > 0.9) { explode(p); continue; }
      for (const o of objs) {
        if (!isEnemy(o)) continue;
        if (Math.hypot(o.x - p.x, o.y - p.y) < p.r + 18) {
          if (p.bomb) { explode(p); break; }
          defeat(o, p.hit);
          if (!p.pierce) { p.gone = true; break; }
        }
      }
      if (p.x > W + 60 || p.x < -60 || p.y < -60 || p.y > H + 60 || (p.boomerang && p.vx < 0 && p.x < dx0)) p.gone = true;
    }
    projs = projs.filter((p) => !p.gone);
    // 내뿜기 (매연, 주스, 얼음 …)
    if (fx.cone) {
      fx.cone.t -= dt;
      emitCone(fx.cone, dx0, drone.y);
      objs.forEach((o) => { if (isEnemy(o) && inCone(o, dx0, fx.cone.len)) defeat(o, fx.cone.hit); });
      if (fx.cone.t <= 0) fx.cone = null;
    }
    if (fx.swipe) {
      fx.swipe.t -= dt;
      objs.forEach((o) => { if (isEnemy(o) && Math.hypot(o.x - dx0, o.y - drone.y) < fx.swipe.r) defeat(o, 'wind'); });
      if (fx.swipe.t <= 0) fx.swipe = null;
    }
    if (fx.ring) {
      fx.ring.t += dt;
      const r = fx.ring.R * Math.min(1, fx.ring.t / fx.ring.max);
      objs.forEach((o) => { if (isEnemy(o) && Math.hypot(o.x - dx0, o.y - drone.y) < r) defeat(o, 'dizzy'); });
      if (fx.ring.t > fx.ring.max) fx.ring = null;
    }
    if (fx.beam) {
      fx.beam.t -= dt;
      const half = fx.beam.look === 'laser' ? 26 : 38;
      objs.forEach((o) => { if (isEnemy(o) && o.x > dx0 && Math.abs(o.y - drone.y) < half + (fx.beam.look === 'ufo' ? (o.x - dx0) * 0.08 : 0)) defeat(o, fx.beam.hit); });
      if (fx.beam.t <= 0) fx.beam = null;
    }
    for (const b of bolts) b.t -= dt;
    bolts = bolts.filter((b) => b.t > 0);
    for (const b of fx.booms) b.t -= dt;
    fx.booms = fx.booms.filter((b) => b.t > 0);
    if (fx.dash > 0) {
      for (let i = 0; i < 2; i++) particles.push({ x: dx0 - 20 + rand(-10, 30), y: drone.y + rand(-22, 22), vx: -rand(600, 900), vy: 0, life: 0.25, max: 0.25, color: pick(['#ffffff', '#80d8ff', '#40c4ff']), size: rand(20, 40), grav: 0, kind: 'line' });
    }
    // 코인 자석
    if (fx.magnet > 0) {
      for (const o of objs) {
        if (!['coin', 'box', 'gift', 'star'].includes(o.type)) continue;
        if (o.x < W && Math.hypot(o.x - dx0, o.base - drone.y) < 380) {
          const k = Math.min(1, dt * 5);
          o.x += (dx0 - o.x) * k; o.base += (drone.y - o.base) * k; o.magnet = true;
        }
      }
    }
  }
  function explode(p) {
    p.gone = true;
    burst(p.x, p.y, ['#e53935', '#43a047', '#ffffff', '#212121'], 26, 300);
    Sound.boom();
    fx.booms.push({ x: p.x, y: p.y, t: 0.4, r: p.bomb });
    objs.forEach((o) => { if (isEnemy(o) && Math.hypot(o.x - p.x, o.y - p.y) < p.bomb) defeat(o, 'dizzy'); });
  }

  // ===== 운석 (15단계) =====
  function startMeteor() {
    meteor = { t: 0, x0: W + 120, y0: -120, x1: W * 0.62, y1: H * 0.36, done: false };
    floatText(W / 2, 120, '☄️ 앗! 하늘에서 운석이…!', '#d84315', 34);
    if (skin().id === 'dragon' && abUses > 0) floatText(W / 2, 165, '⚡ 지금 대번개로 운석을 부술 수 있어요!', '#f9a825', 26);
  }
  const METEOR_FALL = 2.2;
  function updateMeteor(dt) {
    if (!meteor || meteor.done) return;
    meteor.t += dt;
    const k = Math.min(1, meteor.t / METEOR_FALL);
    meteor.x = meteor.x0 + (meteor.x1 - meteor.x0) * k;
    meteor.y = meteor.y0 + (meteor.y1 - meteor.y0) * k;
    particles.push({ x: meteor.x + rand(-10, 10), y: meteor.y + rand(-10, 10), vx: 120, vy: -90, life: 0.5, max: 0.5, color: pick(['#ff9800', '#ffeb3b', '#ff5722']), size: rand(4, 9), grav: 0 });
    if (k >= 1) {
      meteor.done = true; rage = true; shakeT = 0.8; flash = 1;
      Sound.boom();
      rockShower(meteor.x, meteor.y);
      burst(meteor.x, meteor.y, ['#ffeb3b', '#ff9800', '#ffffff'], 40, 420);
      floatText(W / 2, H / 2, '쾅! 익룡들이 화가 났어요! 🔥', '#d84315', 36);
      objs.forEach((o) => { if (o.type === 'bird') o.fire = true; });
    }
  }
  // 운석 조각: 보기만 하고 드론에 피해 없음
  function rockShower(x, y) {
    for (let i = 0; i < 40; i++) {
      const a = Math.random() * Math.PI * 2, s = rand(150, 520);
      particles.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 120, life: rand(1, 1.8), max: 1.8, color: pick(['#6d4c41', '#8d6e63', '#5d4037', '#ff7043']), size: rand(5, 11), grav: 420, rock: true });
    }
  }
  // 대번개로 운석을 공중에서 부수면 익룡들이 화내지 않아요
  function shatterMeteor() {
    meteor.done = true; meteor.shattered = true;
    rockShower(meteor.x, meteor.y);
    burst(meteor.x, meteor.y, ['#fff176', '#ffffff', '#81d4fa'], 40, 380);
    Sound.boom();
    floatText(W / 2, H / 2, '운석을 부쉈어요! 익룡들이 화내지 않아요 ⚡', '#f57f17', 32);
  }

  // ===== 업데이트 =====
  function moveObj(o, dt, speed) {
    if (o.type === 'fireball') { o.x -= (speed + 230) * dt; o.phase += dt; return; }
    o.x -= speed * dt;
    o.phase += dt;
    if (o.type === 'bird') {
      if (o.flee) {
        o.fleeT = (o.fleeT || 0) + dt;
        switch (o.style) {
          case 'frozen': case 'juice': case 'zap': o.vyF += 700 * dt; o.y += o.vyF * dt; break;
          case 'sleep': o.y += 70 * dt; o.x += speed * 0.3 * dt; break;
          case 'bubble': case 'abduct': o.y -= 130 * dt; o.x += speed * 0.6 * dt; break;
          case 'wind': case 'wash': o.x += (speed + 520) * dt; o.y -= 160 * dt; break;
          case 'warp': o.scale = Math.max(0, 1 - o.fleeT * 1.6); if (o.scale <= 0) o.dead = true; break;
          default: o.y -= 260 * dt;
        }
        return;
      }
      if (dashPending > 0 || o.warnT > 0 || o.dashT > 0) {
        if (dashPending > 0 && !o.dashDone && !o.warnT && o.x < W - 80 && o.x > 380) { dashPending--; o.warnT = 0.35; }
        if (o.warnT > 0) { o.warnT -= dt; if (o.warnT <= 0) { o.warnT = 0; o.dashT = 1; o.dashDone = true; } }
        if (o.dashT > 0) {
          o.dashT -= dt; o.x -= 520 * dt;
          if (Math.random() < 0.7) particles.push({ x: o.x + 26, y: o.y + rand(-12, 12), vx: 200, vy: 0, life: 0.25, max: 0.25, color: 'rgba(255,255,255,0.9)', size: rand(18, 34), grav: 0, kind: 'line' });
        }
      }
      if (o.zig) {
        o.y += o.vy * dt;
        if (o.y < laneY(5)) { o.y = laneY(5); o.vy = Math.abs(o.vy); }
        if (o.y > laneY(1)) { o.y = laneY(1); o.vy = -Math.abs(o.vy); }
      } else o.y = o.move ? o.mid + Math.sin(o.phase * o.w) * o.amp : o.base + Math.sin(o.phase * 3) * 6;
    } else if (o.type === 'present') {
      if (o.fall) { o.vy += 500 * dt; o.y += o.vy * dt; if (o.y >= o.base) { o.y = o.base; o.fall = false; o.phase = 0; } }
      else o.y = o.base + Math.sin(o.phase * 2.5) * 4;
    } else if (o.type === 'box' || o.type === 'gift') o.y = o.base + Math.sin(o.phase * 2.5) * 4;
    else if (o.type === 'star') o.y = o.base + Math.sin(o.phase * 3) * 14;
    else if (o.type === 'coin') o.y = o.base;
  }

  function update(dt) {
    time += dt;
    const st = CONFIG.stages[stageIdx];
    drone.rot += dt * 40;
    if (banner) { banner.life -= dt; if (banner.life <= 0) banner = null; }
    if (shakeT > 0) shakeT -= dt;
    if (flash > 0) flash -= dt * 1.5;

    if (state === 'title') { scroll += 60 * dt; drone.y = laneY(3) + Math.sin(time * 2) * 20; return; }
    if (state === 'over' || state === 'cleared') { updateFx(dt); return; }

    if (state === 'intro') {
      phaseT += dt;
      scroll += st.speed * 0.6 * dt;
      drone.y += (laneY(3) + Math.sin(time * 3) * 6 - drone.y) * Math.min(1, dt * 4);
      if (phaseT >= 2.4) { state = 'playing'; phaseT = 0; Sound.go(); }
      updateFx(dt);
      return;
    }

    if (state === 'crashing') {
      phaseT += dt;
      drone.vy += 900 * dt; drone.y += drone.vy * dt; drone.spin += dt * 12;
      if (drone.y > CONFIG.playBottom - 14) { drone.y = CONFIG.playBottom - 14; drone.vy *= -0.3; }
      updateFx(dt);
      if (phaseT > 1.3) gameOver();
      return;
    }

    if (state === 'clear') {
      phaseT += dt;
      scroll += st.speed * 0.6 * dt;
      drone.y += (laneY(3) - drone.y) * Math.min(1, dt * 3);
      if (jaguar) { poofJaguar(); jaguar = null; }
      if (alien && alien.mode !== 'leave') sendAlienHome();
      if (alien) updateAlien(dt);
      if (santa) { santa.x -= 250 * dt; if (santa.x < -260) santa = null; }
      objs.forEach((o) => { if (o.type === 'bird') o.flee = true; if (o.type === 'fireball') o.dead = true; moveObj(o, dt, st.speed); });
      objs = objs.filter((o) => !o.dead);
      if (Math.random() < dt * 8) burst(rand(200, 760), rand(120, 300), ['#ff595e', '#ffca3a', '#8ac926', '#1982c4', '#6a4c93'], 18, 260);
      updateFx(dt);
      if (phaseT > 1.6) stageCleared();
      return;
    }

    // ---- playing ----
    const sf = fx.slow > 0 ? 0.5 : 1;          // 느릿느릿 구름: 세상이 절반 속도
    const sdt = dt * sf;
    scroll += st.speed * sdt;
    playT += dt;
    if (invuln > 0) invuln -= dt;

    // 드론 물리
    const acc = holding() ? -CONFIG.lift : CONFIG.gravity;
    drone.vy += acc * dt;
    drone.vy = Math.max(-CONFIG.maxUp, Math.min(CONFIG.maxDown, drone.vy));
    drone.y += drone.vy * dt;
    const top = CONFIG.playTop + CONFIG.droneHalfH, bot = CONFIG.playBottom - CONFIG.droneHalfH;
    if (drone.y < top) { drone.y = top; drone.vy = 0; }
    if (drone.y > bot) { drone.y = bot; drone.vy = 0; }
    drone.angle = Math.max(-0.25, Math.min(0.25, drone.vy / 1400));

    // 5층 캠핑 판정
    if (laneOf(drone.y) === 5) campT += dt; else campT = 0;
    camping = campT >= CONFIG.campTime;

    // 생성
    // 36단계 세계 여행: 바다를 건너는 동안에는 새도 코인도 안 나와요
    if (st.tour) updateTour(sdt);
    spawnT -= sdt;
    if (spawnT <= 0 && tourSea > 0) spawnT = 0.5;
    if (spawnT <= 0) {
      spawnT += st.interval / 2;
      if (nextBirds) spawnBirds(); else spawnCoins();
      nextBirds = !nextBirds;
    }

    // 21~36단계: 정해 둔 코인 수가 되면 새 한 마리가 돌진
    while (dashPlan.length && coins >= dashPlan[0]) { dashPlan.shift(); dashPending++; }
    // 15단계: 코인 40개가 되면 운석!
    if (st.meteorAt && !meteor && coins >= st.meteorAt) startMeteor();
    updateMeteor(dt);
    // 25단계: 코인 40개가 되면 재규어!
    if (st.jaguarAt && !jaguar && !jaguarDone && coins >= st.jaguarAt) spawnJaguar();
    if (jaguar && updateJaguar(sdt)) return;
    // 30단계: 코인 50개가 되면 외계인!
    if (st.alienAt && !alien && !alienDone && coins >= st.alienAt) spawnAlien();
    if (alien && updateAlien(sdt)) return;
    // 32단계: 산타가 가끔 선물을 던져 줘요
    if (st.santa) updateSanta(sdt, st.speed);

    updateAbilities(dt);

    // 이동 & 충돌
    const dx0 = CONFIG.droneX;
    const fireballs = [];
    for (const o of objs) {
      moveObj(o, sdt, st.speed);
      // 화난 익룡은 불덩이를 뿜어요
      if (o.type === 'bird' && o.fire && !o.flee && o.shots < 2 && o.x < W - 60 && o.x > dx0 + 160) {
        o.shootCd -= sdt;
        if (o.shootCd <= 0) { o.shootCd = 1.4; o.shots++; fireballs.push({ type: 'fireball', x: o.x - 34, y: o.y + 2, phase: 0 }); }
      }
      const dx = o.x - dx0, dy = o.y - drone.y;
      if (isEnemy(o)) {
        const rx = o.type === 'fireball' ? 26 + 11 : 26 + 16, ry = o.type === 'fireball' ? 14 + 11 : 14 + 16;
        const nx = dx / rx, ny = dy / ry;
        if (nx * nx + ny * ny < 1) {
          if (fx.shield > 0 || fx.dash > 0) { defeat(o); continue; }
          if (invuln > 0) continue;
          hearts--;
          if (o.type === 'bird') o.flee = true; else o.dead = true;
          burst(dx0, drone.y, ['#ffffff', '#ffd166', '#ff6b6b', o.color || '#ff9800'], 22, 260);
          if (hearts <= 0) {
            state = 'crashing'; phaseT = 0; drone.vy = -250;
            Sound.crash(); showButtons(false);
            return;
          }
          invuln = CONFIG.invulnTime; Sound.hit();
          floatText(dx0, drone.y - 44, `아야! 💗 ${hearts}개 남았어요`, '#e53935', 26);
        }
      } else if (o.type !== 'bird' && o.type !== 'fireball' && !o.dead) {
        const r = o.type === 'coin' ? 15 : 20;
        const nx = dx / (34 + r), ny = dy / (22 + r);
        if (nx * nx + ny * ny < 1) {
          o.dead = true;
          if (o.type === 'coin') {
            addCoins(1); Sound.coin();
            burst(o.x, o.y, ['#ffd700', '#fff3a0', '#ffb300'], 8, 160);
            floatText(o.x, o.y - 20, fx.double > 0 ? '+2' : '+1', '#ffb300', 26);
          } else if (o.type === 'box') {
            const n = randInt(0, 5);
            addCoins(n); Sound.box(n);
            burst(o.x, o.y, ['#b388ff', '#ffd700', '#ffffff', '#ff80ab'], 20, 240);
            floatText(o.x, o.y - 26, n === 0 ? '꽝! 0개 😅' : `🎁 +${fx.double > 0 ? n * 2 : n}개!`, n === 0 ? '#7e57c2' : '#ff6d00', 36);
          } else if (o.type === 'present') {
            const n = randInt(2, 4);
            addCoins(n); Sound.box(n);
            burst(o.x, o.y, ['#2e7d32', '#ffd600', '#ffffff', '#e53935'], 20, 240);
            floatText(o.x, o.y - 26, `🎅 산타 선물! +${fx.double > 0 ? n * 2 : n}개`, '#c62828', 32);
          } else {
            grantSkin(o.type, o);
          }
        }
      }
    }
    objs.push(...fireballs);
    objs = objs.filter((o) => o.x > -80 && o.y > -60 && !o.dead);

    // 드론 효과 파티클
    if (holding() && Math.random() < dt * 30) {
      particles.push({ x: dx0 + rand(-28, 28), y: drone.y + 16, vx: rand(-30, 30) - 60, vy: rand(80, 160), life: 0.3, max: 0.3, color: 'rgba(255,255,255,0.8)', size: rand(2, 4), grav: 0 });
    }

    updateFx(dt);

    if (coins >= st.target) {
      state = 'clear'; phaseT = 0; invuln = 0;
      newSkins = [];
      if (stageIdx + 2 > unlocked && stageIdx < LAST) {
        unlocked = stageIdx + 2; store.write('droneCoin.unlocked', String(unlocked));
        newSkins = DRONES.skins.filter((s) => s.stage === unlocked);
      }
      showButtons(false);
      Sound.clear();
      floatText(W / 2, H / 2 - 40, stageIdx === LAST ? 'GAME CLEAR!' : 'STAGE CLEAR!', '#ff6d00', 64);
    }
  }

  function updateFx(dt) {
    for (const p of particles) {
      p.x += p.vx * dt; p.y += p.vy * dt; p.vy += p.grav * dt; p.life -= dt;
      if (p.grow) p.size += dt * (p.grow === true ? 14 : p.grow);
      if (p.vr) p.rot += p.vr * dt;
    }
    particles = particles.filter((p) => p.life > 0);
    for (const t of texts) { t.y -= 40 * dt; t.life -= dt; }
    texts = texts.filter((t) => t.life > 0);
  }

  // ===== 그리기 =====
  function drawDrone(x, y, ang, rot) {
    drawSkin(ctx, skin(), x, y, ang, rot, time);
  }

  function drawBird(o) {
    if (o.ptero) { drawPtero(o); return; }
    if (o.fish) { drawFish(o); return; }
    if (o.coconut) { drawCoconut(o); return; }
    const g = ctx, flap = Math.sin(o.phase * 14), space = stageIdx === SPACE_STAGE;
    const xmas = !!CONFIG.stages[stageIdx].santa;   // 32단계 크리스마스 이브: 산타 모자 + 목도리
    const body = space ? '#eef1f4' : o.color;
    g.save(); g.translate(o.x, o.y);
    if (o.flee) fleeTransform(g, o);
    // 우주복 산소통
    if (space) { g.fillStyle = '#b0bec5'; rr(g, 10, -12, 10, 18, 4); g.fill(); g.fillStyle = '#ff7043'; g.fillRect(12, -14, 6, 3); }
    // 꼬리
    g.fillStyle = shade(o.color, -25);
    g.beginPath(); g.moveTo(16, -2); g.lineTo(30, -10); g.lineTo(28, 2); g.lineTo(31, 9); g.lineTo(15, 5); g.fill();
    // 뒷날개
    g.fillStyle = shade(o.color, -30);
    g.save(); g.translate(4, -4); g.rotate(-0.4 - flap * 0.7);
    g.beginPath(); g.ellipse(6, -8, 8, 15, 0.3, 0, Math.PI * 2); g.fill(); g.restore();
    // 몸 (우주에서는 하얀 우주복)
    g.fillStyle = body;
    g.beginPath(); g.ellipse(0, 0, 20, 15, 0, 0, Math.PI * 2); g.fill();
    if (space) {
      g.strokeStyle = '#90a4ae'; g.lineWidth = 1.5; g.stroke();
      g.fillStyle = '#90a4ae'; g.fillRect(-14, 5, 26, 3);
      g.fillStyle = '#cfd8dc'; rr(g, -4, -3, 12, 8, 2); g.fill();
      g.fillStyle = '#e53935'; g.beginPath(); g.arc(-1, 1, 1.5, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#43a047'; g.beginPath(); g.arc(3, 1, 1.5, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#1e88e5'; g.beginPath(); g.arc(7, 1, 1.5, 0, Math.PI * 2); g.fill();
    } else {
      g.fillStyle = shade(o.color, 45);
      g.beginPath(); g.ellipse(-4, 6, 12, 7, 0, 0, Math.PI * 2); g.fill();
    }
    // 앞날개 (우주복 소매)
    g.fillStyle = space ? '#dfe5ea' : shade(o.color, -12);
    g.save(); g.translate(2, -2); g.rotate(0.2 + flap * 0.8);
    g.beginPath(); g.ellipse(6, -6, 7, 14, 0.5, 0, Math.PI * 2); g.fill();
    if (space) { g.fillStyle = o.color; g.beginPath(); g.ellipse(9, -17, 4, 4, 0.5, 0, Math.PI * 2); g.fill(); }
    g.restore();
    if (xmas) drawXmasScarf(g, o);
    // 머리 (우주에서는 새 색깔 머리가 헬멧 안에)
    if (space) { g.fillStyle = o.color; g.beginPath(); g.arc(-10, -4, 9, 0, Math.PI * 2); g.fill(); }
    // 부리
    g.fillStyle = '#ffb300';
    g.beginPath(); g.moveTo(-18, -4); g.lineTo(-29, 0); g.lineTo(-18, 4); g.fill();
    // 눈 + 화난 눈썹 (부딪힌 새는 어지러운 눈)
    g.fillStyle = '#fff'; g.beginPath(); g.arc(-9, -5, 5.5, 0, Math.PI * 2); g.fill();
    if (o.flee) {
      g.strokeStyle = '#111'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(-12, -8); g.lineTo(-6, -2); g.moveTo(-6, -8); g.lineTo(-12, -2); g.stroke();
    } else {
      g.fillStyle = '#111'; g.beginPath(); g.arc(-11, -4.5, 2.8, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#222'; g.lineWidth = 2.5; g.lineCap = 'round';
      g.beginPath(); g.moveTo(-16, -13); g.lineTo(-4, -9); g.stroke();
    }
    if (xmas) drawSantaHat(g, o);
    // 우주 헬멧: 머리만 감싸는 작은 유리 헬멧
    if (space) {
      g.fillStyle = 'rgba(180,230,255,0.22)'; g.strokeStyle = 'rgba(220,245,255,0.95)'; g.lineWidth = 2;
      g.beginPath(); g.arc(-13, -4, 17, 0, Math.PI * 2); g.fill(); g.stroke();
      g.fillStyle = 'rgba(255,255,255,0.7)'; g.beginPath(); g.ellipse(-20, -13, 4, 2.2, -0.6, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#b0bec5'; g.fillRect(-2, -10, 4, 13);
    }
    if (o.flee) drawDefeatOverlay(g, o);
    g.restore();
  }

  // ===== 👽 외계인 (30단계 뉴욕 맨해튼) =====
  // 하늘에 UFO가 떠서 드론을 조준(빨간 점선) → 레이저 발사. 특수 기능을 쓰면 우주로 돌아가요.
  function spawnAlien() {
    alien = { x: W - 200, y: -90, mode: 'enter', t: 0, cd: 1.6, aim: null, fire: 0, drift: Math.random() * 6, alpha: 1 };
    floatText(W / 2, 130, '👽 외계인이 나타났어요! 레이저를 피하고 특수 기능으로 쫓아내요!', '#2e7d32', 28);
    Sound.hit();
    if (abUses <= 0) { abUses = 1; updateSkillBtn(); floatText(W / 2, 172, '✨ 특수 기능 1번 보너스!', '#6a1b9a', 26); }
  }
  function sendAlienHome() {
    alien.mode = 'leave'; alien.t = 0; alien.aim = null; alien.fire = 0;
    floatText(alien.x, alien.y + 50, '앗! 들켰다~ 👽💨', '#2e7d32', 28);
    Sound.special();
  }
  // 점과 선분 사이의 거리
  function segDist(px, py, x1, y1, x2, y2) {
    const vx = x2 - x1, vy = y2 - y1, L = vx * vx + vy * vy || 1;
    const k = Math.max(0, Math.min(1, ((px - x1) * vx + (py - y1) * vy) / L));
    return Math.hypot(px - (x1 + vx * k), py - (y1 + vy * k));
  }
  // 외계인 움직임. 드론 하트가 0이 되면 true
  function updateAlien(dt) {
    const a = alien, dx0 = CONFIG.droneX;
    a.t += dt;
    if (a.mode === 'enter') {
      a.y += (104 - a.y) * Math.min(1, dt * 2.5);
      if (a.t > 1.2) { a.mode = 'attack'; a.t = 0; }
      return false;
    }
    if (a.mode === 'leave') {
      a.y -= 420 * dt; a.x += 160 * dt;
      if (Math.random() < dt * 30) particles.push({ x: a.x + rand(-20, 20), y: a.y + 24, vx: rand(-20, 20), vy: 60, life: 0.5, max: 0.5, color: pick(['#b9f6ca', '#ffffff']), size: rand(3, 6), grav: 0 });
      if (a.y < -120) { alien = null; alienDone = true; floatText(W / 2, 140, '✨ 외계인이 우주로 돌아갔어요!', '#2e7d32', 30); }
      return false;
    }
    // attack: 좌우로 둥실둥실 떠다니며 조준 → 발사
    a.drift += dt;
    a.x = 700 + Math.sin(a.drift * 0.7) * 140; a.y = 104 + Math.sin(a.drift * 2) * 8;
    if (a.fire > 0) {
      a.fire -= dt;
      const hit = segDist(dx0, drone.y, a.x, a.y + 22, a.aim.x, a.aim.y) < 26;
      if (a.fire <= 0) a.aim = null;
      if (hit && invuln <= 0 && !(fx.shield > 0 || fx.dash > 0)) {
        hearts--;
        burst(dx0, drone.y, ['#ffffff', '#b9f6ca', '#ff5252', '#69f0ae'], 22, 260);
        if (hearts <= 0) { state = 'crashing'; phaseT = 0; drone.vy = -250; Sound.crash(); showButtons(false); return true; }
        invuln = CONFIG.invulnTime; Sound.hit();
        floatText(dx0, drone.y - 44, `레이저다! 💗 ${hearts}개 남았어요`, '#e53935', 26);
      }
    } else if (a.aim) {
      a.aim.t -= dt;
      if (a.aim.t <= 0) { a.fire = 0.3; Sound.tone(880, 0.25, 'square', 0.06, 220); }
    } else {
      a.cd -= dt;
      if (a.cd <= 0) {
        // 드론이 있는 곳을 조준 (0.75초 뒤 발사 — 그 사이에 피해요)
        const tx = dx0, ty = drone.y, ang = Math.atan2(ty - (a.y + 22), tx - a.x);
        a.aim = { x: a.x + Math.cos(ang) * 1200, y: a.y + 22 + Math.sin(ang) * 1200, t: 0.75 };
        a.cd = rand(1.3, 2.0);
      }
    }
    return false;
  }
  function drawAlien(a) {
    const g = ctx;
    // 조준선 / 레이저
    if (a.aim) {
      g.save();
      if (a.fire > 0) {
        g.strokeStyle = 'rgba(255,23,68,0.35)'; g.lineWidth = 26; g.lineCap = 'round';
        g.beginPath(); g.moveTo(a.x, a.y + 22); g.lineTo(a.aim.x, a.aim.y); g.stroke();
        g.strokeStyle = '#ff1744'; g.lineWidth = 10; g.stroke();
        g.strokeStyle = '#ffffff'; g.lineWidth = 3; g.stroke();
      } else {
        g.strokeStyle = `rgba(255,23,68,${0.5 + 0.4 * Math.sin(time * 30)})`; g.lineWidth = 2; g.setLineDash([10, 8]);
        g.beginPath(); g.moveTo(a.x, a.y + 22); g.lineTo(a.aim.x, a.aim.y); g.stroke(); g.setLineDash([]);
      }
      g.restore();
    }
    g.save(); g.translate(a.x, a.y);
    // 유리 돔 + 외계인
    g.fillStyle = 'rgba(178,235,242,0.55)'; g.beginPath(); g.arc(0, -6, 24, Math.PI, 0); g.fill();
    g.fillStyle = '#76ff03'; g.beginPath(); g.ellipse(0, -12, 11, 13, 0, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#76ff03'; g.lineWidth = 2; g.beginPath(); g.moveTo(-5, -23); g.lineTo(-9, -32); g.moveTo(5, -23); g.lineTo(9, -32); g.stroke();
    g.fillStyle = '#76ff03'; g.beginPath(); g.arc(-9, -33, 3, 0, Math.PI * 2); g.arc(9, -33, 3, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#111'; g.beginPath(); g.ellipse(-4.5, -14, 3.5, 5, -0.3, 0, Math.PI * 2); g.ellipse(4.5, -14, 3.5, 5, 0.3, 0, Math.PI * 2); g.fill();
    if (a.mode === 'leave') { g.strokeStyle = '#1b5e20'; g.lineWidth = 2; g.beginPath(); g.arc(0, -5, 4, 0, Math.PI); g.stroke(); }
    // 접시
    const gr = g.createLinearGradient(0, -8, 0, 16); gr.addColorStop(0, '#cfd8dc'); gr.addColorStop(1, '#607d8b');
    g.fillStyle = gr; g.beginPath(); g.ellipse(0, 4, 56, 14, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#455a64'; g.beginPath(); g.ellipse(0, 12, 26, 7, 0, 0, Math.PI * 2); g.fill();
    for (let k = 0; k < 6; k++) { g.fillStyle = (Math.floor(time * 6) + k) % 2 ? '#ffeb3b' : '#ff4081'; g.beginPath(); g.arc(-40 + k * 16, 6, 3.5, 0, Math.PI * 2); g.fill(); }
    if (a.aim && !a.fire) { g.fillStyle = 'rgba(255,23,68,0.8)'; g.beginPath(); g.arc(0, 22, 6 + Math.sin(time * 30) * 2, 0, Math.PI * 2); g.fill(); }
    g.restore();
  }

  // 32단계 새 옷: 빨강·하양 줄무늬 목도리 (끝자락이 뒤로 펄럭여요)
  function drawXmasScarf(g, o) {
    const wave = Math.sin(o.phase * 12);
    // 뒤로 날리는 끝자락 두 개
    for (const [dy, len, k] of [[6, 22, 0], [11, 17, 1.3]]) {
      g.save(); g.translate(0, dy); g.rotate(0.15 + Math.sin(o.phase * 12 + k) * 0.2);
      g.fillStyle = '#d32f2f'; rr(g, 0, -3, len, 6, 3); g.fill();
      g.fillStyle = '#ffffff'; for (let x = 5; x < len - 2; x += 8) g.fillRect(x, -3, 3, 6);
      g.fillStyle = '#ffffff'; for (let k2 = 0; k2 < 3; k2++) g.fillRect(len - 1, -3 + k2 * 2.2, 3, 1.2);
      g.restore();
    }
    // 목에 두른 부분
    g.save(); g.translate(-1, 7); g.rotate(0.35 + wave * 0.02);
    g.fillStyle = '#d32f2f'; rr(g, -4.5, -8, 9, 17, 4); g.fill();
    g.fillStyle = '#ffffff'; for (let y = -5; y < 8; y += 6) g.fillRect(-4.5, y, 9, 2.4);
    g.restore();
  }
  // 32단계 새 옷: 산타 모자 (방울이 날갯짓에 맞춰 흔들려요)
  function drawSantaHat(g, o) {
    const bob = Math.sin(o.phase * 14) * 2.5;
    g.fillStyle = '#e53935';
    g.beginPath(); g.moveTo(-21, -15); g.quadraticCurveTo(-12, -34, 4, -32 + bob); g.lineTo(13, -24 + bob);
    g.quadraticCurveTo(2, -26, -1, -15); g.closePath(); g.fill();
    g.fillStyle = 'rgba(0,0,0,0.12)'; g.beginPath(); g.moveTo(-8, -16); g.quadraticCurveTo(0, -26, 13, -24 + bob); g.quadraticCurveTo(2, -26, -1, -15); g.fill();
    g.fillStyle = '#ffffff'; rr(g, -23, -19, 25, 7, 3.5); g.fill();
    g.beginPath(); g.arc(14, -24 + bob, 4.5, 0, Math.PI * 2); g.fill();
  }

  // ===== 🎅 산타 (32단계 크리스마스 이브) =====
  // 썰매를 탄 산타가 가끔 하늘을 지나가며 선물을 던져 줘요. 잡으면 코인 2~4개.
  function updateSanta(dt, speed) {
    if (!santa) {
      santaT -= dt;
      if (santaT <= 0) { santa = { x: W + 160, y: 104, dropX: rand(520, 820), dropped: false }; santaT = rand(10, 14); Sound.tone(1320, 0.4, 'triangle', 0.05, 1760); }
      return;
    }
    santa.x -= 250 * dt; santa.y = 104 + Math.sin(time * 3) * 6;
    if (!santa.dropped && santa.x < santa.dropX) {
      santa.dropped = true;
      const lane = randInt(2, 4);
      objs.push({ type: 'present', x: santa.x + 40, y: santa.y + 20, vy: -60, base: laneY(lane), lane, fall: true, phase: 0 });
      floatText(santa.x, santa.y + 40, '메리 크리스마스! 🎁', '#c62828', 24);
    }
    if (santa.x < -260) santa = null;
  }
  function drawSanta(s) {
    const g = ctx;
    g.save(); g.translate(s.x, s.y);
    // 루돌프 두 마리 (앞쪽 = 왼쪽)
    for (const [ox, nose] of [[-150, true], [-100, false]]) {
      const leg = Math.sin(time * 14 + ox) * 5;
      g.fillStyle = '#8d5a3b'; g.beginPath(); g.ellipse(ox, 8, 20, 9, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#8d5a3b'; g.lineWidth = 4; g.beginPath(); g.moveTo(ox - 12, 14); g.lineTo(ox - 16 + leg, 26); g.moveTo(ox + 12, 14); g.lineTo(ox + 16 - leg, 26); g.stroke();
      g.fillStyle = '#8d5a3b'; g.beginPath(); g.arc(ox - 20, -4, 8, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#6d4c41'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(ox - 18, -11); g.lineTo(ox - 14, -22); g.lineTo(ox - 9, -24); g.moveTo(ox - 15, -18); g.lineTo(ox - 20, -24); g.stroke();
      g.fillStyle = nose ? '#ff1744' : '#3e2723'; g.beginPath(); g.arc(ox - 28, -3, nose ? 4 : 2.5, 0, Math.PI * 2); g.fill();
      if (nose) { g.fillStyle = 'rgba(255,23,68,0.3)'; g.beginPath(); g.arc(ox - 28, -3, 9, 0, Math.PI * 2); g.fill(); }
    }
    g.strokeStyle = '#ffd54f'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(-130, 8); g.lineTo(-36, 12); g.stroke();
    // 썰매
    g.fillStyle = '#c62828'; g.beginPath(); g.moveTo(-36, 0); g.lineTo(40, 0); g.quadraticCurveTo(46, 24, 30, 24); g.lineTo(-30, 24); g.quadraticCurveTo(-42, 12, -36, 0); g.fill();
    g.strokeStyle = '#ffd54f'; g.lineWidth = 3; g.beginPath(); g.moveTo(-44, 32); g.lineTo(36, 32); g.quadraticCurveTo(46, 32, 44, 24); g.stroke();
    // 선물 자루
    g.fillStyle = '#795548'; g.beginPath(); g.ellipse(22, -8, 16, 14, 0, 0, Math.PI * 2); g.fill();
    // 산타
    g.fillStyle = '#e53935'; g.beginPath(); g.ellipse(-8, -6, 14, 14, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#ffccbc'; g.beginPath(); g.arc(-10, -24, 9, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#fafafa'; g.beginPath(); g.ellipse(-12, -17, 8, 7, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#e53935'; g.beginPath(); g.moveTo(-20, -28); g.lineTo(-2, -28); g.lineTo(6, -40); g.fill();
    g.fillStyle = '#fafafa'; g.fillRect(-21, -31, 20, 5); g.beginPath(); g.arc(7, -40, 3.5, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#111'; g.beginPath(); g.arc(-14, -26, 1.6, 0, Math.PI * 2); g.fill();
    g.restore();
  }
  function drawPresent(o) {
    const g = ctx;
    g.save(); g.translate(o.x, o.y); g.rotate(o.fall ? o.phase * 4 : Math.sin(o.phase * 3) * 0.12);
    g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.arc(0, 0, 30, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#2e7d32'; rr(g, -16, -12, 32, 28, 5); g.fill();
    g.fillStyle = '#ffd600'; g.fillRect(-3, -12, 6, 28); g.fillRect(-16, -1, 32, 6);
    g.beginPath(); g.ellipse(-7, -15, 7, 4, -0.5, 0, Math.PI * 2); g.ellipse(7, -15, 7, 4, 0.5, 0, Math.PI * 2); g.fill();
    g.restore();
  }

  // ===== 🌍 세계 여행 (36단계) =====
  // 도시에서 코인을 모으다가 정해진 코인 수가 되면 바다를 건너 다음 도시로. 바다에서는 새도 코인도 없어요.
  function tourScene() {
    const T = CONFIG.stages[stageIdx].tour, S = BG.scene, fade = 1.2;
    const city = (k) => S[T.legs[k]];
    if (tourSea <= 0) return [city(tourLeg), null, 0];
    const el = T.seaTime - tourSea;
    if (el < fade) return [city(tourLeg - 1), S.ocean, el / fade];
    if (tourSea < fade) return [S.ocean, city(tourLeg), 1 - tourSea / fade];
    return [S.ocean, null, 0];
  }
  function updateTour(dt) {
    const T = CONFIG.stages[stageIdx].tour;
    if (tourSea > 0) {
      tourSea -= dt;
      if (tourSea <= 0) { tourSea = 0; floatText(W / 2, 140, `✈️ ${T.names[tourLeg]} 도착!`, '#1565c0', 34); Sound.special(); }
      return;
    }
    if (tourLeg < T.at.length && coins >= T.at[tourLeg]) {
      tourLeg++; tourSea = T.seaTime;
      floatText(W / 2, 140, `🌊 바다를 건너 ${T.to[tourLeg]}!`, '#0277bd', 32);
    }
  }

  // ===== 🐆 재규어 (25단계 정글) =====
  function spawnJaguar() {
    jaguar = { x: W + 100, y: laneY(2), mode: 'enter', t: 0, homeX: 760, cd: 1.4, rot: 0, alpha: 1, smoked: false };
    floatText(W / 2, 130, '🐆 재규어가 나타났어요! 특수 기능 버튼으로 물리쳐요!', '#e65100', 30);
    Sound.hit();
    if (abUses <= 0) { abUses = 1; updateSkillBtn(); floatText(W / 2, 172, '✨ 특수 기능 1번 보너스!', '#6a1b9a', 26); }
  }
  // 재규어 움직임: 오른쪽에서 드론을 노려보다가 휙 덤벼들고 돌아가기를 반복. 돌아오면 true(게임 오버)
  function updateJaguar(dt) {
    const j = jaguar, dx0 = CONFIG.droneX;
    j.t += dt;
    switch (j.mode) {
      case 'enter':
        j.x -= 300 * dt; j.y += (drone.y - j.y) * Math.min(1, dt * 1.5);
        if (j.x <= j.homeX) { j.x = j.homeX; j.mode = 'prowl'; j.t = 0; }
        break;
      case 'prowl':
        j.y += (drone.y - j.y) * Math.min(1, dt * 1.6);
        j.cd -= dt;
        if (j.cd <= 0) { j.mode = 'pounce'; j.t = 0; j.fx = j.x; j.fy = j.y; j.tx = dx0 + 6; j.ty = drone.y; Sound.tone(220, 0.3, 'sawtooth', 0.08, 120); }
        break;
      case 'pounce': {
        const k = Math.min(1, j.t / 0.65);
        j.x = j.fx + (j.tx - j.fx) * k; j.y = j.fy + (j.ty - j.fy) * k - Math.sin(k * Math.PI) * 70;
        if (k >= 1) { j.mode = 'back'; j.t = 0; j.fx = j.x; }
        break;
      }
      case 'back': {
        const k = Math.min(1, j.t / 0.9);
        j.x = j.fx + (j.homeX - j.fx) * k;
        if (k >= 1) { j.mode = 'prowl'; j.cd = rand(1.4, 2.4); }
        break;
      }
      case 'down':
        // 뒤로 넘어지고 → 하얀 연기 → 마법처럼 사라짐
        j.rot = Math.min(1.7, j.t * 4); j.y += 30 * dt;
        if (j.t > 0.5 && !j.smoked) { j.smoked = true; poofJaguar(); }
        if (j.t > 0.5) j.alpha = Math.max(0, 1 - (j.t - 0.5) * 3);
        if (j.t > 0.9) { jaguar = null; jaguarDone = true; floatText(W / 2, 140, '✨ 재규어가 사라졌어요!', '#6a1b9a', 30); }
        return false;
      default: break;
    }
    j.y = Math.max(CONFIG.playTop + 30, Math.min(CONFIG.playBottom - 28, j.y));
    // 드론 공격
    const nx = (j.x - dx0) / (26 + 42), ny = (j.y - drone.y) / (14 + 22);
    if (nx * nx + ny * ny < 1) {
      if (fx.shield > 0 || fx.dash > 0) { if (j.mode === 'pounce') { j.mode = 'back'; j.t = 0; j.fx = j.x; } return false; }
      if (invuln > 0) return false;
      hearts--;
      burst(dx0, drone.y, ['#ffffff', '#ffd166', '#ff6b6b', '#f4b23e'], 22, 260);
      if (hearts <= 0) { state = 'crashing'; phaseT = 0; drone.vy = -250; Sound.crash(); showButtons(false); return true; }
      invuln = CONFIG.invulnTime; Sound.hit();
      floatText(dx0, drone.y - 44, `재규어다! 💗 ${hearts}개 남았어요`, '#e53935', 26);
      if (j.mode === 'pounce') { j.mode = 'back'; j.t = 0; j.fx = j.x; }
    }
    return false;
  }
  function knockJaguar() {
    jaguar.mode = 'down'; jaguar.t = 0;
    floatText(jaguar.x, jaguar.y - 50, '쿵! 😵', '#e65100', 30);
    Sound.boom();
  }
  function poofJaguar() {
    const j = jaguar;
    for (let i = 0; i < 22; i++) {
      const a = Math.random() * Math.PI * 2, sp = rand(40, 160);
      particles.push({ x: j.x + rand(-30, 30), y: j.y + rand(-20, 20), vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 40, life: 1, max: 1, color: pick(['#ffffff', '#f5f5f5', '#eeeeee']), size: rand(12, 22), grav: -30, grow: 20, kind: 'puff' });
    }
    for (let i = 0; i < 12; i++) particles.push({ x: j.x + rand(-40, 40), y: j.y + rand(-30, 30), vx: rand(-60, 60), vy: rand(-90, -20), life: 0.9, max: 0.9, color: pick(['#fff59d', '#ffffff', '#e1bee7']), size: rand(4, 7), grav: 0, kind: 'spark', rot: 0, vr: 4 });
    Sound.special();
  }
  function drawJaguar(j) {
    const g = ctx, run = j.mode === 'pounce' ? 1 : Math.sin(time * 10) * 0.3;
    g.save(); g.translate(j.x, j.y); g.globalAlpha = j.alpha;
    if (j.mode === 'down') { g.translate(0, 18); g.rotate(j.rot); g.translate(0, -18); }
    else if (j.mode === 'pounce') g.rotate(-0.15);
    const fur = '#f4b23e', dark = '#3e2723';
    // 꼬리
    g.strokeStyle = fur; g.lineWidth = 7; g.lineCap = 'round';
    g.beginPath(); g.moveTo(38, -4); g.quadraticCurveTo(62, -10 + Math.sin(time * 6) * 8, 64, -30); g.stroke();
    g.strokeStyle = dark; g.lineWidth = 7; g.beginPath(); g.moveTo(63, -24); g.lineTo(64, -30); g.stroke();
    // 다리
    g.strokeStyle = '#e0a033'; g.lineWidth = 9;
    for (const [lx, s] of [[-24, 1], [-12, -1], [20, 1], [32, -1]]) {
      const ext = j.mode === 'pounce' ? (lx < 0 ? -16 : 16) : s * run * 8;
      g.beginPath(); g.moveTo(lx, 8); g.lineTo(lx + ext, 26); g.stroke();
    }
    g.lineCap = 'butt';
    // 몸통 + 무늬
    g.fillStyle = fur; g.beginPath(); g.ellipse(4, 0, 42, 18, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#fff3d6'; g.beginPath(); g.ellipse(0, 9, 30, 7, 0, 0, Math.PI * 2); g.fill();
    g.strokeStyle = dark; g.lineWidth = 2.2;
    for (const [x, y] of [[-14, -8], [0, -10], [14, -7], [28, -4], [-4, 2], [10, 1], [22, 4], [-20, 0]]) { g.beginPath(); g.arc(x, y, 3.5, 0.3, Math.PI * 1.7); g.stroke(); }
    // 머리
    g.fillStyle = fur; g.beginPath(); g.arc(-40, -8, 17, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.moveTo(-50, -20); g.lineTo(-48, -32); g.lineTo(-40, -23); g.fill(); g.beginPath(); g.moveTo(-34, -22); g.lineTo(-28, -32); g.lineTo(-26, -19); g.fill();
    g.fillStyle = '#fff3d6'; g.beginPath(); g.ellipse(-48, -2, 9, 7, 0, 0, Math.PI * 2); g.fill();
    if (j.mode === 'down') {
      g.strokeStyle = dark; g.lineWidth = 2; for (const ex of [-48, -38]) { g.beginPath(); g.moveTo(ex - 3, -14); g.lineTo(ex + 3, -8); g.moveTo(ex + 3, -14); g.lineTo(ex - 3, -8); g.stroke(); }
    } else {
      g.fillStyle = '#c6ff00'; g.beginPath(); g.ellipse(-48, -11, 4, 3.4, 0, 0, Math.PI * 2); g.ellipse(-37, -11, 4, 3.4, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#111'; g.fillRect(-49, -14, 2, 6); g.fillRect(-38, -14, 2, 6);
      g.strokeStyle = dark; g.lineWidth = 2; g.beginPath(); g.moveTo(-54, -17); g.lineTo(-44, -15); g.moveTo(-31, -17); g.lineTo(-40, -15); g.stroke();
    }
    g.fillStyle = '#5d4037'; g.beginPath(); g.moveTo(-55, -4); g.lineTo(-49, -4); g.lineTo(-52, -1); g.fill();
    if (j.mode === 'pounce') { g.fillStyle = '#b71c1c'; g.beginPath(); g.arc(-52, 3, 4, 0, Math.PI); g.fill(); g.fillStyle = '#fff'; g.fillRect(-55, 3, 2, 3); g.fillRect(-50, 3, 2, 3); }
    g.strokeStyle = 'rgba(62,39,35,0.7)'; g.lineWidth = 1; for (const dy of [-3, 0]) { g.beginPath(); g.moveTo(-50, dy); g.lineTo(-64, dy - 2); g.stroke(); }
    g.restore();
  }
  // 21~25단계: 돌진 직전 '!' 표시와 속도선
  function drawDashFx(o) {
    if (o.flee) return;
    if (o.warnT > 0) {
      ctx.save(); ctx.font = `26px ${FONT}`; ctx.textAlign = 'center'; ctx.fillStyle = '#e53935'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 4;
      ctx.strokeText('!', o.x, o.y - 30); ctx.fillText('!', o.x, o.y - 30); ctx.restore();
    }
  }
  // 🥥 코코넛 (23단계 하와이)
  function drawCoconut(o) {
    const g = ctx;
    g.save(); g.translate(o.x, o.y);
    if (o.flee) fleeTransform(g, o); else g.rotate(-o.phase * 6);
    g.fillStyle = '#6d4c41'; g.beginPath(); g.arc(0, 0, 17, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#4e342e'; g.lineWidth = 1.5;
    for (let k = 0; k < 9; k++) { const a = (k / 9) * Math.PI * 2; g.beginPath(); g.moveTo(Math.cos(a) * 6, Math.sin(a) * 6); g.lineTo(Math.cos(a + 0.3) * 16, Math.sin(a + 0.3) * 16); g.stroke(); }
    g.fillStyle = '#3e2723'; for (const [x, y] of [[-5, -4], [5, -4], [0, 5]]) { g.beginPath(); g.arc(x, y, 2.6, 0, Math.PI * 2); g.fill(); }
    g.fillStyle = 'rgba(255,255,255,0.2)'; g.beginPath(); g.ellipse(-6, -9, 6, 3, -0.6, 0, Math.PI * 2); g.fill();
    if (o.flee) drawDefeatOverlay(g, o);
    g.restore();
  }

  // 🐠 물고기 (19단계 바닷속)
  function drawFish(o) {
    const g = ctx, wag = Math.sin(o.phase * 12) * 0.35, dark = shade(o.color, -35);
    g.save(); g.translate(o.x, o.y);
    if (o.flee) fleeTransform(g, o);
    g.save(); g.translate(16, 0); g.rotate(wag);
    g.fillStyle = dark; g.beginPath(); g.moveTo(0, 0); g.lineTo(18, -14); g.quadraticCurveTo(12, 0, 18, 14); g.closePath(); g.fill();
    g.restore();
    g.fillStyle = dark; g.beginPath(); g.moveTo(-6, -12); g.quadraticCurveTo(4, -26, 12, -11); g.fill();
    if (o.puff) {
      g.strokeStyle = dark; g.lineWidth = 2;
      for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; g.beginPath(); g.moveTo(Math.cos(a) * 17, Math.sin(a) * 14); g.lineTo(Math.cos(a) * 24, Math.sin(a) * 20); g.stroke(); }
    }
    g.fillStyle = o.color; g.beginPath(); g.ellipse(0, 0, 21, o.puff ? 17 : 14, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = shade(o.color, 50); g.beginPath(); g.ellipse(-2, 6, 13, 6, 0, 0, Math.PI * 2); g.fill();
    g.strokeStyle = 'rgba(0,0,0,0.18)'; g.lineWidth = 1.5;
    for (const x of [2, 8]) { g.beginPath(); g.arc(x, 0, 9, -1, 1); g.stroke(); }
    g.fillStyle = dark; g.beginPath(); g.ellipse(4, 6, 6, 3, 0.6 + wag, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(-10, -4, 5.5, 0, Math.PI * 2); g.fill();
    if (o.flee) {
      g.strokeStyle = '#111'; g.lineWidth = 2; g.beginPath(); g.moveTo(-13, -7); g.lineTo(-7, -1); g.moveTo(-7, -7); g.lineTo(-13, -1); g.stroke();
    } else {
      g.fillStyle = '#111'; g.beginPath(); g.arc(-12, -3.5, 2.8, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#222'; g.lineWidth = 2.5; g.lineCap = 'round'; g.beginPath(); g.moveTo(-17, -12); g.lineTo(-5, -8); g.stroke(); g.lineCap = 'butt';
    }
    g.fillStyle = '#7f0000'; g.beginPath(); g.ellipse(-19, 4, 4, 3, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.moveTo(-22, 2); g.lineTo(-20, 5); g.lineTo(-18, 2); g.fill();
    if (o.flee) drawDefeatOverlay(g, o);
    g.restore();
    if (!o.flee && Math.random() < 0.04) particles.push({ x: o.x - 22, y: o.y, vx: -20, vy: -60, life: 0.8, max: 0.8, color: 'rgba(255,255,255,0.7)', size: 3, grav: -20 });
  }

  // 🦖 익룡 (15단계)
  function drawPtero(o) {
    const g = ctx, flap = Math.sin(o.phase * 9);
    g.save(); g.translate(o.x, o.y);
    if (o.flee) fleeTransform(g, o);
    const dark = shade(o.color, -30);
    // 뒷날개
    g.fillStyle = dark;
    g.beginPath(); g.moveTo(-2, -4); g.quadraticCurveTo(10, -30 * flap - 10, 30, -34 * flap - 6); g.lineTo(18, 2); g.closePath(); g.fill();
    // 꼬리
    g.strokeStyle = dark; g.lineWidth = 3; g.beginPath(); g.moveTo(14, 2); g.lineTo(30, 6); g.stroke();
    // 몸
    g.fillStyle = o.color; g.beginPath(); g.ellipse(4, 0, 18, 9, 0, 0, Math.PI * 2); g.fill();
    // 앞날개
    g.fillStyle = shade(o.color, 15);
    g.beginPath(); g.moveTo(-4, -2); g.quadraticCurveTo(4, -40 * flap - 4, 24, -44 * flap); g.quadraticCurveTo(14, -10, 16, 4); g.closePath(); g.fill();
    g.strokeStyle = dark; g.lineWidth = 1.2; g.stroke();
    // 머리 + 볏 + 긴 부리
    g.fillStyle = o.color; g.beginPath(); g.ellipse(-16, -6, 10, 7, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#e57373'; g.beginPath(); g.moveTo(-12, -10); g.lineTo(6, -24); g.lineTo(-6, -6); g.fill();
    g.fillStyle = '#ffcc80'; g.beginPath(); g.moveTo(-22, -8); g.lineTo(-44, -3); g.lineTo(-22, -1); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(-17, -8, 3.5, 0, Math.PI * 2); g.fill();
    if (o.flee) {
      g.strokeStyle = '#111'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(-19, -10); g.lineTo(-15, -6); g.moveTo(-15, -10); g.lineTo(-19, -6); g.stroke();
    } else {
      g.fillStyle = '#111'; g.beginPath(); g.arc(-18, -8, 1.8, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#222'; g.lineWidth = 2; g.beginPath(); g.moveTo(-22, -13); g.lineTo(-13, -11); g.stroke();
    }
    // 화난 익룡: 입에서 불꽃
    if (o.fire && !o.flee) {
      const f = 8 + Math.abs(Math.sin(time * 25)) * 8;
      g.fillStyle = '#ff7043'; g.beginPath(); g.moveTo(-42, -6); g.lineTo(-42 - f, -3); g.lineTo(-42, 0); g.fill();
      g.fillStyle = '#ffeb3b'; g.beginPath(); g.moveTo(-42, -4.5); g.lineTo(-42 - f * 0.6, -3); g.lineTo(-42, -1.5); g.fill();
    }
    if (o.flee) drawDefeatOverlay(g, o);
    g.restore();
  }

  function drawFireball(o) {
    const g = ctx;
    g.save(); g.translate(o.x, o.y);
    const gr = g.createRadialGradient(0, 0, 2, 0, 0, 20);
    gr.addColorStop(0, '#fff59d'); gr.addColorStop(0.4, '#ffb300'); gr.addColorStop(1, 'rgba(255,87,34,0)');
    g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 20, 0, Math.PI * 2); g.fill();
    g.fillStyle = 'rgba(255,87,34,0.6)';
    g.beginPath(); g.moveTo(6, -10); g.quadraticCurveTo(30 + Math.sin(time * 30) * 4, 0, 6, 10); g.fill();
    g.restore();
    if (Math.random() < 0.5) particles.push({ x: o.x + 10, y: o.y + rand(-6, 6), vx: 80, vy: rand(-30, 30), life: 0.3, max: 0.3, color: pick(['#ff9800', '#ffeb3b']), size: rand(2, 4), grav: 0 });
  }

  function drawCoin(o) {
    const g = ctx, s = Math.abs(Math.cos(o.phase * 4)), rx = Math.max(3, 15 * s);
    g.save(); g.translate(o.x, o.y);
    g.fillStyle = '#c98a00';
    g.beginPath(); g.ellipse(1.5, 1.5, rx, 15, 0, 0, Math.PI * 2); g.fill();
    const grd = g.createRadialGradient(-4, -5, 2, 0, 0, 16);
    grd.addColorStop(0, '#fff6b0'); grd.addColorStop(0.5, '#ffd43b'); grd.addColorStop(1, '#f5a700');
    g.fillStyle = grd; g.beginPath(); g.ellipse(0, 0, rx, 15, 0, 0, Math.PI * 2); g.fill();
    if (s > 0.45) {
      g.strokeStyle = '#e09400'; g.lineWidth = 1.5;
      g.beginPath(); g.ellipse(0, 0, rx * 0.72, 10.8, 0, 0, Math.PI * 2); g.stroke();
      g.fillStyle = '#e09400'; star(g, 0, 0, 6.5 * s, 3 * s, 5); g.fill();
    }
    g.restore();
  }
  function star(g, x, y, R, r, n) {
    g.beginPath();
    for (let i = 0; i < n * 2; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / n, rad = i % 2 ? r : R;
      g.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad);
    }
    g.closePath();
  }

  function drawBox(o) {
    const g = ctx;
    g.save(); g.translate(o.x, o.y); g.rotate(Math.sin(o.phase * 3) * 0.08);
    g.fillStyle = `rgba(255, 230, 120, ${0.25 + 0.15 * Math.sin(o.phase * 6)})`;
    g.beginPath(); g.arc(0, 0, 30, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#7c4dff'; rr(g, -18, -16, 36, 34, 6); g.fill();
    g.fillStyle = '#9e7bff'; rr(g, -21, -22, 42, 10, 4); g.fill();
    g.fillStyle = '#ffd43b'; g.fillRect(-4, -22, 8, 40);
    g.beginPath(); g.ellipse(-7, -25, 7, 4, -0.4, 0, Math.PI * 2); g.ellipse(7, -25, 7, 4, 0.4, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#fff'; g.font = `24px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.strokeStyle = '#4a2a9e'; g.lineWidth = 4; g.strokeText('?', -0.5, 3); g.fillText('?', -0.5, 3);
    g.restore();
  }

  // 🎁 선물박스: 빨간 상자 + 초록 리본 (랜덤박스와 다르게)
  function drawGift(o) {
    const g = ctx, glow = 0.35 + 0.2 * Math.sin(o.phase * 6);
    g.save(); g.translate(o.x, o.y); g.rotate(Math.sin(o.phase * 3) * 0.1);
    const gr = g.createRadialGradient(0, 0, 6, 0, 0, 40);
    gr.addColorStop(0, `rgba(255,255,255,${glow})`); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 40, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#e53935'; rr(g, -18, -12, 36, 30, 5); g.fill();
    g.fillStyle = '#ff5252'; rr(g, -21, -19, 42, 10, 4); g.fill();
    g.fillStyle = '#2e7d32'; g.fillRect(-4, -19, 8, 37); g.fillRect(-18, 0, 36, 6);
    g.fillStyle = '#43a047';
    g.beginPath(); g.ellipse(-8, -23, 9, 5, -0.5, 0, Math.PI * 2); g.ellipse(8, -23, 9, 5, 0.5, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#2e7d32'; g.beginPath(); g.arc(0, -21, 3.5, 0, Math.PI * 2); g.fill();
    for (let i = 0; i < 3; i++) {
      const a = o.phase * 2 + i * 2.1, x = Math.cos(a) * 30, y = Math.sin(a) * 24;
      g.fillStyle = '#fff59d'; star(g, x, y, 4, 1.6, 4); g.fill();
    }
    g.restore();
  }

  // ⭐ 별: 반짝이며 크게 출렁이는 별
  function drawStar(o) {
    const g = ctx;
    g.save(); g.translate(o.x, o.y);
    const gr = g.createRadialGradient(0, 0, 4, 0, 0, 46);
    gr.addColorStop(0, 'rgba(255,245,160,0.8)'); gr.addColorStop(1, 'rgba(255,245,160,0)');
    g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 46, 0, Math.PI * 2); g.fill();
    g.rotate(Math.sin(o.phase * 2) * 0.3);
    const sg = g.createLinearGradient(0, -22, 0, 22); sg.addColorStop(0, '#fff59d'); sg.addColorStop(1, '#ffa000');
    g.fillStyle = sg; star(g, 0, 0, 24, 11, 5); g.fill();
    g.strokeStyle = '#e65100'; g.lineWidth = 2; g.stroke();
    g.fillStyle = '#5d4037'; g.beginPath(); g.arc(-5, -1, 2.5, 0, Math.PI * 2); g.arc(5, -1, 2.5, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#5d4037'; g.lineWidth = 1.5; g.beginPath(); g.arc(0, 3, 4, 0.2, Math.PI - 0.2); g.stroke();
    g.restore();
    if (Math.random() < 0.5) particles.push({ x: o.x + rand(-20, 20), y: o.y + rand(-20, 20), vx: rand(-40, 40), vy: rand(-40, 40), life: 0.4, max: 0.4, color: pick(['#fff59d', '#ffffff', '#ffd54f']), size: rand(1.5, 3), grav: 0 });
  }

  // ----- 특수 기능 그림 -----
  function drawProj(p) {
    const g = ctx;
    g.save(); g.translate(p.x, p.y);
    const ang = Math.atan2(p.vy, p.vx);
    switch (p.look) {
      case 'missile':
        g.rotate(ang); g.fillStyle = '#eceff1'; rr(g, -10, -4, 18, 8, 4); g.fill();
        g.fillStyle = '#e53935'; g.beginPath(); g.moveTo(8, -4); g.lineTo(14, 0); g.lineTo(8, 4); g.fill();
        g.fillStyle = '#ff9800'; g.beginPath(); g.moveTo(-10, -3); g.lineTo(-18 - Math.random() * 6, 0); g.lineTo(-10, 3); g.fill(); break;
      case 'sting': g.rotate(ang); g.fillStyle = '#3e2723'; g.beginPath(); g.moveTo(-8, -3); g.lineTo(10, 0); g.lineTo(-8, 3); g.fill(); break;
      case 'bullet': g.fillStyle = '#ffd54f'; g.beginPath(); g.ellipse(0, 0, 8, 4, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(3, -1, 1.5, 0, Math.PI * 2); g.fill(); break;
      case 'bubble':
        g.fillStyle = 'rgba(150,220,255,0.35)'; g.strokeStyle = 'rgba(200,240,255,0.95)'; g.lineWidth = 2;
        g.beginPath(); g.arc(0, 0, p.r, 0, Math.PI * 2); g.fill(); g.stroke();
        g.fillStyle = 'rgba(255,255,255,0.8)'; g.beginPath(); g.arc(-4, -5, 3, 0, Math.PI * 2); g.fill(); break;
      case 'bigseed':
        g.rotate(p.spin * 0.3); g.fillStyle = '#c8a165'; g.beginPath(); g.ellipse(0, 0, 22, 14, 0, 0, Math.PI * 2); g.fill();
        g.strokeStyle = '#8d6e3f'; g.lineWidth = 2; g.stroke();
        g.strokeStyle = 'rgba(140,100,50,0.6)'; for (let k = -12; k <= 12; k += 6) { g.beginPath(); g.moveTo(k, -10); g.lineTo(k + 3, 10); g.stroke(); } break;
      case 'spike':
        g.rotate(ang); g.fillStyle = '#9ccc65'; g.beginPath(); g.moveTo(-8, -4); g.lineTo(12, 0); g.lineTo(-8, 4); g.fill();
        g.strokeStyle = '#558b2f'; g.lineWidth = 1; g.stroke(); break;
      case 'seed': g.rotate(ang); g.fillStyle = '#fff176'; g.beginPath(); g.ellipse(0, 0, 6, 3.5, 0, 0, Math.PI * 2); g.fill(); g.strokeStyle = '#c0a000'; g.stroke(); break;
      case 'wave': {
        const h = 60;
        g.fillStyle = 'rgba(41,182,246,0.55)';
        g.beginPath(); g.moveTo(-30, h); g.quadraticCurveTo(-10, -h, 26, -h * 0.6); g.quadraticCurveTo(4, -h * 0.3, 10, h); g.closePath(); g.fill();
        g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 4;
        g.beginPath(); g.moveTo(-14, -h * 0.4); g.quadraticCurveTo(10, -h, 26, -h * 0.6); g.stroke();
        if (Math.random() < 0.6) particles.push({ x: p.x + rand(-20, 20), y: p.y + rand(-50, 50), vx: -40, vy: rand(-40, 0), life: 0.4, max: 0.4, color: pick(['#ffffff', '#b3e5fc']), size: rand(2, 5), grav: 200 });
        break;
      }
      case 'melon':
        g.rotate(p.spin * 0.5); g.fillStyle = '#43a047'; g.beginPath(); g.arc(0, 0, 15, 0, Math.PI * 2); g.fill();
        g.strokeStyle = '#1b5e20'; g.lineWidth = 3; for (const k of [-8, 0, 8]) { g.beginPath(); g.moveTo(k, -14); g.quadraticCurveTo(k + 4, 0, k, 14); g.stroke(); } break;
      case 'banana':
        g.rotate(p.spin); g.fillStyle = '#fdd835'; g.beginPath(); g.moveTo(-16, -4); g.quadraticCurveTo(0, 16, 16, -4); g.quadraticCurveTo(0, 6, -16, -4); g.fill();
        g.strokeStyle = '#a89200'; g.lineWidth = 1.5; g.stroke(); break;
      case 'bamboo':
        g.rotate(ang); g.fillStyle = '#7cb342'; g.fillRect(-26, -4, 46, 8);
        g.fillStyle = '#558b2f'; for (const k of [-14, 0, 12]) g.fillRect(k, -5, 3, 10);
        g.fillStyle = '#aed581'; g.beginPath(); g.moveTo(20, -4); g.lineTo(30, 0); g.lineTo(20, 4); g.fill(); break;
      case 'carrot':
        g.rotate(ang); g.fillStyle = '#ff7043'; g.beginPath(); g.moveTo(-8, -5); g.lineTo(12, 0); g.lineTo(-8, 5); g.fill();
        g.fillStyle = '#43a047'; g.beginPath(); g.moveTo(-8, 0); g.lineTo(-16, -6); g.lineTo(-13, 0); g.lineTo(-16, 6); g.fill(); break;
      case 'flame': {
        g.rotate(ang);
        const gr = g.createRadialGradient(4, 0, 2, 0, 0, 20); gr.addColorStop(0, '#fffde7'); gr.addColorStop(0.35, '#ffca28'); gr.addColorStop(1, 'rgba(255,87,34,0)');
        g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 20, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#ff5722'; g.beginPath(); g.moveTo(10, 0); g.quadraticCurveTo(-6, -11, -26 - Math.random() * 8, 0); g.quadraticCurveTo(-6, 11, 10, 0); g.fill();
        g.fillStyle = '#ffeb3b'; g.beginPath(); g.moveTo(8, 0); g.quadraticCurveTo(-2, -5, -12, 0); g.quadraticCurveTo(-2, 5, 8, 0); g.fill();
        break;
      }
      default: g.fillStyle = '#ff9800'; g.beginPath(); g.arc(0, 0, p.r, 0, Math.PI * 2); g.fill();
    }
    g.restore();
  }

  function drawShield(x, y) {
    if (fx.shield <= 0) return;
    if (fx.shield < 1 && Math.floor(time * 10) % 2) return;
    const g = ctx;
    g.save(); g.translate(x, y);
    switch (fx.shieldLook) {
      case 'clover': {
        g.fillStyle = 'rgba(102,187,106,0.18)'; g.strokeStyle = 'rgba(46,125,50,0.7)'; g.lineWidth = 3;
        g.beginPath(); g.arc(0, 0, 46, 0, Math.PI * 2); g.fill(); g.stroke();
        g.rotate(time * 1.5);
        for (let i = 0; i < 4; i++) {
          g.save(); g.rotate((i * Math.PI) / 2); g.translate(0, -40);
          g.fillStyle = '#43a047';
          g.beginPath(); g.arc(-5, 0, 7, 0, Math.PI * 2); g.arc(5, 0, 7, 0, Math.PI * 2); g.moveTo(-11, 2); g.lineTo(0, 12); g.lineTo(11, 2); g.fill();
          g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.arc(-5, -2, 2.5, 0, Math.PI * 2); g.fill();
          g.restore();
        }
        break;
      }
      case 'crystal':
        g.rotate(time);
        g.fillStyle = 'rgba(128,222,234,0.22)'; g.strokeStyle = 'rgba(0,172,193,0.85)'; g.lineWidth = 3;
        g.beginPath(); for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; g.lineTo(Math.cos(a) * 46, Math.sin(a) * 46); } g.closePath(); g.fill(); g.stroke();
        break;
      case 'shell':
        g.fillStyle = 'rgba(124,179,66,0.3)'; g.strokeStyle = 'rgba(85,139,47,0.9)'; g.lineWidth = 4;
        g.beginPath(); g.ellipse(0, 4, 48, 40, 0, 0, Math.PI * 2); g.fill(); g.stroke();
        g.strokeStyle = 'rgba(85,139,47,0.5)'; g.lineWidth = 2;
        for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; g.beginPath(); g.moveTo(0, 4); g.lineTo(Math.cos(a) * 46, 4 + Math.sin(a) * 38); g.stroke(); }
        break;
      default:
        g.fillStyle = 'rgba(120,200,255,0.22)'; g.strokeStyle = 'rgba(180,230,255,0.95)'; g.lineWidth = 3;
        g.beginPath(); g.arc(0, 0, 44, 0, Math.PI * 2); g.fill(); g.stroke();
        g.fillStyle = 'rgba(255,255,255,0.6)'; g.beginPath(); g.ellipse(-18, -22, 9, 5, -0.6, 0, Math.PI * 2); g.fill();
    }
    g.restore();
  }

  // 당한 새가 달라 보이게 (얼음, 거품, 먹물 …)
  function fleeTransform(g, o) {
    switch (o.style) {
      case 'wind': case 'wash': g.rotate(o.fleeT * 12); break;
      case 'zap': g.rotate(o.fleeT * 7); break;
      case 'warp': g.rotate(o.fleeT * 12); g.scale(o.scale, o.scale); break;
      case 'frozen': g.rotate(0.25); break;
      case 'sleep': g.rotate(0.35); break;
      case 'bubble': case 'abduct': g.rotate(Math.sin(o.fleeT * 5) * 0.3); break;
      default: g.rotate(-0.5);
    }
  }
  function drawDefeatOverlay(g, o) {
    const t = o.fleeT || 0;
    switch (o.style) {
      case 'burn':
        g.globalAlpha = 0.6; g.fillStyle = '#2b2b2b'; g.beginPath(); g.ellipse(0, 0, 21, 15, 0, 0, Math.PI * 2); g.fill(); g.globalAlpha = 1;
        g.fillStyle = '#ff7043'; g.beginPath(); g.moveTo(-4, -14); g.quadraticCurveTo(0, -30 - Math.sin(t * 30) * 4, 4, -14); g.fill();
        if (Math.random() < 0.4) particles.push({ x: o.x + rand(-10, 10), y: o.y - 10, vx: rand(-20, 20), vy: -60, life: 0.6, max: 0.6, color: '#757575', size: 5, grav: 0, grow: 10, kind: 'puff' });
        break;
      case 'frozen':
        g.fillStyle = 'rgba(179,229,252,0.6)'; g.strokeStyle = '#ffffff'; g.lineWidth = 2;
        rr(g, -34, -24, 66, 46, 8); g.fill(); g.stroke();
        g.strokeStyle = 'rgba(255,255,255,0.9)'; g.beginPath(); g.moveTo(-28, -16); g.lineTo(-16, -20); g.moveTo(-28, -8); g.lineTo(-22, -10); g.stroke();
        break;
      case 'sleep':
        g.fillStyle = '#ad1457'; g.font = `${14 + (t * 6) % 6}px ${FONT}`; g.textAlign = 'center';
        g.fillText('Z', 14, -22 - (t * 20) % 14); g.font = `11px ${FONT}`; g.fillText('z', 24, -32 - (t * 20) % 10);
        break;
      case 'bubble':
        g.fillStyle = 'rgba(178,235,242,0.3)'; g.strokeStyle = 'rgba(224,247,250,0.95)'; g.lineWidth = 2.5;
        g.beginPath(); g.arc(0, 0, 34, 0, Math.PI * 2); g.fill(); g.stroke();
        g.fillStyle = 'rgba(255,255,255,0.8)'; g.beginPath(); g.ellipse(-14, -18, 7, 4, -0.6, 0, Math.PI * 2); g.fill();
        break;
      case 'inked':
        g.fillStyle = 'rgba(49,27,146,0.85)';
        for (const [x, y, r] of [[-8, -4, 7], [6, 3, 6], [-2, 8, 5], [10, -6, 4]]) { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); }
        break;
      case 'juice':
        g.globalAlpha = 0.45; g.fillStyle = '#ff9800'; g.beginPath(); g.ellipse(0, 0, 21, 15, 0, 0, Math.PI * 2); g.fill(); g.globalAlpha = 1;
        g.fillStyle = '#ffa726';
        for (const x of [-10, 0, 9]) { g.beginPath(); g.moveTo(x - 3, 12); g.quadraticCurveTo(x, 24 + (t * 30) % 8, x + 3, 12); g.fill(); }
        break;
      case 'zap':
        g.strokeStyle = `rgba(255,241,118,${0.6 + 0.4 * Math.sin(t * 40)})`; g.lineWidth = 3;
        g.beginPath(); g.ellipse(0, 0, 24, 18, 0, 0, Math.PI * 2); g.stroke();
        g.strokeStyle = '#fff59d'; g.lineWidth = 2;
        g.beginPath(); g.moveTo(-18, -20); g.lineTo(-10, -12); g.lineTo(-16, -10); g.lineTo(-6, -2); g.stroke();
        break;
      case 'smoke':
        g.fillStyle = 'rgba(117,117,117,0.7)';
        for (const [x, y, r] of [[-26, -10, 8], [-32, -2, 6], [-22, 2, 6]]) { g.beginPath(); g.arc(x, y, r + Math.sin(t * 6) * 1.5, 0, Math.PI * 2); g.fill(); }
        break;
      case 'wash':
        if (Math.random() < 0.5) particles.push({ x: o.x + rand(-12, 12), y: o.y + rand(-8, 8), vx: rand(-60, 60), vy: rand(-80, 0), life: 0.4, max: 0.4, color: pick(['#4fc3f7', '#ffffff']), size: rand(2, 4), grav: 300, kind: 'drop' });
        break;
      case 'abduct': {
        const gr = g.createLinearGradient(0, -60, 0, 30);
        gr.addColorStop(0, 'rgba(105,240,174,0)'); gr.addColorStop(1, 'rgba(105,240,174,0.45)');
        g.fillStyle = gr; g.beginPath(); g.moveTo(-10, -70); g.lineTo(10, -70); g.lineTo(30, 26); g.lineTo(-30, 26); g.fill();
        break;
      }
      case 'sparkle':
        for (let i = 0; i < 5; i++) {
          const a = t * 6 + i * 1.26;
          g.fillStyle = ['#ff5252', '#ffeb3b', '#69f0ae', '#40c4ff', '#e040fb'][i];
          g.beginPath(); g.arc(Math.cos(a) * 26, Math.sin(a) * 20, 3, 0, Math.PI * 2); g.fill();
        }
        break;
      case 'warp': break;
      default:
        for (let i = 0; i < 3; i++) {
          const a = t * 8 + i * 2.1;
          g.fillStyle = '#ffd54f'; star(g, -10 + Math.cos(a) * 14, -18 + Math.sin(a) * 5, 4, 1.8, 5); g.fill();
        }
    }
  }

  // 입자 그리기 (종류마다 모양이 달라요)
  function drawParticle(p) {
    const g = ctx, a = Math.max(0, Math.min(1, p.life / p.max));
    g.globalAlpha = a; g.fillStyle = p.color; g.strokeStyle = p.color;
    if (p.rock) {
      g.beginPath(); g.moveTo(p.x - p.size, p.y); g.lineTo(p.x - p.size * 0.3, p.y - p.size); g.lineTo(p.x + p.size, p.y - p.size * 0.4);
      g.lineTo(p.x + p.size * 0.6, p.y + p.size); g.closePath(); g.fill(); return;
    }
    switch (p.kind) {
      case 'drop': {
        const ang = Math.atan2(p.vy, p.vx);
        g.save(); g.translate(p.x, p.y); g.rotate(ang);
        g.beginPath(); g.moveTo(p.size * 1.6, 0); g.quadraticCurveTo(0, -p.size, -p.size, 0); g.quadraticCurveTo(0, p.size, p.size * 1.6, 0); g.fill();
        g.fillStyle = 'rgba(255,255,255,0.6)'; g.beginPath(); g.arc(-p.size * 0.2, -p.size * 0.3, p.size * 0.25, 0, Math.PI * 2); g.fill();
        g.restore(); break;
      }
      case 'puff': g.globalAlpha = a * 0.55; g.beginPath(); g.arc(p.x, p.y, p.size, 0, Math.PI * 2); g.fill(); break;
      case 'arc':
        g.lineWidth = 3; g.lineCap = 'round';
        g.beginPath(); g.arc(p.x, p.y, p.size, p.rot, p.rot + 3.6); g.stroke(); g.lineCap = 'butt'; break;
      case 'spark':
        g.save(); g.translate(p.x, p.y); g.rotate(p.rot); star(g, 0, 0, p.size, p.size * 0.35, 4); g.fill(); g.restore(); break;
      case 'z': g.font = `${p.size}px ${FONT}`; g.textAlign = 'center'; g.fillText('Z', p.x, p.y); break;
      case 'flake':
        g.save(); g.translate(p.x, p.y); g.rotate(p.rot); g.lineWidth = 1.8;
        for (let i = 0; i < 3; i++) { g.rotate(Math.PI / 3); g.beginPath(); g.moveTo(-p.size, 0); g.lineTo(p.size, 0); g.stroke(); }
        g.restore(); break;
      case 'blob':
        g.beginPath(); g.arc(p.x, p.y, p.size, 0, Math.PI * 2); g.arc(p.x + p.size * 0.6, p.y + p.size * 0.4, p.size * 0.6, 0, Math.PI * 2);
        g.arc(p.x - p.size * 0.5, p.y + p.size * 0.5, p.size * 0.5, 0, Math.PI * 2); g.fill(); break;
      case 'flame': {
        const ang = Math.atan2(p.vy, p.vx);
        g.save(); g.translate(p.x, p.y); g.rotate(ang + Math.PI);
        g.beginPath(); g.moveTo(p.size * 2, 0); g.quadraticCurveTo(0, -p.size, -p.size * 0.6, 0); g.quadraticCurveTo(0, p.size, p.size * 2, 0); g.fill();
        g.restore(); break;
      }
      case 'heart': heart(g, p.x, p.y, p.size / 8, true); break;
      case 'line': g.lineWidth = 2; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x + p.size, p.y); g.stroke(); break;
      default: g.beginPath(); g.arc(p.x, p.y, p.size, 0, Math.PI * 2); g.fill();
    }
  }

  function drawBolt(b) {
    const g = ctx, a = Math.min(1, b.t / b.max * 2);
    const pts = [[b.x1, b.y1]], seg = b.big ? 9 : 6, jit = b.big ? 26 : 12;
    for (let i = 1; i < seg; i++) { const k = i / seg; pts.push([b.x1 + (b.x2 - b.x1) * k + rand(-jit, jit), b.y1 + (b.y2 - b.y1) * k + rand(-jit * 0.5, jit * 0.5)]); }
    pts.push([b.x2, b.y2]);
    const path = () => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); };
    g.save(); g.globalAlpha = a; g.lineJoin = 'round';
    if (b.big) {
      g.strokeStyle = 'rgba(124,77,255,0.45)'; g.lineWidth = 26; path(); g.stroke();
      g.strokeStyle = '#80d8ff'; g.lineWidth = 13; path(); g.stroke();
      g.strokeStyle = '#ffffff'; g.lineWidth = 5; path(); g.stroke();
      g.strokeStyle = '#b3e5fc'; g.lineWidth = 3;
      for (let i = 2; i < pts.length - 1; i += 2) {
        const [x, y] = pts[i]; g.beginPath(); g.moveTo(x, y); g.lineTo(x + rand(-50, 50), y + rand(10, 50)); g.lineTo(x + rand(-70, 70), y + rand(40, 80)); g.stroke();
      }
      g.fillStyle = 'rgba(255,255,255,0.8)'; g.beginPath(); g.arc(b.x2, b.y2, 22, 0, Math.PI * 2); g.fill();
    } else {
      g.strokeStyle = '#fff176'; g.lineWidth = 4; g.shadowColor = '#ffeb3b'; g.shadowBlur = 12; path(); g.stroke();
    }
    g.restore();
  }

  function drawAbilityFx() {
    const g = ctx, dx0 = CONFIG.droneX, y = drone.y;
    if (fx.beam) {
      const a = Math.min(1, fx.beam.t * 4);
      g.save(); g.globalAlpha = a;
      if (fx.beam.look === 'rainbow') {
        const h = 22 + Math.sin(time * 40) * 3;
        ['#ff5252', '#ffa726', '#ffee58', '#66bb6a', '#42a5f5', '#ab47bc'].forEach((c, i) => { g.fillStyle = c; g.fillRect(dx0 + 30, y - h + i * (h * 2 / 6), W, h * 2 / 6 + 1); });
        for (let i = 0; i < 6; i++) { g.fillStyle = '#fff'; star(g, dx0 + 60 + ((time * 500 + i * 140) % (W - 60)), y + rand(-h, h), 6, 2, 4); g.fill(); }
      } else if (fx.beam.look === 'ufo') {
        // 넓게 퍼지는 초록 견인 광선 + 동그란 고리
        const gr = g.createLinearGradient(dx0 + 30, 0, W, 0); gr.addColorStop(0, 'rgba(105,240,174,0.75)'); gr.addColorStop(1, 'rgba(105,240,174,0.15)');
        g.fillStyle = gr; g.beginPath(); g.moveTo(dx0 + 30, y - 14); g.lineTo(W, y - 14 - (W - dx0) * 0.08); g.lineTo(W, y + 14 + (W - dx0) * 0.08); g.lineTo(dx0 + 30, y + 14); g.fill();
        g.strokeStyle = 'rgba(200,255,220,0.9)'; g.lineWidth = 3;
        for (let i = 0; i < 6; i++) { const x = dx0 + 40 + ((time * 400 + i * 130) % (W - dx0)); const r = 14 + (x - dx0) * 0.08; g.beginPath(); g.ellipse(x, y, 6, r, 0, 0, Math.PI * 2); g.stroke(); }
      } else {
        // 로봇 레이저: 가늘고 날카로운 빨간 광선
        const h = 6 + Math.sin(time * 60) * 2;
        g.fillStyle = 'rgba(255,23,68,0.35)'; g.fillRect(dx0 + 30, y - h * 2.5, W, h * 5);
        g.fillStyle = '#ff1744'; g.fillRect(dx0 + 30, y - h, W, h * 2);
        g.fillStyle = '#ffffff'; g.fillRect(dx0 + 30, y - 1.5, W, 3);
        g.strokeStyle = 'rgba(255,82,82,0.5)'; g.lineWidth = 1;
        for (let x = dx0 + 40; x < W; x += 24) { g.beginPath(); g.moveTo(x, y - h * 3); g.lineTo(x + 8, y + h * 3); g.stroke(); }
      }
      g.restore();
    }
    if (fx.cone && fx.cone.look === 'juice') {
      // 오렌지 주스: 출렁이는 물줄기
      const len = fx.cone.len, k = Math.min(1, fx.cone.t * 3);
      g.save(); g.globalAlpha = k; g.lineCap = 'round';
      const path = (off) => { g.beginPath(); for (let x = 0; x <= len; x += 10) { const yy = y + 4 + Math.sin(x / 26 - time * 18) * (4 + x * 0.04) + x * x * 0.0006 + off; if (x) g.lineTo(dx0 + 30 + x, yy); else g.moveTo(dx0 + 30, yy); } };
      g.strokeStyle = '#fb8c00'; g.lineWidth = 16; path(0); g.stroke();
      g.strokeStyle = '#ffb74d'; g.lineWidth = 9; path(0); g.stroke();
      g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 3; path(-4); g.stroke();
      g.fillStyle = '#ffffff'; g.beginPath(); g.arc(dx0 + 30 + len, y + 4 + len * len * 0.0006, 10, 0, Math.PI * 2); g.fill();
      g.restore();
    }
    if (fx.cone && fx.cone.look === 'ice') {
      g.save(); g.globalAlpha = 0.25; g.fillStyle = '#b3e5fc';
      g.beginPath(); g.moveTo(dx0 + 24, y - 16); g.lineTo(dx0 + 24 + fx.cone.len, y - 30 - fx.cone.len * 0.3); g.lineTo(dx0 + 24 + fx.cone.len, y + 30 + fx.cone.len * 0.3); g.lineTo(dx0 + 24, y + 16); g.fill();
      g.restore();
    }
    if (fx.cone && fx.cone.look === 'wind') {
      g.save(); g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 4; g.translate(dx0 + 110, y); g.rotate(time * 14);
      g.beginPath(); for (let i = 0; i < 40; i++) { const r = i * 1.3, a = i * 0.45; if (i) g.lineTo(Math.cos(a) * r, Math.sin(a) * r); else g.moveTo(0, 0); } g.stroke();
      g.restore();
    }
    if (fx.swipe) {
      const k = 1 - fx.swipe.t / fx.swipe.max, a0 = k * Math.PI * 4;
      g.save(); g.translate(dx0, y); g.globalAlpha = 0.85;
      g.strokeStyle = '#ff9800'; g.lineWidth = 16; g.lineCap = 'round';
      g.beginPath(); g.arc(0, 0, fx.swipe.r - 20, a0, a0 + 2.2); g.stroke();
      g.strokeStyle = '#222'; g.lineWidth = 16; g.setLineDash([6, 14]);
      g.beginPath(); g.arc(0, 0, fx.swipe.r - 20, a0, a0 + 2.2); g.stroke();
      g.setLineDash([]); g.lineCap = 'butt';
      g.restore();
    }
    if (fx.ring) {
      // 냐옹 파동: 분홍 고리 + 발자국
      const r = fx.ring.R * Math.min(1, fx.ring.t / fx.ring.max);
      g.save(); g.globalAlpha = 1 - fx.ring.t / fx.ring.max;
      g.strokeStyle = '#ff80ab'; g.lineWidth = 6; g.beginPath(); g.arc(dx0, y, r, 0, Math.PI * 2); g.stroke();
      g.fillStyle = '#f06292';
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2, px = dx0 + Math.cos(a) * r, py = y + Math.sin(a) * r;
        g.beginPath(); g.ellipse(px, py, 5, 4, 0, 0, Math.PI * 2); g.fill();
        for (let k = -1; k <= 1; k++) { g.beginPath(); g.arc(px + k * 4, py - 6, 2, 0, Math.PI * 2); g.fill(); }
      }
      g.restore();
    }
    for (const b of bolts) drawBolt(b);
    for (const b of fx.booms) {
      g.save(); g.globalAlpha = b.t / 0.4; g.strokeStyle = '#e53935'; g.lineWidth = 6;
      g.beginPath(); g.arc(b.x, b.y, b.r * (1 - b.t / 0.4), 0, Math.PI * 2); g.stroke(); g.restore();
    }
    if (fx.magnet > 0) {
      // 말굽자석 + 끌려오는 코인 선
      g.save(); g.translate(dx0, y - 48);
      g.strokeStyle = '#e53935'; g.lineWidth = 7; g.beginPath(); g.arc(0, 0, 11, Math.PI, 0, true); g.stroke();
      g.fillStyle = '#eceff1'; g.fillRect(-14.5, -1, 7, 7); g.fillRect(7.5, -1, 7, 7);
      g.restore();
      g.save(); g.strokeStyle = 'rgba(224,64,251,0.5)'; g.lineWidth = 1.5; g.setLineDash([4, 6]);
      for (const o of objs) if (o.magnet && o.x < W) { g.beginPath(); g.moveTo(dx0, y - 40); g.lineTo(o.x, o.y); g.stroke(); }
      g.restore();
    }
    if (fx.dash > 0) {
      const gr = g.createRadialGradient(dx0, y, 10, dx0, y, 64); gr.addColorStop(0, 'rgba(128,216,255,0.6)'); gr.addColorStop(1, 'rgba(64,196,255,0)');
      g.fillStyle = gr; g.beginPath(); g.ellipse(dx0 - 10, y, 80, 46, 0, 0, Math.PI * 2); g.fill();
    }
    if (fx.double > 0) {
      g.save(); g.font = `20px ${FONT}`; g.textAlign = 'center'; g.fillStyle = '#ffb300'; g.strokeStyle = '#fff'; g.lineWidth = 4;
      const a = time * 3; g.strokeText('x2', dx0 + Math.cos(a) * 44, y + Math.sin(a) * 30); g.fillText('x2', dx0 + Math.cos(a) * 44, y + Math.sin(a) * 30);
      g.restore();
    }
  }

  // 화면 전체 효과 (느리게, 워프, 무지개)
  function drawScreenFx() {
    const g = ctx;
    if (fx.slow > 0) {
      g.save(); g.fillStyle = 'rgba(120,160,255,0.12)'; g.fillRect(0, 0, W, H);
      g.translate(W / 2, 110); g.globalAlpha = 0.35;
      g.fillStyle = '#e3f2fd'; g.beginPath(); g.arc(0, 0, 40, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#1565c0'; g.lineWidth = 4; g.stroke();
      g.lineWidth = 3; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(time) * 28, Math.sin(time) * 28); g.moveTo(0, 0); g.lineTo(0, -20); g.stroke();
      g.restore();
    }
    if (fx.warp > 0) {
      g.save(); g.translate(W / 2, H / 2); g.globalAlpha = Math.min(1, fx.warp * 1.5); g.rotate(time * 6);
      for (let i = 0; i < 5; i++) {
        g.strokeStyle = ['#7c4dff', '#b388ff', '#536dfe', '#e040fb', '#ffffff'][i]; g.lineWidth = 6;
        g.beginPath(); for (let k = 0; k < 60; k++) { const r = k * 6, a = k * 0.25 + i * 1.25; if (k) g.lineTo(Math.cos(a) * r, Math.sin(a) * r); else g.moveTo(0, 0); } g.stroke();
      }
      g.restore();
    }
    if (fx.rainbow > 0) {
      g.save(); g.globalAlpha = Math.min(0.7, fx.rainbow);
      ['#ff5252', '#ffa726', '#ffee58', '#66bb6a', '#42a5f5', '#ab47bc'].forEach((c, i) => {
        g.strokeStyle = c; g.lineWidth = 14; g.beginPath(); g.arc(W / 2, H + 60, 520 - i * 14, Math.PI, 0); g.stroke();
      });
      g.restore();
    }
  }

  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    const c = (v) => Math.max(0, Math.min(255, v + amt));
    return `rgb(${c(n >> 16)}, ${c((n >> 8) & 255)}, ${c(n & 255)})`;
  }

  function drawLanes() {
    const g = ctx;
    g.save();
    g.strokeStyle = 'rgba(255,255,255,0.22)'; g.lineWidth = 1.5; g.setLineDash([10, 12]);
    for (let i = 1; i < 5; i++) {
      const y = CONFIG.playBottom - i * LANE_H;
      g.beginPath(); g.moveTo(40, y); g.lineTo(W, y); g.stroke();
    }
    g.setLineDash([]);
    g.font = `15px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (let l = 1; l <= 5; l++) {
      const y = laneY(l), active = state === 'playing' && laneOf(drone.y) === l;
      g.fillStyle = active ? 'rgba(255,140,26,0.9)' : 'rgba(30,50,90,0.35)';
      g.beginPath(); g.arc(20, y, 15, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#fff'; g.fillText(`${l}층`, 20, y + 1);
    }
    g.restore();
  }

  function heart(g, x, y, s, filled) {
    g.save(); g.translate(x, y); g.scale(s, s);
    g.beginPath(); g.moveTo(0, 6);
    g.bezierCurveTo(-12, -2, -8, -12, 0, -6); g.bezierCurveTo(8, -12, 12, -2, 0, 6); g.closePath();
    g.fillStyle = filled ? '#ff4d6d' : '#e0d6d6'; g.fill();
    g.strokeStyle = filled ? '#c9184a' : '#b8a9a9'; g.lineWidth = 1.5 / s; g.stroke();
    if (filled) { g.fillStyle = 'rgba(255,255,255,0.6)'; g.beginPath(); g.ellipse(-4, -5, 2, 1.3, -0.6, 0, Math.PI * 2); g.fill(); }
    g.restore();
  }

  function drawHUD() {
    const g = ctx, st = CONFIG.stages[stageIdx];
    g.save();
    g.fillStyle = 'rgba(255,255,255,0.88)'; rr(g, 10, 8, W - 90, 44, 20); g.fill();
    g.textBaseline = 'middle';
    g.font = `${BG.stages[stageIdx].name.length > 4 ? 19 : 22}px ${FONT}`; g.fillStyle = '#ff7b00'; g.textAlign = 'left';
    const name = `${stageIdx + 1}단계 · ${BG.stages[stageIdx].name}`;
    g.fillText(name, 24, 31);
    // 하트 (초록 드론은 4개)
    const mh = maxHearts(), hs = mh > 3 ? 1.05 : 1.25, gap = mh > 3 ? 21 : 26;
    const hx = 24 + g.measureText(name).width + 16;
    for (let i = 0; i < mh; i++) {
      const pulse = i === hearts - 1 && invuln > 0 ? 1 + 0.15 * Math.sin(time * 20) : 1;
      heart(g, hx + i * gap, 30, hs * pulse, i < hearts);
    }
    // 코인 개수
    const cx = Math.max(330, hx + mh * gap + 12);
    drawCoin({ x: cx, y: 30, phase: 0 });
    g.font = `24px ${FONT}`; g.fillStyle = '#5a4632'; g.textAlign = 'left';
    g.fillText(`${Math.min(coins, st.target)} / ${st.target}`, cx + 22, 31);
    // 진행 막대
    const bx = cx + 112, bw = W - 90 - bx - 10, p = Math.min(1, coins / st.target);
    g.fillStyle = '#ffe9b0'; rr(g, bx, 22, bw, 18, 9); g.fill();
    if (p > 0) { g.fillStyle = '#ffb703'; rr(g, bx, 22, Math.max(18, bw * p), 18, 9); g.fill(); }
    g.font = `14px ${FONT}`; g.fillStyle = '#7a5a2a'; g.textAlign = 'center';
    let label = p >= 1 ? '클리어!' : `목표까지 ${st.target - coins}개`;
    if (fx.double > 0) label = `✨ 코인 2배! ${Math.ceil(fx.double)}초`;
    else if (fx.slow > 0) label = `⏳ 느릿느릿 ${Math.ceil(fx.slow)}초`;
    else if (fx.magnet > 0) label = `🧲 자석 ${Math.ceil(fx.magnet)}초`;
    g.fillText(label, bx + bw / 2, 32);
    g.restore();
  }

  // 새 드론 획득 알림
  function drawBanner() {
    if (!banner) return;
    const g = ctx, a = Math.min(1, banner.life * 2, ((banner.max || 2.4) - banner.life) * 4);
    g.save(); g.globalAlpha = Math.max(0, a);
    const bw = 520, bh = 92, x = (W - bw) / 2, y = 70;
    g.fillStyle = banner.kind === 'gold' ? '#fff6d0' : banner.kind === 'star' ? '#fff8d6' : '#fff0f0';
    rr(g, x, y, bw, bh, 22); g.fill();
    g.strokeStyle = banner.kind === 'gold' ? '#d4a017' : banner.kind === 'star' ? '#ffb300' : '#e53935'; g.lineWidth = 5; g.stroke();
    drawSkin(g, banner.skin, x + 70, y + bh / 2 + 4, 0, time * 40, time);
    g.textAlign = 'left'; g.textBaseline = 'middle';
    g.font = `20px ${FONT}`; g.fillStyle = banner.kind === 'star' ? '#e08a00' : '#d32f2f';
    g.fillText(banner.kind === 'gold' ? `💰 누적 코인 ${CONFIG.goldCost}개! 골드 드론 획득!` : banner.kind === 'star' ? '⭐ 특별한 드론 획득!' : '🎁 새 드론 획득!', x + 130, y + 24);
    g.font = `26px ${FONT}`; g.fillStyle = '#4a3a28';
    g.fillText(banner.skin.name, x + 130, y + 52);
    g.font = `15px ${FONT}`; g.fillStyle = '#6a1b9a';
    g.fillText(`${banner.skin.ability.icon} ${banner.skin.ability.name}`, x + 130, y + 76);
    g.restore();
  }

  function drawCenterText(big, small, alpha = 1) {
    const g = ctx;
    g.save(); g.globalAlpha = alpha; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = `60px ${FONT}`; g.lineWidth = 10; g.strokeStyle = '#fff'; g.fillStyle = '#ff7b00';
    g.strokeText(big, W / 2, H / 2 - 30); g.fillText(big, W / 2, H / 2 - 30);
    if (small) {
      g.font = `28px ${FONT}`; g.lineWidth = 7; g.fillStyle = '#3a6ea5';
      g.strokeText(small, W / 2, H / 2 + 30); g.fillText(small, W / 2, H / 2 + 30);
    }
    g.restore();
  }

  function render() {
    ctx.save();
    if (shakeT > 0) ctx.translate(rand(-8, 8) * shakeT, rand(-8, 8) * shakeT);
    if (CONFIG.stages[stageIdx].tour) {
      const [a, b, k] = tourScene();
      BG.draw(ctx, a, scroll, time);
      if (b !== null && k > 0) { ctx.save(); ctx.globalAlpha = k; BG.draw(ctx, b, scroll, time); ctx.restore(); }
    } else BG.draw(ctx, stageIdx, scroll, time);
    if (santa) drawSanta(santa);
    if (rage) { ctx.fillStyle = 'rgba(255,80,0,0.12)'; ctx.fillRect(0, 0, W, H); }
    if (state !== 'title') drawLanes();

    for (const o of objs) {
      if (o.type === 'coin') drawCoin(o);
      else if (o.type === 'box') drawBox(o);
      else if (o.type === 'gift') drawGift(o);
      else if (o.type === 'star') drawStar(o);
      else if (o.type === 'present') drawPresent(o);
    }
    for (const o of objs) if (o.type === 'bird') { drawBird(o); drawDashFx(o); }
    if (jaguar) drawJaguar(jaguar);
    if (alien) drawAlien(alien);
    for (const o of objs) if (o.type === 'fireball') drawFireball(o);

    if (meteor && !meteor.done) {
      ctx.save(); ctx.translate(meteor.x, meteor.y);
      const gr = ctx.createRadialGradient(0, 0, 10, 0, 0, 70); gr.addColorStop(0, 'rgba(255,200,80,0.8)'); gr.addColorStop(1, 'rgba(255,80,0,0)');
      ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(0, 0, 70, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#5d4037'; ctx.beginPath(); ctx.ellipse(0, 0, 36, 30, 0.4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#3e2723'; ctx.beginPath(); ctx.arc(-8, -6, 7, 0, Math.PI * 2); ctx.arc(10, 8, 5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    for (const p of projs) drawProj(p);
    drawAbilityFx();

    if (state === 'crashing' || state === 'over') drawDrone(CONFIG.droneX, drone.y, drone.spin, drone.rot);
    else {
      if (invuln > 0 && Math.floor(time * 12) % 2) ctx.globalAlpha = 0.35;
      drawDrone(CONFIG.droneX, drone.y, drone.angle, drone.rot);
      ctx.globalAlpha = 1;
      if (state === 'playing') drawShield(CONFIG.droneX, drone.y);
    }

    drawScreenFx();
    for (const p of particles) drawParticle(p);
    ctx.globalAlpha = 1;
    for (const t of texts) {
      ctx.save(); ctx.globalAlpha = Math.min(1, t.life * 2);
      ctx.font = `${t.size}px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.lineWidth = 6; ctx.strokeStyle = '#fff'; ctx.strokeText(t.text, t.x, t.y);
      ctx.fillStyle = t.color; ctx.fillText(t.text, t.x, t.y);
      ctx.restore();
    }
    if (flash > 0) { ctx.fillStyle = `rgba(255,255,255,${Math.min(0.9, flash)})`; ctx.fillRect(-20, -20, W + 40, H + 40); }
    ctx.restore();

    if (state !== 'title') drawHUD();
    drawBanner();

    if (state === 'intro') {
      const info = BG.stages[stageIdx];
      const sub = phaseT < 1.6 ? info.desc : '준비… 출발! 🚁';
      drawCenterText(`${stageIdx + 1}단계 · ${info.name}`, sub, Math.min(1, (2.4 - phaseT) * 3));
    }
    if (state === 'playing' && camping) {
      ctx.save(); ctx.font = `16px ${FONT}`; ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(60,60,90,0.75)';
      ctx.fillText('맨 위에만 있으면 코인이 안 나와요!', W / 2, CONFIG.playTop + 12); ctx.restore();
    }
  }

  // ===== 메인 루프 =====
  resetStage(0);
  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    update(dt);
    render();
    requestAnimationFrame(frame);
  }

  const startUp = () => { showTitle(); requestAnimationFrame((t) => { last = t; frame(t); }); };
  if (document.fonts && document.fonts.load) {
    Promise.race([document.fonts.load(`20px Jua`), new Promise((r) => setTimeout(r, 1500))]).then(startUp, startUp);
  } else startUp();
})();
