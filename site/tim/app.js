/* Tims plugg – quiz för åk 8 vårtermin. Statisk sajt, resultat sparas i webbläsarens localStorage. */
(function () {
  'use strict';

  var ORDER = ['biologi', 'engelska', 'fysik', 'geografi', 'hkk', 'historia', 'kemi',
               'matematik', 'tyska', 'religion', 'samhalle', 'svenska', 'teknik'];
  var DATA = window.QUIZDATA || {};
  var SUBJECTS = ORDER.filter(function (id) { return DATA[id]; }).map(function (id) { return DATA[id]; });
  var KEY = 'timquiz.v1';
  var QPER_MIX = 12;
  var DONE = 80, STAR1 = 60, STAR3 = 90;   /* delmål: 80 % = Del klar, 90 % = tre stjärnor */
  var WEEKGOAL = 4;                         /* övningsdagar per vecka */
  var NIVA = {
    E: { namn: 'E-nivå', sub: 'Grunderna' },
    C: { namn: 'C-nivå', sub: 'Förstå och förklara' },
    A: { namn: 'A-nivå', sub: 'Resonera och värdera' }
  };
  var app = document.getElementById('app');

  /* ---------- lagring ---------- */
  var mem = { v: 1, attempts: [] };
  function load() {
    try {
      var raw = window.localStorage.getItem(KEY);
      if (raw) { var o = JSON.parse(raw); if (o && o.attempts) return o; }
    } catch (e) { /* ignoreras, vi kör då i minnet */ }
    return mem;
  }
  function save(o) {
    mem = o;
    try { window.localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { /* privat läge */ }
  }
  /* ---------- delad historik via API (valfritt, se config.js) ---------- */
  var CFG = window.QUIZ_CONFIG || {};
  var API = String(CFG.api || '').replace(/\/+$/, '');
  var PERSON = CFG.person || 'tim';
  var sync = { state: API ? 'idle' : 'local', at: 0, busy: false, again: false };

  function newId(t) { return PERSON + '-' + t.toString(36) + '-' + Math.random().toString(36).slice(2, 8); }
  function legacyId(a) { return PERSON + '-' + a.t + '-' + a.s + '-' + a.v; }
  function addAttempt(s, v, c, n) {
    var o = load();
    var t = Date.now();
    o.attempts.push({ id: newId(t), p: PERSON, s: s, v: v, t: t, c: c, n: n });
    save(o);
  }
  function syncText() {
    if (sync.state === 'local') return 'Resultaten sparas bara på den här enheten.';
    if (sync.state === 'ok') return 'Synkad med servern ' + fmtTime(sync.at) + '.';
    if (sync.state === 'offline') return 'Ingen kontakt med servern just nu. Resultaten sparas på enheten och skickas senare.';
    return 'Synkar med servern…';
  }
  function showSync() {
    var el = document.getElementById('syncst');
    if (el) el.textContent = syncText();
  }
  function rerenderIfIdle() {
    var v = app.getAttribute('data-view');
    var y = window.scrollY;
    if (v === 'home') home();
    else if (v === 'history') history(app.getAttribute('data-filter') || null);
    else return;
    window.scrollTo(0, y);
  }
  function req(url, opt) {
    var ctl = typeof AbortController === 'function' ? new AbortController() : null;
    var timer = ctl ? setTimeout(function () { ctl.abort(); }, 8000) : null;
    opt = opt || {};
    if (ctl) opt.signal = ctl.signal;
    return fetch(url, opt).then(function (r) {
      if (timer) clearTimeout(timer);
      if (!r.ok) throw new Error('http ' + r.status);
      return r.json();
    }, function (e) { if (timer) clearTimeout(timer); throw e; });
  }
  function syncNow() {
    if (!API || typeof fetch !== 'function') return;
    if (sync.busy) { sync.again = true; return; }
    sync.busy = true; sync.again = false; sync.state = 'idle'; showSync();

    var o = load();
    o.attempts.forEach(function (a) { if (!a.id) a.id = legacyId(a); a.p = PERSON; });
    save(o);
    var pending = o.attempts.filter(function (a) { return !a.ok; });
    var batch = pending.slice(0, 200);
    var more = pending.length > batch.length;
    var sent = {};
    batch.forEach(function (a) { sent[a.id] = 1; });

    var post = batch.length
      ? req(API + '/api/attempts', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(batch.map(function (a) { return { id: a.id, p: PERSON, s: a.s, v: a.v, t: a.t, c: a.c, n: a.n }; }))
        })
      : Promise.resolve();

    post.then(function () { return req(API + '/api/attempts?person=' + encodeURIComponent(PERSON)); })
      .then(function (j) {
        var cur = load(), byId = {}, before = cur.attempts.length;
        cur.attempts.forEach(function (a) { byId[a.id] = a; if (sent[a.id]) a.ok = true; });
        (j.attempts || []).forEach(function (r) {
          if (byId[r.id]) { byId[r.id].ok = true; return; }
          cur.attempts.push({ id: r.id, p: r.p, s: r.s, v: r.v, t: r.t, c: r.c, n: r.n, ok: true });
        });
        cur.attempts.sort(function (a, b) { return a.t - b.t; });
        save(cur);
        sync.state = 'ok'; sync.at = Date.now(); sync.busy = false;
        showSync();
        if (cur.attempts.length !== before) rerenderIfIdle();
        if (more || sync.again) syncNow();
      })
      .catch(function () { sync.state = 'offline'; sync.busy = false; showSync(); });
  }

  /* ---------- hjälpfunktioner ---------- */
  function h(tag, attrs, kids) {
    var el = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === 'class') el.className = attrs[k];
      else if (k === 'text') el.textContent = attrs[k];
      else if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), attrs[k]);
      else el.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (k) { if (k) el.appendChild(typeof k === 'string' ? document.createTextNode(k) : k); });
    return el;
  }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function cls(p) { return p === null ? 'none' : p >= 80 ? 'good' : p >= 60 ? 'mid' : 'bad'; }
  function pct(a) { return a.n ? Math.round(100 * a.c / a.n) : 0; }
  function fmtDate(t) {
    var d = new Date(t);
    return d.getDate() + '/' + (d.getMonth() + 1);
  }
  function forSubject(att, id) { return att.filter(function (a) { return a.s === id; }); }
  function avgLast(att, n) {
    var l = att.slice(-n);
    if (!l.length) return null;
    return Math.round(l.reduce(function (s, a) { return s + pct(a); }, 0) / l.length);
  }
  function qs(sel) { return app.querySelector(sel); }

  /* ---------- delmål ---------- */
  function bestOf(att, sid, vi) {
    var b = null;
    att.forEach(function (a) { if (a.s === sid && a.v === vi) { var p = pct(a); if (b === null || p > b) b = p; } });
    return b;
  }
  function nStars(b) { return b === null ? 0 : b >= STAR3 ? 3 : b >= DONE ? 2 : b >= STAR1 ? 1 : 0; }
  function starStr(n) { return '★★★'.slice(0, n) + '☆☆☆'.slice(0, 3 - n); }
  function isDone(att, s, i) { var b = bestOf(att, s.id, i); return b !== null && b >= DONE; }
  function klara(s, att) { var n = 0; s.varianter.forEach(function (v, i) { if (isDone(att, s, i)) n++; }); return n; }
  function nextGoal(s, att) {
    for (var i = 0; i < s.varianter.length; i++) if (!isDone(att, s, i)) return i;
    return -1;
  }
  function levelDone(s, att, niva) {
    var any = false;
    for (var i = 0; i < s.varianter.length; i++) {
      if ((s.varianter[i].niva || '') !== niva) continue;
      any = true;
      if (!isDone(att, s, i)) return false;
    }
    return any;
  }
  function weekStart() {
    var d = new Date(); d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
    return d.getTime();
  }
  function daysThisWeek(att) {
    var ws = weekStart(), set = {};
    att.forEach(function (a) {
      if (a.t >= ws) { var d = new Date(a.t); set[d.getFullYear() + '-' + d.getMonth() + '-' + d.getDate()] = 1; }
    });
    return Object.keys(set).length;
  }
  /* svaga frågor sparas bara på den här enheten */
  function wrongMap() { var o = load(); return o.wrong || {}; }
  function markQ(id, ok) {
    var o = load();
    o.wrong = o.wrong || {};
    if (ok) delete o.wrong[id]; else o.wrong[id] = 1;
    save(o);
  }
  function qById(id) {
    var m = /^([a-z0-9]+)-(\d+)-(\d+)$/.exec(id);
    if (!m || !DATA[m[1]]) return null;
    var v = DATA[m[1]].varianter[+m[2]];
    return v && v.f[+m[3]] ? v.f[+m[3]] : null;
  }
  function weakIds(s) {
    var w = wrongMap();
    return Object.keys(w).filter(function (id) { return id.indexOf(s.id + '-') === 0 && qById(id); });
  }

  /* ---------- översikt ---------- */
  var open = null;
  function home() {
    window.scrollTo(0, 0);
    var att = load().attempts;
    app.innerHTML = '';
    app.setAttribute('data-view', 'home');
    var total = att.length;
    var avgAll = avgLast(att, 30);
    var partsDone = 0, partsAll = 0;
    SUBJECTS.forEach(function (s) { partsDone += klara(s, att); partsAll += s.varianter.length; });

    app.appendChild(h('h1', { text: 'Tims plugg' }));
    app.appendChild(h('p', { class: 'sub', text: 'Årskurs 8, vårterminen. Välj ämne, ta dig igenom delarna och följ hur det går.' }));
    app.appendChild(h('p', { class: 'note', id: 'syncst', style: 'margin:-10px 0 14px', text: syncText() }));

    var days = daysThisWeek(att);
    var dots = '';
    for (var d = 0; d < Math.max(WEEKGOAL, days); d++) dots += d < days ? '● ' : '○ ';
    app.appendChild(h('div', { class: 'week' + (days >= WEEKGOAL ? ' met' : '') }, [
      h('div', null, [
        h('b', { text: 'Veckans mål: öva ' + WEEKGOAL + ' dagar' }),
        h('div', { class: 'meta', text: days >= WEEKGOAL ? 'Målet för veckan är klart. Bra jobbat!' : (days + ' av ' + WEEKGOAL + ' dagar hittills. En del om dagen räcker.') })
      ]),
      h('div', { class: 'dots', text: dots })
    ]));

    app.appendChild(h('div', { class: 'summary' }, [
      h('div', { class: 'stat' }, [h('b', { text: partsDone + '/' + partsAll }), h('span', { text: 'delar klara' })]),
      h('div', { class: 'stat' }, [h('b', { text: String(total) }), h('span', { text: 'genomförda quiz' })]),
      h('div', { class: 'stat' }, [h('b', { text: avgAll === null ? '–' : avgAll + ' %' }), h('span', { text: 'snitt senaste 30' })])
    ]));

    /* nästa mål: svagaste ämnet med något kvar att göra, annars det ämne med minst klart */
    var focus = null;
    SUBJECTS.forEach(function (s) {
      if (nextGoal(s, att) < 0) return;
      var a = avgLast(forSubject(att, s.id), 5);
      var score = a === null ? 1000 + klara(s, att) : a;
      if (focus === null || score < focus.score) focus = { s: s, score: score, a: a };
    });
    if (focus) {
      var gi = nextGoal(focus.s, att);
      app.appendChild(h('div', { class: 'tip' }, [
        h('b', { text: 'Nästa mål: ' }),
        focus.s.namn + ', Del ' + (gi + 1) + ' (' + focus.s.varianter[gi].namn + ').' + (focus.a !== null && focus.a < 80 ? ' Snittet är ' + focus.a + ' %, så här lönar det sig att lägga tid.' : ''),
        h('div', null, [h('button', { class: 'btn', style: 'margin-top:8px', text: 'Börja Del ' + (gi + 1), onclick: function () { start(focus.s, gi); } })])
      ]));
    }

    var grid = h('div', { class: 'grid' });
    SUBJECTS.forEach(function (s) { grid.appendChild(subjectCard(s, att)); });
    app.appendChild(grid);

    app.appendChild(h('div', { class: 'foot' }, [
      h('button', { class: 'btn', text: 'Historik', onclick: function () { history(null); } }),
      h('button', { class: 'btn sec', text: 'Kopiera resultat', onclick: exportView }),
      h('button', { class: 'btn ghost', text: 'Nollställ', onclick: resetAll })
    ]));
    app.appendChild(h('p', { class: 'note', text: API
      ? 'Resultaten sparas på servern och syns på alla enheter. En kopia ligger också i den här webbläsaren. Listan över svaga frågor finns bara på den här enheten.'
      : 'Resultaten sparas i den här webbläsaren på den här enheten. Rensar du webbläsardata försvinner de.' }));
  }

  function partButton(s, i, att, isNext) {
    var v = s.varianter[i];
    var vs = att.filter(function (a) { return a.s === s.id && a.v === i; });
    var best = bestOf(att, s.id, i);
    var n = nStars(best);
    var last = vs.length ? vs[vs.length - 1] : null;
    var cn = 'var' + (isNext ? ' next' : '') + (n >= 2 ? ' done' : '');
    var kids = [
      h('span', { class: 't', text: 'Del ' + (i + 1) + ' · ' + v.namn }),
      h('span', { class: 'd', text: v.beskr + ' · ' + v.f.length + ' frågor' + (isNext ? ' · nästa mål' : '') }),
      h('span', { class: 's' }, [
        h('span', { class: 'stars s' + n, text: starStr(n) }),
        h('span', { class: 'sp ' + cls(last ? pct(last) : null), text: last ? 'senast ' + pct(last) + ' %' + (vs.length > 1 ? ' (bäst ' + best + ')' : '') : 'Ej gjord' })
      ])
    ];
    return h('button', { class: cn, onclick: function () { start(s, i); } }, kids);
  }

  function subjectCard(s, att) {
    var mine = forSubject(att, s.id);
    var avg = avgLast(mine, 5);
    var c = cls(avg);
    var nDone = klara(s, att), nAll = s.varianter.length;
    var isOpen = open === s.id;
    var meta = mine.length ? mine.length + ' försök · snitt ' + avg + ' % · senast ' + fmtDate(mine[mine.length - 1].t) : 'Inte påbörjat';
    var head = h('button', {
      class: 'card-head', 'aria-expanded': String(isOpen),
      onclick: function () { open = isOpen ? null : s.id; home(); }
    }, [
      h('span', { class: 'ico', text: s.ikon }),
      h('div', null, [
        h('div', { class: 'name', text: s.namn }),
        h('div', { class: 'meta', text: meta }),
        h('div', { class: 'bar' }, [h('i', { class: c, style: 'width:' + Math.round(100 * nDone / nAll) + '%' })])
      ]),
      h('span', { class: 'pct ' + c, text: nDone + '/' + nAll })
    ]);
    var card = h('div', { class: 'card' }, [head]);
    if (!isOpen) return card;

    var body = h('div', { class: 'card-body' });
    var goal = nextGoal(s, att);
    var leveled = s.varianter.some(function (v) { return v.niva; });
    var shown = {};
    s.varianter.forEach(function (v, i) {
      var nv = v.niva || '';
      if (leveled && !shown[nv]) {
        shown[nv] = 1;
        var info = NIVA[nv] || { namn: nv, sub: '' };
        var inLvl = s.varianter.filter(function (x) { return (x.niva || '') === nv; }).length;
        var doneLvl = 0;
        s.varianter.forEach(function (x, k) { if ((x.niva || '') === nv && isDone(att, s, k)) doneLvl++; });
        body.appendChild(h('div', { class: 'lvl' + (doneLvl === inLvl ? ' ok' : '') }, [
          h('b', { text: (doneLvl === inLvl ? '🏅 ' : '') + info.namn + ' · ' + info.sub }),
          h('span', { text: doneLvl + ' av ' + inLvl + ' delar klara' })
        ]));
      }
      body.appendChild(partButton(s, i, att, i === goal));
    });
    body.appendChild(h('div', { class: 'lvl' }, [h('b', { text: 'Repetera' }), h('span', { text: 'Håll kunskapen vid liv' })]));
    body.appendChild(h('button', { class: 'var', onclick: function () { start(s, 'mix'); } }, [
      h('span', { class: 't', text: 'Blandat' }),
      h('span', { class: 'd', text: QPER_MIX + ' slumpade frågor från alla delar' }),
      h('span', { class: 's' }, [lastMix(mine) === null ? null : h('span', { class: 'sp ' + cls(lastMix(mine)), text: 'senast ' + lastMix(mine) + ' %' })])
    ]));
    var wk = weakIds(s).length;
    if (wk) {
      body.appendChild(h('button', { class: 'var', onclick: function () { start(s, 'weak'); } }, [
        h('span', { class: 't', text: 'Svaga frågor (' + wk + ')' }),
        h('span', { class: 'd', text: 'Frågor du svarat fel på. Rätt svar tar bort dem från listan.' })
      ]));
    }
    if (mine.length) {
      var hist = mine.slice(-3).reverse().map(function (a) {
        var vn = a.v === 'mix' ? 'Blandat' : (s.varianter[a.v] ? 'Del ' + (a.v + 1) : '?');
        return fmtDate(a.t) + ' ' + vn + ' ' + a.c + '/' + a.n;
      });
      body.appendChild(h('div', { class: 'hist' }, [h('b', { text: 'Senaste: ' }), hist.join('  ·  ')]));
      body.appendChild(h('button', { class: 'btn sec', style: 'margin-top:12px', text: 'Hela historiken i ' + s.namn, onclick: function () { history(s.id); } }));
    }
    card.appendChild(body);
    return card;
  }
  function lastMix(mine) {
    var m = mine.filter(function (a) { return a.v === 'mix'; });
    return m.length ? pct(m[m.length - 1]) : null;
  }

  /* ---------- frågor ---------- */
  function mk(raw, id) {
    if (Array.isArray(raw)) {
      return { t: 'mc', id: id, raw: raw, q: raw[0], right: raw[1], expl: raw[5], ctx: raw[6] || '',
               opts: shuffle([0, 1, 2, 3].map(function (k) { return { t: raw[k + 1], ok: k === 0 }; })) };
    }
    if (raw.t === 'multi') {
      return { t: 'multi', id: id, raw: raw, q: raw.q, expl: raw.expl, ctx: raw.ctx || '',
               opts: shuffle(raw.ok.map(function (x) { return { t: x, ok: true }; }).concat(raw.no.map(function (x) { return { t: x, ok: false }; }))) };
    }
    return { t: 'match', id: id, raw: raw, q: raw.q, expl: raw.expl, ctx: raw.ctx || '', pairs: raw.pairs,
             choices: shuffle(raw.pairs.map(function (p) { return p[1]; })) };
  }
  function rightText(q) {
    if (q.t === 'mc') return q.right;
    if (q.t === 'multi') return q.opts.filter(function (o) { return o.ok; }).map(function (o) { return o.t; }).join(' · ');
    return q.pairs.map(function (p) { return p[0] + ' → ' + p[1]; }).join('\n');
  }

  /* ---------- quiz ---------- */
  var S = null;
  function start(subject, variant, retryList) {
    var pool;
    if (retryList) pool = retryList;
    else if (variant === 'weak') {
      pool = shuffle(weakIds(subject)).slice(0, 15).map(function (id) { return mk(qById(id), id); });
    } else if (variant === 'mix') {
      var all = [];
      subject.varianter.forEach(function (v, vi) { v.f.forEach(function (q, qi) { all.push(mk(q, subject.id + '-' + vi + '-' + qi)); }); });
      pool = shuffle(all).slice(0, QPER_MIX);
    } else {
      pool = shuffle(subject.varianter[variant].f.map(function (q, qi) { return mk(q, subject.id + '-' + variant + '-' + qi); }));
    }
    if (!pool.length) { home(); return; }
    S = { subject: subject, variant: variant, qs: pool, i: 0, correct: 0, missed: [], retry: !!retryList || variant === 'weak', answered: false };
    question();
  }
  function title() {
    var s = S.subject;
    var v = S.variant === 'mix' ? 'Blandat' : S.variant === 'weak' ? 'Svaga frågor' : 'Del ' + (S.variant + 1) + ' · ' + s.varianter[S.variant].namn;
    return s.ikon + ' ' + s.namn + ' – ' + v + (S.retry && S.variant !== 'weak' ? ' (omgång med missade)' : '');
  }
  function question() {
    window.scrollTo(0, 0);
    app.innerHTML = '';
    app.setAttribute('data-view', 'quiz');
    var q = S.qs[S.i];
    S.answered = false;
    app.appendChild(h('div', { class: 'top' }, [
      h('button', { class: 'btn ghost', text: 'Avsluta', onclick: function () { if (confirm('Avsluta? Resultatet för det här försöket sparas inte.')) home(); } }),
      h('span', { class: 'qcount', text: 'Fråga ' + (S.i + 1) + ' av ' + S.qs.length })
    ]));
    app.appendChild(h('div', { class: 'progress' }, [h('i', { style: 'width:' + (100 * S.i / S.qs.length) + '%' })]));
    app.appendChild(h('div', { class: 'qcount', text: title() }));
    if (q.ctx) app.appendChild(h('div', { class: 'ctx', text: q.ctx }));
    app.appendChild(h('div', { class: 'q', text: q.q }));
    var box = h('div', { class: 'opts' });
    if (q.t === 'mc') renderMC(q, box);
    else if (q.t === 'multi') renderMulti(q, box);
    else renderMatch(q, box);
    app.appendChild(box);
    app.appendChild(h('div', { id: 'fb' }));
    window.scrollTo(0, 0);
  }
  function renderMC(q, box) {
    q.opts.forEach(function (o, k) {
      var b = h('button', { class: 'opt', text: o.t });
      b.addEventListener('click', function () {
        if (S.answered) return;
        Array.prototype.forEach.call(box.children, function (x, j) { x.disabled = true; if (q.opts[j].ok) x.classList.add('right'); });
        if (!o.ok) b.classList.add('wrong');
        feedback(q, o.ok);
      });
      box.appendChild(b);
    });
  }
  function renderMulti(q, box) {
    var sel = q.opts.map(function () { return false; });
    var btns = q.opts.map(function (o, k) {
      var b = h('button', { class: 'opt chk', 'aria-pressed': 'false' }, [h('span', { class: 'bx', text: '☐' }), h('span', { text: o.t })]);
      b.addEventListener('click', function () {
        if (S.answered) return;
        sel[k] = !sel[k];
        b.setAttribute('aria-pressed', String(sel[k]));
        b.classList.toggle('on', sel[k]);
        b.firstChild.textContent = sel[k] ? '☑' : '☐';
      });
      box.appendChild(b);
      return b;
    });
    box.appendChild(h('div', { class: 'note', text: 'Det kan finnas flera rätta svar. Markera alla och tryck sedan på Svara.' }));
    var go = h('button', { class: 'btn', text: 'Svara', onclick: function () {
      if (S.answered) return;
      var ok = true;
      q.opts.forEach(function (o, k) {
        btns[k].disabled = true;
        if (o.ok && sel[k]) btns[k].classList.add('right');
        else if (o.ok && !sel[k]) { btns[k].classList.add('missing'); ok = false; }
        else if (!o.ok && sel[k]) { btns[k].classList.add('wrong'); ok = false; }
      });
      go.disabled = true;
      feedback(q, ok);
    } });
    box.appendChild(go);
  }
  function renderMatch(q, box) {
    var sels = q.pairs.map(function (p) {
      var sl = h('select', { 'aria-label': p[0] }, [h('option', { value: '', text: '– välj –' })].concat(
        q.choices.map(function (c) { return h('option', { value: c, text: c }); })));
      box.appendChild(h('div', { class: 'mrow' }, [h('div', { class: 'ml', text: p[0] }), sl]));
      return sl;
    });
    var warn = h('div', { class: 'note', text: '' });
    var go = h('button', { class: 'btn', text: 'Svara', onclick: function () {
      if (S.answered) return;
      if (sels.some(function (s) { return !s.value; })) { warn.textContent = 'Välj ett svar på varje rad först.'; return; }
      var ok = true;
      sels.forEach(function (s, k) {
        s.disabled = true;
        var good = s.value === q.pairs[k][1];
        s.classList.add(good ? 'right' : 'wrong');
        if (!good) ok = false;
      });
      go.disabled = true;
      feedback(q, ok);
    } });
    box.appendChild(warn);
    box.appendChild(go);
  }
  function feedback(q, ok) {
    S.answered = true;
    if (ok) S.correct++; else S.missed.push(q);
    markQ(q.id, ok);
    var fb = qs('#fb');
    var rt = rightText(q);
    fb.appendChild(h('div', { class: 'expl ' + (ok ? 'ok' : 'no') }, [
      h('b', { text: ok ? 'Rätt!' : 'Fel. Rätt svar: ' + (q.t === 'mc' ? rt : '') }),
      q.t !== 'mc' && !ok ? h('div', { class: 'ans', text: rt }) : null,
      q.expl
    ]));
    var last = S.i === S.qs.length - 1;
    var next = h('button', { class: 'btn', text: last ? 'Se resultat' : 'Nästa fråga', style: 'margin-top:14px', onclick: function () { if (last) finish(); else { S.i++; question(); } } });
    fb.appendChild(next);
    next.focus({ preventScroll: true });
    next.scrollIntoView({ block: 'nearest' });
  }
  function finish() {
    window.scrollTo(0, 0);
    var s = S.subject, v = S.variant;
    var msgs = [];
    if (!S.retry) {
      var before = load().attempts;
      var p0 = Math.round(100 * S.correct / S.qs.length);
      if (typeof v === 'number') {
        var b0 = bestOf(before, s.id, v);
        var lvl = s.varianter[v].niva || '';
        var lvlBefore = lvl ? levelDone(s, before, lvl) : false;
        addAttempt(s.id, v, S.correct, S.qs.length);
        var after = load().attempts;
        if (p0 >= DONE && (b0 === null || b0 < DONE)) msgs.push('🎉 Del ' + (v + 1) + ' klar! Ett delmål nått.');
        else if (nStars(Math.max(b0 === null ? 0 : b0, p0)) > nStars(b0) ) msgs.push('⭐ Ny stjärna på Del ' + (v + 1) + '.');
        else if (b0 !== null && p0 > b0) msgs.push('📈 Nytt rekord på den här delen: ' + p0 + ' % (förut ' + b0 + ' %).');
        if (lvl && !lvlBefore && levelDone(s, after, lvl)) msgs.push('🏅 ' + (NIVA[lvl] ? NIVA[lvl].namn : lvl) + ' klar i ' + s.namn + '! Alla delar på nivån är nådda.');
        if (klara(s, after) === s.varianter.length && klara(s, before) < s.varianter.length) msgs.push('🏆 Alla delar i ' + s.namn + ' är klara. Kör Blandat och Svaga frågor för att hålla det vid liv.');
      } else addAttempt(s.id, v, S.correct, S.qs.length);
      var dBefore = daysThisWeek(before), dAfter = daysThisWeek(load().attempts);
      if (dAfter >= WEEKGOAL && dBefore < WEEKGOAL) msgs.push('📅 Veckans mål klart: ' + WEEKGOAL + ' övningsdagar!');
      syncNow();
    }
    var p = Math.round(100 * S.correct / S.qs.length);
    app.innerHTML = '';
    app.setAttribute('data-view', 'result');
    app.appendChild(h('h1', { text: title() }));
    app.appendChild(h('div', { class: 'res' }, [
      h('div', { class: 'big ' + cls(p), text: S.correct + ' / ' + S.qs.length }),
      h('div', { text: p + ' % rätt' + (S.retry ? ' – övning, sparas inte' : ' – sparat') }),
      h('div', { class: 'note', text: p >= 90 ? 'Starkt jobbat!' : p >= 80 ? 'Bra! Delmålet på 80 % är nått.' : p >= 60 ? 'Nära. Gå igenom de missade frågorna och kör igen, målet är 80 %.' : 'Öva mer på det här, kör gärna om. Målet är 80 %.' })
    ]));
    msgs.forEach(function (m) { app.appendChild(h('div', { class: 'cheer', text: m })); });
    var row = h('div', { class: 'row', style: 'margin-bottom:16px' });
    if (!S.retry && typeof v === 'number') {
      var ng = nextGoal(s, load().attempts);
      if (ng >= 0 && (ng !== v || p >= DONE)) row.appendChild(h('button', { class: 'btn', text: 'Nästa mål: Del ' + (ng + 1), onclick: function () { start(s, ng); } }));
    }
    if (S.missed.length) row.appendChild(h('button', { class: row.childNodes.length ? 'btn sec' : 'btn', text: 'Öva på de ' + S.missed.length + ' missade', onclick: function () { start(s, v, S.missed.map(function (q) { return mk(q.raw, q.id); })); } }));
    row.appendChild(h('button', { class: 'btn sec', text: 'Kör igen', onclick: function () { start(s, v); } }));
    row.appendChild(h('button', { class: 'btn ghost', text: 'Till översikten', onclick: function () { open = s.id; home(); } }));
    app.appendChild(row);
    if (S.missed.length) {
      app.appendChild(h('h2', { text: 'Missade frågor', style: 'margin-bottom:10px' }));
      S.missed.forEach(function (q) {
        app.appendChild(h('div', { class: 'missed' }, [
          q.ctx ? h('div', { class: 'ctx', text: q.ctx }) : null,
          h('div', { class: 'mq', text: q.q }),
          h('div', { class: 'ma', text: rightText(q) }),
          h('div', { text: q.expl })
        ]));
      });
    }
  }

  /* ---------- historik ---------- */
  function fmtDay(t) {
    return new Date(t).toLocaleDateString('sv-SE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  }
  function fmtTime(t) {
    var d = new Date(t);
    return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2);
  }
  function history(filter) {
    window.scrollTo(0, 0);
    syncNow();
    var att = load().attempts;
    app.innerHTML = '';
    app.setAttribute('data-view', 'history');
    app.setAttribute('data-filter', filter || '');
    app.appendChild(h('div', { class: 'top' }, [
      h('button', { class: 'btn ghost', text: 'Tillbaka', onclick: home }),
      h('span', { class: 'qcount', text: att.length + ' försök totalt' })
    ]));
    app.appendChild(h('h1', { text: 'Historik' }));
    app.appendChild(h('p', { class: 'sub', text: 'Varje genomfört quiz med dag, tid och resultat. Nyast överst.' }));
    app.appendChild(h('p', { class: 'note', id: 'syncst', style: 'margin:-10px 0 14px', text: syncText() }));

    var chips = h('div', { class: 'row', style: 'margin-bottom:14px' });
    chips.appendChild(h('button', { class: 'btn ' + (filter === null ? '' : 'sec'), text: 'Alla', onclick: function () { history(null); } }));
    SUBJECTS.forEach(function (s) {
      var n = forSubject(att, s.id).length;
      if (!n) return;
      chips.appendChild(h('button', { class: 'btn ' + (filter === s.id ? '' : 'sec'), text: s.ikon + ' ' + s.namn + ' (' + n + ')', onclick: function () { history(s.id); } }));
    });
    app.appendChild(chips);

    var list = att.filter(function (a) { return filter === null || a.s === filter; }).slice().reverse();
    if (!list.length) {
      app.appendChild(h('p', { class: 'note', text: 'Inga försök ännu.' }));
      return;
    }
    if (filter !== null) {
      var all = list.map(pct).reverse();
      app.appendChild(h('div', { class: 'summary' }, [
        h('div', { class: 'stat' }, [h('b', { text: String(list.length) }), h('span', { text: 'försök' })]),
        h('div', { class: 'stat' }, [h('b', { text: Math.round(all.reduce(function (a, b) { return a + b; }, 0) / all.length) + ' %' }), h('span', { text: 'snitt alla' })]),
        h('div', { class: 'stat' }, [h('b', { text: Math.max.apply(null, all) + ' %' }), h('span', { text: 'bästa' })])
      ]));
    }
    var day = null, box = null;
    list.forEach(function (a) {
      var d = fmtDay(a.t);
      if (d !== day) {
        day = d;
        app.appendChild(h('h2', { text: d.charAt(0).toUpperCase() + d.slice(1), style: 'font-size:16px;margin:16px 0 8px;color:var(--mute)' }));
        box = h('div', { class: 'grid', style: 'gap:8px' });
        app.appendChild(box);
      }
      var s = DATA[a.s];
      var vn = a.v === 'mix' ? 'Blandat' : (s && s.varianter[a.v] ? 'Del ' + (a.v + 1) + ' · ' + s.varianter[a.v].namn : '?');
      var p = pct(a);
      box.appendChild(h('div', { class: 'card', style: 'padding:10px 14px;display:grid;grid-template-columns:1fr auto;gap:2px 12px;align-items:center' }, [
        h('div', { class: 'name', style: 'font-size:16px', text: (s ? s.ikon + ' ' + s.namn : a.s) }),
        h('div', { class: 'pct ' + cls(p), text: p + ' %' }),
        h('div', { class: 'meta', text: fmtTime(a.t) + ' · ' + vn }),
        h('div', { class: 'meta', style: 'text-align:right', text: a.c + ' av ' + a.n + ' rätt' })
      ]));
    });
  }

  /* ---------- export / nollställ ---------- */
  function exportView() {
    var att = load().attempts;
    var lines = ['Tims plugg – sammanfattning ' + new Date().toLocaleDateString('sv-SE')];
    SUBJECTS.forEach(function (s) {
      var m = forSubject(att, s.id);
      var a = avgLast(m, 5);
      lines.push(s.namn + ': ' + klara(s, att) + '/' + s.varianter.length + ' delar klara, ' + (a === null ? 'ej påbörjat' : 'snitt ' + a + ' % (senaste 5), ' + m.length + ' försök'));
    });
    lines.push('', 'Alla försök (datum, ämne, variant, rätt/antal):');
    att.forEach(function (a) {
      var s = DATA[a.s];
      var d = new Date(a.t).toLocaleDateString('sv-SE') + ' ' + fmtTime(a.t);
      lines.push(d + ' ' + (s ? s.namn : a.s) + ' ' + (a.v === 'mix' ? 'Blandat' : (s && s.varianter[a.v] ? 'Del ' + (a.v + 1) + ' ' + s.varianter[a.v].namn : a.v)) + ' ' + a.c + '/' + a.n);
    });
    var text = lines.join('\n');
    var ta = h('textarea', { readonly: 'readonly' });
    ta.value = text;
    app.innerHTML = '';
    app.setAttribute('data-view', 'export');
    app.appendChild(h('h1', { text: 'Resultat' }));
    app.appendChild(h('p', { class: 'sub', text: 'Markera och kopiera, eller tryck på knappen.' }));
    app.appendChild(ta);
    app.appendChild(h('div', { class: 'foot' }, [
      h('button', { class: 'btn', text: 'Kopiera', onclick: function () {
        ta.select();
        try { if (navigator.clipboard) navigator.clipboard.writeText(text); else document.execCommand('copy'); } catch (e) { /* markerad text räcker */ }
      } }),
      h('button', { class: 'btn ghost', text: 'Tillbaka', onclick: home })
    ]));
  }
  function resetAll() {
    var msg = API
      ? 'Rensa den här enhetens kopia? Resultaten finns kvar på servern och hämtas igen.'
      : 'Radera alla sparade resultat på den här enheten?';
    if (confirm(msg)) { save({ v: 1, attempts: [] }); open = null; home(); syncNow(); }
  }

  home();
  syncNow();
  window.addEventListener('online', syncNow);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) syncNow(); });
})();
