import { DurableObject } from 'cloudflare:workers';

const MAX_FARM = 1_800_000; // letters. One row in the database holds up to 2 MB
const SESSION = 180 * 864e5; // a login lives for half a year after the last visit
const LEASE = 25_000; // the browser that runs the farm has to report more often than this

const enc = new TextEncoder();
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
const unhex = s => new Uint8Array(s.match(/../g).map(x => parseInt(x, 16)));
const rnd = n => hex(crypto.getRandomValues(new Uint8Array(n)));
const sha = async s => hex(await crypto.subtle.digest('SHA-256', enc.encode(s)));
const same = (a, b) => { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; };
async function hashPass(pass, salt) {
  const k = await crypto.subtle.importKey('raw', enc.encode(pass.normalize('NFKC')), 'PBKDF2', false, ['deriveBits']);
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: unhex(salt), iterations: 100_000 }, k, 256));
}
// letters that are easy to read out loud, without 0, O, 1, I and L
const newCode = () => [...crypto.getRandomValues(new Uint8Array(8))].map(b => 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[b % 31]).join('');
const err = (status, error) => ({ status, error });

// ---------- who is who ----------
export class Hub extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec(`CREATE TABLE IF NOT EXISTS users(id TEXT PRIMARY KEY, key TEXT UNIQUE NOT NULL, name TEXT NOT NULL, salt TEXT NOT NULL, hash TEXT NOT NULL, made INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS sessions(key TEXT PRIMARY KEY, user TEXT NOT NULL, seen INTEGER NOT NULL);
      CREATE INDEX IF NOT EXISTS s_user ON sessions(user);
      CREATE TABLE IF NOT EXISTS farms(id TEXT PRIMARY KEY, code TEXT UNIQUE NOT NULL, made INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS members(user TEXT PRIMARY KEY, farm TEXT NOT NULL, role TEXT NOT NULL, UNIQUE(farm, role));
      CREATE TABLE IF NOT EXISTS tries(key TEXT PRIMARY KEY, n INTEGER NOT NULL, until INTEGER NOT NULL);`);
  }
  one(q, ...a) { return this.sql.exec(q, ...a).toArray()[0] || null; }

  // too many tries: count them in a window of time
  busy(key, max) { const t = this.one('SELECT n, until FROM tries WHERE key=?', key); return !!t && t.until > Date.now() && t.n >= max; }
  count(key, ms) {
    const now = Date.now();
    this.sql.exec('DELETE FROM tries WHERE until<?', now);
    this.sql.exec('INSERT INTO tries VALUES(?,1,?) ON CONFLICT(key) DO UPDATE SET n=n+1', key, now + ms);
  }

  async open(user) {
    const token = rnd(32);
    this.sql.exec('DELETE FROM sessions WHERE seen<?', Date.now() - SESSION);
    this.sql.exec('INSERT INTO sessions VALUES(?,?,?)', await sha(token), user, Date.now());
    return token;
  }
  info(id) {
    const u = this.one('SELECT id, name FROM users WHERE id=?', id), m = this.one('SELECT farm, role FROM members WHERE user=?', id);
    if (!m) return { id: u.id, name: u.name, farm: null };
    const f = this.one('SELECT id, code FROM farms WHERE id=?', m.farm);
    const who = this.sql.exec('SELECT m.role, u.name FROM members m JOIN users u ON u.id=m.user WHERE m.farm=? ORDER BY m.role', m.farm).toArray();
    return { id: u.id, name: u.name, farm: { id: f.id, code: f.code, role: m.role, who } };
  }
  addFarm(user) {
    const id = rnd(16);
    for (let i = 0; ; i++) { const code = newCode(); if (this.one('SELECT 1 x FROM farms WHERE code=?', code) && i < 9) continue; this.sql.exec('INSERT INTO farms VALUES(?,?,?)', id, code, Date.now()); break; }
    this.sql.exec('INSERT INTO members VALUES(?,?,?)', user, id, 'a');
    return id;
  }
  // nobody lives there any more: the farm goes away with the last one
  async leaveFarm(user) {
    const m = this.one('SELECT farm FROM members WHERE user=?', user);
    if (!m) return;
    this.sql.exec('DELETE FROM members WHERE user=?', user);
    if (this.one('SELECT 1 x FROM members WHERE farm=?', m.farm)) return;
    this.sql.exec('DELETE FROM farms WHERE id=?', m.farm);
    await this.env.FARM.get(this.env.FARM.idFromName(m.farm)).wipe();
  }

  async signup({ name, pass }, ip) {
    name = String(name ?? '').trim().normalize('NFKC'); pass = String(pass ?? '');
    if (!/^[\p{L}\p{N}_.-]{3,20}$/u.test(name)) return err(400, 'The name needs 3 to 20 letters or numbers');
    if (pass.length < 8 || pass.length > 200) return err(400, 'The password needs at least 8 characters');
    if (this.busy('new:' + ip, 10)) return err(429, 'Too many new accounts from here today. Try again tomorrow');
    const key = name.toLowerCase(), taken = () => this.one('SELECT 1 x FROM users WHERE key=?', key);
    if (taken()) return err(409, 'This name is taken');
    const id = rnd(16), salt = rnd(16), hash = await hashPass(pass, salt);
    if (taken()) return err(409, 'This name is taken');
    this.count('new:' + ip, 864e5);
    this.sql.exec('INSERT INTO users VALUES(?,?,?,?,?,?)', id, key, name, salt, hash, Date.now());
    this.addFarm(id);
    return { token: await this.open(id), me: this.info(id) };
  }
  // the same time and the same answer whether the name or the password is wrong
  async check(key, pass, ip) {
    if (this.busy('in:' + key, 10) || this.busy('ip:' + ip, 40)) return err(429, 'Too many tries. Wait fifteen minutes');
    this.count('in:' + key, 9e5); this.count('ip:' + ip, 9e5);
    const u = this.one('SELECT id, salt, hash FROM users WHERE key=?', key), h = await hashPass(String(pass ?? '').slice(0, 200), u ? u.salt : '00'.repeat(16));
    if (!u || !same(h, u.hash)) return err(401, 'The name or the password is wrong');
    this.sql.exec('DELETE FROM tries WHERE key=?', 'in:' + key);
    return { id: u.id };
  }
  async login({ name, pass }, ip) {
    const r = await this.check(String(name ?? '').trim().normalize('NFKC').toLowerCase().slice(0, 40), pass, ip);
    return r.error ? r : { token: await this.open(r.id), me: this.info(r.id) };
  }
  async who(token) {
    if (!/^[0-9a-f]{64}$/.test(token || '')) return null;
    const key = await sha(token), s = this.one('SELECT user, seen FROM sessions WHERE key=?', key), now = Date.now();
    if (!s || s.seen < now - SESSION) return null;
    if (now - s.seen > 36e5) this.sql.exec('UPDATE sessions SET seen=? WHERE key=?', now, key);
    return this.info(s.user);
  }
  async logout(token) { this.sql.exec('DELETE FROM sessions WHERE key=?', await sha(token || '')); return { ok: 1 }; }
  async again(me, pass, ip) { return this.check(me.name.toLowerCase(), pass, ip); }
  async password(me, { pass, next }, ip) {
    next = String(next ?? '');
    if (next.length < 8 || next.length > 200) return err(400, 'The password needs at least 8 characters');
    const r = await this.again(me, pass, ip); if (r.error) return r;
    const salt = rnd(16), hash = await hashPass(next, salt);
    this.sql.exec('UPDATE users SET salt=?, hash=? WHERE id=?', salt, hash, me.id);
    this.sql.exec('DELETE FROM sessions WHERE user=?', me.id);
    return { token: await this.open(me.id), me: this.info(me.id) };
  }
  async remove(me, { pass }, ip) {
    const r = await this.again(me, pass, ip); if (r.error) return r;
    await this.leaveFarm(me.id);
    this.sql.exec('DELETE FROM sessions WHERE user=?', me.id);
    this.sql.exec('DELETE FROM users WHERE id=?', me.id);
    return { ok: 1 };
  }
  async join(me, { code, leave }, ip) {
    if (this.busy('code:' + ip, 20)) return err(429, 'Too many tries. Wait fifteen minutes');
    const f = this.one('SELECT id FROM farms WHERE code=?', String(code ?? '').toUpperCase().replace(/[^A-Z0-9]/g, ''));
    if (!f) { this.count('code:' + ip, 9e5); return err(404, 'There is no farm with this code'); }
    if (me.farm && me.farm.id === f.id) return { me: this.info(me.id) };
    const L = this.sql.exec('SELECT role FROM members WHERE farm=?', f.id).toArray().map(m => m.role);
    if (L.length > 1) return err(409, 'Two people live on this farm already');
    // whoever is alone on a farm loses it by moving, so the game has to ask first
    if (me.farm && me.farm.who.length < 2 && !leave) return err(428, 'Your own farm will be gone');
    await this.leaveFarm(me.id);
    const role = L.includes('a') ? 'b' : 'a';
    if (this.one('SELECT 1 x FROM members WHERE farm=? AND role=?', f.id, role)) return err(409, 'Two people live on this farm already');
    this.sql.exec('INSERT INTO members VALUES(?,?,?)', me.id, f.id, role);
    return { me: this.info(me.id) };
  }
  async moveOut(me) { await this.leaveFarm(me.id); this.addFarm(me.id); return { me: this.info(me.id) }; }
}

// ---------- one farm ----------
export class Farm extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec('CREATE TABLE IF NOT EXISTS farm(one INTEGER PRIMARY KEY CHECK(one=1), rev INTEGER NOT NULL, at INTEGER NOT NULL, state TEXT); CREATE TABLE IF NOT EXISTS lease(one INTEGER PRIMARY KEY CHECK(one=1), sid TEXT NOT NULL, user TEXT NOT NULL, until INTEGER NOT NULL);');
  }
  row() { return this.sql.exec('SELECT rev, at, state FROM farm').toArray()[0] || { rev: 0, at: 0, state: null }; }
  holder() { const l = this.sql.exec('SELECT sid, user, until FROM lease').toArray()[0]; return l && l.until > Date.now() ? l : null; }
  keep(sid, user) { this.sql.exec('INSERT INTO lease VALUES(1,?,?,?) ON CONFLICT(one) DO UPDATE SET sid=excluded.sid, user=excluded.user, until=excluded.until', sid, user, Date.now() + LEASE); }

  // whoever comes first runs the farm in the browser, the other one joins
  take(sid, user) {
    const l = this.holder();
    if (l && l.sid !== sid) return { host: false, by: l.user };
    this.keep(sid, user);
    return { host: true, ...this.row() };
  }
  read() { return this.row(); }
  save(sid, user, rev, state) {
    const l = this.holder(), r = this.row();
    if (l && l.sid !== sid) return err(409, 'The farm runs in another window');
    if (rev !== r.rev) return { status: 412, error: 'There is a newer farm', rev: r.rev };
    this.keep(sid, user);
    this.sql.exec('INSERT INTO farm VALUES(1,?,?,?) ON CONFLICT(one) DO UPDATE SET rev=excluded.rev, at=excluded.at, state=excluded.state', r.rev + 1, Date.now(), state);
    return { rev: r.rev + 1 };
  }
  free(sid) { this.sql.exec('DELETE FROM lease WHERE sid=?', sid); return { ok: 1 }; }
  // everything from the beginning: the number goes on, so an old window cannot bring the old farm back
  erase() { const r = this.row(); this.sql.exec('DELETE FROM lease'); this.sql.exec('INSERT INTO farm VALUES(1,?,?,NULL) ON CONFLICT(one) DO UPDATE SET rev=excluded.rev, at=excluded.at, state=NULL', r.rev + 1, Date.now()); return { rev: r.rev + 1 }; }
  async wipe() { this.sql.exec('DELETE FROM farm'); this.sql.exec('DELETE FROM lease'); return { ok: 1 }; }
}

// ---------- the door ----------
async function body(req, max = 20_000) {
  if (+(req.headers.get('content-length') || 0) > max * 3) return null;
  const t = await req.text();
  if (t.length > max) return null;
  try { const j = JSON.parse(t || '{}'); return j && typeof j === 'object' && !Array.isArray(j) ? j : null; } catch { return null; }
}
async function route(req, env) {
  const { pathname: p } = new URL(req.url), k = req.method + ' ' + p, ip = req.headers.get('cf-connecting-ip') || 'local', hub = env.HUB.get(env.HUB.idFromName('hub'));
  if (k === 'GET /' || k === 'GET /api/hello') return { hello: 'sprout', v: 1 };
  const token = (req.headers.get('authorization') || '').replace(/^Bearer /, '');
  const big = k === 'PUT /api/farm', b = req.method === 'GET' ? {} : await body(req, big ? MAX_FARM + 1000 : 20_000);
  if (!b) return err(413, 'That is too big or not readable');
  if (k === 'POST /api/signup') return hub.signup(b, ip);
  if (k === 'POST /api/login') return hub.login(b, ip);
  if (k === 'POST /api/logout') return hub.logout(token);
  const me = await hub.who(token);
  if (!me) return err(401, 'Please log in');
  if (k === 'GET /api/me') return { me };
  if (k === 'POST /api/password') return hub.password(me, b, ip);
  if (k === 'POST /api/delete') return hub.remove(me, b, ip);
  if (k === 'POST /api/join') return hub.join(me, b, ip);
  if (k === 'POST /api/moveout') return hub.moveOut(me);
  if (!me.farm) return err(404, 'No farm yet');
  const farm = env.FARM.get(env.FARM.idFromName(me.farm.id)), sid = String(b.sid || '').slice(0, 40);
  if (k === 'GET /api/farm') return farm.read();
  if (!/^[\w-]{8,40}$/.test(sid)) return err(400, 'No window number');
  if (k === 'POST /api/farm/take') return farm.take(sid, me.id);
  if (k === 'POST /api/farm/free') return farm.free(sid);
  if (big) {
    if (typeof b.state !== 'string' || !b.state || !Number.isInteger(b.rev)) return err(400, 'This is not a farm');
    try { const s = JSON.parse(b.state); if (!s || typeof s !== 'object' || Array.isArray(s)) throw 0; } catch { return err(400, 'This is not a farm'); }
    return farm.save(sid, me.id, b.rev, b.state);
  }
  if (k === 'POST /api/farm/erase') { const r = await hub.again(me, b.pass, ip); return r.error ? r : farm.erase(); }
  return err(404, 'Nothing here');
}
export default {
  async fetch(req, env) {
    const o = req.headers.get('origin'), ok = !!o && env.ORIGINS.split(',').includes(o), h = { 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', vary: 'Origin' };
    if (ok) Object.assign(h, { 'access-control-allow-origin': o, 'access-control-allow-headers': 'authorization, content-type', 'access-control-allow-methods': 'GET, POST, PUT', 'access-control-max-age': '86400' });
    if (req.method === 'OPTIONS') return new Response(null, { status: ok ? 204 : 403, headers: h });
    if (o && !ok) return Response.json({ error: 'Not from this site' }, { status: 403, headers: h });
    let r; try { r = await route(req, env); } catch (e) { console.error(e && e.stack || e); r = err(500, 'Something broke on the server'); }
    const { status = 200, ...rest } = r;
    return Response.json(rest, { status, headers: h });
  },
};
