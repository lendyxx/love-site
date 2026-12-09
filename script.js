/* Лена — 6 месяцев */
(() => {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* ---------- данные ---------- */
  const START = new Date(2026, 5, 11, 0, 0, 0); // 11 июня 2026

  const TIMELINE = [
    { d: '27 марта', t: 'Первое сообщение', x: 'Я написал первым. Тогда это было просто сообщение, а теперь — начало всего.' },
    { d: '7 апреля', t: 'Первая встреча', x: 'Ты опоздала больше чем на час. Я ждал и почему-то совсем не злился — уже тогда было понятно, что подожду сколько нужно.' },
    { d: '30 мая', t: 'Наша первая фотка', x: 'Кадр, с которого начался весь этот архив.', p: ['05-30-first-photo.jpg'] },
    { d: '2 июня', t: 'Первое «люблю тебя»', x: 'Сказал первым и до сих пор считаю это лучшим своим решением.' },
    { d: '11 июня', t: 'Мы вместе', x: 'День, с которого считаются все наши месяцы. Именно он тикает в таймере наверху.' },
    { d: '28 июня', t: 'Море', x: 'Закат, вода и ты. Первая поездка с твоими друзьями — и сразу чувство, что я здесь свой.', p: ['06-28-sea.jpg'] },
    { d: '11 июля', t: 'Первый месяц', x: 'Один месяц — а казалось, что знаю тебя всю жизнь.', p: ['07-11-first-month.jpg'] },
    { d: '26 июля', t: 'Ружьё и родственники', x: 'Стреляли, потом знакомились с твоей семьёй. Волновался больше, чем на стрельбище.', p: ['07-26-gun.jpg'] },
    { d: '2 августа', t: 'Сапы на озере', x: 'Озеро, сапы и твои родители. Закат был ровно твоего цвета — пепельно-розовый.', p: ['08-02-sup.jpg'] },
    { d: '8 августа', t: 'Гендер-пати', x: 'Поехали к твоим родственникам и очень сильно напились. Подробности опустим, но было весело.', p: ['08-08-gender-party.jpg'] },
    { d: '15 августа', t: 'Палатки', x: 'Лес, палатки, твои друзья. Утро после — отдельная история.', p: ['08-15-tents.jpg'] },
    { d: '11 сентября', t: 'Игрушка в мидити', x: 'Выиграли пингвина в наушниках. Ты держишь его как трофей года — и это правда трофей.', p: ['09-11-toy.jpg'] },
    { d: '4 октября', t: 'Последняя гулянка перед отъездом', x: 'Гуляли так, будто пытались запастись этим вечером надолго. Мне и правда хватило.', p: ['10-04-last-1.jpg', '10-04-last-2.jpg'] },
    { d: '15 октября', t: 'Обезьянка', x: 'Я смотрел на обезьянку и представлял тебя. Звучит странно, но ты бы тоже умилилась.', p: ['10-15-monkey.jpg'] },
    { d: '21 октября', t: 'Встреча после разлуки', x: 'Первая встреча после моего отъезда. Момент, когда понимаешь: расстояние — это просто цифры.', p: ['10-21-reunion.jpg'] },
    { d: '19 ноября', t: 'Как модели', x: 'Поехали работать, а получилось фото на обложку. Ты вообще не старалась — и вышло лучше всех.', p: ['11-19-models.jpg'] },
    { d: '11 декабря', t: 'Полгода', x: '183 дня. И это только начало.', final: true }
  ];

  const GALLERY = [
    { f: 'g1.jpg', c: 'Золотой час у воды. Ты светишься, а я просто рядом.' },
    { f: 'g2.jpg', c: 'Палатки, стол и мы в своей стихии.' },
    { f: 'g3.jpg', c: 'Наша банда в лесу. Ты в центре, как всегда.' },
    { f: 'g4.jpg', c: 'Куда-то едем. Мне всё равно куда — лишь бы с тобой.' },
    { f: 'g5.jpg', c: 'Розы. 11 сентября, твой день.' },
    { f: 'g6.jpg', c: 'Ты дуешься, а я уже смеюсь.' },
    { f: 'g7.jpg', c: '23:28. Созвон, который не хотелось заканчивать.' },
    { f: 'g8.jpg', c: '«Первый столб наш». Твоя подпись на кадре.' }
  ];

  const LETTERS = [
    { l: 'когда грустно', x: 'Если ты это открыла — значит, день не задался. Во-первых, ты самая красивая, даже когда грустная. Во-вторых, всё это временно, а я — нет. Напиши мне, я позвоню. Даже если три часа ночи.' },
    { l: 'когда скучаешь', x: 'Тогда скучаем вместе. Я тоже считаю дни и тоже пересматриваю наши фотки. Осталось недолго — и я снова буду рядом, обнимать слишком крепко и говорить, что соскучился.' },
    { l: 'когда злишься на меня', x: 'Ты имеешь полное право. Я бываю невыносим. Но обещаю: я слушаю, я слышу и я не собираюсь никуда уходить. Скажи мне, что не так, — я правда хочу понимать.' },
    { l: 'просто так', x: 'Просто так: ты — лучшее, что случилось со мной в этом году. И в следующем будет так же. Я тебя очень люблю.' }
  ];

  const COUPONS = [
    { t: 'Завтрак в постель', d: 'С кофе и поцелуем, без напоминаний.' },
    { t: 'Массаж 30 минут', d: 'Шея, плечи, спина. И ни слова нытья.' },
    { t: 'Свидание по твоему сценарию', d: 'Ты выбираешь всё. Я плачу и не спорю.' },
    { t: 'День без телефона', d: 'Оба кладём телефоны в ящик и не достаём.' },
    { t: 'Любой каприз', d: 'Один раз. В разумных пределах. Пределы широкие.' }
  ];

  const QUIZ = [
    { q: 'Кто написал первым 27 марта?', a: ['Никита', 'Лена', 'Оба одновременно'], c: 0 },
    { q: 'На сколько ты опоздала на первую встречу?', a: ['На 10 минут', 'На полчаса', 'Больше часа'], c: 2 },
    { q: 'Кто первым сказал «люблю тебя»?', a: ['Никита', 'Лена', 'Сказали хором'], c: 0 },
    { q: 'Что мы выиграли в мидити 11 сентября?', a: ['Пингвина в наушниках', 'Медведя', 'Ничего, просто гуляли'], c: 0 },
    { q: 'Сколько дней в наших первых полгодах?', a: ['180', '183', '200'], c: 1 }
  ];

  /* ---------- таймер ---------- */
  const timer = $('#timer');
  const pad = (n) => String(n).padStart(2, '0');
  const UNITS = {
    d: ['день', 'дня', 'дней'],
    h: ['час', 'часа', 'часов'],
    m: ['минута', 'минуты', 'минут'],
    s: ['секунда', 'секунды', 'секунд']
  };

  function plural(n, forms) {
    const a = Math.abs(n) % 100;
    const b = a % 10;
    if (a > 10 && a < 20) return forms[2];
    if (b === 1) return forms[0];
    if (b >= 2 && b <= 4) return forms[1];
    return forms[2];
  }

  function setUnit(key, value) {
    $('[data-t="' + key + '"]', timer).textContent = value;
    $('[data-l="' + key + '"]', timer).textContent = plural(value, UNITS[key]);
  }

  function tick() {
    let ms = Date.now() - START.getTime();
    if (ms < 0) ms = 0;
    setUnit('d', Math.floor(ms / 864e5));
    setUnit('h', Math.floor(ms / 36e5) % 24);
    setUnit('m', Math.floor(ms / 6e4) % 60);
    setUnit('s', Math.floor(ms / 1e3) % 60);
  }
  tick();
  setInterval(tick, 1000);

  /* ---------- таймлайн ---------- */
  $('#timeline').innerHTML = TIMELINE.map((e) => {
    const cls = ['tl__item'];
    if (e.final) cls.push('is-final');
    if (!e.p) cls.push('is-text');
    if (e.p && e.p.length > 1) cls.push('is-two');
    return `
    <article class="${cls.join(' ')}" data-reveal>
      <span class="tl__dot"></span>
      <div class="tl__body">
        <p class="tl__date">${e.d}</p>
        <h3 class="tl__title">${e.t}</h3>
        <p class="tl__text">${e.x}</p>
      </div>
      ${e.p ? `<div class="tl__photos${e.p.length > 1 ? ' is-two' : ''}">${e.p.map((f) =>
        `<img src="photos/${f}" alt="" loading="lazy" data-zoom>`).join('')}</div>` : ''}
    </article>`;
  }).join('');

  /* ---------- галерея ---------- */
  $('#gallery-grid').innerHTML = GALLERY.map((g, i) => `
    <figure data-reveal>
      <img src="photos/${g.f}" alt="" loading="lazy" data-zoom>
      <figcaption>${g.c}</figcaption>
    </figure>`).join('');

  /* ---------- письма ---------- */
  $('#letters-list').innerHTML = LETTERS.map((l) => `
    <div class="letter" data-reveal tabindex="0" role="button" aria-expanded="false">
      <div class="letter__head">
        <span class="letter__seal">♥</span>
        <span class="letter__label">${l.l}</span>
        <span class="letter__more">открыть</span>
      </div>
      <div class="letter__body"><div><p>${l.x}</p></div></div>
    </div>`).join('');

  $('#letters-list').addEventListener('click', (e) => {
    const card = e.target.closest('.letter');
    if (!card) return;
    card.classList.toggle('open');
    card.setAttribute('aria-expanded', card.classList.contains('open'));
    $('.letter__more', card).textContent = card.classList.contains('open') ? 'закрыть' : 'открыть';
  });

  $('#letters-list').addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const card = e.target.closest('.letter');
    if (!card) return;
    e.preventDefault();
    card.click();
  });

  /* ---------- купоны ---------- */
  const CKEY = 'ln_coupons_v1';
  let used = [];
  try { used = JSON.parse(localStorage.getItem(CKEY) || '[]'); } catch (_) { used = []; }

  function renderCoupons() {
    $('#coupons-list').innerHTML = COUPONS.map((c, i) => `
      <button class="coupon${used.includes(i) ? ' done' : ''}" data-i="${i}" type="button" data-reveal>
        <span class="coupon__num">${pad(i + 1)}</span>
        <span class="coupon__body"><b>${c.t}</b><em>${c.d}</em></span>
        <span class="coupon__act">${used.includes(i) ? 'активирован' : 'активировать'}</span>
      </button>`).join('');
  }
  renderCoupons();

  $('#coupons-list').addEventListener('click', (e) => {
    const card = e.target.closest('.coupon');
    if (!card) return;
    const i = Number(card.dataset.i);
    if (used.includes(i)) {
      used = used.filter((x) => x !== i);
    } else {
      used.push(i);
      burst(card, 10);
    }
    localStorage.setItem(CKEY, JSON.stringify(used));
    renderCoupons();
    observeReveal();
  });

  /* ---------- викторина ---------- */
  const quizEl = $('#quiz-box');
  let qi = 0;
  let qScore = 0;

  function renderQuiz() {
    if (qi >= QUIZ.length) {
      const res = qScore === 5 ? ['Пять из пяти.', 'Ты помнишь всё. Я тоже — каждую мелочь.']
        : qScore >= 3 ? ['Хороший результат.', 'Главное ты помнишь: мы вместе.']
        : ['Ну и ладно.', 'Главное — мы есть друг у друга. Остальное подтянем.'];
      quizEl.innerHTML = `<div class="quiz__res">
        <h3>${qScore} из ${QUIZ.length}</h3>
        <p>${res[0]} ${res[1]}</p>
        <button class="btn btn--sm" id="quiz-again" type="button">ещё раз</button>
      </div>`;
      $('#quiz-again').addEventListener('click', () => { qi = 0; qScore = 0; renderQuiz(); });
      return;
    }
    const q = QUIZ[qi];
    quizEl.innerHTML = `
      <div class="quiz__top"><span>вопрос ${qi + 1} / ${QUIZ.length}</span><span>${qScore} верно</span></div>
      <p class="quiz__q">${q.q}</p>
      <div class="quiz__opts">${q.a.map((t, j) =>
        `<button class="quiz__opt" data-j="${j}" type="button">${t}</button>`).join('')}</div>
      <p class="quiz__feed" id="quiz-feed"></p>`;
  }
  renderQuiz();

  quizEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.quiz__opt');
    if (!btn || quizEl.dataset.locked) return;
    quizEl.dataset.locked = '1';
    const q = QUIZ[qi];
    const j = Number(btn.dataset.j);
    const opts = $$('.quiz__opt', quizEl);
    opts.forEach((o) => { o.disabled = true; });
    opts[q.c].classList.add('ok');
    const good = j === q.c;
    if (!good) btn.classList.add('no');
    if (good) qScore++;
    const feed = $('#quiz-feed');
    feed.innerHTML = good
      ? 'Верно. <b>Ты помнишь всё, как и я</b>'
      : `Почти. Правильно: <b>${q.a[q.c]}</b>.`;
    const next = document.createElement('button');
    next.className = 'btn btn--sm';
    next.type = 'button';
    next.textContent = qi === QUIZ.length - 1 ? 'итог' : 'дальше';
    next.addEventListener('click', () => {
      qi++;
      delete quizEl.dataset.locked;
      renderQuiz();
    });
    feed.appendChild(next);
  });

  /* ---------- пазл 3×3 ---------- */
  const puzzleEl = $('#puzzle');
  const wrapEl = $('#puzzle-wrap');
  const PUZ_IMG = 'photos/05-30-first-photo.jpg';
  const EMPTY = 8;
  let order = [];
  let solved = false;

  function posStyle(tile) {
    const col = tile % 3;
    const row = Math.floor(tile / 3);
    return `background-image:url(${PUZ_IMG});background-position:${col * 50}% ${row * 50}%`;
  }

  function drawPuzzle() {
    puzzleEl.innerHTML = order.map((tile, pos) =>
      `<button type="button" data-pos="${pos}" class="${tile === EMPTY ? 'empty' : ''}"
        style="${tile === EMPTY ? '' : posStyle(tile)}" aria-label="плитка"></button>`).join('');
  }

  function neighbors(a, b) {
    const ar = Math.floor(a / 3), ac = a % 3;
    const br = Math.floor(b / 3), bc = b % 3;
    return Math.abs(ar - br) + Math.abs(ac - bc) === 1;
  }

  function shufflePuzzle() {
    order = [0, 1, 2, 3, 4, 5, 6, 7, 8];
    solved = false;
    wrapEl.classList.remove('solved', 'hint');
    let emptyPos = 8;
    for (let k = 0; k < 220; k++) {
      const cand = [];
      for (let p = 0; p < 9; p++) if (neighbors(p, emptyPos)) cand.push(p);
      const pick = cand[Math.floor(Math.random() * cand.length)];
      order[emptyPos] = order[pick];
      order[pick] = EMPTY;
      emptyPos = pick;
    }
    if (order.every((v, i) => v === i)) shufflePuzzle();
    drawPuzzle();
  }

  function isSolved() {
    return order.every((v, i) => v === i);
  }

  puzzleEl.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-pos]');
    if (!btn || solved) return;
    const pos = Number(btn.dataset.pos);
    const emptyPos = order.indexOf(EMPTY);
    if (!neighbors(pos, emptyPos)) return;
    order[emptyPos] = order[pos];
    order[pos] = EMPTY;
    drawPuzzle();
    if (isSolved()) {
      solved = true;
      wrapEl.classList.add('solved');
      wrapEl.classList.remove('hint');
      burst(wrapEl, 16);
    }
  });

  $('#puzzle-shuffle').addEventListener('click', shufflePuzzle);
  $('#puzzle-hint').addEventListener('click', () => {
    wrapEl.classList.toggle('hint');
  });
  shufflePuzzle();

  /* ---------- найди пару ---------- */
  const PAIRS = ['g1.jpg', 'g2.jpg', 'g4.jpg', 'g6.jpg', 'g7.jpg', 'g8.jpg'];
  const memoryEl = $('#memory');
  let deck = [];
  let flipped = [];
  let found = 0;
  let lock = false;

  function newMemory() {
    deck = PAIRS.flatMap((f, i) => [{ f, i }, { f, i }]);
    for (let k = deck.length - 1; k > 0; k--) {
      const j = Math.floor(Math.random() * (k + 1));
      [deck[k], deck[j]] = [deck[j], deck[k]];
    }
    flipped = [];
    found = 0;
    lock = false;
    $('#memory-score').textContent = 'найдено 0 / 6';
    memoryEl.innerHTML = deck.map((c, k) =>
      `<button class="mcard" type="button" data-k="${k}"><img src="photos/${c.f}" alt="" loading="lazy"></button>`).join('');
  }

  memoryEl.addEventListener('click', (e) => {
    const card = e.target.closest('.mcard');
    if (!card || lock || card.classList.contains('open') || card.classList.contains('done')) return;
    card.classList.add('open');
    flipped.push(Number(card.dataset.k));
    if (flipped.length < 2) return;

    const [a, b] = flipped;
    if (deck[a].i === deck[b].i) {
      $$('.mcard', memoryEl).forEach((c) => {
        const k = Number(c.dataset.k);
        if (k === a || k === b) c.classList.add('done');
      });
      flipped = [];
      found++;
      $('#memory-score').textContent = `найдено ${found} / 6`;
      burst(card, 8);
      if (found === 6) setTimeout(() => burst(memoryEl, 20), 200);
    } else {
      lock = true;
      setTimeout(() => {
        $$('.mcard', memoryEl).forEach((c) => {
          const k = Number(c.dataset.k);
          if (k === a || k === b) c.classList.remove('open');
        });
        flipped = [];
        lock = false;
      }, 700);
    }
  });

  $('#memory-restart').addEventListener('click', newMemory);
  newMemory();

  /* ---------- лайтбокс ---------- */
  const lb = $('#lb');
  const lbImg = $('#lb-img');

  document.addEventListener('click', (e) => {
    const img = e.target.closest('[data-zoom]');
    if (!img) return;
    lbImg.src = img.src;
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
  });

  function closeLb() {
    lb.hidden = true;
    document.body.style.overflow = '';
  }
  lb.addEventListener('click', closeLb);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLb(); });

  /* ---------- лепестки ---------- */
  const COLORS = ['#D7BDBB', '#EDDFDD', '#B08F8D', '#16795C', '#0F5D48'];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  function petal(x, y, count) {
    if (reduce.matches) return;
    const live = $$('.petal').length;
    if (live > 44) return;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('i');
      p.className = 'petal';
      const size = 7 + Math.random() * 8;
      p.style.cssText = `
        left:${x + (Math.random() - .5) * 70}px;
        top:${y + (Math.random() - .5) * 30}px;
        width:${size}px;height:${size}px;
        background:${COLORS[Math.floor(Math.random() * COLORS.length)]};
        --dx:${(Math.random() - .5) * 160}px;
        --rot:${Math.random() * 720 - 360}deg;
        --dur:${2.4 + Math.random() * 2}s;
        opacity:${.5 + Math.random() * .4};`;
      p.addEventListener('animationend', () => p.remove());
      document.body.appendChild(p);
    }
  }

  function burst(el, n) {
    const r = el.getBoundingClientRect();
    petal(r.left + r.width / 2, r.top + r.height / 2, n);
  }

  document.addEventListener('click', (e) => {
    if (e.target.closest('.puzzle, .memory')) return;
    petal(e.clientX, e.clientY, 3);
  });

  $('#final-btn').addEventListener('click', (e) => {
    burst(e.currentTarget, 24);
  });

  /* ---------- сердечки на фоне ---------- */
  const HEART = 'M16 27.5C10 23 3 18.4 3 11.9 3 8 6 5 9.5 5c2.6 0 5 1.5 6.5 3.7C17.5 6.5 19.9 5 22.5 5 26 5 29 8 29 11.9c0 6.5-7 11.1-13 15.6z';

  const HEART_COLORS = ['#D7BDBB', '#C9A2A2', '#E5C9CA'];

  $$('.sec').forEach((sec) => {
    const box = document.createElement('div');
    box.className = 'hearts';
    box.setAttribute('aria-hidden', 'true');
    const count = sec.id === 'story' ? 80 : sec.id === 'final' ? 8 : 15;
    for (let i = 0; i < count; i++) {
      const size = 16 + Math.random() * 84;
      box.insertAdjacentHTML('beforeend', `<svg viewBox="0 0 32 32" style="
        left:${(Math.random() * 96).toFixed(1)}%;
        top:${(Math.random() * 94).toFixed(1)}%;
        width:${size.toFixed(0)}px;height:${size.toFixed(0)}px;
        fill:${HEART_COLORS[i % HEART_COLORS.length]};
        opacity:${(0.26 + Math.random() * 0.3).toFixed(2)};
        --r:${(Math.random() * 44 - 22).toFixed(0)}deg;
        animation-duration:${(16 + Math.random() * 24).toFixed(0)}s;
        animation-delay:-${(Math.random() * 20).toFixed(0)}s"><path d="${HEART}"/></svg>`);
    }
    sec.prepend(box);
  });

  // анимация только у видимых слоёв — иначе телефон греется на длинной истории
  const heartIO = new IntersectionObserver((entries) => {
    entries.forEach((en) => en.target.classList.toggle('is-paused', !en.isIntersecting));
  }, { rootMargin: '200px 0px' });
  $$('.hearts').forEach((h) => heartIO.observe(h));

  /* ---------- появление при скролле ---------- */
  let io = null;
  function observeReveal() {
    if (!io) {
      io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('in');
            io.unobserve(en.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    }
    $$('[data-reveal]').forEach((el) => {
      if (!el.classList.contains('in')) io.observe(el);
    });
  }
  observeReveal();
})();
