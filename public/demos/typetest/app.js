// =====================================================
//  TYPETEST — Definitive Engine v4.0
//  Method: pure keydown interception (no input clear)
//  Fixed:  typedHistory for accurate backspace,
//          live-timer visibility, scroll, caret,
//          stats calculation, wrong-word class
// =====================================================

// ── DOM ──
const $words    = document.getElementById('wordDisplay');
const $input    = document.getElementById('typingInput');
const $timer    = document.getElementById('timerDisplay');
const $modebar  = document.getElementById('modeSelector');
const $results  = document.getElementById('resultsView');
const $zone     = document.getElementById('typingContainer');
const $overlay  = document.getElementById('focusOverlay');

// ── State ──
let words        = [];   // full word list
let wordEls      = [];   // parallel DOM elements
let typedHistory = [];   // what was actually typed per completed word
let wIdx         = 0;    // current word index
let curInput     = '';   // what's being typed right now
let caretEl      = null;

let started      = false;
let finished     = false;
let startTime    = null;
let endTime      = null;
let timerID      = null;
let wpmIntID     = null;
let timeLeft     = 15;

let mode         = 'time';   // 'time' | 'words'
let modeVal      = 15;
let lang         = 'uz';
let wpmHistory   = [];
let soundOn      = true;

// ── Audio ──
let audioCtx = null;
function beep(ok) {
  if (!soundOn) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.connect(g); g.connect(audioCtx.destination);
    o.type = ok ? 'sine' : 'square';
    o.frequency.value = ok ? 580 : 210;
    g.gain.setValueAtTime(0.04, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.07);
    o.start(); o.stop(audioCtx.currentTime + 0.07);
  } catch(_) {}
}

// ── Init ──
function init() {
  clearInterval(timerID);
  clearInterval(wpmIntID);

  wIdx = 0; curInput = ''; typedHistory = [];
  started = false; finished = false;
  startTime = null; endTime = null;
  wpmHistory = [];
  timeLeft = modeVal;

  // Timer display
  $timer.textContent = (mode === 'time') ? timeLeft : `0 / ${modeVal}`;
  $timer.classList.remove('show');

  // Build & render
  buildWords();
  renderWords();

  // UI state
  $zone.classList.remove('hidden', 'is-typing');
  $results.classList.add('hidden');
  $modebar.classList.remove('fade-out');
  $words.scrollTop = 0;
  $input.value = '';
  focus();
}

function buildWords() {
  const count = mode === 'words' ? modeVal : 200;
  words = generateWordList(lang, count);
}

// ── Render ──
function renderWords() {
  $words.innerHTML = '';
  wordEls = [];

  words.forEach(w => {
    const el = document.createElement('div');
    el.className = 'word';
    [...w].forEach(ch => {
      const s = document.createElement('span');
      s.className = 'char';
      s.textContent = ch;
      el.appendChild(s);
    });
    $words.appendChild(el);
    wordEls.push(el);
  });

  caretEl = document.createElement('div');
  caretEl.className = 'caret blink';
  $words.appendChild(caretEl);

  placeCaret();
}

// ── Caret ──
function placeCaret() {
  if (!caretEl || !wordEls[wIdx]) return;

  const wEl = wordEls[wIdx];
  const charCount = wEl.children.length;  // may include extra spans
  const inputLen  = curInput.length;

  let refEl, after = false;
  if (inputLen < charCount) {
    refEl = wEl.children[inputLen];
  } else {
    refEl = wEl.children[charCount - 1];
    after = true;
  }

  const cRect = $words.getBoundingClientRect();
  const rRect = refEl.getBoundingClientRect();

  let left = rRect.left - cRect.left + $words.scrollLeft;
  let top  = rRect.top  - cRect.top  + $words.scrollTop;

  if (after) left += rRect.width;

  caretEl.style.left = `${left}px`;
  caretEl.style.top  = `${top}px`;

  scrollIntoView(wEl);
}

function scrollIntoView(el) {
  if (!el) return;
  const elBottom = el.offsetTop + el.offsetHeight;
  const visible  = $words.clientHeight;   // ~108px

  if (elBottom - $words.scrollTop > visible) {
    $words.scrollTop = el.offsetTop;      // show this line at top
  }
  if (el.offsetTop < $words.scrollTop) {
    $words.scrollTop = el.offsetTop;
  }
}

// ── Sync current word to DOM ──
function syncWord(idx, typed) {
  const el  = wordEls[idx];
  if (!el) return;
  const exp = words[idx];

  // Remove existing extra spans
  while (el.children.length > exp.length) el.removeChild(el.lastChild);

  // Color original chars
  for (let i = 0; i < exp.length; i++) {
    const cEl = el.children[i];
    cEl.className = 'char';
    if (i < typed.length) {
      cEl.classList.add(typed[i] === exp[i] ? 'correct' : 'incorrect');
    }
  }

  // Add extra chars
  for (let i = exp.length; i < typed.length && i < exp.length + 10; i++) {
    const s = document.createElement('span');
    s.className = 'char extra';
    s.textContent = typed[i];
    el.appendChild(s);
  }

  // Wrong-word underline: word was confirmed (space pressed) but had errors
  // Managed externally via class 'wrong'
}

// ── Keydown handler (THE ENGINE) ──
$input.addEventListener('keydown', e => {
  if (finished) return;

  if (e.key === 'Tab') { e.preventDefault(); init(); return; }

  if (e.key === 'Backspace') {
    e.preventDefault();
    handleBackspace(e.ctrlKey || e.metaKey);
    return;
  }

  if (e.key.length !== 1) return;  // ignore Shift, Ctrl, F-keys etc.
  e.preventDefault();

  if (!started) startTest();

  if (e.key === ' ') {
    handleSpace();
  } else {
    handleChar(e.key);
  }

  // Caret blink reset
  caretEl.classList.remove('blink');
  clearTimeout(window._bt);
  window._bt = setTimeout(() => caretEl.classList.add('blink'), 600);
});

// ── handleChar ──
function handleChar(ch) {
  const exp = words[wIdx];
  if (!exp) return;
  if (curInput.length >= exp.length + 10) return;  // hard limit on extra

  curInput += ch;
  syncWord(wIdx, curInput);
  placeCaret();

  const i = curInput.length - 1;
  beep(i < exp.length && ch === exp[i]);
}

// ── handleSpace ──
function handleSpace() {
  if (curInput.length === 0) return;  // no space on empty word

  const exp = words[wIdx];
  const el  = wordEls[wIdx];

  // Mark untouched trailing chars as incorrect
  for (let i = curInput.length; i < exp.length; i++) {
    el.children[i]?.classList.add('incorrect');
  }

  // Wrong-word marker
  const hasErr = curInput !== exp;
  if (hasErr) el.classList.add('wrong');

  // Save what was typed for backspace recovery
  typedHistory.push(curInput);

  wIdx++;
  curInput = '';

  // Update word-mode counter
  if (mode === 'words') {
    $timer.textContent = `${wIdx} / ${modeVal}`;
    if (wIdx >= modeVal) { finishTest(); return; }
  }

  // Infinite words for time mode
  if (mode === 'time' && wIdx >= words.length - 20) {
    appendMoreWords(50);
  }

  syncWord(wIdx, curInput);
  placeCaret();
}

function appendMoreWords(count) {
  const more = generateWordList(lang, count);
  more.forEach(w => {
    words.push(w);
    const el = document.createElement('div');
    el.className = 'word';
    [...w].forEach(ch => {
      const s = document.createElement('span');
      s.className = 'char';
      s.textContent = ch;
      el.appendChild(s);
    });
    $words.insertBefore(el, caretEl);
    wordEls.push(el);
  });
}

// ── handleBackspace ──
function handleBackspace(ctrl) {
  if (curInput.length > 0) {
    // Delete within current word
    curInput = ctrl ? '' : curInput.slice(0, -1);
    syncWord(wIdx, curInput);
    placeCaret();
  } else if (wIdx > 0) {
    // Jump back to previous word — only if it had an error
    const prevEl     = wordEls[wIdx - 1];
    const prevTyped  = typedHistory[wIdx - 1] || '';
    const prevExp    = words[wIdx - 1];
    const hadError   = prevTyped !== prevExp;

    if (!hadError) return;  // correct word — can't go back

    // Restore
    wIdx--;
    typedHistory.pop();  // remove from history — we're re-editing it

    curInput = ctrl ? '' : prevTyped;

    // Remove wrong-word marker — we're fixing it
    wordEls[wIdx].classList.remove('wrong');

    // Scroll back if needed
    $words.scrollTop = Math.max(0, $words.scrollTop - wordEls[wIdx].offsetHeight);

    syncWord(wIdx, curInput);
    placeCaret();

    if (mode === 'words') {
      $timer.textContent = `${wIdx} / ${modeVal}`;
    }
  }
}

// ── Test lifecycle ──
function startTest() {
  started   = true;
  startTime = Date.now();

  $zone.classList.add('is-typing');
  $modebar.classList.add('fade-out');
  $timer.classList.add('show');

  if (mode === 'time') {
    timerID = setInterval(() => {
      timeLeft--;
      $timer.textContent = timeLeft;
      if (timeLeft <= 0) finishTest();
    }, 1000);
  }

  wpmHistory = [0];
  wpmIntID = setInterval(() => wpmHistory.push(liveWpm()), 1000);
}

function finishTest() {
  finished = true;
  endTime  = Date.now();
  clearInterval(timerID);
  clearInterval(wpmIntID);
  $input.blur();
  showResults();
}

// ── Stats ──
function liveWpm() {
  if (!startTime) return 0;
  const mins = (Date.now() - startTime) / 60000;
  if (mins <= 0) return 0;

  let correct = 0;
  // completed words
  for (let i = 0; i < wIdx; i++) {
    const exp    = words[i];
    const typed  = typedHistory[i] || '';
    const minLen = Math.min(exp.length, typed.length);
    for (let j = 0; j < minLen; j++) {
      if (typed[j] === exp[j]) correct++;
    }
    correct++;  // space between words
  }
  // current word so far
  const cExp = words[wIdx] || '';
  for (let j = 0; j < Math.min(curInput.length, cExp.length); j++) {
    if (curInput[j] === cExp[j]) correct++;
  }

  return Math.max(0, Math.round((correct / 5) / mins));
}

function calcStats() {
  let correct = 0, incorrect = 0, extra = 0, missed = 0;

  for (let i = 0; i < wIdx; i++) {
    const exp   = words[i];
    const typed = typedHistory[i] || '';

    for (let j = 0; j < exp.length; j++) {
      if (j < typed.length) {
        typed[j] === exp[j] ? correct++ : incorrect++;
      } else {
        missed++;
      }
    }
    if (typed.length > exp.length) extra += (typed.length - exp.length);
    correct++;  // space
  }

  const wpm   = liveWpm();
  const total = correct + incorrect + extra;
  const acc   = total === 0 ? 100 : Math.round((correct / total) * 100);
  const sec   = startTime && endTime ? Math.round((endTime - startTime) / 1000) : modeVal;

  return { wpm, acc, correct, incorrect, extra, missed, sec };
}

// ── Results ──
function showResults() {
  $zone.classList.add('hidden');
  $results.classList.remove('hidden');
  $modebar.classList.remove('fade-out');
  $timer.classList.remove('show');

  const s = calcStats();

  document.getElementById('finalWpm').textContent      = s.wpm;
  document.getElementById('finalAccuracy').textContent = `${s.acc}%`;
  document.getElementById('finalMode').textContent     =
    mode === 'time' ? `vaqt ${modeVal}s` : `so'zlar ${modeVal}`;
  document.getElementById('finalChars').textContent =
    `${s.correct} / ${s.incorrect} / ${s.extra} / ${s.missed}`;
  document.getElementById('finalTime').textContent = `${s.sec}s`;

  wpmHistory.push(s.wpm);
  drawChart();
}

// ── Chart ──
function drawChart() {
  const canvas = document.getElementById('wpmChart');
  if (!canvas) return;
  const par = canvas.parentElement;
  const W = par.clientWidth, H = 140;
  canvas.width = W * 2; canvas.height = H * 2;
  canvas.style.width = W + 'px'; canvas.style.height = H + 'px';

  const c = canvas.getContext('2d');
  c.scale(2, 2);

  const data = wpmHistory.length ? wpmHistory : [0];
  const mx   = Math.max(...data, 20);

  // Grid
  c.strokeStyle = 'rgba(255,255,255,0.04)';
  c.lineWidth = 1;
  [0,.25,.5,.75,1].forEach(t => {
    const y = t * H;
    c.beginPath(); c.moveTo(0,y); c.lineTo(W,y); c.stroke();
  });

  const pt = (i, v) => ({
    x: (i / Math.max(data.length - 1, 1)) * W,
    y: H - (v / mx) * (H - 18) - 9
  });

  // Fill
  const grad = c.createLinearGradient(0,0,0,H);
  grad.addColorStop(0, 'rgba(226,183,20,.2)');
  grad.addColorStop(1, 'rgba(226,183,20,0)');
  c.beginPath();
  data.forEach((v,i) => { const p=pt(i,v); i===0?c.moveTo(p.x,p.y):c.lineTo(p.x,p.y); });
  c.lineTo(W,H); c.lineTo(0,H); c.closePath();
  c.fillStyle = grad; c.fill();

  // Line
  c.beginPath();
  data.forEach((v,i) => { const p=pt(i,v); i===0?c.moveTo(p.x,p.y):c.lineTo(p.x,p.y); });
  c.strokeStyle = '#e2b714'; c.lineWidth = 2; c.lineJoin = 'round'; c.lineCap = 'round';
  c.stroke();

  // Dots
  c.fillStyle = '#e2b714';
  data.forEach((v,i) => {
    const p = pt(i,v);
    c.beginPath(); c.arc(p.x,p.y,3,0,Math.PI*2); c.fill();
  });
}

// ── Focus ──
function focus() {
  if (!finished) {
    $input.focus();
    $words.classList.remove('blurred');
    $overlay.classList.remove('visible');
  }
}

$input.addEventListener('blur', () => {
  if (!finished) {
    $words.classList.add('blurred');
    $overlay.classList.add('visible');
  }
});

$words.addEventListener('click', focus);
$overlay.addEventListener('click', focus);

document.addEventListener('keydown', e => {
  if (e.target !== $input && !finished &&
      !['Tab','Shift','Control','Alt','Meta','CapsLock'].includes(e.key)) {
    focus();
  }
});

// ── Buttons ──
document.getElementById('restartBtn').addEventListener('click', init);
document.getElementById('nextTestBtn').addEventListener('click', init);

// ── Mode type btns ──
document.querySelectorAll('.type-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.type-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    mode = btn.dataset.mode;
    if (mode === 'time') {
      document.getElementById('timeOptions').classList.remove('hidden');
      document.getElementById('wordOptions').classList.add('hidden');
      modeVal = parseInt(document.querySelector('#timeOptions .active')?.dataset.val) || 15;
    } else {
      document.getElementById('timeOptions').classList.add('hidden');
      document.getElementById('wordOptions').classList.remove('hidden');
      modeVal = parseInt(document.querySelector('#wordOptions .active')?.dataset.val) || 25;
    }
    init(); focus();
  });
});

// ── Mode value btns ──
document.querySelectorAll('.val-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.closest('.mode-group').querySelectorAll('.val-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    modeVal = parseInt(btn.dataset.val);
    init(); focus();
  });
});

// ── Language ──
const LANGS = { btnLangUz:'uz', btnLangRu:'ru', btnLangEn:'en' };
Object.entries(LANGS).forEach(([id, l]) => {
  document.getElementById(id).addEventListener('click', e => {
    Object.keys(LANGS).forEach(k => document.getElementById(k).classList.remove('active'));
    e.currentTarget.classList.add('active');
    lang = l; init(); focus();
  });
});

// ── Sound ──
document.getElementById('soundToggle').addEventListener('click', e => {
  soundOn = !soundOn;
  e.currentTarget.classList.toggle('active', soundOn);
});

// ── Resize ──
window.addEventListener('resize', () => { finished ? drawChart() : placeCaret(); });

// ── Start ──
init();
