// ============================================================
//  MathDuo — Derivadas + Integrales
// ============================================================

let topic = 'deriv', diff = 'easy';
let lives, streak, maxStreak, xp, correct, qIndex;
const TOTAL_Q = 10, XP_PER_Q = 10;
let currentQ = null;
let answered = false;

// ─── Navegación ─────────────────────────────────────────────

function show(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const el = document.getElementById(id);
  el.classList.add('active');
  el.style.animation = 'none';
  requestAnimationFrame(() => { el.style.animation = ''; });
}

function selTopic(el, t) {
  document.querySelectorAll('.topic-btn').forEach(b => b.classList.remove('sel'));
  el.classList.add('sel');
  topic = t;
}

function selDiff(el, d) {
  document.querySelectorAll('.diff-btn').forEach(b => b.classList.remove('sel'));
  el.classList.add('sel');
  diff = d;
}

// ─── Juego ──────────────────────────────────────────────────

function startGame() {
  lives = 5; streak = 0; maxStreak = 0; xp = 0; correct = 0; qIndex = 0;
  answered = false;
  show('game-screen');
  updateUI();
  nextQuestion();
}

function restartGame() {
  show('start-screen');
}

// ─── UI ─────────────────────────────────────────────────────

function updateUI() {
  // Corazones
  let h = '';
  for (let i = 0; i < 5; i++)
    h += `<span class="heart ${i < lives ? 'alive' : 'dead'}">❤</span>`;
  document.getElementById('hearts-display').innerHTML = h;

  // Racha
  document.getElementById('streak-display').textContent = '🔥 ' + streak;

  // Barra de progreso por pregunta
  const pct = Math.min(100, (qIndex / TOTAL_Q) * 100);
  document.getElementById('progress-fill').style.width = pct + '%';
  document.getElementById('progress-label').textContent = qIndex + '/' + TOTAL_Q;

  // XP y nivel
  const level = Math.floor(xp / (XP_PER_Q * 5)) + 1;
  const xpInLevel = xp % (XP_PER_Q * 5);
  const xpPct = Math.min(100, (xpInLevel / (XP_PER_Q * 5)) * 100);
  document.getElementById('xp-bar').style.width = xpPct + '%';
  document.getElementById('level-label').textContent = 'Nv ' + level;
  document.getElementById('xp-label').textContent = xp + ' XP';
}

// ─── Helpers ─────────────────────────────────────────────────

function rnd(a, b) { return Math.floor(Math.random() * (b - a + 1)) + a; }

function sup(n) {
  const map = { 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶' };
  return map[n] || `^${n}`;
}

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ─── BANCO DE DERIVADAS ──────────────────────────────────────

const derivRules = {
  easy: [
    () => {
      const a = rnd(1,6), b = rnd(1,6), n = rnd(2,4);
      return {
        q: `d/dx (${a}x${sup(n)} + ${b}x)`,
        a: `${a*n}x${sup(n-1)} + ${b}`,
        hint: 'Regla potencia: d/dx(xⁿ) = n·xⁿ⁻¹',
        explain: `Aplica la regla potencia a cada término: d/dx(${a}x${sup(n)}) = ${a*n}x${sup(n-1)} y d/dx(${b}x) = ${b}.`,
        mode: 'mc'
      };
    },
    () => {
      const a = rnd(1,8);
      return {
        q: `d/dx (${a}x)`,
        a: `${a}`,
        hint: 'Derivada de ax = a',
        explain: `La derivada de una función lineal ax es simplemente la constante a = ${a}.`,
        mode: 'input'
      };
    },
    () => {
      const a = rnd(1,6), b = rnd(0,9);
      return {
        q: `d/dx (${a}x² + ${b})`,
        a: `${2*a}x`,
        hint: 'Las constantes desaparecen al derivar',
        explain: `d/dx(${a}x²) = ${2*a}x, y la constante ${b} desaparece porque d/dx(c) = 0.`,
        mode: 'mc'
      };
    },
    () => {
      const a = rnd(1,5), b = rnd(1,5), c = rnd(1,9);
      return {
        q: `d/dx (${a}x³ + ${b}x + ${c})`,
        a: `${3*a}x² + ${b}`,
        hint: 'Regla potencia a cada término',
        explain: `d/dx(${a}x³) = ${3*a}x², d/dx(${b}x) = ${b}, d/dx(${c}) = 0.`,
        mode: 'mc'
      };
    },
    () => {
      const c = rnd(1,15);
      return {
        q: `d/dx (${c})`,
        a: `0`,
        hint: 'La derivada de una constante es siempre 0',
        explain: `Las constantes no cambian, su tasa de cambio (derivada) es 0.`,
        mode: 'mc'
      };
    },
  ],
  med: [
    () => ({ q: 'd/dx (sin x)', a: 'cos x', hint: 'Derivada de seno', explain: 'Por definición: d/dx(sin x) = cos x.', mode: 'mc' }),
    () => ({ q: 'd/dx (cos x)', a: '-sin x', hint: 'd/dx(cos x) = -sin x', explain: 'Por definición: d/dx(cos x) = -sin x. Ojo al signo negativo.', mode: 'input' }),
    () => ({ q: 'd/dx (eˣ)', a: 'eˣ', hint: 'La exponencial es su propia derivada', explain: 'La función eˣ es única: su derivada es ella misma.', mode: 'mc' }),
    () => {
      const a = rnd(2,5);
      return {
        q: `d/dx (e^(${a}x))`,
        a: `${a}eˣ`,
        hint: 'Regla cadena: d/dx(e^(ax)) = a·eˣ',
        explain: `La función interna es ${a}x, cuya derivada es ${a}. Por regla cadena: ${a}·eˣ.`,
        mode: 'mc'
      };
    },
    () => ({ q: 'd/dx (ln x)', a: '1/x', hint: 'd/dx(ln x) = 1/x', explain: 'La derivada del logaritmo natural es el recíproco de x.', mode: 'mc' }),
    () => {
      const a = rnd(1,4), b = rnd(1,4);
      return {
        q: `d/dx (${a}sin x + ${b}cos x)`,
        a: `${a}cos x - ${b}sin x`,
        hint: 'Linealidad de la derivada',
        explain: `d/dx(${a}sin x) = ${a}cos x y d/dx(${b}cos x) = -${b}sin x.`,
        mode: 'input'
      };
    },
    () => ({ q: 'd/dx (tan x)', a: 'sec²x', hint: 'd/dx(tan x) = sec²x', explain: 'Resulta de derivar sin x / cos x con la regla del cociente.', mode: 'mc' }),
  ],
  hard: [
    () => {
      const a = rnd(2,5);
      return {
        q: `d/dx (sin(${a}x))`,
        a: `${a}cos(${a}x)`,
        hint: 'Regla cadena con seno',
        explain: `Función externa: sin(u), derivada = cos(u). Función interna: u=${a}x, derivada = ${a}. Resultado: ${a}cos(${a}x).`,
        mode: 'mc'
      };
    },
    () => {
      const a = rnd(2,4);
      return {
        q: `d/dx (cos(${a}x))`,
        a: `-${a}sin(${a}x)`,
        hint: 'Regla cadena con coseno',
        explain: `Función externa: cos(u), derivada = -sin(u). Interna: ${a}x. Resultado: -${a}sin(${a}x).`,
        mode: 'mc'
      };
    },
    () => ({ q: 'd/dx (x·sin x)', a: 'sin x + x·cos x', hint: 'Regla del producto: (uv)\' = u\'v + uv\'', explain: 'u=x, u\'=1, v=sin x, v\'=cos x. Resultado: 1·sin x + x·cos x.', mode: 'mc' }),
    () => ({ q: 'd/dx (x²·eˣ)', a: '2x·eˣ + x²·eˣ', hint: 'Regla del producto', explain: 'u=x², u\'=2x, v=eˣ, v\'=eˣ. Resultado: 2x·eˣ + x²·eˣ.', mode: 'mc' }),
    () => ({ q: 'd/dx (sin x / x)', a: '(x·cos x - sin x) / x²', hint: 'Regla del cociente: (u\'v - uv\') / v²', explain: 'u=sin x, u\'=cos x, v=x, v\'=1. Resultado: (x·cos x - sin x)/x².', mode: 'mc' }),
    () => {
      const a = rnd(2,5);
      return {
        q: `d/dx (ln(${a}x))`,
        a: `1/x`,
        hint: 'Regla cadena con logaritmo',
        explain: `d/dx(ln(${a}x)) = (1/${a}x)·${a} = 1/x. El ${a} se cancela.`,
        mode: 'mc'
      };
    },
    () => ({ q: 'd/dx (x·ln x)', a: 'ln x + 1', hint: 'Regla del producto', explain: 'u=x, u\'=1, v=ln x, v\'=1/x. Resultado: ln x + x·(1/x) = ln x + 1.', mode: 'mc' }),
  ]
};

// ─── BANCO DE INTEGRALES ─────────────────────────────────────

const integRules = {
  easy: [
    () => {
      const a = rnd(1,6), n = rnd(2,4);
      return {
        q: `∫ ${a}x${sup(n)} dx`,
        a: `${a}x${sup(n+1)}/${n+1} + C`,
        hint: `Regla potencia: ∫xⁿ dx = xⁿ⁺¹/(n+1) + C`,
        explain: `Sube el exponente de ${n} a ${n+1} y divide por ${n+1}: (${a}/${n+1})x${sup(n+1)} + C.`,
        mode: 'mc'
      };
    },
    () => {
      const a = rnd(1,8);
      return {
        q: `∫ ${a} dx`,
        a: `${a}x + C`,
        hint: '∫ a dx = ax + C',
        explain: `La integral de una constante ${a} es ${a}x + C.`,
        mode: 'input'
      };
    },
    () => {
      const a = rnd(1,5), b = rnd(1,5);
      return {
        q: `∫ (${a}x + ${b}) dx`,
        a: `${a}x²/2 + ${b}x + C`,
        hint: 'Integra término a término',
        explain: `∫${a}x dx = ${a}x²/2 y ∫${b} dx = ${b}x. Suma y añade + C.`,
        mode: 'mc'
      };
    },
    () => {
      return {
        q: `∫ x dx`,
        a: `x²/2 + C`,
        hint: '∫x dx = x²/2 + C',
        explain: 'Caso especial de la regla potencia con n=1.',
        mode: 'mc'
      };
    },
    () => {
      const n = rnd(3,5);
      return {
        q: `∫ x${sup(n)} dx`,
        a: `x${sup(n+1)}/${n+1} + C`,
        hint: 'Regla potencia inversa',
        explain: `El exponente sube de ${n} a ${n+1} y divides por ${n+1}.`,
        mode: 'mc'
      };
    },
  ],
  med: [
    () => ({ q: '∫ cos x dx', a: 'sin x + C', hint: '∫cos x dx = sin x + C', explain: 'La antiderivada del coseno es el seno.', mode: 'mc' }),
    () => ({ q: '∫ sin x dx', a: '-cos x + C', hint: '∫sin x dx = -cos x + C', explain: 'La antiderivada del seno es -coseno. Ojo al signo.', mode: 'input' }),
    () => ({ q: '∫ eˣ dx', a: 'eˣ + C', hint: 'La exponencial se integra a sí misma', explain: 'eˣ es su propia antiderivada: ∫eˣ dx = eˣ + C.', mode: 'mc' }),
    () => ({ q: '∫ 1/x dx', a: 'ln|x| + C', hint: '∫(1/x)dx = ln|x| + C', explain: 'La integral de 1/x es el logaritmo natural en valor absoluto.', mode: 'mc' }),
    () => {
      const a = rnd(2,5);
      return {
        q: `∫ e^(${a}x) dx`,
        a: `e^(${a}x)/${a} + C`,
        hint: 'Regla: ∫e^(ax) dx = e^(ax)/a + C',
        explain: `La constante ${a} pasa al denominador al integrar. Resultado: e^(${a}x)/${a} + C.`,
        mode: 'mc'
      };
    },
    () => {
      const a = rnd(2,5);
      return {
        q: `∫ ${a}cos x dx`,
        a: `${a}sin x + C`,
        hint: 'Constante multiplicativa sale de la integral',
        explain: `La constante ${a} sale de la integral: ${a}∫cos x dx = ${a}sin x + C.`,
        mode: 'mc'
      };
    },
  ],
  hard: [
    () => {
      const a = rnd(2,5);
      return {
        q: `∫ cos(${a}x) dx`,
        a: `sin(${a}x)/${a} + C`,
        hint: 'Sustitución u = ax',
        explain: `Sea u=${a}x, du=${a}dx. Entonces ∫cos(u)du/${a} = sin(u)/${a} = sin(${a}x)/${a} + C.`,
        mode: 'mc'
      };
    },
    () => {
      const a = rnd(2,5);
      return {
        q: `∫ sin(${a}x) dx`,
        a: `-cos(${a}x)/${a} + C`,
        hint: 'Sustitución u = ax',
        explain: `Sea u=${a}x, du=${a}dx. Entonces ∫sin(u)du/${a} = -cos(u)/${a} + C.`,
        mode: 'mc'
      };
    },
    () => ({ q: '∫ x·eˣ dx', a: 'eˣ(x - 1) + C', hint: 'Integración por partes: u=x, dv=eˣdx', explain: 'u=x, v=eˣ. Por partes: x·eˣ - ∫eˣdx = x·eˣ - eˣ = eˣ(x-1) + C.', mode: 'mc' }),
    () => ({ q: '∫ ln x dx', a: 'x·ln x - x + C', hint: 'Integración por partes: u=ln x, dv=dx', explain: 'u=ln x, v=x. Por partes: x·ln x - ∫x·(1/x)dx = x·ln x - x + C.', mode: 'mc' }),
    () => {
      const a = rnd(1,4), n = rnd(2,3);
      return {
        q: `∫ ${a}x·(x${sup(2)} + 1)${sup(n)} dx`,
        a: `(x²+1)${sup(n+1)}/${2*(n+1)} + C`,
        hint: 'Sustitución u = x²+1',
        explain: `Sea u=x²+1, du=2x dx. La integral se convierte en (${a}/2)∫u${sup(n)}du = (${a}/2)·u${sup(n+1)}/${n+1} + C.`,
        mode: 'mc'
      };
    },
    () => ({ q: '∫ sec²x dx', a: 'tan x + C', hint: '∫sec²x dx = tan x + C', explain: 'La antiderivada de sec²x es tan x, que es la derivada inversa de tan x.', mode: 'mc' }),
    () => ({ q: '∫ x·sin x dx', a: 'sin x - x·cos x + C', hint: 'Por partes: u=x, dv=sin x dx', explain: 'u=x, v=-cos x. Por partes: -x·cos x + ∫cos x dx = -x·cos x + sin x + C.', mode: 'mc' }),
  ]
};

// ─── Pool de preguntas ────────────────────────────────────────

function getPool() {
  const bank = topic === 'deriv' ? derivRules : integRules;
  if (diff === 'easy') return bank.easy;
  if (diff === 'med')  return [...bank.easy, ...bank.med];
  return [...bank.easy, ...bank.med, ...bank.hard];
}

// ─── Lógica de preguntas ─────────────────────────────────────

function nextQuestion() {
  if (qIndex >= TOTAL_Q || lives <= 0) { endGame(); return; }
  qIndex++;
  answered = false;

  const pool = getPool();
  const gen  = pool[Math.floor(Math.random() * pool.length)];
  currentQ   = gen();

  // Animar tarjeta
  const card = document.getElementById('question-card');
  card.classList.remove('pop-in');
  void card.offsetWidth;
  card.classList.add('pop-in');

  document.getElementById('pregunta').textContent  = currentQ.q;
  document.getElementById('hint-text').textContent = currentQ.hint;
  document.getElementById('hint-box').classList.remove('show');
  document.getElementById('feedback-box').innerHTML = '';
  document.getElementById('next-btn').style.display = 'none';

  updateUI();

  if (currentQ.mode === 'mc') {
    document.getElementById('mode-badge').textContent   = 'Opción múltiple';
    document.getElementById('mc-zone').style.display    = '';
    document.getElementById('input-zone').style.display = 'none';
    buildMC(currentQ.a, pool, gen);
  } else {
    document.getElementById('mode-badge').textContent    = 'Escribe la respuesta';
    document.getElementById('mc-zone').style.display     = 'none';
    document.getElementById('input-zone').style.display  = '';
    const input = document.getElementById('respuesta');
    input.value    = '';
    input.disabled = false;
    setTimeout(() => input.focus(), 100);
  }
}

function buildMC(correcta, pool, skipGen) {
  const wrongs = new Set();
  let tries = 0;
  while (wrongs.size < 3 && tries < 40) {
    tries++;
    const g = pool[Math.floor(Math.random() * pool.length)];
    if (g === skipGen) continue;
    const cand = g().a;
    if (cand !== correcta) wrongs.add(cand);
  }
  const opts = shuffle([correcta, ...[...wrongs].slice(0, 3)]);
  const zone = document.getElementById('mc-zone');
  zone.innerHTML = '';
  zone.className = 'options-grid';

  opts.forEach((o, i) => {
    const b = document.createElement('button');
    b.className = 'opt-btn';
    b.textContent = o;
    b.style.animationDelay = (i * 60) + 'ms';
    b.onclick = () => { if (!answered) pickMC(b, o, correcta); };
    zone.appendChild(b);
  });
}

function pickMC(btn, chosen, correcta) {
  answered = true;
  document.querySelectorAll('.opt-btn').forEach(b => {
    b.disabled = true;
    if (b.textContent === correcta) b.classList.add('reveal');
  });
  if (chosen === correcta) {
    btn.classList.remove('reveal');
    btn.classList.add('correct');
    onCorrect();
  } else {
    btn.classList.add('wrong');
    onWrong(correcta);
  }
}

function verificar() {
  if (answered) return;
  const input = document.getElementById('respuesta');
  const val   = input.value.trim();
  if (!val) return;
  answered = true;
  input.disabled = true;
  const norm = s => s.replace(/\s+/g, '').toLowerCase();
  if (norm(val) === norm(currentQ.a)) onCorrect();
  else onWrong(currentQ.a);
}

function onCorrect() {
  correct++; streak++;
  if (streak > maxStreak) maxStreak = streak;
  const bonus = streak >= 3 ? 5 : 0;
  xp += XP_PER_Q + bonus;

  let msg = `<div class="fb-icon">✓</div>
    <div class="fb-content">
      <strong>¡Correcto!</strong>
      <span>${currentQ.explain}</span>
      ${streak >= 3 ? `<span class="streak-badge">🔥 Racha x${streak} — +${bonus} XP extra</span>` : ''}
    </div>`;
  showFeedback(msg, 'ok');
  document.getElementById('hint-box').classList.add('show');
  updateUI();
  document.getElementById('next-btn').style.display = '';

  if (streak >= 3) launchConfetti();
}

function onWrong(correcta) {
  streak = 0; lives--;
  let msg = `<div class="fb-icon">✗</div>
    <div class="fb-content">
      <strong>Respuesta correcta: ${correcta}</strong>
      <span>${currentQ.explain}</span>
    </div>`;
  showFeedback(msg, 'err');
  document.getElementById('hint-box').classList.add('show');
  shakeCard();
  updateUI();
  if (lives <= 0) { setTimeout(endGame, 1400); return; }
  document.getElementById('next-btn').style.display = '';
}

function showFeedback(msg, type) {
  const box = document.getElementById('feedback-box');
  box.innerHTML = `<div class="feedback ${type}">${msg}</div>`;
  box.querySelector('.feedback').classList.add('slide-up');
}

function shakeCard() {
  const card = document.getElementById('question-card');
  card.classList.remove('shake');
  void card.offsetWidth;
  card.classList.add('shake');
}

// ─── Fin de partida ─────────────────────────────────────────

function endGame() {
  const pct = qIndex ? Math.round(correct / qIndex * 100) : 0;
  document.getElementById('stat-correct').textContent = correct + '/' + qIndex;
  document.getElementById('stat-streak').textContent  = maxStreak;
  document.getElementById('stat-xp').textContent      = xp;
  document.getElementById('stat-acc').textContent     = pct + '%';
  document.getElementById('end-emoji').textContent    = pct >= 80 ? '🏆' : pct >= 50 ? '📚' : '💪';
  document.getElementById('end-title').textContent    = pct >= 80 ? '¡Excelente trabajo!' : pct >= 50 ? '¡Buen intento!' : '¡Sigue practicando!';
  document.getElementById('end-sub').textContent      = `Respondiste correctamente el ${pct}% de los ejercicios.`;
  show('end-screen');
  if (pct >= 80) setTimeout(launchConfetti, 300);
}

// ─── Confetti ─────────────────────────────────────────────────

function launchConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  const ctx    = canvas.getContext('2d');
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
  canvas.style.display = 'block';

  const colors = ['#6366f1','#22c55e','#f59e0b','#ec4899','#14b8a6','#a855f7'];
  const pieces = Array.from({length: 80}, () => ({
    x: Math.random() * canvas.width,
    y: -10 - Math.random() * 100,
    r: 4 + Math.random() * 6,
    d: 2 + Math.random() * 3,
    color: colors[Math.floor(Math.random() * colors.length)],
    tilt: Math.random() * 10 - 5,
    tiltAngle: 0,
    tiltSpeed: 0.07 + Math.random() * 0.05
  }));

  let frame = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      ctx.beginPath();
      ctx.ellipse(p.x, p.y, p.r, p.r * 0.6, p.tilt, 0, 2 * Math.PI);
      ctx.fillStyle = p.color;
      ctx.fill();
      p.y += p.d;
      p.tiltAngle += p.tiltSpeed;
      p.tilt = Math.sin(p.tiltAngle) * 12;
      p.x += Math.sin(p.tiltAngle) * 0.5;
    });
    frame++;
    if (frame < 120) requestAnimationFrame(draw);
    else { ctx.clearRect(0, 0, canvas.width, canvas.height); canvas.style.display = 'none'; }
  }
  draw();
}