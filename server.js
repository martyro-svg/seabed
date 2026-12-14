// lib/game.js
var CATS = [
  { t: "Elements by atomic number", u: "Each element is worth its atomic number.", r: [150, 301], i: [["Hydrogen", 1], ["Helium", 2], ["Lithium", 3], ["Carbon", 6], ["Nitrogen", 7], ["Oxygen", 8], ["Fluorine", 9], ["Neon", 10], ["Sodium", 11], ["Magnesium", 12], ["Aluminium", 13], ["Silicon", 14], ["Phosphorus", 15], ["Sulfur", 16], ["Chlorine", 17], ["Argon", 18], ["Potassium", 19], ["Calcium", 20], ["Titanium", 22], ["Chromium", 24], ["Manganese", 25], ["Iron", 26], ["Cobalt", 27], ["Nickel", 28], ["Copper", 29], ["Zinc", 30], ["Arsenic", 33], ["Bromine", 35], ["Krypton", 36], ["Silver", 47], ["Tin", 50], ["Iodine", 53], ["Xenon", 54], ["Tungsten", 74], ["Platinum", 78], ["Gold", 79], ["Mercury", 80], ["Lead", 82], ["Radon", 86], ["Radium", 88], ["Uranium", 92], ["Plutonium", 94], ["Einsteinium", 99], ["Nobelium", 102], ["Oganesson", 118]] },
  { t: "Painters by age at death", u: "Each painter is worth the age they died at.", r: [150, 260], i: [["Vincent van Gogh", 37], ["Pablo Picasso", 91], ["Frida Kahlo", 47], ["Claude Monet", 86], ["Rembrandt", 63], ["Leonardo da Vinci", 67], ["Michelangelo", 88], ["Raphael", 37], ["Salvador Dal\xED", 84], ["Fernando Botero", 91], ["Gustav Klimt", 55], ["Henri Matisse", 84], ["Pierre-Auguste Renoir", 78], ["Paul C\xE9zanne", 67], ["Caravaggio", 38], ["Francisco Goya", 82], ["Diego Vel\xE1zquez", 61], ["Andy Warhol", 58], ["Jean-Michel Basquiat", 27], ["Ren\xE9 Magritte", 68], ["Edvard Munch", 80], ["Johannes Vermeer", 43], ["Edgar Degas", 83], ["\xC9douard Manet", 51], ["Paul Gauguin", 54], ["Wassily Kandinsky", 77], ["Jackson Pollock", 44], ["Henri de Toulouse-Lautrec", 36]] },
  { t: "Country calling codes", u: "Each country is worth its phone code (+57 \u2192 57). Watch out for the three-digit ones!", r: [150, 251], i: [["Colombia", 57], ["Mexico", 52], ["Argentina", 54], ["Brazil", 55], ["Chile", 56], ["Peru", 51], ["Venezuela", 58], ["Cuba", 53], ["Ecuador", 593], ["Spain", 34], ["France", 33], ["Italy", 39], ["Germany", 49], ["United Kingdom", 44], ["Portugal", 351], ["Netherlands", 31], ["Belgium", 32], ["Switzerland", 41], ["Austria", 43], ["Sweden", 46], ["Norway", 47], ["Denmark", 45], ["Poland", 48], ["Greece", 30], ["Hungary", 36], ["Romania", 40], ["Russia", 7], ["United States", 1], ["Japan", 81], ["China", 86], ["India", 91], ["South Korea", 82], ["Australia", 61], ["New Zealand", 64], ["Philippines", 63], ["Indonesia", 62], ["Malaysia", 60], ["Thailand", 66], ["Vietnam", 84], ["Turkey", 90], ["Iran", 98], ["Pakistan", 92], ["Egypt", 20], ["South Africa", 27], ["Morocco", 212], ["Nigeria", 234], ["Ghana", 233], ["Kenya", 254], ["Guatemala", 502], ["Costa Rica", 506], ["Panama", 507], ["Bolivia", 591], ["Paraguay", 595], ["Uruguay", 598], ["Ireland", 353], ["Iceland", 354], ["Finland", 358], ["Saudi Arabia", 966], ["United Arab Emirates", 971], ["Israel", 972]] },
  { t: "US presidents by number", u: "Each president is worth their number in office (Lincoln was the 16th). Trump and Cleveland served twice, so each counts twice.", r: [150, 175], i: [["George Washington", 1], ["John Adams", 2], ["Thomas Jefferson", 3], ["James Madison", 4], ["James Monroe", 5], ["John Quincy Adams", 6], ["Andrew Jackson", 7], ["Martin Van Buren", 8], ["William Henry Harrison", 9], ["John Tyler", 10], ["James K. Polk", 11], ["Zachary Taylor", 12], ["Millard Fillmore", 13], ["Franklin Pierce", 14], ["James Buchanan", 15], ["Abraham Lincoln", 16], ["Andrew Johnson", 17], ["Ulysses S. Grant", 18], ["Rutherford B. Hayes", 19], ["James A. Garfield", 20], ["Chester A. Arthur", 21], ["Grover Cleveland (1st term)", 22], ["Benjamin Harrison", 23], ["Grover Cleveland (2nd term)", 24], ["William McKinley", 25], ["Theodore Roosevelt", 26], ["William Howard Taft", 27], ["Woodrow Wilson", 28], ["Warren G. Harding", 29], ["Calvin Coolidge", 30], ["Herbert Hoover", 31], ["Franklin D. Roosevelt", 32], ["Harry Truman", 33], ["Dwight Eisenhower", 34], ["John F. Kennedy", 35], ["Lyndon B. Johnson", 36], ["Richard Nixon", 37], ["Gerald Ford", 38], ["Jimmy Carter", 39], ["Ronald Reagan", 40], ["George H. W. Bush", 41], ["Bill Clinton", 42], ["George W. Bush", 43], ["Barack Obama", 44], ["Donald Trump (1st term)", 45], ["Joe Biden", 46], ["Donald Trump (2nd term)", 47]] },
  { t: "Composers by age at death", u: "Each composer is worth the age they died at.", r: [151, 251], i: [["Wolfgang Amadeus Mozart", 35], ["Ludwig van Beethoven", 56], ["Johann Sebastian Bach", 65], ["Fr\xE9d\xE9ric Chopin", 39], ["Franz Schubert", 31], ["Antonio Vivaldi", 63], ["George Frideric Handel", 74], ["Pyotr Tchaikovsky", 53], ["Giuseppe Verdi", 87], ["Joseph Haydn", 77], ["Johannes Brahms", 63], ["Gustav Mahler", 50], ["Claude Debussy", 55], ["Franz Liszt", 74], ["Richard Wagner", 69], ["Giacomo Puccini", 65], ["Maurice Ravel", 62], ["Igor Stravinsky", 88], ["Sergei Rachmaninoff", 69], ["George Gershwin", 38]] },
  { t: "Summer Olympic host cities", u: "Each city is worth the last two digits of the year it hosted (Barcelona 1992 \u2192 92). Only cities that hosted once.", r: [150, 241], i: [["Antwerp", 20], ["Amsterdam", 28], ["Berlin", 36], ["Helsinki", 52], ["Melbourne", 56], ["Rome", 60], ["Mexico City", 68], ["Munich", 72], ["Montreal", 76], ["Moscow", 80], ["Seoul", 88], ["Barcelona", 92], ["Atlanta", 96], ["Sydney", 0], ["Beijing", 8], ["Rio de Janeiro", 16]] },
  { t: "International goals", u: "Each player is worth the goals he scored for his national team (retired players only).", r: [150, 300], i: [["Ali Daei", 108], ["Ferenc Pusk\xE1s", 84], ["Pel\xE9", 77], ["S\xE1ndor Kocsis", 75], ["Miroslav Klose", 71], ["Luis Su\xE1rez", 69], ["Gerd M\xFCller", 68], ["Robbie Keane", 68], ["Didier Drogba", 65], ["Ronaldo Naz\xE1rio", 62], ["Zlatan Ibrahimovi\u0107", 62], ["David Villa", 59], ["Edinson Cavani", 58], ["Olivier Giroud", 57], ["Clint Dempsey", 57], ["Landon Donovan", 57], ["Gabriel Batistuta", 56], ["Samuel Eto'o", 56], ["Rom\xE1rio", 55], ["Jan Koller", 55], ["Wayne Rooney", 53], ["Javier Hern\xE1ndez", 52], ["Hakan \u015E\xFCk\xFCr", 51], ["Thierry Henry", 51], ["Asamoah Gyan", 51], ["Robin van Persie", 50], ["Tim Cahill", 50]] },
  { t: "Real Madrid all-time scorers", u: "Each player is worth his goals for Real Madrid (all competitions). The legends are deeper than the whole dive!", r: [150, 300], i: [["Cristiano Ronaldo", 450], ["Karim Benzema", 354], ["Ra\xFAl", 323], ["Alfredo Di St\xE9fano", 308], ["Santillana", 290], ["Ferenc Pusk\xE1s", 242], ["Hugo S\xE1nchez", 208], ["Paco Gento", 183], ["Pirri", 171], ["Emilio Butrague\xF1o", 170], ["Amancio", 154], ["M\xEDchel", 130], ["Fernando Hierro", 128], ["Juanito", 122], ["Gonzalo Higua\xEDn", 121], ["Gareth Bale", 106], ["Ronaldo Naz\xE1rio", 104], ["Sergio Ramos", 101], ["Iv\xE1n Zamorano", 101], ["Fernando Morientes", 100], ["Guti", 77], ["Roberto Carlos", 69], ["Ruud van Nistelrooy", 64], ["Lu\xEDs Figo", 58], ["Isco", 53], ["Zinedine Zidane", 49], ["Davor \u0160uker", 49], ["Mart\xEDn V\xE1zquez", 47], ["Luka Modri\u0107", 43], ["Manolo Sanch\xEDs", 41], ["Marcelo", 38], ["Lucas V\xE1zquez", 38], ["Predrag Mijatovi\u0107", 36], ["\xC1ngel Di Mar\xEDa", 36], ["Kak\xE1", 29], ["Toni Kroos", 28], ["Mesut \xD6zil", 27], ["Rafael Gordillo", 27], ["Clarence Seedorf", 20], ["Pepe", 15], ["Michael Laudrup", 15], ["Steve McManaman", 14], ["Camacho", 11], ["Xabi Alonso", 6], ["Fernando Redondo", 5], ["Iker Casillas", 0]] },
  { t: "Music legends by age at death", u: "Each singer is worth the age they died at.", r: [150, 240], i: [["Jimi Hendrix", 27], ["Janis Joplin", 27], ["Jim Morrison", 27], ["Kurt Cobain", 27], ["Amy Winehouse", 27], ["Elvis Presley", 42], ["Michael Jackson", 50], ["Freddie Mercury", 45], ["John Lennon", 40], ["Bob Marley", 36], ["Prince", 57], ["Whitney Houston", 48], ["David Bowie", 69], ["Tupac Shakur", 25], ["The Notorious B.I.G.", 24], ["Avicii", 28], ["George Michael", 53], ["Tina Turner", 83], ["Johnny Cash", 71], ["Frank Sinatra", 82], ["Selena", 23], ["Celia Cruz", 77], ["Ozzy Osbourne", 76]] },
  { t: "TV series by number of episodes", u: "Each finished series is worth its total number of episodes (specials not counted). The longest ones will sink you!", r: [150, 300], i: [["Friends", 236], ["The Office (US)", 201], ["Breaking Bad", 62], ["Game of Thrones", 73], ["The Sopranos", 86], ["How I Met Your Mother", 208], ["Lost", 121], ["The Big Bang Theory", 279], ["Two and a Half Men", 262], ["Seinfeld", 180], ["The Fresh Prince of Bel-Air", 148], ["Sex and the City", 94], ["Stranger Things", 42], ["Narcos", 30], ["Chernobyl", 5], ["Better Call Saul", 63], ["Peaky Blinders", 36], ["Gossip Girl", 121], ["Desperate Housewives", 180], ["House", 177], ["Supernatural", 327], ["ER", 331]] }
];
var ORDER = [0, 6, 1, 2, 3, 9, 8, 4, 7, 5];
var pad = (n) => String(n).padStart(2, "0");
var keyOf = (d) => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
var idxOf = (k) => {
  const [y, m, d] = k.split("-").map(Number);
  return Math.round((Date.UTC(y, m - 1, d) - Date.UTC(2026, 11, 10)) / 864e5);
};
var rng = (s) => () => {
  s |= 0;
  s = s + 1831565813 | 0;
  let t = Math.imul(s ^ s >>> 15, 1 | s);
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
  return ((t ^ t >>> 14) >>> 0) / 4294967296;
};
function solve(items, target) {
  const a = items.filter((x) => x[1] > 0).sort((p, q) => q[1] - p[1]);
  for (let k = 1; k <= 5; k++) {
    let res = null;
    (function dfs(i, s, p) {
      if (res) return;
      if (p.length === k) {
        if (s === 0) res = p.slice();
        return;
      }
      for (let j = i; j < a.length && !res; j++) if (a[j][1] <= s && a.length - j >= k - p.length) {
        p.push(a[j]);
        dfs(j + 1, s - a[j][1], p);
        p.pop();
      }
    })(0, target, []);
    if (res) return res;
  }
  return null;
}
var cache = {};
function puzzle(k) {
  if (cache[k]) return cache[k];
  const n = idxOf(k), L = ORDER.length, c = CATS[ORDER[(n % L + L) % L]], R = rng(n * 7919 + 13);
  let s = c.r[1];
  for (let t = 0; t < 200; t++) {
    const v = c.r[0] + Math.floor(R() * (c.r[1] - c.r[0] + 1));
    const sol = v <= 300 && solve(c.i, v);
    if (sol && sol.length >= 3 && sol.length <= 4) {
      s = v;
      break;
    }
  }
  return cache[k] = { n, c, start: s };
}
var norm = (s) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
function matchAll(c, text) {
  const q = norm(text);
  if (!q) return [];
  if (q === "aluminum") return c.i.filter((x) => x[0] === "Aluminium");
  const exact = c.i.filter((x) => norm(x[0]) === q);
  if (exact.length) return exact;
  return c.i.filter((x) => {
    const base = x[0].replace(/\s*\(.*\)$/, "");
    return norm(base.split(" ").pop()) === q || norm(base) === q || q.length >= 4 && norm(x[0]).startsWith(q);
  });
}
var remOf = (d) => d.th.reduce((r, t) => t[2] ? r : r - t[1], d.s);
var isDone = (d) => !!d && (d.th.length >= 5 || remOf(d) === 0);
var pts = (d) => {
  if (!d || !d.th.length) return 0;
  const r = remOf(d);
  return r === 0 ? 100 + 10 * (5 - d.th.length) : Math.max(0, 80 - r);
};

// src/server.js
var json = (data, status = 200, headers = {}) => new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json", "cache-control": "no-store", ...headers } });
var bad = (error, status = 400) => json({ error }, status);
var hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
var unhex = (h) => new Uint8Array(h.match(/../g).map((x) => parseInt(x, 16)));
var rand = (n) => hex(crypto.getRandomValues(new Uint8Array(n)));
var COOKIE = "seabed_session";
async function hashPw(pw, salt) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(pw), "PBKDF2", false, ["deriveBits"]);
  return hex(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: unhex(salt), iterations: 1e5 }, key, 256));
}
function sameStr(a, b) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
var cookieOf = (req) => (req.headers.get("cookie") || "").split(/;\s*/).map((c) => c.split("=")).find(([k]) => k === COOKIE)?.[1];
var setCookie = (tok, age = 60 * 60 * 24 * 365) => `${COOKIE}=${tok}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${age}`;
async function currentUser(env, req) {
  const tok = cookieOf(req);
  if (!tok || !/^[0-9a-f]{64}$/.test(tok)) return null;
  return env.DB.prepare("SELECT u.id, u.username, u.nick FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token = ?").bind(tok).first();
}
async function newSession(env, uid) {
  const tok = rand(32);
  await env.DB.prepare("INSERT INTO sessions (token, user_id, created) VALUES (?, ?, ?)").bind(tok, uid, Date.now()).run();
  return tok;
}
function validDay(day) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return false;
  const diff = idxOf(day) - idxOf(keyOf(/* @__PURE__ */ new Date()));
  return diff >= -1 && diff <= 1;
}
var summary = (d, withAnswers) => {
  const s = { rem: remOf(d), n: d.th.length, busts: d.th.filter((x) => x[2]).length, done: isDone(d), pts: isDone(d) ? pts(d) : null };
  if (withAnswers) s.th = d.th;
  return s;
};
async function body(req) {
  try {
    return await req.json();
  } catch {
    return {};
  }
}
var ready = false;
async function ensureTables(env) {
  if (ready) return;
  await env.DB.batch([
    "CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT, username TEXT NOT NULL UNIQUE COLLATE NOCASE, nick TEXT, pass_hash TEXT NOT NULL, salt TEXT NOT NULL, created INTEGER NOT NULL)",
    "CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, user_id INTEGER NOT NULL, created INTEGER NOT NULL)",
    "CREATE TABLE IF NOT EXISTS days (user_id INTEGER NOT NULL, day TEXT NOT NULL, start INTEGER NOT NULL, throws TEXT NOT NULL, updated INTEGER, PRIMARY KEY (user_id, day))",
    "CREATE TABLE IF NOT EXISTS parties (code TEXT PRIMARY KEY, name TEXT NOT NULL, owner INTEGER NOT NULL, created_day TEXT NOT NULL)",
    "CREATE TABLE IF NOT EXISTS members (code TEXT NOT NULL, user_id INTEGER NOT NULL, joined INTEGER NOT NULL, PRIMARY KEY (code, user_id))",
    "CREATE INDEX IF NOT EXISTS members_user ON members (user_id)",
    "CREATE INDEX IF NOT EXISTS sessions_user ON sessions (user_id)"
  ].map((s) => env.DB.prepare(s)));
  ready = true;
}
async function handleApi(req, env, path) {
  if (!env.DB) return bad("Database not connected: check the database_id in wrangler.jsonc.", 500);
  try {
    await ensureTables(env);
  } catch (e) {
    return bad("Couldn't open the database: check the database_id in wrangler.jsonc.", 500);
  }
  const M = req.method;
  try {
    if (path === "signup" && M === "POST") {
      const { username = "", password = "" } = await body(req);
      if (!/^[A-Za-z0-9_]{3,20}$/.test(username)) return bad("Usernames are 3\u201320 letters, numbers or _.");
      if (password.length < 6 || password.length > 100) return bad("Passwords need at least 6 characters.");
      if (await env.DB.prepare("SELECT 1 FROM users WHERE username = ? COLLATE NOCASE").bind(username).first()) return bad("That username is taken.");
      const salt = rand(16), h = await hashPw(password, salt);
      const r = await env.DB.prepare("INSERT INTO users (username, nick, pass_hash, salt, created) VALUES (?, ?, ?, ?, ?)").bind(username, username, h, salt, Date.now()).run();
      const tok = await newSession(env, r.meta.last_row_id);
      return json({ ok: true }, 200, { "set-cookie": setCookie(tok) });
    }
    if (path === "login" && M === "POST") {
      const { username = "", password = "" } = await body(req);
      const u = await env.DB.prepare("SELECT id, pass_hash, salt FROM users WHERE username = ? COLLATE NOCASE").bind(username).first();
      if (!u || !sameStr(await hashPw(password, u.salt), u.pass_hash)) return bad("Wrong username or password.", 401);
      const tok = await newSession(env, u.id);
      return json({ ok: true }, 200, { "set-cookie": setCookie(tok) });
    }
    if (path === "logout" && M === "POST") {
      const tok = cookieOf(req);
      if (tok) await env.DB.prepare("DELETE FROM sessions WHERE token = ?").bind(tok).run();
      return json({ ok: true }, 200, { "set-cookie": setCookie("", 0) });
    }
    if (path === "today" && M === "GET") {
      const day = new URL(req.url).searchParams.get("day") || "";
      if (!validDay(day)) return bad("That day isn't open for diving.");
      const P = puzzle(day);
      return json({ day, n: P.n + 1, title: P.c.t, about: P.c.u, start: P.start, names: P.c.i.map((x) => x[0]) });
    }
    const me = await currentUser(env, req);
    if (path === "me" && M === "GET") {
      if (!me) return json({ user: null });
      const days = {}, parties = [];
      (await env.DB.prepare("SELECT day, start, throws FROM days WHERE user_id = ?").bind(me.id).all()).results.forEach((r) => days[r.day] = { s: r.start, th: JSON.parse(r.throws) });
      (await env.DB.prepare("SELECT p.code, p.name, p.created_day FROM members m JOIN parties p ON p.code = m.code WHERE m.user_id = ? ORDER BY m.joined").bind(me.id).all()).results.forEach((r) => parties.push({ code: r.code, name: r.name, since: r.created_day }));
      return json({ user: { username: me.username, nick: me.nick }, days, parties });
    }
    if (!me) return bad("Please sign in first.", 401);
    if (path === "nick" && M === "POST") {
      const nick = String((await body(req)).nick || "").trim().slice(0, 24) || me.username;
      await env.DB.prepare("UPDATE users SET nick = ? WHERE id = ?").bind(nick, me.id).run();
      return json({ ok: true, nick });
    }
    if (path === "throw" && M === "POST") {
      const { day = "", answer = "" } = await body(req);
      if (!validDay(day)) return bad("That day isn't open for diving.");
      const P = puzzle(day);
      const row = await env.DB.prepare("SELECT start, throws FROM days WHERE user_id = ? AND day = ?").bind(me.id, day).first();
      const d = row ? { s: row.start, th: JSON.parse(row.throws) } : { s: P.start, th: [] };
      if (isDone(d)) return bad("You've finished today's dive.", 409);
      const all = matchAll(P.c, answer);
      if (all.length > 1) return bad("More than one answer matches that \u2014 pick the exact one from the suggestions. No dive used.");
      const hit = all[0];
      if (!hit) return bad("That's not in today's water \u2014 try another answer. No dive used.");
      if (d.th.some((t) => t[0] === hit[0])) return bad("You already used that one.");
      const before = JSON.stringify(d.th);
      d.th.push([hit[0], hit[1], hit[1] > remOf(d) ? 1 : 0]);
      const after = JSON.stringify(d.th);
      const r = row ? await env.DB.prepare("UPDATE days SET throws = ?, updated = ? WHERE user_id = ? AND day = ? AND throws = ?").bind(after, Date.now(), me.id, day, before).run() : await env.DB.prepare("INSERT OR IGNORE INTO days (user_id, day, start, throws, updated) VALUES (?, ?, ?, ?, ?)").bind(me.id, day, d.s, after, Date.now()).run();
      if (!r.meta.changes) return bad("Your dive was saved from another tab \u2014 refresh the page.", 409);
      return json({ day: d });
    }
    if (path === "solution" && M === "GET") {
      const day = new URL(req.url).searchParams.get("day") || "";
      if (!validDay(day)) return bad("That day isn't open for diving.");
      const row = await env.DB.prepare("SELECT start, throws FROM days WHERE user_id = ? AND day = ?").bind(me.id, day).first();
      if (!row || !isDone({ s: row.start, th: JSON.parse(row.throws) })) return bad("Finish your dive first.", 403);
      return json({ sol: solve(puzzle(day).c.i, row.start) || [] });
    }
    if (path === "party" && M === "POST") {
      const { name = "", day = "" } = await body(req);
      const n = String(name).trim().slice(0, 30);
      if (!n) return bad("Give your party a name first.");
      const count = await env.DB.prepare("SELECT COUNT(*) AS c FROM members WHERE user_id = ?").bind(me.id).first();
      if (count.c >= 20) return bad("You can be in up to 20 parties.");
      const A = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
      for (let tries = 0; tries < 5; tries++) {
        const code = [...crypto.getRandomValues(new Uint8Array(6))].map((b) => A[b % A.length]).join("");
        const r = await env.DB.prepare("INSERT OR IGNORE INTO parties (code, name, owner, created_day) VALUES (?, ?, ?, ?)").bind(code, n, me.id, validDay(day) ? day : keyOf(/* @__PURE__ */ new Date())).run();
        if (r.meta.changes) {
          await env.DB.prepare("INSERT INTO members (code, user_id, joined) VALUES (?, ?, ?)").bind(code, me.id, Date.now()).run();
          return json({ code });
        }
      }
      return bad("Couldn't make a code, try again.", 500);
    }
    if (path === "party/join" && M === "POST") {
      const code = String((await body(req)).code || "").trim().toUpperCase();
      const p = /^[A-Z0-9]{6}$/.test(code) && await env.DB.prepare("SELECT code FROM parties WHERE code = ?").bind(code).first();
      if (!p) return bad("No party with that code. Check it with your friend.", 404);
      const size = await env.DB.prepare("SELECT COUNT(*) AS c FROM members WHERE code = ?").bind(code).first();
      if (size.c >= 50) return bad("That party is full (50 divers).");
      await env.DB.prepare("INSERT OR IGNORE INTO members (code, user_id, joined) VALUES (?, ?, ?)").bind(code, me.id, Date.now()).run();
      return json({ ok: true });
    }
    if (path === "party/leave" && M === "POST") {
      const code = String((await body(req)).code || "");
      await env.DB.prepare("DELETE FROM members WHERE code = ? AND user_id = ?").bind(code, me.id).run();
      const left = await env.DB.prepare("SELECT COUNT(*) AS c FROM members WHERE code = ?").bind(code).first();
      if (!left.c) await env.DB.prepare("DELETE FROM parties WHERE code = ?").bind(code).run();
      return json({ ok: true });
    }
    const pm = path.match(/^party\/([A-Z0-9]{6})$/);
    if (pm && M === "GET") {
      const code = pm[1], day = new URL(req.url).searchParams.get("day") || keyOf(/* @__PURE__ */ new Date());
      const p = await env.DB.prepare("SELECT p.name, p.created_day FROM parties p JOIN members m ON m.code = p.code WHERE p.code = ? AND m.user_id = ?").bind(code, me.id).first();
      if (!p) return bad("You're not in that party.", 403);
      const mem = (await env.DB.prepare("SELECT u.id, u.nick, u.username FROM members m JOIN users u ON u.id = m.user_id WHERE m.code = ?").bind(code).all()).results;
      const rows = (await env.DB.prepare("SELECT user_id, day, start, throws FROM days WHERE user_id IN (SELECT user_id FROM members WHERE code = ?) AND day >= ?").bind(code, p.created_day < day ? p.created_day : day).all()).results;
      const members = mem.map((u) => ({ name: u.nick || u.username, me: u.id === me.id, days: {} }));
      const byId = Object.fromEntries(mem.map((u, i) => [u.id, members[i]]));
      for (const r of rows) {
        const d = { s: r.start, th: JSON.parse(r.throws) };
        byId[r.user_id].days[r.day] = summary(d, r.day === day && r.user_id === me.id);
      }
      return json({ code, name: p.name, since: p.created_day, members });
    }
    return bad("Not found", 404);
  } catch (e) {
    return bad("Something went wrong on the server.", 500);
  }
}
var PUBLIC = /* @__PURE__ */ new Set(["/", "/index.html"]);
var server_default = {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/api/")) return handleApi(request, env, url.pathname.slice(5));
    if (!PUBLIC.has(url.pathname)) return Response.redirect(url.origin + "/", 302);
    return env.ASSETS.fetch(new Request(url.origin + "/", request));
  }
};
export {
  server_default as default
};
