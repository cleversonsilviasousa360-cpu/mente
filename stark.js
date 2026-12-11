/* Modo Stark: controlar a Mente com as mãos pela webcam.
   A detecção das mãos (MediaPipe) roda no próprio aparelho; nenhuma imagem sai dele.
   Gestos: pinça e arraste = girar (cérebro) ou mover (rede); pinça rápida = abrir;
   pinça num ponto da rede e arraste = puxar o ponto; duas pinças = zoom; punho fechado = visão geral. */
(() => {
const A = window.menteAPI;
if (!A) return;
const MP = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.2.3';
const MODEL = 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';

A.addText({
  'Modo Stark: controlar com as mãos': 'Stark mode: control with your hands',
  'Modo Stark': 'Stark mode',
  'Ligando a câmera…': 'Turning on the camera…',
  'Carregando a visão das mãos…': 'Loading hand tracking…',
  'Mostre a mão para a câmera': 'Show your hand to the camera',
  'Mão detectada': 'Hand detected',
  'Duas mãos': 'Two hands',
  'Girando': 'Rotating',
  'Movendo': 'Moving',
  'Puxando o ponto': 'Pulling the point',
  'Zoom': 'Zoom',
  'Visão geral': 'Overview',
  'Pinça e arraste': 'Pinch and drag',
  '· girar ou mover': '· rotate or move',
  'Pinça rápida': 'Quick pinch',
  '· abrir o projeto': '· open the project',
  'Duas pinças': 'Two pinches',
  '· afastar ou aproximar': '· zoom in or out',
  'Punho fechado': 'Closed fist',
  '· voltar à visão geral': '· back to the overview',
  'Modo Stark ligado. A câmera é processada só neste aparelho, nenhuma imagem sai daqui.': 'Stark mode on. The camera is processed only on this device, no image leaves it.',
  'Modo Stark desligado.': 'Stark mode off.',
  'A câmera não foi liberada no navegador.': "The camera wasn't allowed in the browser.",
  'Não achei uma câmera neste aparelho.': "I couldn't find a camera on this device.",
  'Este navegador não deixa usar a câmera aqui.': "This browser doesn't allow the camera here.",
  'Não consegui carregar a visão das mãos. Confira a internet e tente de novo.': "I couldn't load hand tracking. Check your internet and try again.",
});

const css = `
#zstark svg{width:19px;height:19px}
#zstark.busy{opacity:.6;pointer-events:none}
#zstark.on{border-color:var(--hi);color:var(--hi);box-shadow:0 0 14px rgba(95,208,255,.45)}
#stk{position:fixed;pointer-events:none;z-index:6;display:none}
body.stark #stk{display:block}
#stk canvas{position:absolute;inset:0;width:100%;height:100%}
#stk .scan{position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(95,208,255,.035) 0 1px,transparent 1px 4px);box-shadow:inset 0 0 120px rgba(40,150,255,.16);animation:stkScan 7s linear infinite}
@keyframes stkScan{to{background-position:0 160px}}
#stk .cn{position:absolute;width:26px;height:26px;border:2px solid rgba(95,208,255,.55)}
#stk .cn.a{left:14px;top:14px;border-right:0;border-bottom:0}#stk .cn.b{right:14px;top:14px;border-left:0;border-bottom:0}
#stk .cn.c{left:14px;bottom:14px;border-right:0;border-top:0}#stk .cn.d{right:14px;bottom:14px;border-left:0;border-top:0}
#stkCam{position:absolute;left:18px;bottom:84px;width:184px;border:1px solid rgba(95,208,255,.5);border-radius:12px;overflow:hidden;background:rgba(4,8,16,.85);box-shadow:0 0 22px rgba(60,170,255,.25)}
#stkCam video{display:block;width:100%;aspect-ratio:4/3;object-fit:cover;transform:scaleX(-1);opacity:.55;filter:saturate(.3) brightness(1.1) hue-rotate(170deg)}
#stkCam .st{font:600 11px/1.2 Sora,Inter,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--hi);padding:7px 10px;display:flex;align-items:center;gap:7px}
#stkCam .st i{width:7px;height:7px;border-radius:50%;background:var(--hi);box-shadow:0 0 8px var(--hi);animation:stkBlink 1.4s infinite}
@keyframes stkBlink{50%{opacity:.25}}
#stkHelp{position:absolute;left:50%;top:60px;transform:translateX(-50%);display:flex;gap:6px;flex-wrap:wrap;justify-content:center;max-width:min(94%,720px);transition:opacity .6s}
#stkHelp span{font:12px/1.3 Inter,sans-serif;color:var(--ink);background:rgba(6,12,24,.82);border:1px solid rgba(95,208,255,.35);border-radius:20px;padding:6px 11px}
#stkHelp b{color:var(--hi);font-weight:600}
#stkHelp.off{opacity:0}
#stkMsg{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font:600 13px Sora,Inter,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--hi);text-shadow:0 0 12px rgba(95,208,255,.8);opacity:0;transition:opacity .4s}
#stkMsg.on{opacity:.9}
@media (max-width:700px){#stkCam{width:112px;left:10px;bottom:auto;top:58px}#stkHelp{top:auto;bottom:90px}#stk .cn{display:none}}
`;
document.head.insertAdjacentHTML('beforeend', `<style>${css}</style>`);

const hand = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V12M11 11.5V4a1.5 1.5 0 0 1 3 0v7.5M14 11.5V5.5a1.5 1.5 0 0 1 3 0V13M17 9.5a1.5 1.5 0 0 1 3 0V15a7 7 0 0 1-7 7h-1.2a7 7 0 0 1-5.4-2.6L3.6 16a1.6 1.6 0 0 1 2.4-2.1L8 16"/></svg>';
const zi = document.getElementById('zi');
if (!zi) return;
const btn = document.createElement('button');
btn.id = 'zstark'; btn.title = btn.ariaLabel = 'Modo Stark: controlar com as mãos';
btn.setAttribute('aria-label', btn.title); btn.setAttribute('aria-pressed', 'false');
btn.innerHTML = hand;
zi.before(btn);

const box = document.createElement('div');
box.id = 'stk';
box.innerHTML = `<div class="scan"></div><canvas></canvas><i class="cn a"></i><i class="cn b"></i><i class="cn c"></i><i class="cn d"></i>
<div id="stkHelp"><span><b>Pinça e arraste</b> · girar ou mover</span><span><b>Pinça rápida</b> · abrir o projeto</span><span><b>Duas pinças</b> · afastar ou aproximar</span><span><b>Punho fechado</b> · voltar à visão geral</span></div>
<div id="stkMsg"></div>
<div id="stkCam"><video playsinline muted></video><div class="st"><i></i><span>Modo Stark</span></div></div>`;
document.body.appendChild(box);
const cv = box.querySelector('canvas'), g = cv.getContext('2d'), video = box.querySelector('video');
const stTxt = box.querySelector('#stkCam .st span'), help = box.querySelector('#stkHelp'), msgEl = box.querySelector('#stkMsg');
const T_ = s => A.tr(s), toast = m => A.toast(m);

let on = false, landmarker = null, stream = null, raf = 0, lastVT = -1, helpT = 0, msgT = 0;
const S_ = { hands: [], cur: null, pinch: null, zoomD: 0, fist0: 0, fistDone: false, lost: 0, mode: '' };

/* ---------- geometria da mão ---------- */
const ASP = () => (video.videoWidth && video.videoHeight ? video.videoWidth / video.videoHeight : 4 / 3);
const d2 = (a, b) => Math.hypot((a.x - b.x) * ASP(), a.y - b.y);
const MARGIN = .12;
const area = () => A.area();
function toPx(p, clamp, r) {
  r = r || area();
  let u = ((1 - p.x) - MARGIN) / (1 - 2 * MARGIN), v = (p.y - MARGIN) / (1 - 2 * MARGIN);
  if (clamp) { u = Math.min(1, Math.max(0, u)); v = Math.min(1, Math.max(0, v)); }
  return { x: u * r.width, y: v * r.height };
}
function feat(lm, prev) {
  const size = d2(lm[0], lm[9]) || 1e-3;
  const ext = [[8, 6], [12, 10], [16, 14], [20, 18]].filter(([t, p]) => d2(lm[0], lm[t]) > d2(lm[0], lm[p]) * 1.12).length;
  const pr = d2(lm[4], lm[8]) / size, reach = d2(lm[0], lm[8]) / size;
  const was = prev && prev.pinch;
  const pinch = reach > .95 && (was ? pr < .52 : pr < .34);
  const fist = !pinch && ext === 0 && reach < .95;
  const mid = { x: (lm[4].x + lm[8].x) / 2, y: (lm[4].y + lm[8].y) / 2 };
  return { lm, size, ext, pinch, fist, mid };
}

/* ---------- ações na Mente (pela ponte do app.js) ---------- */
function overview() { A.overview(); flash('Visão geral'); }
function flash(s) { msgEl.textContent = T_(s); msgEl.classList.add('on'); clearTimeout(msgT); msgT = setTimeout(() => msgEl.classList.remove('on'), 900); }
function releaseNode(p) { if (p && p.node) { A.release(p.node); p.node = null; } }

/* ---------- interpretação dos gestos (uma chamada por quadro da câmera) ---------- */
function feed(list, now) {
  now = now ?? performance.now();
  const r = area(), prev = S_.hands;
  const hands = list.map((h, i) => feat(h.lm, prev.find(o => o.side === h.side) || prev[i]));
  hands.forEach((h, i) => { h.side = list[i].side || 'h' + i; h.px = toPx(h.mid, true, r); });
  S_.hands = hands;
  if (A.screen !== 'mente') return;

  if (!hands.length) {
    if (S_.pinch) { releaseNode(S_.pinch); S_.pinch = null; }
    if (!S_.lost) S_.lost = now;
    if (now - S_.lost > 400) { S_.cur = null; S_.zoomD = 0; S_.mode = ''; }
    status(hands.length);
    return;
  }
  S_.lost = 0;
  const primary = hands.find(h => S_.pinch && h.side === S_.pinch.side) || hands.find(h => h.pinch) || hands[0];

  // Cursor suavizado: mais firme parado, mais solto rápido.
  const tgt = primary.px;
  if (!S_.cur) S_.cur = { ...tgt };
  else { const sp = Math.hypot(tgt.x - S_.cur.x, tgt.y - S_.cur.y), a = Math.min(.85, .3 + sp * .012); S_.cur.x += (tgt.x - S_.cur.x) * a; S_.cur.y += (tgt.y - S_.cur.y) * a; }
  const cx = S_.cur.x, cy = S_.cur.y;

  // Duas pinças: zoom.
  const pinched = hands.filter(h => h.pinch);
  if (pinched.length >= 2) {
    const [a, b] = pinched, d = Math.hypot(a.px.x - b.px.x, a.px.y - b.px.y);
    if (S_.pinch) { releaseNode(S_.pinch); S_.pinch.zoomed = true; }
    if (S_.zoomD) A.zoom(Math.pow(d / S_.zoomD, 1.3), (a.px.x + b.px.x) / 2, (a.px.y + b.px.y) / 2);
    S_.zoomD = d; S_.mode = 'Zoom'; status(hands.length); return;
  }
  S_.zoomD = 0;

  // Punho fechado segurado: visão geral.
  if (primary.fist) {
    if (!S_.fist0) S_.fist0 = now;
    if (!S_.fistDone && now - S_.fist0 > 650) { S_.fistDone = true; overview(); }
  } else { S_.fist0 = 0; S_.fistDone = false; }

  // Pinça: arrastar, ou clique se for rápida e parada.
  if (primary.pinch) {
    if (!S_.pinch) {
      S_.pinch = { side: primary.side, t0: now, moved: 0, x: cx, y: cy, zoomed: false };
      S_.pinch.node = A.grab(cx, cy);
    } else {
      const p = S_.pinch, dx = cx - p.x, dy = cy - p.y; p.x = cx; p.y = cy; p.moved += Math.abs(dx) + Math.abs(dy);
      if (p.moved > 18 && !p.zoomed) S_.mode = A.drag(dx, dy, p.node, cx, cy) || S_.mode;
    }
  } else if (S_.pinch) {
    const p = S_.pinch; S_.pinch = null; releaseNode(p);
    if (!p.zoomed && p.moved < 26 && now - p.t0 < 650) A.click(p.x, p.y);
    S_.mode = '';
  } else {
    A.hover(cx, cy); S_.mode = '';
  }
  status(hands.length);
}
function status(n) {
  const t = !n ? 'Mostre a mão para a câmera' : S_.mode || (n > 1 ? 'Duas mãos' : 'Mão detectada');
  if (stTxt.dataset.t !== t) { stTxt.dataset.t = t; stTxt.textContent = T_(t); }
}

/* ---------- desenho do holograma ---------- */
const BONES = [[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]];
function place() {
  const r = area(), dpr = Math.min(devicePixelRatio || 1, 2);
  Object.assign(box.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
  const w = Math.round(r.width * dpr), h = Math.round(r.height * dpr);
  if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  return r;
}
function draw(now) {
  const r = place();
  g.clearRect(0, 0, r.width, r.height);
  g.lineCap = 'round';
  for (const h of S_.hands) {
    const P = h.lm.map(p => toPx(p, false, r)), col = h.pinch ? '255,181,71' : '95,208,255';
    g.shadowColor = `rgba(${col},.9)`; g.shadowBlur = 14;
    g.strokeStyle = `rgba(${col},.55)`; g.lineWidth = 2.2;
    g.beginPath(); for (const [a, b] of BONES) { g.moveTo(P[a].x, P[a].y); g.lineTo(P[b].x, P[b].y); } g.stroke();
    g.fillStyle = `rgba(${col},.95)`;
    for (const [i, p] of P.entries()) { g.beginPath(); g.arc(p.x, p.y, i % 4 === 0 && i ? 3.6 : 2.4, 0, 6.283); g.fill(); }
  }
  if (S_.cur) {
    const { x, y } = S_.cur, pz = !!S_.pinch || S_.mode === 'Zoom', t = now / 1000;
    const col = pz ? '255,181,71' : '95,208,255', rr = pz ? 11 : 17;
    g.shadowColor = `rgba(${col},1)`; g.shadowBlur = 18; g.strokeStyle = `rgba(${col},.95)`; g.lineWidth = 2;
    g.beginPath(); g.arc(x, y, rr, t * 2, t * 2 + 4.4); g.stroke();
    g.beginPath(); g.arc(x, y, rr + 7, -t * 1.4, -t * 1.4 + 1.4); g.stroke();
    g.fillStyle = `rgba(${col},${pz ? .9 : .7})`; g.beginPath(); g.arc(x, y, pz ? 5 : 3, 0, 6.283); g.fill();
    g.lineWidth = 1.2; g.beginPath();
    for (const [ax, ay] of [[1,0],[-1,0],[0,1],[0,-1]]) { g.moveTo(x + ax * (rr + 3), y + ay * (rr + 3)); g.lineTo(x + ax * (rr + 11), y + ay * (rr + 11)); }
    g.stroke();
  }
  g.shadowBlur = 0;
}

/* ---------- câmera e modelo ---------- */
async function loadModel() {
  if (landmarker) return landmarker;
  const { FilesetResolver, HandLandmarker } = await import(MP + '/vision_bundle.mjs');
  const files = await FilesetResolver.forVisionTasks(MP + '/wasm');
  const opts = d => ({ baseOptions: { modelAssetPath: MODEL, delegate: d }, runningMode: 'VIDEO', numHands: 2,
    minHandDetectionConfidence: .6, minHandPresenceConfidence: .6, minTrackingConfidence: .5 });
  try { landmarker = await HandLandmarker.createFromOptions(files, opts('GPU')); }
  catch (e) { landmarker = await HandLandmarker.createFromOptions(files, opts('CPU')); }
  return landmarker;
}
function tick(now) {
  raf = requestAnimationFrame(tick);
  if (!on || document.hidden) return;
  if (landmarker && video.readyState >= 2 && video.currentTime !== lastVT && A.screen === 'mente') {
    lastVT = video.currentTime;
    try {
      const res = landmarker.detectForVideo(video, now);
      feed((res.landmarks || []).map((lm, i) => ({ lm, side: res.handedness?.[i]?.[0]?.categoryName || res.handednesses?.[i]?.[0]?.categoryName || 'h' + i })), now);
    } catch (e) { /* quadro perdido */ }
  }
  draw(now);
}
async function start() {
  if (on) return;
  if (!navigator.mediaDevices?.getUserMedia) { toast('Este navegador não deixa usar a câmera aqui.'); return; }
  btn.classList.add('busy');
  try {
    stTxt.textContent = T_('Ligando a câmera…');
    const camP = navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } }, audio: false });
    const modP = loadModel();
    modP.catch(() => {});
    stream = await camP;
    video.srcObject = stream; await video.play().catch(() => {});
    on = true; document.body.classList.add('stark'); btn.classList.add('on'); btn.setAttribute('aria-pressed', 'true');
    help.classList.remove('off'); clearTimeout(helpT); helpT = setTimeout(() => help.classList.add('off'), 12000);
    if (!raf) raf = requestAnimationFrame(tick);
    if (!landmarker) stTxt.textContent = T_('Carregando a visão das mãos…');
    toast('Modo Stark ligado. A câmera é processada só neste aparelho, nenhuma imagem sai daqui.');
    await modP;
    status(0);
  } catch (e) {
    const n = e && e.name;
    stop(true);
    toast(n === 'NotAllowedError' || n === 'SecurityError' ? 'A câmera não foi liberada no navegador.'
      : n === 'NotFoundError' || n === 'OverconstrainedError' ? 'Não achei uma câmera neste aparelho.'
      : 'Não consegui carregar a visão das mãos. Confira a internet e tente de novo.');
  } finally { btn.classList.remove('busy'); }
}
function stop(quiet) {
  const was = on;
  on = false;
  if (stream) { for (const t of stream.getTracks()) t.stop(); stream = null; }
  video.srcObject = null; lastVT = -1;
  if (raf) { cancelAnimationFrame(raf); raf = 0; }
  if (S_.pinch) releaseNode(S_.pinch);
  Object.assign(S_, { hands: [], cur: null, pinch: null, zoomD: 0, fist0: 0, fistDone: false, lost: 0, mode: '' });
  document.body.classList.remove('stark'); btn.classList.remove('on'); btn.setAttribute('aria-pressed', 'false');
  A.unhover();
  if (was && !quiet) toast('Modo Stark desligado.');
}
btn.addEventListener('click', () => (on ? stop() : start()));

// Para testes: alimenta pontos de mão falsos sem câmera.
window.menteStark = {
  feed: (hands, now) => { document.body.classList.add('stark'); feed(hands, now); draw(now ?? performance.now()); },
  state: () => ({ on, mode: S_.mode, cur: S_.cur && { ...S_.cur }, pinch: !!S_.pinch, hands: S_.hands.map(h => ({ pinch: h.pinch, fist: h.fist, ext: h.ext })) }),
  stop,
};
})();
