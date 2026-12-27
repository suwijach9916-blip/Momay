'use strict';

const STORAGE_KEY = 'minimal_letter_state_v1';
const RING_CIRCUMFERENCE = 2 * Math.PI * 54; // 339.292
const HOLD_DURATION_MS = 1550;

const DEFAULT_CONFIG = {
  herName: 'เธอ',
  myName: 'เรา',
  introTitle: 'มีเรื่องนึงอยากให้ดูหน่อย',
  question: 'ลองคุยกันแบบจริงจังกว่านี้ดีไหม?',
  captions: [
    'วันนั้นที่คุยกันเพลินจนลืมดูเวลา',
    'ไม่รู้ทำไมเวลาเห็นแจ้งเตือนจากเธอ ชอบเผลอยิ้มทุกที',
    'เลยอยากเก็บช่วงเวลาธรรมดาๆ แบบนี้ไว้นานหน่อย',
  ],
  imageUrls: ['', '', ''],
  uploadedImages: ['', '', ''],
};

const FALLBACK_SVGS = [
  // 1: กาแฟสองแก้วกับแสงแดดเช้า
  `<svg viewBox="0 0 400 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ภาพแก้วกาแฟสองแก้วบนโต๊ะ">
    <rect width="400" height="320" fill="#EFE6DA"/>
    <circle cx="318" cy="74" r="38" fill="#E3C7B8"/>
    <path d="M0 228 Q200 212 400 228 L400 320 L0 320 Z" fill="#DFD1C0"/>
    <ellipse cx="145" cy="242" rx="46" ry="10" fill="#C9B7A4"/>
    <path d="M110 176 L116 234 Q145 248 174 234 L180 176 Z" fill="#FFFCF8" stroke="#5A4E47" stroke-width="2.2"/>
    <ellipse cx="145" cy="176" rx="35" ry="9" fill="#B68B73" stroke="#5A4E47" stroke-width="2"/>
    <path d="M178 190 Q198 192 195 212 Q192 224 174 222" fill="none" stroke="#5A4E47" stroke-width="2.2"/>
    <ellipse cx="255" cy="246" rx="42" ry="9" fill="#C9B7A4"/>
    <path d="M224 186 L229 238 Q255 250 281 238 L286 186 Z" fill="#F2E3E1" stroke="#5A4E47" stroke-width="2.2"/>
    <ellipse cx="255" cy="186" rx="31" ry="8" fill="#B85D66" fill-opacity="0.45" stroke="#5A4E47" stroke-width="2"/>
    <path d="M284 198 Q302 200 299 218 Q296 228 280 226" fill="none" stroke="#5A4E47" stroke-width="2.2"/>
    <path d="M136 154 Q130 140 138 128 M152 152 Q146 138 154 126" fill="none" stroke="#8C7A6F" stroke-width="2" stroke-linecap="round"/>
    <path d="M248 164 Q243 152 250 142 M262 162 Q257 150 264 140" fill="none" stroke="#8C7A6F" stroke-width="2" stroke-linecap="round"/>
  </svg>`,
  // 2: พระจันทร์เสี้ยวกับแสงไฟกลางคืน
  `<svg viewBox="0 0 400 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ภาพท้องฟ้ายามค่ำและพระจันทร์เสี้ยว">
    <rect width="400" height="320" fill="#E8E4DF"/>
    <circle cx="118" cy="96" r="34" fill="#D9B7A8"/>
    <circle cx="132" cy="88" r="31" fill="#E8E4DF"/>
    <circle cx="242" cy="70" r="2.6" fill="#7D6F66"/>
    <circle cx="290" cy="108" r="2" fill="#7D6F66"/>
    <circle cx="195" cy="118" r="1.8" fill="#7D6F66"/>
    <circle cx="326" cy="64" r="2.4" fill="#9A4349" fill-opacity="0.6"/>
    <path d="M0 240 L72 198 L128 232 L198 186 L284 234 L344 204 L400 232 L400 320 L0 320 Z" fill="#C9BEB4"/>
    <rect x="218" y="136" width="110" height="44" rx="22" fill="#FFFCF8" stroke="#5A4E47" stroke-width="2"/>
    <path d="M238 180 L230 194 L254 180" fill="#FFFCF8" stroke="#5A4E47" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="255" cy="158" r="4" fill="#B85D66" fill-opacity="0.65"/>
    <circle cx="273" cy="158" r="4" fill="#B85D66" fill-opacity="0.45"/>
    <circle cx="291" cy="158" r="4" fill="#B85D66" fill-opacity="0.28"/>
  </svg>`,
  // 3: สมุดบันทึกกับใบไม้ริมหน้าต่าง
  `<svg viewBox="0 0 400 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ภาพสมุดบันทึกและกิ่งไม้ข้างหน้าต่าง">
    <rect width="400" height="320" fill="#ECE6DC"/>
    <rect x="46" y="34" width="124" height="154" rx="3" fill="#F9F4EE" stroke="#9D8E82" stroke-width="1.8"/>
    <line x1="108" y1="34" x2="108" y2="188" stroke="#9D8E82" stroke-width="1.5"/>
    <line x1="46" y1="112" x2="170" y2="112" stroke="#9D8E82" stroke-width="1.5"/>
    <path d="M0 242 L400 242 L400 320 L0 320 Z" fill="#DFD4C6"/>
    <rect x="132" y="196" width="160" height="84" rx="4" transform="rotate(-6 212 238)" fill="#FFFCF8" stroke="#5A4E47" stroke-width="2"/>
    <line x1="156" y1="218" x2="262" y2="207" stroke="#C5B5A7" stroke-width="2"/>
    <line x1="158" y1="234" x2="250" y2="225" stroke="#C5B5A7" stroke-width="2"/>
    <line x1="160" y1="250" x2="232" y2="243" stroke="#B85D66" stroke-opacity="0.55" stroke-width="2"/>
    <path d="M316 254 Q306 184 336 122" fill="none" stroke="#5A4E47" stroke-width="2"/>
    <ellipse cx="305" cy="184" rx="18" ry="8" transform="rotate(-28 305 184)" fill="#9FB0A0"/>
    <ellipse cx="338" cy="164" rx="18" ry="8" transform="rotate(22 338 164)" fill="#8CA08E"/>
    <ellipse cx="336" cy="126" rx="16" ry="7" transform="rotate(-48 336 126)" fill="#A9B8AA"/>
  </svg>`,
];

const DODGE_MESSAGES = [
  'เดี๋ยวๆ อย่าเพิ่งรีบหนีสิ',
  'แน่ใจเหรอว่าจะไม่ลอง',
  'กดอีกปุ่มดูก็ได้นะ',
  'เขินจริงนะเนี่ย',
  'ใจเย็นๆ ค่อยคิดก็ได้',
];

let config = loadInitialConfig();
let currentScene = 1;
let activeCard = 0;
let dodgeCount = 0;
let toastTimer = null;
let pendingUploads = ['', '', ''];

// DOM References
const scenes = [1, 2, 3, 4].map((n) => document.getElementById(`scene-${n}`));
const letterNoEl = document.getElementById('letter-no');
const sealBtn = document.getElementById('seal-btn');
const ringProgress = document.getElementById('ring-progress');
const sealHint = document.getElementById('seal-hint');
const sealPercent = document.getElementById('seal-percent');

const polaroidViewport = document.getElementById('polaroid-viewport');
const polaroidCards = Array.from(document.querySelectorAll('.polaroid-card'));
const dots = Array.from(document.querySelectorAll('.dot'));
const prevCardBtn = document.getElementById('prev-card-btn');
const nextCardBtn = document.getElementById('next-card-btn');
const toScene3Btn = document.getElementById('to-scene-3-btn');

const choiceArena = document.getElementById('choice-arena');
const acceptBtn = document.getElementById('accept-btn');
const dodgeBtn = document.getElementById('dodge-btn');
const dodgeNote = document.getElementById('dodge-note');

const coupons = Array.from(document.querySelectorAll('.coupon'));
const replyInput = document.getElementById('reply-input');
const copyReplyBtn = document.getElementById('copy-reply-btn');
const replayBtn = document.getElementById('replay-btn');

const openEditorBtn = document.getElementById('open-editor-btn');
const closeEditorBtn = document.getElementById('close-editor-btn');
const editorBackdrop = document.getElementById('editor-backdrop');
const editorSheet = document.getElementById('editor-sheet');
const editorForm = document.getElementById('editor-form');
const copyLinkBtn = document.getElementById('copy-link-btn');
const resetEditorBtn = document.getElementById('reset-editor-btn');
const toastEl = document.getElementById('toast');

/* ---------- Utils ---------- */
function sanitizeImageUrl(url) {
  if (typeof url !== 'string') return '';
  const trimmed = url.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (/^data:image\/(jpeg|jpg|png|webp|gif);base64,/i.test(trimmed)) return trimmed;
  return '';
}

function sanitizeShareUrl(url) {
  if (typeof url !== 'string') return '';
  const trimmed = url.trim();
  return /^https?:\/\//i.test(trimmed) ? trimmed : '';
}

function encodeShareData(obj) {
  const bytes = new TextEncoder().encode(JSON.stringify(obj));
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function decodeShareData(str) {
  const b64 = str.replace(/-/g, '+').replace(/_/g, '/');
  const padded = b64 + '='.repeat((4 - (b64.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return JSON.parse(new TextDecoder().decode(bytes));
}

function normalizeConfig(raw) {
  const safe = raw && typeof raw === 'object' ? raw : {};
  const captions = Array.isArray(safe.captions) ? safe.captions : [];
  const imageUrls = Array.isArray(safe.imageUrls) ? safe.imageUrls : [];
  const uploadedImages = Array.isArray(safe.uploadedImages) ? safe.uploadedImages : [];

  return {
    herName: typeof safe.herName === 'string' && safe.herName.trim() ? safe.herName.trim() : DEFAULT_CONFIG.herName,
    myName: typeof safe.myName === 'string' && safe.myName.trim() ? safe.myName.trim() : DEFAULT_CONFIG.myName,
    introTitle: typeof safe.introTitle === 'string' && safe.introTitle.trim() ? safe.introTitle.trim() : DEFAULT_CONFIG.introTitle,
    question: typeof safe.question === 'string' && safe.question.trim() ? safe.question.trim() : DEFAULT_CONFIG.question,
    captions: [0, 1, 2].map((i) =>
      typeof captions[i] === 'string' && captions[i].trim() ? captions[i].trim() : DEFAULT_CONFIG.captions[i]
    ),
    imageUrls: [0, 1, 2].map((i) => sanitizeShareUrl(imageUrls[i] || '')),
    uploadedImages: [0, 1, 2].map((i) => sanitizeImageUrl(uploadedImages[i] || '')),
  };
}

function loadInitialConfig() {
  // 1) อ่านจาก URL hash ถ้ามีลิงก์ส่งต่อ
  const hash = window.location.hash;
  if (hash.startsWith('#data=')) {
    try {
      const parsed = decodeShareData(hash.slice(6));
      return normalizeConfig(parsed);
    } catch {
      // ถ้าข้อมูลลิงก์เสีย ใช้ค่าในเครื่องหรือค่าเริ่มต้น
    }
  }

  // 2) อ่านจาก localStorage
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return normalizeConfig(JSON.parse(saved));
  } catch {
    // ignore storage errors
  }

  return normalizeConfig(DEFAULT_CONFIG);
}

function saveConfig() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  } catch {
    showToast('พื้นที่เบราว์เซอร์เต็ม ลองลดขนาดรูปดูนะ');
  }
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2400);
}

async function copyText(text, successMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg);
  } catch {
    const temp = document.createElement('textarea');
    temp.value = text;
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    document.body.appendChild(temp);
    temp.select();
    try {
      document.execCommand('copy');
      showToast(successMsg);
    } catch {
      showToast('คัดลอกไม่สำเร็จ ลองคัดลอกด้วยตัวเองนะ');
    }
    temp.remove();
  }
}

/* ---------- Rendering ---------- */
function formatThaiDate() {
  try {
    return new Intl.DateTimeFormat('th-TH', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date());
  } catch {
    return new Date().toLocaleDateString('th-TH');
  }
}

function renderConfig() {
  document.title = config.introTitle;
  document.getElementById('from-line').textContent = `จาก ${config.myName}`;
  document.getElementById('intro-title').textContent = config.introTitle;
  document.getElementById('her-name-intro').textContent = config.herName;

  document.getElementById('receipt-date').textContent = formatThaiDate();
  document.getElementById('receipt-to').textContent = config.herName;
  document.getElementById('receipt-from').textContent = config.myName;
  document.getElementById('question-text').textContent = config.question;

  document.getElementById('her-name-end').textContent = config.herName;
  document.getElementById('my-name-end').textContent = config.myName;

  [0, 1, 2].forEach((i) => {
    const capEl = document.querySelector(`[data-caption-slot="${i}"]`);
    const photoEl = document.querySelector(`[data-photo-slot="${i}"]`);
    capEl.textContent = config.captions[i];

    const imgSrc = sanitizeImageUrl(config.uploadedImages[i] || config.imageUrls[i]);
    photoEl.replaceChildren();
    if (imgSrc) {
      const img = document.createElement('img');
      img.src = imgSrc;
      img.alt = config.captions[i];
      img.loading = 'lazy';
      img.addEventListener('error', () => {
        photoEl.innerHTML = FALLBACK_SVGS[i];
      });
      photoEl.appendChild(img);
    } else {
      photoEl.innerHTML = FALLBACK_SVGS[i];
    }
  });
}

function goToScene(num) {
  currentScene = num;
  scenes.forEach((sec, idx) => {
    sec.classList.toggle('is-active', idx + 1 === num);
  });
  letterNoEl.textContent = `0${num} / 04`;
  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (num === 3) {
    resetDodgeButton();
  }
  if (num === 4) {
    launchConfetti();
  }
}

/* ---------- Scene 1: Press-and-Hold Wax Seal ---------- */
let holdRaf = null;
let holdStartTime = 0;
let holding = false;
let holdDone = false;

function updateRing(progress) {
  const clamped = Math.max(0, Math.min(1, progress));
  const offset = RING_CIRCUMFERENCE * (1 - clamped);
  ringProgress.style.strokeDashoffset = `${offset}`;
  sealPercent.textContent = `${Math.round(clamped * 100)}%`;
}

function stepHold(now) {
  if (!holding || holdDone) return;
  const elapsed = now - holdStartTime;
  const progress = Math.min(1, elapsed / HOLD_DURATION_MS);
  updateRing(progress);

  if (progress >= 0.45 && progress < 1) {
    sealHint.textContent = 'อีกนิดเดียว...';
  }

  if (progress >= 1) {
    holdDone = true;
    holding = false;
    sealBtn.classList.remove('is-pressing');
    sealBtn.classList.add('is-opened');
    sealHint.textContent = 'เปิดซองแล้ว';
    if (navigator.vibrate) navigator.vibrate(30);
    setTimeout(() => goToScene(2), 320);
    return;
  }

  holdRaf = requestAnimationFrame(stepHold);
}

function startHold(e) {
  if (holdDone || holding) return;
  if (e.pointerId !== undefined && sealBtn.setPointerCapture) {
    try {
      sealBtn.setPointerCapture(e.pointerId);
    } catch {
      // ignore if capture not supported
    }
  }
  holding = true;
  holdStartTime = performance.now();
  sealBtn.classList.add('is-pressing');
  sealHint.textContent = 'กดค้างไว้อีกนิด...';
  cancelAnimationFrame(holdRaf);
  holdRaf = requestAnimationFrame(stepHold);
}

function stopHold() {
  if (holdDone || !holding) return;
  holding = false;
  cancelAnimationFrame(holdRaf);
  sealBtn.classList.remove('is-pressing');
  sealHint.textContent = 'กดค้างที่ตราครั่งเพื่อเปิดซอง';
  updateRing(0);
}

sealBtn.addEventListener('pointerdown', startHold);
sealBtn.addEventListener('pointerup', stopHold);
sealBtn.addEventListener('pointercancel', stopHold);
sealBtn.addEventListener('pointerleave', stopHold);
sealBtn.addEventListener('contextmenu', (e) => e.preventDefault());
sealBtn.addEventListener('keydown', (e) => {
  if (e.code === 'Space' || e.code === 'Enter') {
    e.preventDefault();
    if (!e.repeat) startHold(e);
  }
});
sealBtn.addEventListener('keyup', (e) => {
  if (e.code === 'Space' || e.code === 'Enter') {
    stopHold();
  }
});

/* ---------- Scene 2: Polaroid Swipe Stack ---------- */
function renderCardPositions() {
  const total = polaroidCards.length;
  polaroidCards.forEach((card, idx) => {
    const pos = (idx - activeCard + total) % total;
    card.dataset.pos = String(pos);
    card.style.removeProperty('--drag-x');
    card.style.removeProperty('--drag-r');
  });
  dots.forEach((dot, idx) => {
    dot.classList.toggle('is-active', idx === activeCard);
  });
}

function changeCard(delta) {
  const total = polaroidCards.length;
  activeCard = (activeCard + delta + total) % total;
  renderCardPositions();
}

prevCardBtn.addEventListener('click', () => changeCard(-1));
nextCardBtn.addEventListener('click', () => changeCard(1));
dots.forEach((dot) => {
  dot.addEventListener('click', () => {
    activeCard = Number(dot.dataset.dot);
    renderCardPositions();
  });
});

let dragPointerId = null;
let dragStartX = 0;
let dragStartY = 0;
let dragDeltaX = 0;
let draggingCard = null;

polaroidViewport.addEventListener('pointerdown', (e) => {
  const topCard = polaroidCards[activeCard];
  if (!topCard.contains(e.target)) return;
  dragPointerId = e.pointerId;
  dragStartX = e.clientX;
  dragStartY = e.clientY;
  dragDeltaX = 0;
  draggingCard = topCard;
  draggingCard.classList.add('is-dragging');
  try {
    polaroidViewport.setPointerCapture(e.pointerId);
  } catch {
    // ignore
  }
});

polaroidViewport.addEventListener('pointermove', (e) => {
  if (e.pointerId !== dragPointerId || !draggingCard) return;
  const dx = e.clientX - dragStartX;
  const dy = e.clientY - dragStartY;
  if (Math.abs(dy) > Math.abs(dx) * 1.4 && Math.abs(dx) < 16) return;
  dragDeltaX = dx;
  draggingCard.style.setProperty('--drag-x', `${dx}px`);
  draggingCard.style.setProperty('--drag-r', `${(dx / 22).toFixed(2)}deg`);
});

function endDrag(e) {
  if (e.pointerId !== dragPointerId || !draggingCard) return;
  draggingCard.classList.remove('is-dragging');
  if (dragDeltaX < -58) {
    changeCard(1);
  } else if (dragDeltaX > 58) {
    changeCard(-1);
  } else {
    renderCardPositions();
  }
  dragPointerId = null;
  draggingCard = null;
  dragDeltaX = 0;
}

polaroidViewport.addEventListener('pointerup', endDrag);
polaroidViewport.addEventListener('pointercancel', endDrag);
toScene3Btn.addEventListener('click', () => goToScene(3));

/* ---------- Scene 3: Receipt Dodge Button ---------- */
function resetDodgeButton() {
  dodgeCount = 0;
  dodgeBtn.classList.remove('is-dodging');
  dodgeBtn.style.left = '';
  dodgeBtn.style.top = '';
  dodgeBtn.textContent = 'ขอคิดก่อน';
  dodgeNote.textContent = '';
}

function moveDodgeButton() {
  const arenaRect = choiceArena.getBoundingClientRect();
  const acceptRect = acceptBtn.getBoundingClientRect();
  const btnWidth = dodgeBtn.offsetWidth;
  const btnHeight = dodgeBtn.offsetHeight;

  const minX = 4;
  const maxX = Math.max(minX, arenaRect.width - btnWidth - 4);
  const minY = acceptRect.bottom - arenaRect.top + 12;
  const maxY = Math.max(minY, arenaRect.height - btnHeight - 4);

  const curLeft = dodgeBtn.classList.contains('is-dodging') ? parseFloat(dodgeBtn.style.left) || 0 : -999;
  const curTop = dodgeBtn.classList.contains('is-dodging') ? parseFloat(dodgeBtn.style.top) || 0 : -999;

  let nextX = minX;
  let nextY = minY;
  for (let attempt = 0; attempt < 12; attempt += 1) {
    const cx = minX + Math.random() * (maxX - minX);
    const cy = minY + Math.random() * (maxY - minY);
    if (Math.hypot(cx - curLeft, cy - curTop) > 48 || maxX - minX < 40) {
      nextX = cx;
      nextY = cy;
      break;
    }
  }

  dodgeBtn.classList.add('is-dodging');
  dodgeBtn.style.left = `${Math.round(nextX)}px`;
  dodgeBtn.style.top = `${Math.round(nextY)}px`;

  dodgeNote.textContent = DODGE_MESSAGES[dodgeCount % DODGE_MESSAGES.length];
  dodgeCount += 1;
}

dodgeBtn.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  moveDodgeButton();
});
dodgeBtn.addEventListener('pointerenter', (e) => {
  if (e.pointerType === 'mouse') moveDodgeButton();
});
dodgeBtn.addEventListener('click', (e) => {
  e.preventDefault();
  moveDodgeButton();
});

acceptBtn.addEventListener('click', () => {
  if (navigator.vibrate) navigator.vibrate([20, 40, 20]);
  goToScene(4);
});

/* ---------- Scene 4: Coupons, Reply & Subtle Confetti ---------- */
coupons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const claimed = btn.classList.toggle('is-claimed');
    const stubSub = btn.querySelector('.coupon-stub-sub');
    stubSub.textContent = claimed ? 'จองแล้ว' : 'แตะจอง';
    if (claimed && navigator.vibrate) navigator.vibrate(15);
  });
});

copyReplyBtn.addEventListener('click', () => {
  const claimedTitles = coupons
    .filter((c) => c.classList.contains('is-claimed'))
    .map((c) => `- ${c.dataset.couponTitle}`);
  const note = replyInput.value.trim();

  const lines = [`โอเค ตกลงแล้วนะ (${config.myName})`];
  if (claimedTitles.length > 0) {
    lines.push('', 'คูปองที่จองไว้:', ...claimedTitles);
  }
  if (note) {
    lines.push('', `ฝากบอก: ${note}`);
  }
  copyText(lines.join('\n'), 'คัดลอกข้อความแล้ว ส่งต่อในแชทได้เลย');
});

replayBtn.addEventListener('click', () => {
  holdDone = false;
  holding = false;
  sealBtn.classList.remove('is-opened', 'is-pressing');
  sealHint.textContent = 'กดค้างที่ตราครั่งเพื่อเปิดซอง';
  updateRing(0);
  activeCard = 0;
  renderCardPositions();
  goToScene(1);
});

function launchConfetti() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const dpr = window.devicePixelRatio || 1;
  const width = window.innerWidth;
  const height = window.innerHeight;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const colors = ['#B85D66', '#E2C2C6', '#D8C7B2', '#9FB0A0', '#C9A66B'];
  const particles = Array.from({ length: 44 }, () => ({
    x: Math.random() * width,
    y: -16 - Math.random() * height * 0.25,
    w: 5 + Math.random() * 5,
    h: 3 + Math.random() * 4,
    vx: (Math.random() - 0.5) * 1.4,
    vy: 1.8 + Math.random() * 2.2,
    rot: Math.random() * Math.PI * 2,
    vrot: (Math.random() - 0.5) * 0.08,
    color: colors[Math.floor(Math.random() * colors.length)],
    alpha: 0.9,
  }));

  const start = performance.now();
  function frame(now) {
    const elapsed = now - start;
    ctx.clearRect(0, 0, width, height);

    particles.forEach((p) => {
      p.x += p.vx + Math.sin((now / 450) + p.rot) * 0.35;
      p.y += p.vy;
      p.rot += p.vrot;
      if (elapsed > 2400) p.alpha = Math.max(0, 1 - (elapsed - 2400) / 1000);

      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });

    if (elapsed < 3450) {
      requestAnimationFrame(frame);
    } else {
      ctx.clearRect(0, 0, width, height);
    }
  }
  requestAnimationFrame(frame);
}

/* ---------- Bottom Sheet Editor ---------- */
function fillEditorInputs() {
  document.getElementById('input-her-name').value = config.herName;
  document.getElementById('input-my-name').value = config.myName;
  document.getElementById('input-intro-title').value = config.introTitle;
  document.getElementById('input-question').value = config.question;
  pendingUploads = [...config.uploadedImages];

  [0, 1, 2].forEach((i) => {
    document.getElementById(`input-cap-${i}`).value = config.captions[i];
    document.getElementById(`input-url-${i}`).value = config.imageUrls[i];
    document.getElementById(`input-file-${i}`).value = '';
  });
}

function openEditor() {
  fillEditorInputs();
  editorBackdrop.hidden = false;
  editorSheet.hidden = false;
  requestAnimationFrame(() => {
    editorBackdrop.classList.add('is-open');
    editorSheet.classList.add('is-open');
  });
}

function closeEditor() {
  editorBackdrop.classList.remove('is-open');
  editorSheet.classList.remove('is-open');
  setTimeout(() => {
    editorBackdrop.hidden = true;
    editorSheet.hidden = true;
  }, 280);
}

function compressImageFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('อ่านไฟล์ไม่ได้'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('ไม่ใช่ไฟล์รูปที่รองรับ'));
      img.onload = () => {
        const maxDim = 900;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

[0, 1, 2].forEach((i) => {
  document.getElementById(`input-file-${i}`).addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      pendingUploads[i] = await compressImageFile(file);
      document.getElementById(`input-url-${i}`).value = '';
      showToast(`เลือกรูปใบที่ ${i + 1} แล้ว กดบันทึกได้เลย`);
    } catch {
      showToast('โหลดรูปไม่สำเร็จ ลองเลือกไฟล์อื่นนะ');
    }
  });

  document.getElementById(`clear-img-${i}`).addEventListener('click', () => {
    pendingUploads[i] = '';
    document.getElementById(`input-url-${i}`).value = '';
    document.getElementById(`input-file-${i}`).value = '';
    showToast(`ล้างรูปใบที่ ${i + 1} แล้ว`);
  });
});

function collectFormConfig() {
  return normalizeConfig({
    herName: document.getElementById('input-her-name').value,
    myName: document.getElementById('input-my-name').value,
    introTitle: document.getElementById('input-intro-title').value,
    question: document.getElementById('input-question').value,
    captions: [0, 1, 2].map((i) => document.getElementById(`input-cap-${i}`).value),
    imageUrls: [0, 1, 2].map((i) => document.getElementById(`input-url-${i}`).value),
    uploadedImages: pendingUploads,
  });
}

openEditorBtn.addEventListener('click', openEditor);
closeEditorBtn.addEventListener('click', closeEditor);
editorBackdrop.addEventListener('click', closeEditor);

editorForm.addEventListener('submit', (e) => {
  e.preventDefault();
  config = collectFormConfig();
  saveConfig();
  renderConfig();
  closeEditor();
  showToast('บันทึกการเปลี่ยนแปลงแล้ว');
});

copyLinkBtn.addEventListener('click', () => {
  config = collectFormConfig();
  saveConfig();
  renderConfig();

  const sharePayload = {
    herName: config.herName,
    myName: config.myName,
    introTitle: config.introTitle,
    question: config.question,
    captions: config.captions,
    imageUrls: config.imageUrls,
  };
  const baseUrl = window.location.href.split('#')[0];
  const shareUrl = `${baseUrl}#data=${encodeShareData(sharePayload)}`;
  copyText(shareUrl, 'คัดลอกลิงก์ส่งต่อแล้ว');
});

resetEditorBtn.addEventListener('click', () => {
  config = normalizeConfig(DEFAULT_CONFIG);
  pendingUploads = ['', '', ''];
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
  history.replaceState(null, '', window.location.pathname + window.location.search);
  fillEditorInputs();
  renderConfig();
  showToast('คืนค่าเริ่มต้นเรียบร้อย');
});

/* ---------- Init ---------- */
renderConfig();
renderCardPositions();
updateRing(0);