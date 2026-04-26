// ============================================================
//  THE NIGERIAN PRINCE — OFFICIAL ROYAL SCRIPTS
//  Version 1.0 — NOT MONITORED BY INTERPOL
// ============================================================

// ── STARFIELD CANVAS ─────────────────────────────────────────
const canvas = document.getElementById('starfield');
if (canvas) {
  const ctx = canvas.getContext('2d');
  const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
  resize();
  window.addEventListener('resize', resize);

  const STAR_COUNT = 220;
  const stars = Array.from({ length: STAR_COUNT }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: Math.random() * 1.6 + 0.3,
    a: Math.random(),
    da: (Math.random() * 0.008 + 0.003) * (Math.random() < 0.5 ? 1 : -1),
    spd: Math.random() * 0.06 + 0.01,
  }));

  const tick = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(s => {
      s.a += s.da;
      if (s.a >= 1 || s.a <= 0) s.da *= -1;
      s.y += s.spd;
      if (s.y > canvas.height) { s.y = 0; s.x = Math.random() * canvas.width; }
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${Math.max(0, Math.min(1, s.a))})`;
      ctx.fill();
    });
    requestAnimationFrame(tick);
  };
  tick();
}

// ── VISITOR COUNTER ───────────────────────────────────────────
const BASE_VISITORS = 1_847_302;
const getCount = () => {
  let n = parseInt(localStorage.getItem('tnp-visits') || '0') + 1;
  localStorage.setItem('tnp-visits', n);
  return BASE_VISITORS + n;
};
const count = getCount();
const counterEl = document.getElementById('visitorCounter');
const visNumEl  = document.getElementById('visitorNum');
if (counterEl) counterEl.textContent = count.toLocaleString();
if (visNumEl)  visNumEl.textContent  = count.toLocaleString();

// ── WELCOME POPUP ─────────────────────────────────────────────
const popup   = document.getElementById('welcomePopup');
const overlay = document.getElementById('popupOverlay');
const closeX  = document.getElementById('closePopup');
const dismiss = document.getElementById('dismissPopup');

const openPopup  = () => { popup?.classList.add('open'); overlay?.classList.add('open'); };
const closePopup = () => { popup?.classList.remove('open'); overlay?.classList.remove('open'); };

if (!sessionStorage.getItem('tnp-popup')) {
  setTimeout(() => { openPopup(); sessionStorage.setItem('tnp-popup', '1'); }, 1400);
}
closeX?.addEventListener('click', closePopup);
dismiss?.addEventListener('click', closePopup);
overlay?.addEventListener('click', closePopup);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closePopup(); });

// ── CURSOR SPARKLES ───────────────────────────────────────────
const ICONS = ['★', '✦', '✨', '👑', '💎', '⭐', '✶', '◆'];
let sparkPool = [];
document.addEventListener('mousemove', e => {
  if (Math.random() > 0.35) return;
  const el = document.createElement('span');
  el.className = 'sparkle';
  el.textContent = ICONS[Math.floor(Math.random() * ICONS.length)];
  el.style.left = e.clientX + 'px';
  el.style.top  = e.clientY + 'px';
  el.style.fontSize = (Math.random() * 12 + 8) + 'px';
  document.body.appendChild(el);
  sparkPool.push(el);
  requestAnimationFrame(() => {
    el.style.opacity = '0';
    el.style.transform = `translate(${(Math.random()-0.5)*40}px, -${Math.random()*40+20}px) rotate(${Math.random()*360}deg)`;
  });
  setTimeout(() => { el.remove(); sparkPool = sparkPool.filter(s => s !== el); }, 700);
  if (sparkPool.length > 25) { sparkPool.shift()?.remove(); }
});

// ── TITLE BAR ROTATION ───────────────────────────────────────
const titles = [
  '~~*~ THE NIGERIAN PRINCE ~*~~',
  '💰 $47,000,000 USD AWAITS YOU',
  '👑 OFFICIAL ROYAL WEB PRESENCE',
  '⚠️ URGENT — PLEASE READ',
  '✉️ YOU HAVE A ROYAL MESSAGE',
  '★ 100% LEGITIMATE — NOT SCAM',
  '🚫 DEFINITELY NOT MONITORED',
];
let tIdx = 0;
setInterval(() => { tIdx = (tIdx + 1) % titles.length; document.title = titles[tIdx]; }, 3200);

// ── KONAMI CODE EASTER EGG ────────────────────────────────────
const KONAMI = [38,38,40,40,37,39,37,39,66,65];
let kSeq = [];
document.addEventListener('keydown', e => {
  kSeq.push(e.keyCode);
  if (kSeq.length > KONAMI.length) kSeq.shift();
  if (JSON.stringify(kSeq) === JSON.stringify(KONAMI)) {
    alert(
      '👑 GREETINGS MOST HONORABLE GAMER!\n\n' +
      'The Prince is impressed by your knowledge of ancient codes.\n\n' +
      'As a reward, you have been SELECTED to receive an additional\n' +
      '$5,000,000 USD on top of your existing $14,100,000 reward!\n\n' +
      'Total: $19,100,000 USD\n\n' +
      'All you must do is provide a small additional processing fee of $750.\n\n' +
      'P.S. — This is still a parody website.\n' +
      'P.P.S. — The code was worth it though.'
    );
    kSeq = [];
  }
});

// ── CONSOLE ROYAL MESSAGE ─────────────────────────────────────
console.log('%c👑 GREETINGS MOST HONORABLE DEVELOPER 👑',
  'font-size:20px;color:gold;background:#000011;padding:10px 20px;');
console.log(
  '%cI AM PRINCE ADEWALE OLUSEGUN MUHAMMADU OKONKWO III\n' +
  'I HAVE DISCOVERED YOUR DEVELOPER TOOLS.\n' +
  'THIS IS VERY IMPRESSIVE TECHNOLOGY.\n\n' +
  'I HAVE A BUSINESS PROPOSITION FOR YOU...\n\n' +
  'ALL I REQUIRE IS YOUR localStorage AND $500 PROCESSING FEE.\n\n' +
  'DO NOT SHARE THIS CONSOLE WITH INTERPOL.',
  'font-size:12px;color:#FFD700;background:#000011;padding:8px 12px;line-height:1.8;'
);
