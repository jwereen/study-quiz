'use strict';
/*
 * Litet API för quizresultat. Inga beroenden, bara Node.
 * Lagring: en rad JSON per försök i DATA_FILE (append-only).
 *
 *   GET  /health
 *   GET  /api/attempts?person=tim      -> { attempts: [...] }
 *   POST /api/attempts                 -> en post eller en lista (max 200). Idempotent på id.
 */
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '127.0.0.1';
const DATA = process.env.DATA_FILE || '/var/lib/quiz-api/attempts.jsonl';
// Sajten och API:et ligger på samma adress, så CORS behövs normalt inte. Lista ev. extra origins här.
const ORIGINS = (process.env.ALLOWED_ORIGINS || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
const PEOPLE = new Set(['adam', 'tim']);
const MAX_BODY = 64 * 1024;
const MIN_T = 1700000000000; // nov 2023

fs.mkdirSync(path.dirname(DATA), { recursive: true });
const attempts = [];
const ids = new Set();
if (fs.existsSync(DATA)) {
  fs.readFileSync(DATA, 'utf8').split('\n').forEach(function (line) {
    if (!line.trim()) return;
    try { var a = JSON.parse(line); if (!ids.has(a.id)) { attempts.push(a); ids.add(a.id); } } catch (e) { /* hoppa över trasig rad */ }
  });
}
const out = fs.openSync(DATA, 'a');

function isInt(x, lo, hi) { return Number.isInteger(x) && x >= lo && x <= hi; }
function clean(b) {
  if (!b || typeof b !== 'object') return null;
  if (typeof b.id !== 'string' || !/^[\w.-]{6,80}$/.test(b.id)) return null;
  if (!PEOPLE.has(b.p)) return null;
  if (typeof b.s !== 'string' || !/^[a-z0-9]{2,20}$/.test(b.s)) return null;
  if (!(b.v === 'mix' || isInt(b.v, 0, 99))) return null;
  if (!isInt(b.t, MIN_T, Date.now() + 86400000)) return null;
  if (!isInt(b.n, 1, 60) || !isInt(b.c, 0, b.n)) return null;
  return { id: b.id, p: b.p, s: b.s, v: b.v, t: b.t, c: b.c, n: b.n };
}

const hits = new Map();
function limited(ip) {
  var now = Date.now(), e = hits.get(ip);
  if (!e || now > e.reset) { e = { n: 0, reset: now + 60000 }; hits.set(ip, e); }
  e.n++;
  return e.n > 120;
}
setInterval(function () { var now = Date.now(); hits.forEach(function (e, k) { if (now > e.reset) hits.delete(k); }); }, 60000).unref();

function send(res, code, obj, cors) {
  var body = JSON.stringify(obj);
  var h = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' };
  if (cors) { h['Access-Control-Allow-Origin'] = cors; h['Vary'] = 'Origin'; }
  res.writeHead(code, h);
  res.end(body);
}

const server = http.createServer(function (req, res) {
  var origin = req.headers.origin;
  var cors = origin && ORIGINS.indexOf(origin) !== -1 ? origin : null;
  var ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim();
  var url = new URL(req.url, 'http://x');

  if (req.method === 'OPTIONS') {
    var h = { 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '600' };
    if (cors) { h['Access-Control-Allow-Origin'] = cors; h['Vary'] = 'Origin'; }
    res.writeHead(204, h); return res.end();
  }
  if (url.pathname === '/health') return send(res, 200, { ok: true, attempts: attempts.length }, cors);
  if (limited(ip)) return send(res, 429, { error: 'för många anrop' }, cors);

  if (url.pathname === '/api/attempts' && req.method === 'GET') {
    var person = url.searchParams.get('person');
    if (!PEOPLE.has(person)) return send(res, 400, { error: 'okänd person' }, cors);
    var list = attempts.filter(function (a) { return a.p === person; }).sort(function (a, b) { return a.t - b.t; });
    return send(res, 200, { attempts: list }, cors);
  }

  if (url.pathname === '/api/attempts' && req.method === 'POST') {
    var size = 0, chunks = [], dead = false;
    req.on('data', function (c) {
      size += c.length;
      if (size > MAX_BODY) { dead = true; send(res, 413, { error: 'för stor förfrågan' }, cors); req.destroy(); return; }
      chunks.push(c);
    });
    req.on('end', function () {
      if (dead) return;
      var parsed;
      try { parsed = JSON.parse(Buffer.concat(chunks).toString('utf8')); } catch (e) { return send(res, 400, { error: 'ogiltig JSON' }, cors); }
      var items = Array.isArray(parsed) ? parsed : [parsed];
      if (items.length > 200) return send(res, 400, { error: 'max 200 poster' }, cors);
      var added = 0, skipped = 0, rejected = 0, lines = '';
      items.forEach(function (raw) {
        var a = clean(raw);
        if (!a) { rejected++; return; }
        if (ids.has(a.id)) { skipped++; return; }
        ids.add(a.id); attempts.push(a); lines += JSON.stringify(a) + '\n'; added++;
      });
      if (lines) { try { fs.writeSync(out, lines); fs.fsyncSync(out); } catch (e) { return send(res, 500, { error: 'kunde inte spara' }, cors); } }
      send(res, rejected && !added && !skipped ? 400 : 200, { added: added, skipped: skipped, rejected: rejected }, cors);
    });
    return;
  }
  send(res, 404, { error: 'finns inte' }, cors);
});

server.listen(PORT, HOST, function () { console.log('quiz-api lyssnar på ' + HOST + ':' + PORT + ', data i ' + DATA + ', ' + attempts.length + ' försök inlästa'); });
