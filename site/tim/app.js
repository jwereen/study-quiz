/* Tims plugg – quiz för åk 8 vårtermin. Statisk sajt, resultat sparas i webbläsarens localStorage. */
(function () {
  'use strict';

  var ORDER = ['biologi', 'engelska', 'fysik', 'geografi', 'hkk', 'historia', 'kemi',
               'matematik', 'tyska', 'religion', 'samhalle', 'svenska', 'teknik'];
  var DATA = window.QUIZDATA || {};
  var SUBJECTS = ORDER.filter(function (id) { return DATA[id]; }).map(function (id) { return DATA[id]; });
  var KEY = 'timquiz.v1';
  var QPER_MIX = 10;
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

  /* ---------- översikt ---------- */
  var open = null;
  function home() {
    window.scrollTo(0, 0);
    var att = load().attempts;
    app.innerHTML = '';
    app.setAttribute('data-view', 'home');
    var total = att.length;
    var avgAll = avgLast(att, 30);
    var done = {};
    att.forEach(function (a) { done[a.s] = 1; });

    app.appendChild(h('h1', { text: 'Tims plugg' }));
    app.appendChild(h('p', { class: 'sub', text: 'Årskurs 8, vårterminen. Välj ämne, öva och följ hur det går.' }));
    app.appendChild(h('p', { class: 'note', id: 'syncst', style: 'margin:-10px 0 14px', text: syncText() }));

    app.appendChild(h('div', { class: 'summary' }, [
      h('div', { class: 'stat' }, [h('b', { text: String(total) }), h('span', { text: 'genomförda quiz' })]),
      h('div', { class: 'stat' }, [h('b', { text: avgAll === null ? '–' : avgAll + ' %' }), h('span', { text: 'snitt senaste 30' })]),
      h('div', { class: 'stat' }, [h('b', { text: Object.keys(done).length + '/' + SUBJECTS.length }), h('span', { text: 'ämnen påbörjade' })])
    ]));

    var weakest = null;
    SUBJECTS.forEach(function (s) {
      var a = avgLast(forSubject(att, s.id), 5);
      if (a !== null && (weakest === null || a < weakest.a)) weakest = { s: s, a: a };
    });
    if (weakest && weakest.a < 80) {
      app.appendChild(h('div', { class: 'tip' }, [
        h('b', { text: 'Tips: ' }),
        'Svagast just nu är ' + weakest.s.namn + ' (' + weakest.a + ' %). Börja där.'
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
      ? 'Resultaten sparas på servern och syns på alla enheter. En kopia ligger också i den här webbläsaren.'
      : 'Resultaten sparas i den här webbläsaren på den här enheten. Rensar du webbläsardata försvinner de.' }));
  }

  function subjectCard(s, att) {
    var mine = forSubject(att, s.id);
    var avg = avgLast(mine, 5);
    var c = cls(avg);
    var isOpen = open === s.id;
    var meta = mine.length ? mine.length + ' försök · senast ' + fmtDate(mine[mine.length - 1].t) : 'Inte påbörjat';
    var head = h('button', {
      class: 'card-head', 'aria-expanded': String(isOpen),
      onclick: function () { open = isOpen ? null : s.id; home(); }
    }, [
      h('span', { class: 'ico', text: s.ikon }),
      h('div', null, [
        h('div', { class: 'name', text: s.namn }),
        h('div', { class: 'meta', text: meta }),
        h('div', { class: 'bar' }, [h('i', { class: c, style: 'width:' + (avg === null ? 0 : avg) + '%' })])
      ]),
      h('span', { class: 'pct ' + c, text: avg === null ? '–' : avg + ' %' })
    ]);
    var card = h('div', { class: 'card' }, [head]);
    if (!isOpen) return card;

    var body = h('div', { class: 'card-body' });
    s.varianter.forEach(function (v, i) {
      var vs = mine.filter(function (a) { return a.v === i; });
      var last = vs.length ? vs[vs.length - 1] : null;
      var best = vs.reduce(function (m, a) { return Math.max(m, pct(a)); }, 0);
      body.appendChild(h('button', { class: 'var', onclick: function () { start(s, i); } }, [
        h('span', { class: 't', text: v.namn }),
        h('span', { class: 'd', text: v.beskr + ' · ' + v.f.length + ' frågor' }),
        h('span', { class: 's ' + cls(last ? pct(last) : null), text: last ? pct(last) + ' % (bäst ' + best + ')' : 'Ej gjord' })
      ]));
    });
    body.appendChild(h('button', { class: 'var', onclick: function () { start(s, 'mix'); } }, [
      h('span', { class: 't', text: 'Blandat' }),
      h('span', { class: 'd', text: QPER_MIX + ' slumpade frågor från alla varianter' })
    ]));
    var vsMix = mine.filter(function (a) { return a.v === 'mix'; });
    if (vsMix.length) body.lastChild.appendChild(h('span', { class: 's ' + cls(pct(vsMix[vsMix.length - 1])), text: pct(vsMix[vsMix.length - 1]) + ' %' }));
    if (mine.length) {
      var hist = mine.slice(-3).reverse().map(function (a) {
        var vn = a.v === 'mix' ? 'Blandat' : (s.varianter[a.v] ? s.varianter[a.v].namn : '?');
        return fmtDate(a.t) + ' ' + vn + ' ' + a.c + '/' + a.n;
      });
      body.appendChild(h('div', { class: 'hist' }, [h('b', { text: 'Senaste: ' }), hist.join('  ·  ')]));
      body.appendChild(h('button', { class: 'btn sec', style: 'margin-top:12px', text: 'Hela historiken i ' + s.namn, onclick: function () { history(s.id); } }));
    }
    card.appendChild(body);
    return card;
  }

  /* ---------- quiz ---------- */
  var S = null;
  function start(subject, variant, retryList) {
    var pool;
    if (retryList) pool = retryList;
    else if (variant === 'mix') {
      var all = [];
      subject.varianter.forEach(function (v, vi) { v.f.forEach(function (q, qi) { all.push(mk(q, subject.id + '-' + vi + '-' + qi)); }); });
      pool = shuffle(all).slice(0, QPER_MIX);
    } else {
      pool = shuffle(subject.varianter[variant].f.map(function (q, qi) { return mk(q, subject.id + '-' + variant + '-' + qi); }));
    }
    S = { subject: subject, variant: variant, qs: pool, i: 0, correct: 0, missed: [], retry: !!retryList, answered: false };
    question();
  }
  function mk(q, id) {
    var opts = shuffle([0, 1, 2, 3].map(function (k) { return { t: q[k + 1], ok: k === 0 }; }));
    return { id: id, q: q[0], right: q[1], opts: opts, expl: q[5] };
  }
  function title() {
    var s = S.subject;
    var v = S.variant === 'mix' ? 'Blandat' : s.varianter[S.variant].namn;
    return s.ikon + ' ' + s.namn + ' – ' + v + (S.retry ? ' (omgång med missade)' : '');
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
    app.appendChild(h('div', { class: 'q', text: q.q }));
    var box = h('div', { class: 'opts' });
    q.opts.forEach(function (o) {
      var b = h('button', { class: 'opt', text: o.t });
      b.addEventListener('click', function () { answer(q, o, b, box); });
      box.appendChild(b);
    });
    app.appendChild(box);
    app.appendChild(h('div', { id: 'fb' }));
    window.scrollTo(0, 0);
  }
  function answer(q, o, btn, box) {
    if (S.answered) return;
    S.answered = true;
    Array.prototype.forEach.call(box.children, function (b, k) {
      b.disabled = true;
      if (q.opts[k].ok) b.classList.add('right');
    });
    if (o.ok) S.correct++; else { btn.classList.add('wrong'); S.missed.push(q); }
    var fb = qs('#fb');
    fb.appendChild(h('div', { class: 'expl ' + (o.ok ? 'ok' : 'no') }, [
      h('b', { text: o.ok ? 'Rätt!' : 'Fel. Rätt svar: ' + q.right }),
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
    if (!S.retry) { addAttempt(S.subject.id, S.variant, S.correct, S.qs.length); syncNow(); }
    var p = Math.round(100 * S.correct / S.qs.length);
    app.innerHTML = '';
    app.setAttribute('data-view', 'result');
    app.appendChild(h('h1', { text: title() }));
    app.appendChild(h('div', { class: 'res' }, [
      h('div', { class: 'big ' + cls(p), text: S.correct + ' / ' + S.qs.length }),
      h('div', { text: p + ' % rätt' + (S.retry ? ' – övning, sparas inte' : ' – sparat') }),
      h('div', { class: 'note', text: p >= 80 ? 'Starkt jobbat!' : p >= 60 ? 'Bra, men gå igenom de missade frågorna.' : 'Öva mer på det här, kör gärna om.' })
    ]));
    var row = h('div', { class: 'row', style: 'margin-bottom:16px' });
    if (S.missed.length) row.appendChild(h('button', { class: 'btn', text: 'Öva på de ' + S.missed.length + ' missade', onclick: function () { start(S.subject, S.variant, S.missed.map(function (q) { return mk([q.q, q.right].concat(q.opts.filter(function (x) { return !x.ok; }).map(function (x) { return x.t; })).concat([q.expl]), q.id); })); } }));
    row.appendChild(h('button', { class: 'btn sec', text: 'Kör igen', onclick: function () { start(S.subject, S.variant); } }));
    row.appendChild(h('button', { class: 'btn ghost', text: 'Till översikten', onclick: home }));
    app.appendChild(row);
    if (S.missed.length) {
      app.appendChild(h('h2', { text: 'Missade frågor', style: 'margin-bottom:10px' }));
      S.missed.forEach(function (q) {
        app.appendChild(h('div', { class: 'missed' }, [
          h('div', { class: 'mq', text: q.q }),
          h('div', { class: 'ma', text: q.right }),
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
      var vn = a.v === 'mix' ? 'Blandat' : (s && s.varianter[a.v] ? s.varianter[a.v].namn : '?');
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
      lines.push(s.namn + ': ' + (a === null ? 'ej påbörjat' : 'snitt ' + a + ' % (senaste 5), ' + m.length + ' försök'));
    });
    lines.push('', 'Alla försök (datum, ämne, variant, rätt/antal):');
    att.forEach(function (a) {
      var s = DATA[a.s];
      var d = new Date(a.t).toLocaleDateString('sv-SE') + ' ' + fmtTime(a.t);
      lines.push(d + ' ' + (s ? s.namn : a.s) + ' ' + (a.v === 'mix' ? 'Blandat' : (s && s.varianter[a.v] ? s.varianter[a.v].namn : a.v)) + ' ' + a.c + '/' + a.n);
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
