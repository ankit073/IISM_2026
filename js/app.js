/* =====================================================================
   INCI-IISM 2026 - website engine
   Draws every page from js/data.js (schedule), js/config.js (points and
   rules) and js/results.js (results). You do not need to edit this file.
   ===================================================================== */
(function () {
  "use strict";

  const D = window.INCI_DATA, C = window.INCI_CONFIG;
  if (!D || !C) {
    document.body.insertAdjacentHTML("afterbegin", "<p style='padding:2rem;font:16px sans-serif'>js/data.js or js/config.js is missing, so the site cannot start.</p>");
    return;
  }
  const PAGE = document.body.getAttribute("data-page") || "home";
  const LS_DRAFT = "inci2026-draft", LS_PREVIEW = "inci2026-preview", LS_ADMIN = "inci2026-admin";

  /* ------------------------------------------------------------ utils */
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const str = v => (v === undefined || v === null) ? "" : String(v).trim();
  const nk = s => str(s).toLowerCase().replace(/[^a-z0-9]/g, "");
  const toMin = t => { const p = String(t).split(":"); return (+p[0]) * 60 + (+p[1]); };
  const sum = a => a.reduce((x, y) => x + y, 0);
  const pad4 = a => { const r = Array.isArray(a) ? a.slice(0, 4).map(str) : []; while (r.length < 4) r.push(""); return r; };
  const fmtPts = n => Number(n || 0).toLocaleString("en-IN");
  const ORD = ["1st", "2nd", "3rd", "4th"];
  const PLACE_WORD = ["Winners", "Runners-up", "Third", "Fourth"];
  const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { /* private mode */ } };
  const clone = o => JSON.parse(JSON.stringify(o));
  const ratio = (a, b) => b ? a / b : (a ? 1e9 : 0);
  const cmpNum = (a, b) => (a > b ? 1 : a < b ? -1 : 0);

  /* ------------------------------------------------------------ institutes */
  const INST_LIST = C.institutes;
  const INST = {}, INST_ORDER = {}, ALIAS = {};
  INST_LIST.forEach((i, n) => {
    INST[i.code] = i; INST_ORDER[i.code] = n;
    [i.code, i.name, i.short, "iiser" + i.short, "iiser" + i.code].concat(i.aliases || []).forEach(a => { ALIAS[nk(a)] = i.code; });
  });
  const CODES_TEXT = INST_LIST.map(i => i.code).join(", ");
  const instCode = s => { const k = nk(s); return k ? (ALIAS[k] || null) : ""; };
  const iname = c => INST[c] ? INST[c].name : (c || "");
  const ishort = c => INST[c] ? INST[c].short : (c || "");

  /* ------------------------------------------------------------ schedule */
  const EVENTS = D.events, EV = {};
  EVENTS.forEach(e => { EV[e.id] = e; });
  const MATCHES = D.matches.map(r => ({ no: r[0], date: r[1], report: r[2], start: r[3], end: r[4], ev: r[5], stage: r[6], p1: r[7], p2: r[8], venue: r[9], note: r[10] }));
  const MB = {};
  MATCHES.forEach(m => { MB[m.no] = m; });
  const SPORTS = ["Cricket", "Football", "Basketball", "Volleyball", "Kho-Kho", "Kabaddi", "Carrom"];
  const SLUG = { Cricket: "cricket", Football: "football", Basketball: "basketball", Volleyball: "volleyball", "Kho-Kho": "kho-kho", Kabaddi: "kabaddi", Carrom: "carrom" };
  const SPORT_VAR = { Cricket: "--cricket", Football: "--football", Basketball: "--basketball", Volleyball: "--volleyball", "Kho-Kho": "--khokho", Kabaddi: "--kabaddi", Carrom: "--carrom", Athletics: "--athletics", Ceremony: "--ceremony", "March Past": "--ceremony" };
  const sportColor = s => `var(${SPORT_VAR[s] || "--ink-2"})`;
  const RULES = C.sportRules;
  const STAGE_NAME = { A: "Pool A", B: "Pool B", C: "Pool C", RU: "Runners-up league", SFQ: "Semi-final qualifier", SF1: "Semi-final 1", SF2: "Semi-final 2", BR: "Bronze match", F: "Final" };
  const PH_NAME = { A1: "Pool A winner", A2: "Pool A runner-up", A3: "Pool A third", B1: "Pool B winner", B2: "Pool B runner-up", C1: "Pool C winner", C2: "Pool C runner-up", D1: "Best runner-up", "SFQ-W": "Qualifier winner", "W-SF1": "Winner SF 1", "W-SF2": "Winner SF 2", "L-SF1": "Loser SF 1", "L-SF2": "Loser SF 2" };
  const isPool = st => st === "A" || st === "B" || st === "C";
  const isKO = st => !isPool(st);
  const evName = id => { const e = EV[id]; return e ? `${e.sport} ${e.cat.toLowerCase()}` : id; };

  // indexes
  const KO_INDEX = {}, STAGE_MATCHES = {}, QUAL = {}, REL = {}, HAS_RU = {};
  MATCHES.forEach(m => {
    const k = m.ev + "|" + m.stage;
    (STAGE_MATCHES[k] = STAGE_MATCHES[k] || []).push(m);
    if (["SFQ", "SF1", "SF2", "BR", "F"].includes(m.stage)) KO_INDEX[k] = m;
    if (m.stage === "RU") HAS_RU[m.ev] = true;
    [m.p1, m.p2].forEach(p => {
      const g = /^([ABC])(\d)$/.exec(p);
      if (!g) return;
      QUAL[m.ev] = QUAL[m.ev] || {};
      QUAL[m.ev][p] = m.stage === "RU" ? "R" : m.stage === "SFQ" ? "SQ" : "Q";
      const rk = m.ev + "|" + g[1];
      REL[rk] = REL[rk] || [];
      if (!REL[rk].includes(+g[2])) REL[rk].push(+g[2]);
    });
  });
  Object.keys(HAS_RU).forEach(ev => { QUAL[ev].RU1 = "Q"; REL[ev + "|RU"] = [1]; });

  /* ------------------------------------------------------------ athletics */
  const ATH_EVENTS = C.athletics.events, ATH_CATS = C.athletics.categories;
  const ATH_KEYS = [];
  ATH_CATS.forEach(c => ATH_EVENTS.forEach(e => ATH_KEYS.push(e.key + "|" + c)));
  const ATH_ALIAS = {};
  ATH_EVENTS.forEach(e => { [e.key, e.name].forEach(a => { ATH_ALIAS[nk(a)] = e.key; }); });
  Object.assign(ATH_ALIAS, { "100": "100m", "200": "200m", "400": "400m", discuss: "Discus", discusthrow: "Discus", shot: "Shot Put", shotputt: "Shot Put", javelinthrow: "Javelin", javeline: "Javelin" });
  const athEvent = s => ATH_ALIAS[nk(s)] || null;
  const athCat = s => {
    const k = nk(s);
    if (["boys", "boy", "men", "man", "male", "b", "m"].includes(k)) return "Boys";
    if (["girls", "girl", "women", "woman", "female", "g", "w", "f"].includes(k)) return "Girls";
    return null;
  };
  const athName = key => { const e = ATH_EVENTS.find(x => x.key === key); return e ? e.name : key; };
  // athletics programme (15 Dec revision): slots with track / field items
  const PROG = (D.athleticsProgramme || []).map(s => Object.assign({}, s));
  PROG.forEach((s, i) => {
    const next = PROG[i + 1];
    const sess = (D.sessions || []).find(x => x.kind === "athletics" && x.date === s.date);
    s._end = s.end || (next && next.date === s.date ? next.start : (sess ? sess.end : s.start));
  });
  const MEDAL_SLOT = {}, HEAT_SLOT = {};
  PROG.forEach(s => s.items.forEach(it => { const k = it.ev + "|" + it.cat; if (it.round === "Heats") HEAT_SLOT[k] = s; else MEDAL_SLOT[k] = s; }));
  const athItem = it => `${athName(it.ev)}${it.round === "Heats" ? " heats" : it.round === "Final" ? " final" : ""}, ${it.cat.toLowerCase()}`;
  const slotTime = s => s.end ? `${s.start} to ${s.end}` : s.start;

  /* ------------------------------------------------------------ time */
  function NOW() {
    const q = new URLSearchParams(location.search).get("now");   // testing aid: ?now=2026-12-18T15:00
    if (q && /^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(q)) return { date: q.slice(0, 10), min: toMin(q.slice(11)) };
    const d = new Date();
    try {
      const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(d);
      const g = t => parts.find(p => p.type === t).value;
      return { date: `${g("year")}-${g("month")}-${g("day")}`, min: (+g("hour") % 24) * 60 + (+g("minute")) };
    } catch (e) {
      const p = n => String(n).padStart(2, "0");
      return { date: `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`, min: d.getHours() * 60 + d.getMinutes() };
    }
  }
  function dateDiff(a, b) {
    const pa = a.split("-").map(Number), pb = b.split("-").map(Number);
    return Math.round((Date.UTC(pa[0], pa[1] - 1, pa[2]) - Date.UTC(pb[0], pb[1] - 1, pb[2])) / 86400000);
  }
  function timing(x, now) {
    const s = toMin(x.start); let e = toMin(x.end);
    if (e <= s) e += 1440;
    const t = now.min + dateDiff(now.date, x.date) * 1440;
    return t < s ? "upcoming" : t < e ? "live" : "over";
  }
  const dayInfo = date => D.days.find(d => d.date === date);
  const addMin = (t, n) => { let v = toMin(t) + n; v = ((v % 1440) + 1440) % 1440; return String(Math.floor(v / 60)).padStart(2, "0") + ":" + String(v % 60).padStart(2, "0"); };
  const fmtDate = date => { const d = dayInfo(date); return d ? d.short : date; };
  const byTime = (x, y) => (x.date < y.date ? -1 : x.date > y.date ? 1 : 0) || toMin(x.start) - toMin(y.start) || x.no - y.no;
  function nowStamp() {
    const n = NOW(); const p = n.date.split("-");
    const mon = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][+p[1] - 1];
    return `${+p[2]} ${mon}, ${String(Math.floor(n.min / 60)).padStart(2, "0")}:${String(n.min % 60).padStart(2, "0")}`;
  }

  /* ------------------------------------------------------------ score text */
  function parseScore(s) {
    const m = /^\s*(\d+)\s*[-–—:]\s*(\d+)(.*)$/.exec(str(s));
    if (!m) return null;
    const a = +m[1], b = +m[2], rest = m[3].trim();
    const hiFirst = a >= b, sets = [];
    const re = /(\d+)\s*[-–—:]\s*(\d+)/g;
    let x;
    while ((x = re.exec(rest))) { const p = +x[1], q = +x[2]; sets.push(hiFirst ? [p, q] : [q, p]); }
    return { a, b, hi: Math.max(a, b), lo: Math.min(a, b), rest, sets };
  }

  // score as used in tables: walkovers count as the rulebook says (football 2-0, basketball 20-0 per FIBA)
  const WO_RE = /\b(w\s*\/\s*o|walk\s*-?\s*over|forfeit(ed)?)\b/i;
  function scoreFor(sport, s) {
    const sc = parseScore(s);
    if (sc) return sc;
    const r = C.sportRules[sport] || {};
    if (r.walkover && WO_RE.test(str(s))) return { a: r.walkover[0], b: r.walkover[1], hi: r.walkover[0], lo: r.walkover[1], rest: "", sets: [], wo: true };
    return null;
  }

  /* ------------------------------------------------------------ results.js API */
  let BUF = null;
  const push = a => { if (BUF) BUF.push(a); };
  window.RESULT = (no, w, s) => push(["R", no, w, s]);
  window.TEAMS = (no, a, b) => push(["T", no, a, b]);
  window.POOL_ORDER = (ev, pool, list) => push(["O", ev, pool, list]);
  window.ATHLETICS = (ev, cat, places, names, marks) => push(["A", ev, cat, places, names, marks]);
  window.MARCH_PAST = places => push(["M", places]);
  window.UPDATED = s => push(["U", s]);
  window.RESCHEDULE = (no, date, start, end) => push(["S", no, date, start, end]);

  const emptyEntries = () => ({ results: {}, teams: {}, order: {}, ath: {}, march: ["", "", "", ""], times: {}, updated: "" });

  function entriesFromCalls(calls) {
    const E = emptyEntries(), issues = [];
    (calls || []).forEach(c => {
      if (c[0] === "R") {
        const no = parseInt(c[1], 10), w = str(c[2]), s = str(c[3]);
        if (!MB[no]) { issues.push({ level: "error", msg: `RESULT(${esc(c[1])}, …): there is no match number ${esc(c[1])}.` }); return; }
        if (!w && !s) return;
        if (E.results[no]) issues.push({ level: "warn", msg: `Match ${no} is written more than once in results.js; the last line is used.`, no });
        E.results[no] = { w, s };
      } else if (c[0] === "T") {
        const no = parseInt(c[1], 10);
        if (str(c[2]) || str(c[3])) E.teams[no] = [str(c[2]), str(c[3])];
      } else if (c[0] === "O") {
        const list = Array.isArray(c[3]) ? c[3].map(str) : [];
        if (list.some(Boolean)) E.order[str(c[1]).toUpperCase() + "|" + str(c[2]).toUpperCase()] = list;
      } else if (c[0] === "A") {
        const ev = athEvent(c[1]), cat = athCat(c[2]);
        if (!ev || !cat) { issues.push({ level: "error", msg: `ATHLETICS("${esc(c[1])}", "${esc(c[2])}", …): unknown event or category. Use ${ATH_EVENTS.map(e => '"' + e.key + '"').join(", ")} and "Boys" / "Girls".` }); return; }
        const a = { p: pad4(c[3]), n: pad4(c[4]), m: pad4(c[5]) };
        const key = ev + "|" + cat;
        if (a.p.some(Boolean) || a.n.some(Boolean) || a.m.some(Boolean) || !E.ath[key]) E.ath[key] = a;
      } else if (c[0] === "M") {
        const p = pad4(c[1]);
        if (p.some(Boolean)) E.march = p;
      } else if (c[0] === "U") {
        if (str(c[1])) E.updated = str(c[1]);
      } else if (c[0] === "S") {
        const no = parseInt(c[1], 10);
        if (!MB[no]) { issues.push({ level: "error", msg: `RESCHEDULE(${esc(c[1])}, …): there is no match number ${esc(c[1])}.` }); return; }
        if (str(c[2]) || str(c[3])) E.times[no] = { date: str(c[2]), start: str(c[3]), end: str(c[4]) };
      }
    });
    return { entries: E, issues };
  }

  /* ------------------------------------------------------------ the engine */
  function normWinner(raw) {
    const k = nk(raw);
    if (!k) return "";
    if (["draw", "drawn", "tie", "tied"].includes(k)) return "DRAW";
    if (["nr", "noresult", "abandoned", "washedout", "notplayed", "cancelled", "canceled", "rain"].includes(k)) return "NR";
    return ALIAS[k] || null;
  }

  function compute(E) {
    const issues = [];
    const add = (level, msg, no) => issues.push({ level, msg, no: no || null });

    const res = {};
    Object.keys(E.results).forEach(k => {
      const no = +k, r = E.results[k];
      if (!MB[no] || !r || !str(r.w)) return;
      const w = normWinner(r.w);
      if (w === null) { add("error", `Match ${no}: “${esc(r.w)}” is not an institute code. Use ${CODES_TEXT}, DRAW or NR.`, no); return; }
      res[no] = { w, s: str(r.s), raw: str(r.w) };
    });

    const teamsOv = {};
    Object.keys(E.teams).forEach(k => {
      const no = +k, pair = E.teams[k] || [];
      if (!MB[no]) { add("error", `TEAMS(${esc(k)}, …): there is no match number ${esc(k)}.`); return; }
      const a = instCode(pair[0]), b = instCode(pair[1]);
      if (!a && !b) return;
      if (!a || !b || a === b) { add("error", `TEAMS(${no}, …): give two different institute codes.`, no); return; }
      teamsOv[no] = [a, b];
    });

    const orderOv = {};
    Object.keys(E.order).forEach(key => {
      const [evId, pool] = key.split("|");
      const ev = EV[evId];
      const list = (E.order[key] || []).filter(x => str(x)).map(instCode);
      if (!list.length) return;
      if (!ev || !(ev.pools[pool] || (pool === "RU" && HAS_RU[evId]))) { add("error", `POOL_ORDER("${esc(evId)}", "${esc(pool)}", …): unknown event or pool.`); return; }
      if (list.some(x => !x)) { add("error", `POOL_ORDER for ${evName(evId)} ${pool === "RU" ? "runners-up league" : "pool " + pool}: one of the names is not an institute code.`); return; }
      if (pool !== "RU") {
        const exp = ev.pools[pool];
        if (list.length !== exp.length || exp.some(t => !list.includes(t))) { add("error", `POOL_ORDER for ${evName(evId)} pool ${pool} must list exactly these teams: ${exp.join(", ")}.`); return; }
      } else if (list.length !== 3 || new Set(list).size !== 3) { add("error", `POOL_ORDER for ${evName(evId)} runners-up league must list its 3 teams.`); return; }
      orderOv[key] = list;
    });

    const times = {};
    Object.keys(E.times || {}).forEach(k => {
      const no = +k, t = E.times[k] || {};
      if (!MB[no] || (!str(t.date) && !str(t.start))) return;
      const date = str(t.date) || MB[no].date, start = str(t.start) || MB[no].start, end = str(t.end);
      const okT = v => /^([01]\d|2[0-3]):[0-5]\d$/.test(v);
      if (!dayInfo(date)) { add("error", `RESCHEDULE(${no}, …): the date must be one of the meet days, written like "2026-12-17".`, no); return; }
      if (!okT(start) || (end && !okT(end))) { add("error", `RESCHEDULE(${no}, …): write times like "09:00".`, no); return; }
      times[no] = { date, start, end: end || addMin(start, toMin(MB[no].end) - toMin(MB[no].start)) };
    });
    const memoT = {}, memoTable = {};
    function teamsOf(no) {
      if (memoT[no]) return memoT[no];
      const m = MB[no];
      const t = teamsOv[no] ? { a: teamsOv[no][0], b: teamsOv[no][1], manual: true } : { a: resolve(m.ev, m.p1), b: resolve(m.ev, m.p2), manual: false };
      memoT[no] = t;
      return t;
    }
    function outcome(no) {
      const r = res[no];
      if (!r) return null;
      const m = MB[no], t = teamsOf(no), rules = RULES[EV[m.ev].sport];
      if (!t.a || !t.b) return { pending: true };
      const ko = isKO(m.stage) && m.stage !== "RU";
      if (r.w === "DRAW") return (ko || !rules.draws) ? { invalid: true, reason: "draw", a: t.a, b: t.b } : { draw: true, a: t.a, b: t.b };
      if (r.w === "NR") return (ko || !rules.noResult) ? { invalid: true, reason: "nr", a: t.a, b: t.b } : { nr: true, a: t.a, b: t.b };
      if (r.w !== t.a && r.w !== t.b) return { invalid: true, reason: "team", a: t.a, b: t.b };
      return { w: r.w, l: r.w === t.a ? t.b : t.a, a: t.a, b: t.b };
    }
    function table(evId, pool) {
      const key = evId + "|" + pool;
      if (memoTable[key]) return memoTable[key];
      const ev = EV[evId], rules = RULES[ev.sport];
      const ms = STAGE_MATCHES[key] || [];
      const teams = pool === "RU" ? ["A2", "B2", "C2"].map(ph => resolve(evId, ph)) : ev.pools[pool].slice();
      const rows = teams.filter(Boolean).map(code => ({ code, P: 0, W: 0, D: 0, L: 0, NR: 0, Pts: 0, F: 0, A: 0, SW: 0, SL: 0, RW: 0, RL: 0, form: [] }));
      const by = {};
      rows.forEach(r => { by[r.code] = r; });
      let done = 0;
      const wins = [], scored = [];
      ms.forEach(m => {
        const o = outcome(m.no);
        if (!o || o.pending || o.invalid) return;
        const A = by[o.a], B = by[o.b];
        if (!A || !B) return;
        done++;
        const sc = scoreFor(ev.sport, res[m.no].s);
        A.P++; B.P++;
        if (o.nr) { A.NR++; B.NR++; A.Pts += rules.nr || 0; B.Pts += rules.nr || 0; A.form.push("N"); B.form.push("N"); return; }
        if (o.draw) {
          A.D++; B.D++; A.Pts += rules.draw; B.Pts += rules.draw;
          if (sc) {
            if (rules.setPoints || rules.boards) { A.SW += sc.a; A.SL += sc.b; B.SW += sc.b; B.SL += sc.a; sc.sets.forEach(st => { A.RW += st[0]; A.RL += st[1]; B.RW += st[1]; B.RL += st[0]; }); }
            else { A.F += sc.a; A.A += sc.b; B.F += sc.b; B.A += sc.a; scored.push([o.a, o.b, sc.a, sc.b]); }
          }
          A.form.push("D"); B.form.push("D"); return;
        }
        const W = by[o.w], L = by[o.l];
        W.W++; L.L++;
        if (rules.setPoints) {
          const ws = sc ? sc.hi : 2, ls = sc ? sc.lo : 0;
          const p = rules.setPoints[ws + "-" + ls] || [rules.win, rules.loss];
          W.Pts += p[0]; L.Pts += p[1];
        } else { W.Pts += rules.win; L.Pts += rules.loss; }
        if (rules.setPoints || rules.boards) {
          const ws = sc ? sc.hi : (rules.setPoints ? 2 : 0), ls = sc ? sc.lo : 0;
          W.SW += ws; W.SL += ls; L.SW += ls; L.SL += ws;
          if (sc) sc.sets.forEach(st => { W.RW += st[0]; W.RL += st[1]; L.RW += st[1]; L.RL += st[0]; });
        } else if (sc) {
          W.F += sc.hi; W.A += sc.lo; L.F += sc.lo; L.A += sc.hi;
          scored.push([o.w, o.l, sc.hi, sc.lo]);
        }
        W.form.push("W"); L.form.push("L");
        wins.push([o.w, o.l]);
      });
      rows.forEach(r => { r.Diff = r.F - r.A; r.SR = ratio(r.SW, r.SL); r.RR = ratio(r.RW, r.RL); r.BDiff = r.RW - r.RL; });
      // rank: points, then the sport's tie-break list (rulebook). Unbroken ties are reported.
      const keys = rules.tiebreak || [];
      const out = [], ties = [];
      const valueOf = (key, g) => {
        const codes = g.map(r => r.code), v = {};
        codes.forEach(c => { v[c] = 0; });
        if (key === "H2H" || key === "H2H2") wins.forEach(([w, l]) => { if (codes.includes(w) && codes.includes(l)) v[w] += 1; });
        else if (key === "H2HDiff") scored.forEach(([a, b, fa, fb]) => { if (codes.includes(a) && codes.includes(b)) { v[a] += fa - fb; v[b] += fb - fa; } });
        else g.forEach(r => { v[r.code] = r[key]; });
        return v;
      };
      const refine = (g, k) => {
        if (g.length === 1) { out.push(g[0]); return; }
        if (k >= keys.length) { ties.push({ from: out.length + 1, to: out.length + g.length, codes: g.map(r => r.code) }); out.push(...g); return; }
        if (keys[k] === "H2H2" && g.length !== 2) { refine(g, k + 1); return; }
        const v = valueOf(keys[k], g);
        const sorted = g.slice().sort((x, y) => cmpNum(v[y.code], v[x.code]));
        for (let i = 0; i < sorted.length;) {
          let j = i + 1;
          while (j < sorted.length && v[sorted[j].code] === v[sorted[i].code]) j++;
          refine(sorted.slice(i, j), k + 1);
          i = j;
        }
      };
      const byPts = rows.slice().sort((x, y) => y.Pts - x.Pts);
      for (let i = 0; i < byPts.length;) {
        let j = i + 1;
        while (j < byPts.length && byPts[j].Pts === byPts[i].Pts) j++;
        refine(byPts.slice(i, j), 0);
        i = j;
      }
      const complete = teams.every(Boolean) && ms.length > 0 && done === ms.length;
      let order = out.map(r => r.code), manual = false;
      if (orderOv[key] && (pool !== "RU" || orderOv[key].every(c => order.includes(c)))) {
        manual = true;
        order = orderOv[key].slice();
        out.sort((x, y) => order.indexOf(x.code) - order.indexOf(y.code));
      }
      const t = { key, ev: evId, pool, rows: out, done, total: ms.length, complete, ties: manual ? [] : ties, manual, order, teamsKnown: teams.every(Boolean) };
      memoTable[key] = t;
      return t;
    }
    function pos(evId, pool, n) {
      const t = table(evId, pool);
      if (t.manual) return t.order[n - 1] || null;
      if (!t.complete) return null;
      if (t.ties.some(g => n >= g.from && n <= g.to)) return null;
      return t.order[n - 1] || null;
    }
    function resolve(evId, ph) {
      if (!ph) return null;
      if (INST[ph]) return ph;
      let g;
      if ((g = /^([ABC])(\d)$/.exec(ph))) return pos(evId, g[1], +g[2]);
      if (ph === "D1") return pos(evId, "RU", 1);
      if (ph === "SFQ-W") { const k = KO_INDEX[evId + "|SFQ"]; const o = k && outcome(k.no); return (o && o.w) || null; }
      if ((g = /^([WL])-SF([12])$/.exec(ph))) {
        const k = KO_INDEX[evId + "|SF" + g[2]];
        const o = k && outcome(k.no);
        return o && o.w ? (g[1] === "W" ? o.w : o.l) : null;
      }
      return null;
    }

    // matches
    const matches = MATCHES.map(m => {
      const t = teamsOf(m.no), o = outcome(m.no), r = res[m.no] || null;
      const tm = times[m.no];
      const when = tm ? { date: tm.date, start: tm.start, end: tm.end, report: addMin(tm.start, -30), rescheduled: true, official: m } : {};
      const moved = !tm && D.moved && D.moved[m.no] ? D.moved[m.no] : "";
      return Object.assign({}, m, when, { a: t.a, b: t.b, manual: t.manual, r, o, moved, done: !!(o && (o.w || o.draw || o.nr)) });
    });
    const mByNo = {};
    matches.forEach(x => { mByNo[x.no] = x; });

    // events
    const events = {};
    EVENTS.forEach(ev => {
      const tables = {};
      Object.keys(ev.pools).forEach(p => { tables[p] = table(ev.id, p); });
      if (HAS_RU[ev.id]) tables.RU = table(ev.id, "RU");
      const F = KO_INDEX[ev.id + "|F"], BR = KO_INDEX[ev.id + "|BR"];
      const of = F && outcome(F.no), ob = BR && outcome(BR.no);
      const place = [(of && of.w) || null, (of && of.w && of.l) || null, (ob && ob.w) || null, (ob && ob.w && ob.l) || null];
      const ms = matches.filter(x => x.ev === ev.id);
      events[ev.id] = { ev, tables, place, matches: ms, done: ms.filter(x => x.done).length, total: ms.length, final: F && mByNo[F.no], bronze: BR && mByNo[BR.no] };
    });

    // points
    const medalCmp = (x, y) => y[0] - x[0] || y[1] - x[1] || y[2] - x[2];
    const inst = {};
    INST_LIST.forEach(i => { inst[i.code] = { code: i.code, total: 0, by: {}, medals: [0, 0, 0, 0], ath: { Boys: 0, Girls: 0, total: 0, medals: [0, 0, 0, 0] }, awards: [] }; });
    let awarded = 0, possible = 0, decided = 0, totalEvents = 0;
    const award = (code, group, i, pts, label) => {
      const x = inst[code];
      if (!x) return;
      x.total += pts; x.by[group] = (x.by[group] || 0) + pts;
      if (group !== "March Past") x.medals[i]++;
      x.awards.push({ group, label, place: i, pts });
      awarded += pts;
    };
    const rowFor = key => (key && C.points[key]) ? C.points[key] : [0, 0, 0, 0];
    EVENTS.forEach(ev => {
      const row = rowFor(C.eventPoints[ev.id]);
      totalEvents++; possible += sum(row);
      const pl = events[ev.id].place;
      pl.forEach((c, i) => { if (c) award(c, ev.sport, i, row[i], evName(ev.id)); });
      events[ev.id].points = row;
      if (pl.every(Boolean)) decided++;
    });
    const athRow = rowFor(C.eventPoints.ATHLETICS);
    const ath = {};
    ATH_KEYS.forEach(key => {
      const [evk, cat] = key.split("|");
      const a = E.ath[key] || { p: ["", "", "", ""], n: ["", "", "", ""], m: ["", "", "", ""] };
      const places = a.p.map(x => {
        if (!str(x)) return null;
        const c = instCode(x);
        if (!c) { add("error", `Athletics ${athName(evk)} ${cat.toLowerCase()}: “${esc(x)}” is not an institute code.`); return null; }
        return c;
      });
      ath[key] = { key, ev: evk, cat, places, names: pad4(a.n), marks: pad4(a.m), decided: !!places[0] };
      totalEvents++; possible += sum(athRow);
      places.forEach((c, i) => {
        if (!c) return;
        award(c, "Athletics", i, athRow[i], `${athName(evk)} ${cat.toLowerCase()}`);
        inst[c].ath[cat] += athRow[i]; inst[c].ath.total += athRow[i]; inst[c].ath.medals[i]++;
      });
      if (places[0]) decided++;
    });
    const mpRow = rowFor(C.eventPoints.MARCH_PAST);
    const mpPlaces = pad4(E.march).map(x => {
      if (!x) return null;
      const c = instCode(x);
      if (!c) { add("error", `March Past: “${esc(x)}” is not an institute code.`); return null; }
      return c;
    });
    totalEvents++; possible += sum(mpRow);
    mpPlaces.forEach((c, i) => { if (c) award(c, "March Past", i, mpRow[i], "March Past"); });
    if (mpPlaces[0]) decided++;

    // Best Athlete (rulebook 8.4): gold 5, silver 3, bronze 1; ties by golds, silvers, bronzes
    const BA = (C.bestAthlete && C.bestAthlete.points) || [5, 3, 1, 0];
    const people = {};
    let unnamed = 0;
    ATH_KEYS.forEach(key => {
      const a = ath[key];
      a.places.forEach((c, i) => {
        if (!c) return;
        const name = str(a.names[i]);
        if (!name) { if (i < 3) unnamed++; return; }
        const k = nk(name) + "|" + c + "|" + a.cat;
        const x = people[k] || (people[k] = { name, code: c, cat: a.cat, pts: 0, medals: [0, 0, 0, 0], events: [] });
        x.pts += BA[i] || 0; x.medals[i]++; x.events.push({ ev: a.ev, place: i });
      });
    });
    // rulebook 8.2 entry checks on the names entered
    ATH_KEYS.forEach(key => {
      const a = ath[key], label = `${athName(a.ev)} ${a.cat.toLowerCase()}`, seen = {};
      a.places.forEach((c, i) => {
        const n = nk(a.names[i]);
        if (!c || !n) return;
        const k = n + "|" + c;
        if (seen[k] !== undefined) add("error", `Athletics ${label}: ${esc(str(a.names[i]))} (${c}) is listed in both ${ORD[seen[k]]} and ${ORD[i]} place.`);
        else seen[k] = i;
      });
      const counts = {};
      a.places.forEach(c => { if (c) counts[c] = (counts[c] || 0) + 1; });
      Object.keys(counts).forEach(c => { if (counts[c] > 3) add("warn", `Athletics ${label}: ${iname(c)} has all four places, but the rulebook allows at most 3 athletes per institute per event.`); });
    });
    Object.values(people).forEach(x => {
      const tr = x.events.filter(e => (ATH_EVENTS.find(v => v.key === e.ev) || {}).type === "Track").length, fi = x.events.length - tr;
      if (x.events.length > 3 || tr > 2 || fi > 2) add("warn", `Athletics: ${esc(x.name)} (${x.code}, ${x.cat.toLowerCase()}) is listed in ${tr} track and ${fi} field events; the rulebook allows at most 2 track + 1 field or 2 field + 1 track. Check the names.`);
    });
    const athletes = Object.values(people).filter(x => x.pts > 0).sort((x, y) => y.pts - x.pts || medalCmp(x.medals, y.medals) || x.name.localeCompare(y.name));
    athletes.forEach((x, i) => { const p = athletes[i - 1]; x.rank = (p && p.pts === x.pts && !medalCmp(p.medals, x.medals)) ? p.rank : i + 1; });

    const standings = Object.values(inst).sort((x, y) => y.total - x.total || medalCmp(x.medals, y.medals) || INST_ORDER[x.code] - INST_ORDER[y.code]);
    standings.forEach((s, i) => { const p = standings[i - 1]; s.rank = (p && p.total === s.total && !medalCmp(p.medals, s.medals)) ? p.rank : i + 1; });
    const athStandings = Object.values(inst).map(x => x).sort((x, y) => y.ath.total - x.ath.total || medalCmp(x.ath.medals, y.ath.medals) || INST_ORDER[x.code] - INST_ORDER[y.code]);
    const athRank = {};
    athStandings.forEach((s, i) => { const p = athStandings[i - 1]; athRank[s.code] = (p && p.ath.total === s.ath.total && !medalCmp(p.ath.medals, s.ath.medals)) ? athRank[p.code] : i + 1; });

    // checks
    Object.keys(res).forEach(k => {
      const no = +k, m = MB[no], o = outcome(no), r = res[no];
      const where = `Match ${no} (${evName(m.ev)}, ${STAGE_NAME[m.stage]})`;
      if (o.pending) add("warn", `${where}: a result is entered but the teams are not known yet (${PH_NAME[m.p1] || m.p1} v ${PH_NAME[m.p2] || m.p2}). It counts once the earlier results are in.`, no);
      else if (o.invalid) {
        if (o.reason === "draw") add("error", `${where}: a draw is not possible here. Enter the winner.`, no);
        else if (o.reason === "nr") add("error", `${where}: NR (not played / no result) is only for cricket, basketball and kho-kho pool matches, as the rulebook allows.`, no);
        else add("error", `${where}: ${esc(iname(r.w))} is not playing in this match (${esc(iname(o.a))} v ${esc(iname(o.b))}).`, no);
      } else if (EV[m.ev].sport === "Volleyball" && isPool(m.stage) && o.w) {
        const sc = parseScore(r.s);
        if (!sc) add("warn", `${where}: no set score, so the pool table counts it as 2-0. Add the sets, e.g. "2-1".`, no);
        else if (!["2-0", "2-1"].includes(sc.hi + "-" + sc.lo)) add("warn", `${where}: pool matches are best of 3 sets, so the score should be 2-0 or 2-1 (now “${esc(r.s)}”).`, no);
      }
    });
    Object.keys(memoTable).forEach(key => {
      const t = memoTable[key];
      if (!t.complete || !t.ties.length) return;
      const rel = REL[key] || [];
      t.ties.forEach(g => {
        if (!rel.some(n => n >= g.from && n <= g.to)) return;
        const why = (RULES[EV[t.ev].sport] || {}).tieNote || "the site cannot separate them";
        add("warn", `${evName(t.ev)} ${t.pool === "RU" ? "runners-up league" : "pool " + t.pool}: ${g.codes.map(iname).join(" and ")} are level on points and ${why}, so the next round cannot be filled in yet. Set the organisers' order in the Pool order tab, or add POOL_ORDER("${t.ev}", "${t.pool}", [${t.order.map(c => '"' + c + '"').join(", ")}]) with the official order.`);
      });
    });

    return {
      matches, mByNo, events, tables: memoTable, ath, march: { places: mpPlaces, decided: !!mpPlaces[0], points: mpRow }, athPoints: athRow,
      inst, standings, athStandings, athRank, athletes, unnamed, awarded, possible, remaining: possible - awarded, decided, totalEvents,
      issues, updated: E.updated, res
    };
  }

  /* ------------------------------------------------------------ loading results.js */
  function loadResults() {
    return new Promise(resolve => {
      const errors = [];
      BUF = [];
      const onErr = ev => { if (ev.filename && /results\.js/.test(ev.filename)) { errors.push({ line: ev.lineno, msg: ev.message }); ev.preventDefault(); } };
      window.addEventListener("error", onErr);
      const s = document.createElement("script");
      s.src = "js/results.js?v=" + Date.now();
      s.onload = async () => {
        window.removeEventListener("error", onErr);
        const calls = BUF; BUF = null; s.remove();
        if (errors.length && /^https?:$/.test(location.protocol)) {
          const rec = await recoverLineByLine();
          if (rec) { resolve({ ok: true, calls: rec.calls, errors: rec.errors.length ? rec.errors : errors }); return; }
        }
        resolve({ ok: true, calls, errors });
      };
      s.onerror = () => {
        window.removeEventListener("error", onErr);
        BUF = null; s.remove();
        resolve({ ok: false, calls: [], errors: [{ line: 0, msg: "js/results.js could not be loaded. Check that the file is in the js folder." }] });
      };
      document.head.appendChild(s);
    });
  }
  async function recoverLineByLine() {
    try {
      const txt = await (await fetch("js/results.js?v=" + Date.now(), { cache: "no-store" })).text();
      const errors = [];
      let inBlock = false;
      BUF = [];
      txt.split(/\r?\n/).forEach((line, i) => {
        let code = line;
        if (inBlock) { const e = code.indexOf("*/"); if (e < 0) return; code = code.slice(e + 2); inBlock = false; }
        code = code.replace(/\/\*.*?\*\//g, "");
        const st = code.indexOf("/*");
        if (st >= 0) { code = code.slice(0, st); inBlock = true; }
        if (!code.trim()) return;
        try { new Function(code)(); } catch (e) { const mm = /RESULT\s*\(\s*(\d+)/.exec(code); errors.push({ line: i + 1, msg: e.message, text: line.trim().slice(0, 90), no: mm ? +mm[1] : null }); }
      });
      const calls = BUF; BUF = null;
      return { calls, errors };
    } catch (e) { BUF = null; return null; }
  }
  function readDraft() {
    try { const d = JSON.parse(lsGet(LS_DRAFT) || "null"); return d && d.entries ? d : null; } catch (e) { return null; }
  }

  /* ------------------------------------------------------------ shared HTML pieces */
  function teamHTML(code, ph) {
    if (code) {
      const n = ishort(code);
      return `<span class="code">${esc(code)}</span><span class="nm">${n === code ? "" : esc(n)}</span>`;
    }
    return `<span class="code ph">${esc(ph || "TBD")}</span><span class="nm ph">${esc(PH_NAME[ph] || "To be decided")}</span>`;
  }
  function scoreParts(x) {
    let s1 = "", s2 = "", note = "";
    if (!x.done) return { s1, s2, note };
    const sc = parseScore(x.r.s);
    if (sc) {
      if (x.o.w) { s1 = x.o.w === x.a ? sc.hi : sc.lo; s2 = x.o.w === x.b ? sc.hi : sc.lo; }
      else { s1 = sc.a; s2 = sc.b; }
      note = sc.rest;
    } else if (x.r.s) note = x.r.s;
    return { s1, s2, note };
  }
  function statusOf(x, now) {
    if (x.done) return x.o.draw ? ["draw", "Draw"] : x.o.nr ? ["draw", EV[x.ev].sport === "Cricket" ? "No result" : "Not played"] : ["done", "Result"];
    if (x.moved) return ["moved", "Moved"];
    const t = timing(x, now);
    if (t === "live") return ["live", "Playing now"];
    if (t === "over") return ["wait", "Result awaited"];
    return ["", ""];
  }
  function matchRow(x, now, opt) {
    opt = opt || {};
    const ev = EV[x.ev], ko = isKO(x.stage);
    const st = statusOf(x, now);
    const sp = scoreParts(x);
    const w1 = x.done && x.o.w === x.a, w2 = x.done && x.o.w === x.b;
    const l1 = x.done && x.o.w && !w1, l2 = x.done && x.o.w && !w2;
    const hl = opt.inst && (x.a === opt.inst || x.b === opt.inst);
    return `<article class="mrow${ko ? " ko" : ""}${x.stage === "F" ? " final" : ""}${st[0] ? " is-" + st[0] : ""}" style="--c:${sportColor(ev.sport)}">
  <div class="m-time"><b>${x.start}</b><span>to ${x.end}</span>${opt.date ? `<span class="m-date">${fmtDate(x.date)}</span>` : ""}</div>
  <div class="m-main">
    <div class="m-head"><span class="tag">${esc(evName(x.ev))}</span><span class="stage${ko ? " ko" : ""}">${esc(STAGE_NAME[x.stage])}</span>${st[1] && st[0] !== "done" ? `<span class="st st-${st[0]}">${st[1]}</span>` : ""}</div>
    <div class="m-teams${hl ? " hl" : ""}">
      <div class="tm${w1 ? " win" : ""}${l1 ? " lose" : ""}${opt.inst === x.a ? " me" : ""}">${teamHTML(x.a, x.p1)}<span class="sc">${sp.s1}</span></div>
      <div class="tm${w2 ? " win" : ""}${l2 ? " lose" : ""}${opt.inst === x.b ? " me" : ""}">${teamHTML(x.b, x.p2)}<span class="sc">${sp.s2}</span></div>
      ${sp.note ? `<div class="m-note">${esc(sp.note)}</div>` : ""}
    </div>
    <div class="m-foot"><span>${esc(D.venues[x.venue] || x.venue)}</span><span>Report ${x.report}</span>${x.note ? `<span>${esc(x.note)}</span>` : ""}<span class="m-no">Match ${x.no}</span>${x.moved ? `<span class="m-moved">${esc(x.moved)}; new time not entered yet</span>` : ""}${x.rescheduled ? `<span class="m-moved">Time changed (timetable: ${fmtDate(x.official.date)} ${x.official.start})</span>` : ""}</div>
  </div>
</article>`;
  }
  function sessionRow(s, now, opt) {
    const t = timing(s, now);
    const kind = s.kind === "athletics" ? "Athletics" : "Ceremony";
    return `<article class="mrow session${t === "live" ? " is-live" : ""}" style="--c:${sportColor(kind)}">
  <div class="m-time"><b>${s.start}</b><span>to ${s.end}</span>${opt && opt.date ? `<span class="m-date">${fmtDate(s.date)}</span>` : ""}</div>
  <div class="m-main">
    <div class="m-head"><span class="tag">${kind}</span>${t === "live" ? `<span class="st st-live">On now</span>` : ""}</div>
    <div class="m-teams"><div class="session-title">${esc(s.title)}</div><div class="session-who">${esc(s.who)}${s.kind === "athletics" && PAGE !== "athletics" ? ` <a href="athletics.html">Athletics results</a>` : ""}</div>${s.kind === "athletics" ? progList(s.date, now) : ""}</div>
    <div class="m-foot"><span>${esc(s.venue)}</span>${s.report ? `<span>Athletes report ${s.report}</span>` : ""}</div>
  </div>
</article>`;
  }
  // one morning of the athletics programme, with results of medal events where entered
  function progList(date, now) {
    const slots = PROG.filter(p => p.date === date);
    if (!slots.length) return "";
    return `<ul class="prog">${slots.map(p => {
      const live = timing({ date: p.date, start: p.start, end: p._end }, now) === "live";
      return `<li${live ? ' class="is-live"' : ""}><span class="p-t">${slotTime(p)}${live ? '<span class="p-now">now</span>' : ""}</span><span class="p-items">${p.items.map(it => {
        const a = MODEL && MODEL.ath[it.ev + "|" + it.cat];
        const res = it.round !== "Heats" && a && a.places[0] ? ` <b class="p-res">${medal(0)} ${esc(a.places[0])}${a.names[0] ? ", " + esc(a.names[0]) : ""}</b>` : "";
        return `<span class="p-item">${esc(athItem(it))}${res}</span>`;
      }).join("")}</span></li>`;
    }).join("")}</ul>`;
  }
  function medal(i) { return `<span class="medal m${i + 1}" aria-label="${ORD[i]} place">${i + 1}</span>`; }
  function sportTag(sport, text) { return `<span class="tag" style="--c:${sportColor(sport)}">${esc(text || sport)}</span>`; }

  function tableHTML(t, ev, noTitle) {
    const rules = RULES[ev.sport];
    const vb = !!rules.setPoints, draws = rules.draws, nr = !!rules.noResult;
    const lab = rules.forLabel;
    const showF = !vb && lab && t.rows.some(r => r.F || r.A);
    const qual = QUAL[ev.id] || {};
    const decidedOrder = t.manual || t.complete;
    const head = `<tr><th class="pos">#</th><th class="team">Team</th><th>P</th><th>W</th>${draws ? "<th>D</th>" : ""}<th>L</th>${nr ? "<th>NR</th>" : ""}${vb ? "<th title='Sets won'>SW</th><th title='Sets lost'>SL</th>" : ""}${showF ? `<th>${lab[0]}</th><th>${lab[1]}</th><th>${lab[2]}</th>` : ""}<th class="pts">Pts</th></tr>`;
    const body = t.rows.map((r, i) => {
      const q = decidedOrder ? qual[(t.pool === "RU" ? "RU" : t.pool) + (i + 1)] : "";
      const tied = !t.manual && t.ties.some(g => i + 1 >= g.from && i + 1 <= g.to);
      return `<tr${q ? ` class="q-${q.toLowerCase()}"` : ""}><td class="pos">${i + 1}${tied ? "<sup title='Level on all tie-breaks'>=</sup>" : ""}</td><td class="team"><span class="code">${esc(r.code)}</span> <span class="nm">${esc(ishort(r.code))}</span>${q ? ` <span class="qb qb-${q.toLowerCase()}" title="${q === "Q" ? "Through to the semi-final" : q === "R" ? "Into the runners-up league" : "Into the semi-final qualifier"}">${q}</span>` : ""}</td><td>${r.P}</td><td>${r.W}</td>${draws ? `<td>${r.D}</td>` : ""}<td>${r.L}</td>${nr ? `<td>${r.NR}</td>` : ""}${vb ? `<td>${r.SW}</td><td>${r.SL}</td>` : ""}${showF ? `<td>${r.F}</td><td>${r.A}</td><td>${r.Diff > 0 ? "+" : ""}${r.Diff}</td>` : ""}<td class="pts">${r.Pts}</td></tr>`;
    }).join("");
    const missing = t.pool === "RU" && !t.teamsKnown ? `<tr><td colspan="12" class="muted">The other runners-up join when their pools finish.</td></tr>` : "";
    const title = t.pool === "RU" ? "Runners-up league" : "Pool " + t.pool;
    const status = t.manual ? "Final order set by the organisers" : t.complete ? "Pool finished" : `${t.done} of ${t.total} matches played`;
    return `<div class="pool"><div class="pool-h">${noTitle ? "<span></span>" : `<h3>${title}</h3>`}<span class="muted">${status}</span></div><div class="tscroll"><table class="tbl standings">${head}${body}${missing}</table></div></div>`;
  }
  function koBox(x, now) {
    const sp = scoreParts(x), st = statusOf(x, now);
    const w1 = x.done && x.o.w === x.a, w2 = x.done && x.o.w === x.b;
    return `<div class="kbox${x.stage === "F" ? " final" : ""}${x.stage === "BR" ? " bronze" : ""}${st[0] ? " is-" + st[0] : ""}">
  <div class="kb-h"><span class="stage ko">${STAGE_NAME[x.stage]}</span><span class="muted">${fmtDate(x.date)}, ${x.start}</span></div>
  <div class="kb-t${w1 ? " win" : x.done && x.o.w ? " lose" : ""}">${teamHTML(x.a, x.p1)}<span class="sc">${sp.s1}</span></div>
  <div class="kb-t${w2 ? " win" : x.done && x.o.w ? " lose" : ""}">${teamHTML(x.b, x.p2)}<span class="sc">${sp.s2}</span></div>
  ${sp.note ? `<div class="kb-note">${esc(sp.note)}</div>` : st[0] === "live" ? `<div class="kb-note"><span class="st st-live">Playing now</span></div>` : ""}
</div>`;
  }
  function bracketHTML(EM, now) {
    const get = st => EM.matches.find(x => x.stage === st);
    const sfq = get("SFQ");
    return `<div class="bracket${sfq ? " has-q" : ""}">
  ${sfq ? `<div class="bcol"><h4>Qualifier</h4>${koBox(sfq, now)}</div>` : ""}
  <div class="bcol"><h4>Semi-finals</h4>${koBox(get("SF1"), now)}${koBox(get("SF2"), now)}</div>
  <div class="bcol"><h4>Medal matches</h4>${koBox(get("F"), now)}${koBox(get("BR"), now)}</div>
</div>`;
  }
  function placesHTML(places, pts, names, marks) {
    return `<ol class="places">${places.map((c, i) => `<li class="${c ? "" : "empty"}">${medal(i)}<span class="pl-team">${c ? `<span class="code">${esc(c)}</span> <span class="nm">${esc(iname(c) === c ? "" : iname(c))}</span>` : `<span class="muted">${i === 0 ? "To be decided" : "-"}</span>`}${names && names[i] ? `<span class="pl-name">${esc(names[i])}${marks && marks[i] ? `, ${esc(marks[i])}` : ""}</span>` : marks && marks[i] ? `<span class="pl-name">${esc(marks[i])}</span>` : ""}</span><span class="pl-pts">${c && pts ? fmtPts(pts[i]) : ""}</span></li>`).join("")}</ol>`;
  }
  function raceHTML(M, opt) {
    opt = opt || {};
    const list = M.standings;
    const max = Math.max(1, ...list.map(s => s.total));
    const zero = list.every(s => !s.total);
    return `<ol class="race${zero ? " zero" : ""}">${list.map(s => {
      const tip = Object.keys(s.by).filter(k => s.by[k]).map(k => `${k} ${fmtPts(s.by[k])}`).join(", ") || "No points yet";
      return `<li title="${esc(iname(s.code))}: ${esc(tip)}"><span class="r-rank">${s.rank}</span><span class="r-team"><span class="code">${esc(s.code)}</span> <span class="nm">${esc(ishort(s.code))}</span></span><span class="r-bar"><i style="width:${(s.total / max * 100).toFixed(1)}%"></i></span><span class="r-pts">${fmtPts(s.total)}</span></li>`;
    }).join("")}</ol>`;
  }
  const RB = id => (D.rulebook || []).find(r => r.id === id);
  const RB_SPORT = sport => (D.rulebook || []).find(r => r.sport === sport);
  function rulesDetails(sport, open) {
    const sec = RB_SPORT(sport);
    if (!sec) return "";
    return `<details class="rules"${open ? " open" : ""}><summary>${esc(sport)} rules (rulebook)</summary><dl class="rb">${sec.items.map(it => `<dt>${esc(it[0])}</dt><dd>${esc(it[1])}</dd>`).join("")}</dl><p class="small"><a href="rules.html#${sec.id}">All rules</a></p></details>`;
  }
  function eventsLeft(M) { return `${M.decided} of ${M.totalEvents} events decided, ${fmtPts(M.remaining)} points still to be won`; }

  /* ------------------------------------------------------------ chrome */
  const NAV = [["home", "index.html", "Home"], ["schedule", "schedule.html", "Day-wise"], ["sports", "sports.html", "Sports"], ["winners", "winners.html", "Winners"], ["athletics", "athletics.html", "Athletics"], ["champions", "champions.html", "Champions"], ["institutes", "institutes.html", "Institutes"], ["rules", "rules.html", "Rules"]];
  function injectChrome() {
    const hdr = document.getElementById("site-header");
    if (hdr) {
      hdr.outerHTML = `<header class="top">
  <div class="top-in wrap">
    <a class="brand" href="index.html"><span class="brand-name">${esc(C.site.title)}</span><span class="brand-sub">${esc(C.site.tagline)}</span></a>
    <p class="top-meta">${esc(C.site.host)}<br>${esc(C.site.dates)}</p>
  </div>
  <div class="ribbon" aria-hidden="true">${["Cricket", "Football", "Basketball", "Volleyball", "Kho-Kho", "Kabaddi", "Carrom", "Athletics"].map(s => `<i style="background:${sportColor(s)}"></i>`).join("")}</div>
  <nav class="nav" aria-label="Sections"><div class="wrap nav-in">${NAV.map(n => `<a href="${n[1]}"${n[0] === PAGE ? ' aria-current="page"' : ""}>${n[2]}</a>`).join("")}</div></nav>
</header>
<div class="status-bar"><div id="status" class="status wrap"></div></div>`;
    }
    const ftr = document.getElementById("site-footer");
    if (ftr) {
      ftr.outerHTML = `<footer class="foot"><div class="wrap">
  <p>Schedule from the INCI-IISM 2026 Official Match Timetable issued on 13 December 2026. The organising committee may revise times (Rule 1.15); report 30 minutes before your match (Rule 1.4).</p>
  ${C.site.footerNote ? `<p>${esc(C.site.footerNote)}</p>` : ""}
  <p><a href="admin.html">Enter results</a></p>
</div></footer>`;
    }
  }
  let LOAD_ERRORS = [], LOAD_ISSUES = [], PREVIEW = false, LOADED = false;
  function renderStatus() {
    const el = document.getElementById("status");
    if (!el || !MODEL) return;
    const bits = [];
    if (PREVIEW) bits.push(`<div class="banner preview"><b>Preview:</b> you are seeing the unpublished draft from the results page on this device only. <button type="button" data-act="exit-preview">Show published results</button></div>`);
    if (LOAD_ERRORS.length) bits.push(`<div class="banner err"><b>results.js has a mistake.</b> ${LOAD_ERRORS.slice(0, 3).map(e => `${e.line ? "Line " + e.line + (e.no ? " (match " + e.no + ")" : "") + ": " : ""}${esc(e.msg)}`).join("; ")}. ${/^https?:$/.test(location.protocol) ? "Lines with mistakes were skipped." : "Results after that line are not shown."}</div>`);
    const showChecks = lsGet(LS_ADMIN) === "1";
    const errs = MODEL.issues.filter(i => i.level === "error");
    if (showChecks && (errs.length || MODEL.issues.length)) bits.push(`<div class="banner warn">${errs.length ? `<b>${errs.length} problem${errs.length > 1 ? "s" : ""} in results.js.</b>` : `<b>${MODEL.issues.length} note${MODEL.issues.length > 1 ? "s" : ""} on results.js.</b>`} <a href="admin.html#check">See the list</a> (only shown on devices used for results entry)</div>`);
    const upd = MODEL.updated ? `Results updated ${esc(MODEL.updated)}` : (Object.keys(MODEL.res).length ? "" : "No results entered yet");
    bits.push(`<p class="updated">${upd}</p>`);
    el.innerHTML = bits.join("");
  }
  document.addEventListener("click", ev => {
    const b = ev.target.closest("[data-act='exit-preview']");
    if (b) { lsSet(LS_PREVIEW, null); location.reload(); }
  });

  /* ------------------------------------------------------------ pages */
  let MODEL = null;
  const app = () => document.getElementById("app");
  function readHash() {
    const o = {};
    location.hash.replace(/^#/, "").split("&").forEach(p => {
      if (!p) return;
      const i = p.indexOf("=");
      if (i < 0) o[decodeURIComponent(p)] = true; else o[decodeURIComponent(p.slice(0, i))] = decodeURIComponent(p.slice(i + 1));
    });
    return o;
  }
  function writeHash(o) {
    const h = Object.keys(o).filter(k => o[k] !== "" && o[k] != null && o[k] !== false).map(k => o[k] === true ? encodeURIComponent(k) : encodeURIComponent(k) + "=" + encodeURIComponent(o[k])).join("&");
    history.replaceState(null, "", location.pathname + location.search + (h ? "#" + h : ""));
  }
  function currentDay(now) {
    if (dayInfo(now.date)) return now.date;
    return now.date < D.days[0].date ? D.days[0].date : D.days[D.days.length - 1].date;
  }

  // ---------- Home
  function pageHome() {
    const M = MODEL, now = NOW();
    const first = D.days[0].date, last = D.days[D.days.length - 1].date;
    const phase = now.date < first ? "before" : now.date > last ? "after" : "during";
    const leader = M.standings[0];
    let hero;
    const athTop = M.athStandings[0];
    if (M.decided === M.totalEvents && leader.total) {
      hero = `<h1>${esc(iname(leader.code))}</h1><p class="hero-sub">Overall champions of ${esc(C.site.title)} with ${fmtPts(leader.total)} points.${athTop && athTop.ath.total ? ` Athletics champions: ${esc(iname(athTop.code))}.` : ""} <a href="champions.html">Final standings</a></p>`;
    } else if (phase === "during") {
      const d = dayInfo(now.date), idx = D.days.indexOf(d) + 1;
      hero = `<h1>${d.weekday} ${+d.date.slice(8)} December</h1><p class="hero-sub">Day ${idx} of ${D.days.length}. ${esc(d.note)}</p>`;
    } else if (phase === "before") {
      hero = `<h1>The meet starts on Tuesday 15 December</h1><p class="hero-sub">${esc(D.days[0].note)}</p>`;
    } else {
      hero = `<h1>${M.decided === M.totalEvents && leader.total ? `${esc(iname(leader.code))} are overall champions` : "The meet is over"}</h1><p class="hero-sub">${eventsLeft(M)}. <a href="champions.html">Final standings</a></p>`;
    }
    const sessLive = D.sessions.filter(s => timing(s, now) === "live");
    const live = M.matches.filter(x => !x.done && !x.moved && timing(x, now) === "live").sort(byTime);
    const upcoming = M.matches.filter(x => !x.done && !x.moved && timing(x, now) === "upcoming").sort(byTime);
    const sessNext = D.sessions.filter(s => timing(s, now) === "upcoming").sort(byTime);
    let nextList = upcoming.filter(x => x.date === now.date).slice(0, 6), nextLabel = "Up next today";
    if (!nextList.length && upcoming.length) { const d = upcoming[0].date; nextList = upcoming.filter(x => x.date === d).slice(0, 6); nextLabel = `Up next on ${fmtDate(d)}`; }
    const nextSess = sessNext.filter(s => nextList.length ? s.date === nextList[0].date && toMin(s.start) <= toMin(nextList[0].start) : true).slice(0, 1);
    const latest = M.matches.filter(x => x.done).sort(byTime).reverse().slice(0, 8);
    const awaiting = M.matches.filter(x => !x.done && !x.moved && timing(x, now) === "over" && x.a && x.b);
    const today = phase === "during" ? now.date : null;
    const medalToday = today ? M.matches.filter(x => x.date === today && ["SF1", "SF2", "SFQ", "BR", "F"].includes(x.stage)).sort(byTime) : [];
    const athToday = today ? PROG.filter(p => p.date === today).flatMap(p => p.items.filter(it => it.round !== "Heats").map(it => ({ p, it }))) : [];
    const nothingNow = `<p class="empty-note">${upcoming.length ? `Nothing is being played right now. Next match: ${esc(evName(upcoming[0].ev))} at ${upcoming[0].start}${upcoming[0].date !== now.date ? " on " + fmtDate(upcoming[0].date) : ""}.` : "No more matches scheduled."}</p>`;
    app().innerHTML = `
<section class="hero">${hero}</section>
<div class="home-grid">
  <div class="col-main">
    ${phase !== "after" && !live.length && !sessLive.length && !upcoming.length ? `<section class="sec"><h2>Matches</h2><p class="empty-note">All matches are over. <a href="winners.html">See every winner</a>.</p></section>` : ""}
    ${phase !== "after" && (live.length || sessLive.length || upcoming.length) ? `<section class="sec"><h2 class="h-live">On now</h2>${live.length || sessLive.length ? `<div class="mlist">${sessLive.map(s => sessionRow(s, now)).join("")}${live.map(x => matchRow(x, now)).join("")}</div>` : nothingNow}</section>
    <section class="sec"><h2>${nextLabel}</h2>${nextList.length || nextSess.length ? `<div class="mlist">${nextSess.map(s => sessionRow(s, now, { date: s.date !== now.date })).join("")}${nextList.map(x => matchRow(x, now, { date: x.date !== now.date })).join("")}</div><p class="more"><a href="schedule.html#day=${nextList.length ? nextList[0].date : now.date}">Full day schedule</a></p>` : `<p class="empty-note">No more matches scheduled.</p>`}</section>` : ""}
    <section class="sec"><h2>Latest results</h2>${latest.length ? `<div class="mlist">${latest.map(x => matchRow(x, now, { date: x.date !== now.date })).join("")}</div>` : `<p class="empty-note">Results appear here as soon as they are entered.</p>`}${awaiting.length ? `<p class="muted small">${awaiting.length} finished match${awaiting.length > 1 ? "es are" : " is"} waiting for a result.</p>` : ""}</section>
  </div>
  <aside class="col-side">
    <section class="sec"><h2>Championship race</h2>${raceHTML(M)}<p class="muted small">${eventsLeft(M)}.</p><p class="more"><a href="champions.html">Points breakdown</a></p></section>
    ${medalToday.length || athToday.length ? `<section class="sec"><h2>Medal rounds today</h2><ul class="mini">${athToday.map(({ p, it }) => { const a = M.ath[it.ev + "|" + it.cat]; return `<li style="--c:${sportColor("Athletics")}"><span class="mini-t">${p.start}</span><span>Athletics: ${esc(athItem(it))}${a.places[0] ? ` <b>${esc(a.places[0])} won</b>` : ""}</span></li>`; }).join("")}${medalToday.map(x => `<li style="--c:${sportColor(EV[x.ev].sport)}"><span class="mini-t">${x.start}</span><span>${esc(evName(x.ev))}, ${STAGE_NAME[x.stage].toLowerCase()}${x.a && x.b ? `: ${esc(x.a)} v ${esc(x.b)}` : ""}${x.done && x.o.w ? ` <b>${esc(x.o.w)} won</b>` : ""}</span></li>`).join("")}</ul></section>` : ""}
    <section class="sec"><h2>Recent winners</h2>${recentWinners(M)}</section>
  </aside>
</div>`;
  }
  function recentWinners(M) {
    const items = [];
    EVENTS.forEach(ev => { const E = M.events[ev.id]; if (E.place[0]) items.push({ t: E.final, label: evName(ev.id), c: E.place[0], sport: ev.sport }); });
    if (!items.length && !ATH_KEYS.some(k => M.ath[k].decided)) return `<p class="empty-note">Event winners appear here after each final.</p><p class="more"><a href="winners.html">All events</a></p>`;
    items.sort((a, b) => byTime(b.t, a.t));
    const ath = ATH_KEYS.filter(k => M.ath[k].decided).map(k => M.ath[k]);
    return `<ul class="mini">${items.slice(0, 6).map(i => `<li style="--c:${sportColor(i.sport)}">${medal(0)}<span>${esc(i.label)}: <b>${esc(iname(i.c))}</b></span></li>`).join("")}${ath.slice(-4).map(a => `<li style="--c:${sportColor("Athletics")}">${medal(0)}<span>${esc(athName(a.ev))} ${a.cat.toLowerCase()}: <b>${esc(iname(a.places[0]))}</b>${a.names[0] ? ` (${esc(a.names[0])})` : ""}</span></li>`).join("")}</ul><p class="more"><a href="winners.html">All winners</a></p>`;
  }

  // ---------- Day-wise
  function pageSchedule() {
    const M = MODEL, now = NOW(), h = readHash();
    const day = dayInfo(h.day) ? h.day : currentDay(now);
    const f = { sport: h.sport || "", cat: h.cat || "", inst: h.inst || "", show: h.show || "", ko: !!h.ko };
    let list = M.matches.filter(x => x.date === day);
    if (f.sport) list = list.filter(x => EV[x.ev].sport === f.sport);
    if (f.cat) list = list.filter(x => EV[x.ev].cat === f.cat);
    if (f.inst) list = list.filter(x => x.a === f.inst || x.b === f.inst);
    if (f.ko) list = list.filter(x => isKO(x.stage));
    if (f.show === "results") list = list.filter(x => x.done);
    if (f.show === "pending") list = list.filter(x => !x.done);
    const sess = (!f.sport || f.sport === "Athletics") && !f.ko && f.show !== "results" ? D.sessions.filter(s => s.date === day) : [];
    const rows = list.map(x => ({ t: x, html: matchRow(x, now, { inst: f.inst }) })).concat(sess.map(s => ({ t: Object.assign({ no: 0 }, s), html: sessionRow(s, now) })));
    rows.sort((p, q) => byTime(p.t, q.t));
    const d = dayInfo(day);
    const all = M.matches.filter(x => x.date === day);
    const opt = (v, cur, label) => `<option value="${esc(v)}"${v === cur ? " selected" : ""}>${esc(label)}</option>`;
    app().innerHTML = `
<h1 class="page-h">Day-wise schedule</h1>
<div class="daytabs" role="tablist">${D.days.map((x, i) => `<button type="button" role="tab" data-day="${x.date}" aria-selected="${x.date === day}"${x.date === now.date ? ' class="today"' : ""}><b>${x.short.slice(0, 3)} ${+x.date.slice(8)}</b><span>Day ${i + 1}</span></button>`).join("")}</div>
<div class="filters">
  <label>Sport <select data-f="sport">${opt("", f.sport, "All sports")}${SPORTS.concat(["Athletics"]).map(s => opt(s, f.sport, s)).join("")}</select></label>
  <label>Category <select data-f="cat">${opt("", f.cat, "All")}${["Boys", "Girls", "Mixed"].map(s => opt(s, f.cat, s)).join("")}</select></label>
  <label>Institute <select data-f="inst">${opt("", f.inst, "All institutes")}${INST_LIST.map(i => opt(i.code, f.inst, i.name)).join("")}</select></label>
  <label>Show <select data-f="show">${opt("", f.show, "All matches")}${opt("results", f.show, "Finished")}${opt("pending", f.show, "Not finished")}</select></label>
  <label class="check"><input type="checkbox" data-f="ko"${f.ko ? " checked" : ""}> Knock-outs only</label>
</div>
<div class="day-note"><p><b>${esc(d.weekday)} ${+d.date.slice(8)} December.</b> ${esc(d.note)}</p><p class="muted small">${all.length} matches, ${all.filter(x => x.done).length} with results. Meals: breakfast 07:30 to 10:00, lunch 12:30 to 14:30, snacks 16:30 to 17:30, dinner 19:30 to 22:00.</p></div>
${rows.length ? `<div class="mlist">${rows.map(r => r.html).join("")}</div>` : `<p class="empty-note">No matches match these filters on this day. <button type="button" class="linkish" data-act="clear">Clear filters</button></p>`}`;
  }
  function scheduleEvents(root) {
    root.addEventListener("click", ev => {
      const b = ev.target.closest("[data-day]");
      if (b) { const h = readHash(); h.day = b.getAttribute("data-day"); writeHash(h); renderPage(); return; }
      if (ev.target.closest("[data-act='clear']")) { writeHash({ day: readHash().day || "" }); renderPage(); }
    });
    root.addEventListener("change", ev => {
      const el = ev.target.closest("[data-f]");
      if (!el) return;
      const h = readHash();
      h[el.getAttribute("data-f")] = el.type === "checkbox" ? el.checked : el.value;
      if (!h.day) h.day = currentDay(NOW());
      writeHash(h); renderPage();
    });
  }

  // ---------- Sport-wise
  function sportFromHash() {
    const h = location.hash.replace(/^#/, "").toLowerCase();
    const sport = SPORTS.find(s => h.indexOf(SLUG[s]) === 0) || "Cricket";
    const rest = h.slice(SLUG[sport].length).replace(/^-/, "");
    const evs = EVENTS.filter(e => e.sport === sport);
    return { sport, ev: evs.find(e => e.cat.toLowerCase() === rest) || evs[0], evs };
  }
  function pageSports() {
    const M = MODEL, now = NOW(), sel = sportFromHash(), ev = sel.ev, EM = M.events[ev.id];
    const pools = Object.keys(ev.pools);
    const F = EM.final;
    let status;
    if (EM.place[0]) status = `<b>${esc(iname(EM.place[0]))}</b> won the final${EM.place[1] ? ` against ${esc(iname(EM.place[1]))}` : ""}.`;
    else if (F) status = `Final on ${fmtDate(F.date)} at ${F.start}${F.a && F.b ? `: ${esc(iname(F.a))} v ${esc(iname(F.b))}` : ""}.`;
    const ru = EM.tables.RU;
    const ms = EM.matches.slice().sort(byTime);
    app().innerHTML = `
<h1 class="page-h">Sport-wise fixtures</h1>
<div class="sporttabs">${SPORTS.map(s => `<a href="#${SLUG[s]}" style="--c:${sportColor(s)}"${s === sel.sport ? ' aria-current="page"' : ""}>${s}</a>`).join("")}<a href="athletics.html" style="--c:${sportColor("Athletics")}">Athletics</a></div>
${sel.evs.length > 1 ? `<div class="cattabs">${sel.evs.map(e => `<a href="#${SLUG[e.sport]}-${e.cat.toLowerCase()}"${e.id === ev.id ? ' aria-current="page"' : ""}>${e.cat}</a>`).join("")}</div>` : ""}
<section class="ev-head" style="--c:${sportColor(ev.sport)}">
  <h2>${esc(ev.sport)} ${esc(ev.cat.toLowerCase())}</h2>
  <p>${ev.teams} teams, ${EM.total} matches, ${EM.done} played. ${status}</p>
</section>
${EM.place.some(Boolean) ? `<section class="sec"><h3>Final placings</h3>${placesHTML(EM.place, EM.points)}</section>` : ""}
<section class="sec"><h3>Format</h3><p class="format">${esc(ev.format)}</p></section>
<section class="sec"><h3>Pool tables</h3><div class="pools">${pools.map(p => tableHTML(EM.tables[p], ev)).join("")}</div>
<p class="small rank-text"><b>Ranking:</b> ${esc((RULES[ev.sport] || {}).rankText || "")}</p>
<p class="legend muted small"><span class="qb qb-q">Q</span> through to the semi-final${HAS_RU[ev.id] ? ` <span class="qb qb-r">R</span> plays the runners-up league for the fourth semi-final place` : ""}${(QUAL[ev.id] && Object.values(QUAL[ev.id]).includes("SQ")) ? ` <span class="qb qb-sq">SQ</span> plays the semi-final qualifier` : ""}</p></section>
${ru ? `<section class="sec"><h3>Runners-up league</h3><p class="muted small">The three pool runners-up play each other once. The top team (D1) takes the fourth semi-final place.</p><div class="pools single">${tableHTML(ru, ev, true)}</div></section>` : ""}
<section class="sec"><h3>Knock-outs</h3>${bracketHTML(EM, now)}</section>
<section class="sec"><h3>All matches</h3><div class="mlist">${ms.map(x => matchRow(x, now, { date: true })).join("")}</div></section>
<section class="sec">${rulesDetails(ev.sport)}</section>`;
  }

  // ---------- Winners
  function pageWinners() {
    const M = MODEL;
    const koLine = x => `${x.a && x.b ? `<b>${esc(x.a)} v ${esc(x.b)}</b>, ` : ""}${fmtDate(x.date)} at ${x.start}`;
    const teamRows = EVENTS.map(ev => {
      const E = M.events[ev.id];
      const any = E.place.some(Boolean);
      const pend = !E.place[0] ? `<p class="muted small">Final: ${koLine(E.final)}. Bronze match: ${koLine(E.bronze)}.</p>` : "";
      const body = any ? placesHTML(E.place, E.points) : `<p class="w-pending">${E.done ? `${E.done} of ${E.total} matches played.` : "Not started yet."} <a href="sports.html#${SLUG[ev.sport]}-${ev.cat.toLowerCase()}">Tables and fixtures</a></p>`;
      return `<article class="wrow" style="--c:${sportColor(ev.sport)}"><div class="w-ev"><a href="sports.html#${SLUG[ev.sport]}-${ev.cat.toLowerCase()}">${esc(evName(ev.id))}</a>${pend}</div>${body}</article>`;
    }).join("");
    const athRows = ATH_CATS.map(cat => ATH_EVENTS.map(e => {
      const a = M.ath[e.key + "|" + cat], fin = MEDAL_SLOT[e.key + "|" + cat];
      const when = fin ? `${e.type === "Track" ? "Final" : "Event"}: ${fmtDate(fin.date)}, ${slotTime(fin)}` : "";
      return `<article class="wrow" style="--c:${sportColor("Athletics")}"><div class="w-ev"><a href="athletics.html">${esc(e.name)} ${cat.toLowerCase()}</a>${!a.places[0] && when ? `<p class="muted small">${when}.</p>` : ""}</div>${a.places.some(Boolean) ? placesHTML(a.places, M.athPoints, a.names, a.marks) : `<p class="w-pending">Result not entered yet.</p>`}</article>`;
    }).join("")).join("");
    const mp = RB("march-past");
    app().innerHTML = `
<h1 class="page-h">Winners</h1>
<p class="lede">First to fourth place in every event, with the championship points each place earns. ${eventsLeft(M)}.</p>
<section class="sec"><h2>Team events and carrom</h2><div class="wlist">${teamRows}</div></section>
<section class="sec"><h2>Athletics</h2><div class="wlist">${athRows}</div></section>
<section class="sec"><h2>Best Athlete</h2>${bestAthleteHTML(M, 5)}</section>
<section class="sec"><h2>March Past</h2><div class="wlist"><article class="wrow" style="--c:${sportColor("Ceremony")}"><div class="w-ev">March Past</div>${M.march.places.some(Boolean) ? placesHTML(M.march.places, M.march.points) : `<p class="w-pending">Judged at the inauguration on Wed 16 Dec. Result not entered yet.</p>`}</article></div>
${mp ? `<p class="muted small">${esc(mp.items.filter(i => i[0] !== "Points").map(i => i[0] + ": " + i[1]).join(" "))}</p>` : ""}</section>`;
  }
  // Best Athlete table (rulebook 8.4)
  function bestAthleteHTML(M, limit) {
    const BA = (C.bestAthlete && C.bestAthlete.points) || [5, 3, 1, 0];
    const rule = `Gold ${BA[0]}, silver ${BA[1]}, bronze ${BA[2]} points; ties go to more golds, then silvers, then bronzes.`;
    if (!M.athletes.length) return `<p class="empty-note">${M.unnamed ? `Athletics results are in, but without athlete names. Add the names in the results page (Athletics tab) to work out the Best Athlete.` : "Decided from athletics medals once results are entered."} ${rule}</p>`;
    const top = M.athletes.filter(a => a.rank === 1);
    const list = M.athletes.slice(0, limit || 10);
    return `<p class="lede">${top.length > 1 ? "Level at the top: " : "Leading: "}<b>${top.map(a => `${esc(a.name)} (${esc(iname(a.code))})`).join(", ")}</b> with ${top[0].pts} points. ${rule}</p>
<div class="tscroll"><table class="tbl"><tr><th class="pos">#</th><th class="team">Athlete</th><th class="team">Institute</th><th>Category</th><th title="Gold">G</th><th title="Silver">S</th><th title="Bronze">B</th><th class="pts">Points</th></tr>
${list.map(a => `<tr><td class="pos">${a.rank}</td><td class="team">${esc(a.name)}</td><td class="team"><span class="code">${esc(a.code)}</span> <span class="nm">${esc(ishort(a.code))}</span></td><td>${a.cat}</td><td>${a.medals[0]}</td><td>${a.medals[1]}</td><td>${a.medals[2]}</td><td class="pts">${a.pts}</td></tr>`).join("")}
</table></div>${M.unnamed ? `<p class="muted small">${M.unnamed} medal place${M.unnamed > 1 ? "s have" : " has"} no athlete name yet, so this table may change.</p>` : ""}`;
  }

  // ---------- Athletics
  function pageAthletics() {
    const M = MODEL, now = NOW();
    const list = M.athStandings;
    const any = list.some(s => s.ath.total);
    const top = list[0];
    const done = ATH_KEYS.filter(k => M.ath[k].decided).length;
    const allDone = done === ATH_KEYS.length;
    const resultOf = it => { const a = M.ath[it.ev + "|" + it.cat]; return it.round !== "Heats" && a && a.places[0] ? ` <span class="p-res">${medal(0)} ${esc(a.places[0])}${a.names[0] ? ", " + esc(a.names[0]) : ""}</span>` : ""; };
    const days = [...new Set(PROG.map(p => p.date))];
    const programme = days.map(date => {
      const d = dayInfo(date), sess = D.sessions.find(x => x.kind === "athletics" && x.date === date);
      const slots = PROG.filter(p => p.date === date);
      const hasField = slots.some(p => p.items.some(it => !it.round));
      return `<article class="progday"><h3>${esc(d.weekday)} ${+date.slice(8)} December</h3>
<p class="muted small">${sess ? `Session ${sess.start} to ${sess.end}, athletes report by ${sess.report}. ${esc(sess.venue)}.` : ""}</p>
<div class="tscroll"><table class="tbl prog-tbl"><tr><th class="team">Time</th><th class="team">Track</th>${hasField ? '<th class="team">Field</th>' : ""}</tr>
${slots.map(p => {
        const live = timing({ date: p.date, start: p.start, end: p._end }, now) === "live";
        const tr = p.items.filter(it => it.round), fi = p.items.filter(it => !it.round);
        return `<tr${live ? ' class="is-live"' : ""}><td class="team"><b>${slotTime(p)}</b>${live ? ' <span class="st st-live">On now</span>' : ""}</td><td class="team">${tr.map(it => esc(athItem(it)) + resultOf(it)).join("<br>") || "-"}</td>${hasField ? `<td class="team">${fi.map(it => esc(athItem(it)) + resultOf(it)).join("<br>") || "-"}</td>` : ""}</tr>`;
      }).join("")}</table></div></article>`;
    }).join("");
    const when = (key, type) => {
      const h = HEAT_SLOT[key], f = MEDAL_SLOT[key];
      return `<p class="ath-when">${h ? `Heats: ${fmtDate(h.date)}, ${slotTime(h)}<br>` : ""}${f ? `${type === "Track" ? "Final" : "Event"}: ${fmtDate(f.date)}, ${slotTime(f)}` : ""}</p>`;
    };
    app().innerHTML = `
<h1 class="page-h">Athletics</h1>
<section class="hero hero-small" style="--c:${sportColor("Athletics")}">
  <p class="hero-kicker">${any ? (allDone ? "Athletics champions" : "Leading the athletics championship") : "Athletics championship"}</p>
  <p class="hero-big">${any ? esc(iname(top.code)) : "No results yet"}</p>
  <p class="hero-sub">${any ? `${fmtPts(top.ath.total)} points. ` : ""}${done} of ${ATH_KEYS.length} events decided. Points per event: ${M.athPoints.map(fmtPts).join(", ")} for 1st to 4th.</p>
</section>
<section class="sec"><h2>Programme</h2><p class="muted small">Four mornings, all institutes, on the 6-lane track around the Cricket Ground. Field events run alongside the track events. Revised timetable of 15 Dec.</p><div class="progdays">${programme}</div></section>
<div class="two">
<section class="sec"><h2>Athletics championship</h2><div class="tscroll"><table class="tbl">
<tr><th class="pos">#</th><th class="team">Institute</th><th>Boys</th><th>Girls</th><th title="Gold">Gold</th><th title="Silver">Silver</th><th title="Bronze">Bronze</th><th class="pts">Points</th></tr>
${list.map(s => `<tr><td class="pos">${M.athRank[s.code]}</td><td class="team"><span class="code">${esc(s.code)}</span> <span class="nm">${esc(ishort(s.code))}</span></td><td>${fmtPts(s.ath.Boys)}</td><td>${fmtPts(s.ath.Girls)}</td><td>${s.ath.medals[0]}</td><td>${s.ath.medals[1]}</td><td>${s.ath.medals[2]}</td><td class="pts">${fmtPts(s.ath.total)}</td></tr>`).join("")}
</table></div></section>
<section class="sec"><h2>Best Athlete</h2>${bestAthleteHTML(M, 8)}</section>
</div>
${ATH_CATS.map(cat => `<section class="sec"><h2>${cat}</h2><div class="athgrid">${ATH_EVENTS.map(e => {
      const key = e.key + "|" + cat, a = M.ath[key];
      return `<article class="athcard"><h3>${esc(e.name)} <span class="muted">${e.type.toLowerCase()}</span></h3>${when(key, e.type)}${a.places.some(Boolean) ? placesHTML(a.places, M.athPoints, a.names, a.marks) : `<p class="w-pending">Result not entered yet.</p>`}</article>`;
    }).join("")}</div></section>`).join("")}
<section class="sec">${rulesDetails("Athletics")}</section>`;
  }

  // ---------- Champions
  function pageChampions() {
    const M = MODEL, L = M.standings, top = L[0];
    const allDone = M.decided === M.totalEvents;
    const any = L.some(s => s.total);
    const groups = SPORTS.concat(["Athletics", "March Past"]);
    const athTop = M.athStandings[0];
    const second = L[1];
    app().innerHTML = `
<h1 class="page-h">Champions</h1>
<section class="hero hero-champ">
  <p class="hero-kicker">${any ? (allDone ? "Overall champions" : "Leading the overall championship") : "Overall championship"}</p>
  <p class="hero-big">${any ? esc(iname(top.code)) : "No points yet"}</p>
  <p class="hero-sub">${any ? `${fmtPts(top.total)} points${second && second.total ? `, ${fmtPts(top.total - second.total)} ahead of ${esc(iname(second.code))}` : ""}. ` : "Points are added when a final, an athletics event or the March Past is decided. "}${eventsLeft(M)}.</p>
  ${athTop.ath.total ? `<p class="hero-side"><span class="tag" style="--c:${sportColor("Athletics")}">Athletics</span> ${ATH_KEYS.every(k => M.ath[k].decided) ? "Champions" : "Leading"}: <b>${esc(iname(athTop.code))}</b>, ${fmtPts(athTop.ath.total)} points. <a href="athletics.html">Athletics table</a></p>` : ""}
  ${M.athletes.length ? `<p class="hero-side"><span class="tag" style="--c:${sportColor("Athletics")}">Best Athlete</span> ${ATH_KEYS.every(k => M.ath[k].decided) ? "" : "Leading: "}<b>${M.athletes.filter(a => a.rank === 1).map(a => `${esc(a.name)} (${esc(a.code)})`).join(", ")}</b>, ${M.athletes[0].pts} points. <a href="winners.html">Award table</a></p>` : ""}
</section>
<section class="sec"><h2>Points race</h2>${raceHTML(M)}</section>
<section class="sec"><h2>Points by sport</h2><div class="tscroll"><table class="tbl wide">
<tr><th class="pos">#</th><th class="team">Institute</th>${groups.map(g => `<th>${g === "March Past" ? "March past" : g}</th>`).join("")}<th>Gold</th><th>Silver</th><th>Bronze</th><th class="pts">Total</th></tr>
${L.map(s => `<tr><td class="pos">${s.rank}</td><td class="team"><span class="code">${esc(s.code)}</span> <span class="nm">${esc(ishort(s.code))}</span></td>${groups.map(g => `<td>${s.by[g] ? fmtPts(s.by[g]) : `<span class="muted">0</span>`}</td>`).join("")}<td>${s.medals[0]}</td><td>${s.medals[1]}</td><td>${s.medals[2]}</td><td class="pts">${fmtPts(s.total)}</td></tr>`).join("")}
</table></div><p class="muted small">Gold, silver and bronze count team events, carrom and athletics; the March Past adds points only. Institutes level on total are split by golds, then silvers, then bronzes.</p></section>
<section class="sec"><h2>How points are given</h2><div class="tscroll"><table class="tbl narrow"><tr><th class="team">Event</th><th>Gold</th><th>Silver</th><th>Bronze</th><th>4th</th></tr>
${Object.keys(C.points).map(k => `<tr><td class="team">${esc(k)}</td>${C.points[k].map(v => `<td>${fmtPts(v)}</td>`).join("")}</tr>`).join("")}</table></div>
<p class="muted small">From the rulebook. The team-sport points apply to boys and girls alike. Athletics has 12 events (100 m, 200 m, 400 m, discus, shot put and javelin for boys and girls). In team sports, gold and silver go to the finalists, bronze and 4th to the bronze-match teams. ${esc((D.pointsNote || []).join(" "))}</p></section>`;
  }

  // ---------- Institutes
  function instEventStatus(M, evId, code) {
    const E = M.events[evId], ev = EV[evId];
    const pool = Object.keys(ev.pools).find(p => ev.pools[p].includes(code));
    if (!pool) return null;
    const i = E.place.indexOf(code);
    if (i >= 0) return { pool, text: `${ORD[i]} place`, kind: "medal", place: i };
    const mine = E.matches.filter(x => x.a === code || x.b === code);
    const next = mine.filter(x => !x.done).sort(byTime)[0];
    if (next && isKO(next.stage)) return { pool, text: `${STAGE_NAME[next.stage]}, ${fmtDate(next.date)} ${next.start}`, kind: "alive" };
    const t = E.tables[pool];
    const p = t.order.indexOf(code) + 1;
    if (next) return { pool, text: `Pool ${pool}: ${p ? ORD[p - 1] || p + "th" : ""} so far, next ${fmtDate(next.date)} ${next.start}`, kind: "pool" };
    if (!(t.complete || t.manual)) return { pool, text: `Pool ${pool}: waiting for results`, kind: "pool" };
    const q = (QUAL[evId] || {})[pool + p];
    if (!q) return { pool, text: `Out after pool stage (${p ? (ORD[p - 1] || p + "th") : "-"} in pool ${pool})`, kind: "out" };
    const lastKO = mine.filter(x => isKO(x.stage) && x.done).sort(byTime).pop();
    if (lastKO && lastKO.o.l === code) {
      if (lastKO.stage === "SFQ") return { pool, text: "Out in the semi-final qualifier", kind: "out" };
      return { pool, text: `Lost ${STAGE_NAME[lastKO.stage].toLowerCase()}`, kind: "out" };
    }
    if (q === "R" && E.tables.RU && (E.tables.RU.complete || E.tables.RU.manual) && E.tables.RU.order[0] !== code) return { pool, text: "Out after the runners-up league", kind: "out" };
    return { pool, text: q === "R" ? "Runners-up league" : q === "SQ" ? "Semi-final qualifier" : "Through to the semi-final", kind: "alive" };
  }
  function pageInstitutes() {
    const M = MODEL, now = NOW();
    const h = readHash();
    const code = Object.keys(h).map(k => instCode(k)).find(Boolean) || null;
    const chips = `<div class="instpick">${INST_LIST.map(i => `<a href="#${i.code}"${i.code === code ? ' aria-current="page"' : ""}><span class="code">${esc(i.code)}</span><span class="nm">${i.short === i.code ? "&nbsp;" : esc(i.short)}</span></a>`).join("")}</div>`;
    if (!code) {
      app().innerHTML = `<h1 class="page-h">Institutes</h1><p class="lede">Pick an institute to see its matches, results, progress in every event and points.</p>${chips}
<section class="sec"><h2>Standing</h2><div class="tscroll"><table class="tbl"><tr><th class="pos">#</th><th class="team">Institute</th><th>Matches</th><th>Won</th><th class="pts">Points</th></tr>${M.standings.map(s => {
        const mine = M.matches.filter(x => x.a === s.code || x.b === s.code);
        return `<tr><td class="pos">${s.rank}</td><td class="team"><a href="#${s.code}"><span class="code">${esc(s.code)}</span> <span class="nm">${esc(iname(s.code))}</span></a></td><td>${mine.length}</td><td>${mine.filter(x => x.done && x.o.w === s.code).length}</td><td class="pts">${fmtPts(s.total)}</td></tr>`;
      }).join("")}</table></div></section>`;
      return;
    }
    const me = M.inst[code];
    const mine = M.matches.filter(x => x.a === code || x.b === code).sort(byTime);
    const played = mine.filter(x => x.done), won = played.filter(x => x.o.w === code).length, lost = played.filter(x => x.o.w && x.o.w !== code).length;
    const next = mine.filter(x => !x.done && timing(x, now) !== "over").slice(0, 4);
    const evRows = EVENTS.map(ev => { const s = instEventStatus(M, ev.id, code); return s ? { ev, s } : null; }).filter(Boolean);
    const byDay = D.days.map(d => ({ d, ms: mine.filter(x => x.date === d.date) })).filter(g => g.ms.length);
    const athMine = me.awards.filter(a => a.group === "Athletics");
    app().innerHTML = `
<h1 class="page-h">Institutes</h1>${chips}
<section class="hero hero-small">
  <p class="hero-big">${esc(iname(code))}</p>
  <p class="hero-sub">Overall ${ordinalRank(me.rank)} with ${fmtPts(me.total)} points. Matches: ${mine.length}, played ${played.length}, won ${won}, lost ${lost}. Places: ${me.medals[0]} first, ${me.medals[1]} second, ${me.medals[2]} third.</p>
</section>
${next.length ? `<section class="sec"><h2>Next matches</h2><div class="mlist">${next.map(x => matchRow(x, now, { date: true, inst: code })).join("")}</div></section>` : ""}
<div class="two">
<section class="sec"><h2>Events</h2><div class="tscroll"><table class="tbl"><tr><th class="team">Event</th><th>Pool</th><th class="team">Status</th></tr>${evRows.map(r => `<tr><td class="team"><a href="sports.html#${SLUG[r.ev.sport]}-${r.ev.cat.toLowerCase()}">${sportTag(r.ev.sport, evName(r.ev.id))}</a></td><td>${r.s.pool}</td><td class="team st-${r.s.kind}">${r.s.kind === "medal" ? medal(r.s.place) + " " : ""}${esc(r.s.text)}</td></tr>`).join("")}</table></div>
<p class="muted small">Athletics: all institutes, four mornings from Thu 17 Dec.</p></section>
<section class="sec"><h2>Points</h2>${me.awards.length ? `<div class="tscroll"><table class="tbl"><tr><th class="team">Event</th><th>Place</th><th class="pts">Points</th></tr>${me.awards.map(a => `<tr><td class="team">${esc(a.label)}</td><td>${ORD[a.place]}</td><td class="pts">${fmtPts(a.pts)}</td></tr>`).join("")}<tr class="total"><td class="team">Total</td><td></td><td class="pts">${fmtPts(me.total)}</td></tr></table></div>` : `<p class="empty-note">No points yet. Points come from finals, athletics events and the March Past.</p>`}${athMine.length ? "" : ""}</section>
</div>
<section class="sec"><h2>All matches</h2>${byDay.map(g => `<h3 class="dayh">${esc(g.d.weekday)} ${+g.d.date.slice(8)} December</h3><div class="mlist">${g.ms.map(x => matchRow(x, now, { inst: code })).join("")}</div>`).join("")}</section>`;
  }
  // ---------- Rules
  function pageRules() {
    const order = ["general", "format", "points", "march-past"].concat(SPORTS.concat(["Athletics"]).map(sp => (RB_SPORT(sp) || {}).id).filter(Boolean));
    const sec = id => {
      if (id === "points") {
        return `<section class="sec rb-sec" id="points"><h2>Points</h2><div class="tscroll"><table class="tbl narrow"><tr><th class="team">Event</th><th>Gold</th><th>Silver</th><th>Bronze</th><th>4th</th></tr>${Object.keys(C.points).map(k => `<tr><td class="team">${esc(k)}</td>${C.points[k].map(v => `<td>${fmtPts(v)}</td>`).join("")}</tr>`).join("")}</table></div><p class="small">${esc((D.pointsNote || []).join(" "))} The team-sport row applies to boys and girls alike.</p></section>`;
      }
      const r = RB(id);
      if (!r) return "";
      const rules = r.sport && RULES[r.sport];
      const evs = id === "format" ? `<h3>Formats at this meet</h3><dl class="rb">${EVENTS.map(e => `<dt>${esc(evName(e.id))} (${e.teams} teams)</dt><dd>${esc(e.format)}</dd>`).join("")}</dl>` : "";
      return `<section class="sec rb-sec" id="${r.id}"${r.sport ? ` style="--c:${sportColor(r.sport)}"` : ""}><h2>${esc(r.title)}</h2><dl class="rb">${r.items.map(it => `<dt>${esc(it[0])}</dt><dd>${esc(it[1])}</dd>`).join("")}</dl>${rules && rules.rankText ? `<p class="small rank-text"><b>Pool tables on this site:</b> ${esc(rules.rankText)}</p>` : ""}${evs}</section>`;
    };
    const title = id => id === "points" ? "Points" : id === "timings" ? "Key timings" : (RB(id) || {}).title;
    app().innerHTML = `
<h1 class="page-h">Rules</h1>
<p class="lede">From the INCI-IISM 2026 Sports Rulebook and the timetable revised on 15 December. In any dispute the host institute's interpretation is final (Rule 1.14).</p>
<nav class="rb-index" aria-label="Rules sections">${["timings"].concat(order).map(id => `<a href="#${id}">${esc(title(id))}</a>`).join("")}</nav>
<section class="sec rb-sec" id="timings"><h2>Key timings</h2><ul class="rb-list">${(D.keyTimings || []).map(t => `<li>${esc(t)}</li>`).join("")}</ul></section>
${order.map(sec).join("")}`;
    if (location.hash && !pageRules.scrolled) { pageRules.scrolled = true; const el = document.getElementById(location.hash.slice(1)); if (el) el.scrollIntoView(); }
  }
  function ordinalRank(n) { const s = ["th", "st", "nd", "rd"], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); }

  /* ------------------------------------------------------------ render loop */
  const PAGES = { home: pageHome, schedule: pageSchedule, sports: pageSports, winners: pageWinners, athletics: pageAthletics, champions: pageChampions, institutes: pageInstitutes, rules: pageRules };
  function renderPage() {
    if (!MODEL || !PAGES[PAGE]) return;
    const y = window.scrollY;
    PAGES[PAGE]();
    if (y) window.scrollTo(0, y);
  }
  function canRerender() {
    const a = document.activeElement;
    return !(a && (a.tagName === "SELECT" || a.tagName === "INPUT" || a.tagName === "TEXTAREA"));
  }
  let SIG = "";
  async function refresh(first) {
    let entries, issues = [];
    const draft = readDraft();
    if (lsGet(LS_PREVIEW) === "1" && draft) {
      PREVIEW = true; entries = draft.entries;
    } else {
      const r = await loadResults();
      if (!r.ok && !first && LOADED) return;
      const e = entriesFromCalls(r.calls);
      entries = e.entries; issues = e.issues; LOAD_ERRORS = r.errors || [];
    }
    const sig = JSON.stringify(entries) + JSON.stringify(LOAD_ERRORS);
    if (!first && sig === SIG) return;
    SIG = sig; LOADED = true;
    LOAD_ISSUES = issues;
    MODEL = compute(entries);
    MODEL.issues = issues.concat(MODEL.issues);
    renderStatus();
    if (first || canRerender()) renderPage();
  }

  /* =================================================================
     RESULTS ENTRY (admin.html)
     ================================================================= */
  const FILE_HEAD = `/* =====================================================================
   INCI-IISM 2026 - RESULTS            <<< THIS IS THE ONLY FILE YOU UPDATE >>>
   =====================================================================
   Every page of the website reads this file. Pool tables, semi-final and
   final line-ups, medal winners, Best Athlete, athletics and overall
   championship are all worked out from it, using the INCI-IISM 2026 rulebook.

   TEAM MATCHES:  RESULT(match no, "WINNER", "score");
     WINNER  institute code (or name):
             CEBS  IISc  BER  BPL  KOL  MOH  PUNE  TVM  TPT  NISER
             "DRAW" drawn pool match (cricket, football, kho-kho, carrom)
             "NR"   not played / no result, 1 point each (cricket, basketball,
                    kho-kho pool matches only, as the rulebook allows)
             leave "" while the match is not finished
     score   optional, shown on the site. Order does not matter.
             Football / basketball / kho-kho / kabaddi: "3-1"  (goal / point difference)
             Walkover / technical forfeit: "W/O" (football counts 2-0, basketball 20-0)
             Volleyball: sets "2-1" (pool points 3/2/1/0 depend on it); add set
                         scores for the point ratio: "2-1 (25-20, 18-25, 15-11)"
             Carrom: boards + board points (tie-break = total point difference):
                     "2-1 (25-18, 12-25, 25-20)"
             Cricket: any text, e.g. "142/6 v 120/9"
     Knock-out matches (semi-finals, bronze, final) work the same way: write the
     winner's code; the site already knows who is playing from the pool results.

   ATHLETICS:  ATHLETICS("100m", "Boys", [1st, 2nd, 3rd, 4th], [names], [marks]);
               institute codes in the first list. Athlete names are needed for
               the Best Athlete award (gold 5, silver 3, bronze 1); marks optional.
   MARCH PAST: MARCH_PAST([1st, 2nd, 3rd, 4th]);
   TIME CHANGE: RESCHEDULE(match no, "2026-12-17", "09:00", "10:15");

   After saving, refresh the website. Open admin.html to check for mistakes
   (wrong code, winner not playing in that match ...), or to fill results by
   clicking instead of typing.
   ===================================================================== */
`;
  const FILE_TAIL = `

/* ---------------- ONLY IF NEEDED ----------------
   If two teams finish level and the tie is broken by something the site does not
   know (fair play, net run rate, toss ...), set the final order of that pool:
     POOL_ORDER("FB-B", "A", ["MOH", "KOL", "TVM"]);
   Event codes: CR-B FB-B FB-G BB-B BB-G VB-B VB-G KK-B KK-G KB-B KB-G CM-X
   ("RU" as the pool = runners-up league)

   If the organisers change a knock-out pairing, set the two teams by hand:
     TEAMS(173, "MOH", "IISc");
*/
`;
  const q = s => JSON.stringify(str(s));
  function codeOrRaw(v) { const c = instCode(v); return c || str(v); }
  function winnerOut(v) { const w = normWinner(v); return w === null ? str(v) : w; }
  function buildResultsFile(E, stampText) {
    const M = compute(E);
    const out = [FILE_HEAD, `UPDATED(${q(stampText != null ? stampText : E.updated)});   // shown on the site as the last update time\n`];
    let cur = null;
    MATCHES.forEach(m => {
      if (m.date !== cur) { cur = m.date; out.push(`\n/* ---------------- ${fmtDate(cur)} ---------------- */`); }
      const r = E.results[m.no] || { w: "", s: "" };
      const x = M.mByNo[m.no];
      const t1 = x.a ? iname(x.a) : (PH_NAME[m.p1] || m.p1), t2 = x.b ? iname(x.b) : (PH_NAME[m.p2] || m.p2);
      const ph = isKO(m.stage) && !INST[m.p1] ? ` [${m.p1} v ${m.p2}]` : "";
      out.push(`RESULT(${(m.no + ",").padEnd(5)}${q(winnerOut(r.w))}, ${q(r.s)});   // ${EV[m.ev].sport} ${EV[m.ev].cat.toLowerCase()}, ${STAGE_NAME[m.stage]}: ${t1} v ${t2}${ph}`);
    });
    out.push("\n\n/* ---------------- ATHLETICS (1st, 2nd, 3rd, 4th) ---------------- */");
    ATH_CATS.forEach(cat => ATH_EVENTS.forEach(e => {
      const a = E.ath[e.key + "|" + cat] || { p: [], n: [], m: [] };
      const p = pad4(a.p).map(codeOrRaw), n = pad4(a.n), mk = pad4(a.m);
      out.push(`ATHLETICS(${(q(e.key) + ",").padEnd(11)} ${(q(cat) + ",").padEnd(8)} [${p.map(q).join(", ")}], [${n.map(q).join(", ")}]${mk.some(Boolean) ? `, [${mk.map(q).join(", ")}]` : ""});`);
    }));
    out.push("\n\n/* ---------------- MARCH PAST (1st, 2nd, 3rd, 4th) ---------------- */");
    out.push(`MARCH_PAST([${pad4(E.march).map(codeOrRaw).map(q).join(", ")}]);`);
    const tms = Object.keys(E.times || {}).filter(k => E.times[k] && (str(E.times[k].date) || str(E.times[k].start))).sort((a, b) => a - b);
    out.push("\n\n/* ---------------- TIME CHANGES (organising committee revisions) ---------------- */");
    if (!tms.length) out.push(`// e.g. RESCHEDULE(2, "2026-12-17", "09:00", "10:15");   (matches 2, 3, 9 and 15 were moved from 15 Dec)`);
    tms.forEach(k => { const t = E.times[k], m = MB[k]; out.push(`RESCHEDULE(${(k + ",").padEnd(5)}${q(t.date || m.date)}, ${q(t.start || m.start)}, ${q(t.end)});   // ${EV[m.ev].sport} ${EV[m.ev].cat.toLowerCase()}, ${STAGE_NAME[m.stage]} (timetable: ${fmtDate(m.date)} ${m.start})`); });
    const tk = Object.keys(E.teams).filter(k => (E.teams[k] || []).some(Boolean));
    const ok = Object.keys(E.order).filter(k => (E.order[k] || []).some(Boolean));
    if (tk.length || ok.length) out.push("\n\n/* ---------------- SET BY HAND ---------------- */");
    tk.forEach(k => out.push(`TEAMS(${k}, ${q(codeOrRaw(E.teams[k][0]))}, ${q(codeOrRaw(E.teams[k][1]))});`));
    ok.forEach(k => { const [ev, pool] = k.split("|"); out.push(`POOL_ORDER(${q(ev)}, ${q(pool)}, [${E.order[k].filter(x => str(x)).map(codeOrRaw).map(q).join(", ")}]);`); });
    out.push(FILE_TAIL);
    return out.join("\n");
  }

  const A = { pub: null, pubSig: "", draft: null, base: "", model: null, tab: "matches", f: { day: "", sport: "", show: "" }, loadErrors: [], pubIssues: [] };
  const entrySig = E => JSON.stringify(normEntries(E));
  function normEntries(E) {
    const o = { results: {}, teams: {}, order: {}, ath: {}, march: pad4(E.march), times: {}, updated: "" };
    Object.keys(E.results).sort((a, b) => a - b).forEach(k => { const r = E.results[k]; if (r && (str(r.w) || str(r.s))) o.results[k] = { w: str(r.w), s: str(r.s) }; });
    Object.keys(E.teams).sort().forEach(k => { if ((E.teams[k] || []).some(Boolean)) o.teams[k] = E.teams[k].map(str); });
    Object.keys(E.order).sort().forEach(k => { if ((E.order[k] || []).some(Boolean)) o.order[k] = E.order[k].map(str); });
    Object.keys(E.ath).sort().forEach(k => { const a = E.ath[k]; if (a && (a.p.some(Boolean) || a.n.some(Boolean) || a.m.some(Boolean))) o.ath[k] = { p: pad4(a.p), n: pad4(a.n), m: pad4(a.m) }; });
    o.times = {};
    Object.keys(E.times || {}).sort((a, b) => a - b).forEach(k => { const t = E.times[k]; if (t && (str(t.date) || str(t.start))) o.times[k] = { date: str(t.date), start: str(t.start), end: str(t.end) }; });
    return o;
  }
  function saveDraft() { lsSet(LS_DRAFT, JSON.stringify({ entries: A.draft, base: A.base, saved: Date.now() })); }
  function changesCount() {
    const a = normEntries(A.pub), b = normEntries(A.draft);
    let n = 0;
    const keys = new Set(Object.keys(a.results).concat(Object.keys(b.results)));
    keys.forEach(k => { if (JSON.stringify(a.results[k] || null) !== JSON.stringify(b.results[k] || null)) n++; });
    ["teams", "order", "ath", "times"].forEach(sec => { new Set(Object.keys(a[sec]).concat(Object.keys(b[sec]))).forEach(k => { if (JSON.stringify(a[sec][k] || null) !== JSON.stringify(b[sec][k] || null)) n++; }); });
    if (JSON.stringify(a.march) !== JSON.stringify(b.march)) n++;
    return n;
  }

  async function adminBoot() {
    lsSet(LS_ADMIN, "1");
    const r = await loadResults();
    const e = entriesFromCalls(r.calls);
    A.pub = e.entries; A.pubIssues = e.issues; A.loadErrors = r.errors || [];
    A.pubSig = entrySig(A.pub);
    const d = readDraft();
    if (d) { A.draft = d.entries; A.base = d.base || ""; ["results", "teams", "order", "ath", "times"].forEach(k => { A.draft[k] = A.draft[k] || {}; }); A.draft.march = pad4(A.draft.march); }
    else { A.draft = clone(A.pub); A.base = A.pubSig; }
    const h = readHash();
    if (h.check) A.tab = "check";
    const now = NOW();
    A.f.day = dayInfo(now.date) ? now.date : "";
    adminRender();
    const root = app();
    root.addEventListener("change", adminChange);
    root.addEventListener("click", adminClick);
    root.addEventListener("input", ev => { if (ev.target.matches("[data-f='s'], [data-ath][data-f='n'], [data-ath][data-f='m']")) adminChange(ev, true); });
  }
  function adminCompute() { A.model = compute(A.draft); }
  function adminRender() {
    adminCompute();
    const M = A.model;
    const nRes = Object.keys(A.draft.results).filter(k => str(A.draft.results[k].w)).length;
    const changes = changesCount();
    const stale = A.base && A.base !== A.pubSig && changes;
    const issues = A.loadErrors.map(e => ({ level: "error", no: e.no || null, msg: `The published results.js has a typing mistake${e.line ? " on line " + e.line : ""} (${esc(e.msg)})${e.text ? `: <code>${esc(e.text)}</code>` : ""}. The site skips that line${e.no ? `, so match ${e.no} shows no result. Enter it again here` : ". Re-enter what it held here"}; the file you download from this page will be correct.` })).concat(M.issues);
    const errs = issues.filter(i => i.level === "error").length;
    const preview = lsGet(LS_PREVIEW) === "1";
    const tabs = [["matches", "Team matches"], ["athletics", "Athletics and March Past"], ["order", "Pool order"], ["check", `Check${issues.length ? ` (${issues.length})` : ""}`], ["export", "Publish"]];
    app().innerHTML = `
<h1 class="page-h">Enter results</h1>
<p class="lede">Choose winners below. Everything you change is kept in this browser as a draft. When you are done, open <b>Publish</b>, download <code>results.js</code> and put it in the website's <code>js</code> folder in place of the old file.</p>
<div class="admin-bar">
  <p><b>${nRes}</b> of ${MATCHES.length} matches have a winner. ${changes ? `<b>${changes}</b> change${changes > 1 ? "s" : ""} not published yet.` : "Draft matches the published file."} ${errs ? `<span class="bad">${errs} problem${errs > 1 ? "s" : ""} to fix.</span>` : ""}</p>
  <div class="btns">
    <button type="button" class="btn primary" data-act="download">Download results.js</button>
    <button type="button" class="btn" data-act="preview">${preview ? "Stop preview" : "Preview draft on the site"}</button>
    <button type="button" class="btn ghost" data-act="discard">Discard draft</button>
  </div>
  ${stale ? `<p class="banner warn">The published results.js changed after you started this draft. <button type="button" class="linkish" data-act="discard">Load the published file</button> or keep your draft (your download will replace the published file).</p>` : ""}
</div>
<div class="admin-tabs" role="tablist">${tabs.map(t => `<button type="button" role="tab" data-tab="${t[0]}" aria-selected="${A.tab === t[0]}">${t[1]}</button>`).join("")}</div>
<div id="admin-body">${adminBody(issues)}</div>`;
    document.querySelectorAll(".arow-wrap").forEach(w => { w.__sig = adminRow(A.model.mByNo[+w.getAttribute("data-no")]); });
  }
  function adminBody(issues) {
    if (A.tab === "matches") return adminMatches();
    if (A.tab === "athletics") return adminAthletics();
    if (A.tab === "order") return adminOrder();
    if (A.tab === "check") return adminCheck(issues);
    return adminExport();
  }
  function adminMatches() {
    const opt = (v, cur, label) => `<option value="${esc(v)}"${v === cur ? " selected" : ""}>${esc(label)}</option>`;
    const now = NOW();
    let ms = A.model.matches;
    if (A.f.day) ms = ms.filter(x => x.date === A.f.day);
    if (A.f.sport) ms = ms.filter(x => EV[x.ev].sport === A.f.sport);
    if (A.f.show === "need") ms = ms.filter(x => !str((A.draft.results[x.no] || {}).w) && timing(x, now) !== "upcoming");
    if (A.f.show === "empty") ms = ms.filter(x => !str((A.draft.results[x.no] || {}).w));
    if (A.f.show === "done") ms = ms.filter(x => str((A.draft.results[x.no] || {}).w));
    let cur = null, html = "";
    ms.forEach(x => {
      if (x.date !== cur) { cur = x.date; html += `<h3 class="dayh">${esc(dayInfo(cur).weekday)} ${+cur.slice(8)} December</h3>`; }
      html += `<div class="arow-wrap" data-no="${x.no}">${adminRow(x)}</div>`;
    });
    return `<div class="filters">
  <label>Day <select data-af="day">${opt("", A.f.day, "All days")}${D.days.map(d => opt(d.date, A.f.day, d.short)).join("")}</select></label>
  <label>Sport <select data-af="sport">${opt("", A.f.sport, "All sports")}${SPORTS.map(s => opt(s, A.f.sport, s)).join("")}</select></label>
  <label>Show <select data-af="show">${opt("", A.f.show, "All matches")}${opt("need", A.f.show, "Started, no winner yet")}${opt("empty", A.f.show, "No winner yet")}${opt("done", A.f.show, "Winner entered")}</select></label>
</div>
<p class="muted small">Pool results fill the knock-out line-ups automatically. A knock-out row unlocks as soon as both of its teams are known.</p>
${ms.length ? `<div class="alist">${html}</div>` : `<p class="empty-note">No matches for these filters.</p>`}`;
  }
  function rowIssues(no) { return A.model.issues.filter(i => i.no === no); }
  function adminRow(x) {
    const ev = EV[x.ev], rules = RULES[ev.sport];
    const r = A.draft.results[x.no] || { w: "", s: "" };
    const raw = str(r.w), norm = normWinner(raw);
    const known = x.a && x.b;
    const opts = [["", known ? "Not finished" : "Teams not known yet"]];
    if (known) {
      opts.push([x.a, `${iname(x.a)} won`]);
      opts.push([x.b, `${iname(x.b)} won`]);
      if (!isKO(x.stage) || x.stage === "RU") {
        if (rules.draws) opts.push(["DRAW", "Draw"]);
        if (rules.noResult) opts.push(["NR", rules.nrLabel || "No result"]);
      }
    }
    let sel = norm && opts.some(o => o[0] === norm) ? norm : "";
    if (raw && !sel) { opts.push(["__raw", `“${raw}” (check this)`]); sel = "__raw"; }
    const iss = rowIssues(x.no);
    const ov = A.draft.teams[x.no];
    const ko = isKO(x.stage);
    const hint = ev.sport === "Volleyball" && ko ? "3-1 (25-20, ...)" : ev.sport === "Carrom" && ko ? "boards + points, e.g. 2-1 (...)" : rules.scoreHint;
    return `<div class="arow${ko ? " ko" : ""}${iss.some(i => i.level === "error") ? " bad" : ""}" style="--c:${sportColor(ev.sport)}">
  <div class="a-meta"><b>${x.no}</b><span>${x.start}</span>${x.rescheduled ? `<span class="pill">${fmtDate(x.date).slice(0, 6)}</span>` : ""}</div>
  <div class="a-what"><span class="tag">${esc(evName(x.ev))}</span> <span class="stage${ko ? " ko" : ""}">${STAGE_NAME[x.stage]}</span>
    <div class="a-teams">${known ? `<b>${esc(x.a)}</b> ${esc(ishort(x.a))} <span class="muted">v</span> <b>${esc(x.b)}</b> ${esc(ishort(x.b))}` : `<span class="muted">${esc(x.a || PH_NAME[x.p1])} v ${esc(x.b || PH_NAME[x.p2])}</span>`}${x.manual ? ` <span class="pill">set by hand</span>` : ""}</div></div>
  <div class="a-in">
    <label><span class="sr">Winner of match ${x.no}</span><select data-no="${x.no}" data-f="w"${!known && !raw ? " disabled" : ""}>${opts.map(o => `<option value="${esc(o[0])}"${o[0] === sel ? " selected" : ""}>${esc(o[1])}</option>`).join("")}</select></label>
    <label><span class="sr">Score of match ${x.no}</span><input data-no="${x.no}" data-f="s" value="${esc(r.s)}" placeholder="${esc(hint || "score")}" autocomplete="off"></label>
    ${ko ? `<button type="button" class="linkish" data-act="teams" data-no="${x.no}">${ov ? "Edit teams" : "Set teams by hand"}</button>` : ""}
    <button type="button" class="linkish" data-act="time" data-no="${x.no}">${x.moved ? "<b>Moved: set the new time</b>" : x.rescheduled ? "Time changed" : "Change time"}</button>
  </div>
  ${A.openTime === x.no ? timeEditor(x) : ""}
  ${ko && (A.openTeams === x.no) ? `<div class="a-teamsedit">Teams for match ${x.no}: <select data-no="${x.no}" data-f="ta"><option value="">Automatic</option>${INST_LIST.map(i => `<option value="${i.code}"${ov && instCode(ov[0]) === i.code ? " selected" : ""}>${i.code}</option>`).join("")}</select> v <select data-no="${x.no}" data-f="tb"><option value="">Automatic</option>${INST_LIST.map(i => `<option value="${i.code}"${ov && instCode(ov[1]) === i.code ? " selected" : ""}>${i.code}</option>`).join("")}</select> <span class="muted small">Leave on Automatic unless the organisers changed the pairing.</span></div>` : ""}
  ${iss.length ? `<div class="a-issue">${iss.map(i => `<p class="${i.level}">${i.msg}</p>`).join("")}</div>` : ""}
</div>`;
  }
  function timeEditor(x) {
    const t = A.draft.times[x.no] || {}, off = MB[x.no];
    return `<div class="a-teamsedit a-time">New time for match ${x.no}:
  <label>Day <select data-no="${x.no}" data-f="td"><option value="">Official (${fmtDate(off.date)})</option>${D.days.map(d => `<option value="${d.date}"${t.date === d.date ? " selected" : ""}>${d.short}</option>`).join("")}</select></label>
  <label>Start <input type="time" data-no="${x.no}" data-f="ts" value="${esc(t.start || "")}"></label>
  <label>End <input type="time" data-no="${x.no}" data-f="te" value="${esc(t.end || "")}"></label>
  ${A.draft.times[x.no] ? `<button type="button" class="linkish" data-act="time-clear" data-no="${x.no}">Back to the official time</button>` : ""}
  <span class="muted small">Official: ${fmtDate(off.date)}, ${off.start} to ${off.end}.${x.moved || D.moved[x.no] ? " " + esc(D.moved[x.no]) + "." : ""} Report time is set 30 minutes before the start.</span></div>`;
  }
  function adminAthletics() {
    const instOpts = cur => `<option value="">-</option>${INST_LIST.map(i => `<option value="${i.code}"${instCode(cur) === i.code ? " selected" : ""}>${i.code} ${i.short === i.code ? "" : i.short}</option>`).join("")}${str(cur) && !instCode(cur) ? `<option value="${esc(cur)}" selected>“${esc(cur)}” (check this)</option>` : ""}`;
    const card = (key, title) => {
      const a = A.draft.ath[key] || { p: ["", "", "", ""], n: ["", "", "", ""], m: ["", "", "", ""] };
      const f = MEDAL_SLOT[key];
      return `<article class="athcard"><h3>${esc(title)}</h3>${f ? `<p class="ath-when">${fmtDate(f.date)}, ${slotTime(f)}</p>` : ""}<table class="ath-in"><tr><th></th><th>Institute</th><th>Athlete (for Best Athlete)</th><th>Time / distance</th></tr>${[0, 1, 2, 3].map(i => `<tr><td>${medal(i)}</td><td><select data-ath="${key}" data-i="${i}" data-f="p">${instOpts(a.p[i])}</select></td><td><input data-ath="${key}" data-i="${i}" data-f="n" value="${esc(a.n[i])}" autocomplete="off"></td><td><input data-ath="${key}" data-i="${i}" data-f="m" value="${esc(a.m[i])}" autocomplete="off" class="short"></td></tr>`).join("")}</table></article>`;
    };
    return `${ATH_CATS.map(cat => `<h2>${cat}</h2><div class="athgrid">${ATH_EVENTS.map(e => card(e.key + "|" + cat, `${e.name} ${cat.toLowerCase()}`)).join("")}</div>`).join("")}
<h2>March Past</h2><div class="athgrid"><article class="athcard"><h3>March Past</h3><table class="ath-in">${[0, 1, 2, 3].map(i => `<tr><td>${medal(i)}</td><td><select data-march="${i}">${instOpts(A.draft.march[i])}</select></td></tr>`).join("")}</table></article></div>`;
  }
  function adminOrder() {
    const M = A.model;
    let html = `<p class="lede">Use this only when teams finish level and the rulebook's tie-breaks that the site can check do not separate them (for example cricket and kho-kho, where the rulebook gives no tie-break, or football fair play and penalties). Otherwise leave it empty: the order is worked out from the results.</p>`;
    EVENTS.forEach(ev => {
      const pools = Object.keys(ev.pools).concat(HAS_RU[ev.id] ? ["RU"] : []);
      html += `<section class="sec"><h2>${sportTag(ev.sport, evName(ev.id))}</h2><div class="pools">`;
      pools.forEach(p => {
        const t = M.events[ev.id].tables[p], key = ev.id + "|" + p;
        const ov = A.draft.order[key] || [];
        const teams = p === "RU" ? t.rows.map(r => r.code) : ev.pools[p];
        const n = p === "RU" ? 3 : teams.length;
        const choices = p === "RU" ? INST_LIST.map(i => i.code) : teams;
        const state = t.manual ? "Set by hand" : t.complete ? (t.ties.length ? "Finished, tie needs a decision" : "Finished") : `${t.done} of ${t.total} played`;
        html += `<div class="pool"><div class="pool-h"><h3>${p === "RU" ? "Runners-up league" : "Pool " + p}</h3><span class="muted">${state}</span></div>
<p class="small">From results: ${t.order.length ? t.order.map((c, i) => `${i + 1}. ${esc(c)}`).join("  ") : "-"}</p>
<div class="order-in">${Array.from({ length: n }, (_, i) => `<label>${i + 1}. <select data-ord="${key}" data-i="${i}"><option value="">-</option>${choices.map(c => `<option value="${c}"${instCode(ov[i]) === c ? " selected" : ""}>${c}</option>`).join("")}</select></label>`).join("")}</div>
${ov.some(Boolean) ? `<button type="button" class="linkish" data-act="clear-order" data-key="${key}">Clear and use the results</button>` : ""}</div>`;
      });
      html += `</div></section>`;
    });
    return html;
  }
  function adminCheck(issues) {
    if (!issues.length) return `<p class="empty-note good">No problems found in the draft.</p>`;
    return `<ul class="checklist">${issues.map(i => `<li class="${i.level}"><b>${i.level === "error" ? "Fix" : "Note"}:</b> ${i.msg}${i.no ? ` <button type="button" class="linkish" data-act="goto" data-no="${i.no}">Go to match ${i.no}</button>` : ""}</li>`).join("")}</ul>`;
  }
  function adminExport() {
    const txt = buildResultsFile(A.draft, nowStamp());
    return `<ol class="steps">
<li><b>Download</b> the new file. <button type="button" class="btn primary" data-act="download">Download results.js</button> <button type="button" class="btn" data-act="copy">Copy the text</button></li>
<li><b>Replace</b> the old <code>js/results.js</code> on your website with it. On GitHub: open <code>js/results.js</code>, click the pencil, paste the copied text, and commit. On Netlify, a college server or a pen drive: copy the downloaded file into the <code>js</code> folder.</li>
<li><b>Refresh</b> any page of the site. Open pages also pick up the new results on their own within ${Math.round((C.site.refreshSeconds || 120) / 60)} minutes.</li>
</ol>
<label class="small muted" for="export-text">File contents</label>
<textarea id="export-text" class="export" readonly spellcheck="false">${esc(txt)}</textarea>`;
  }
  function adminCommit(full) {
    saveDraft();
    if (full) { const y = window.scrollY; adminRender(); window.scrollTo(0, y); return; }
    // light refresh: update rows that changed, keep focus
    adminCompute();
    const a = document.activeElement;
    const focus = a && a.getAttribute ? { no: a.getAttribute("data-no"), f: a.getAttribute("data-f"), pos: a.selectionStart } : null;
    document.querySelectorAll(".arow-wrap").forEach(w => {
      const no = +w.getAttribute("data-no");
      const html = adminRow(A.model.mByNo[no]);
      if (w.__sig !== html) {
        if (w.contains(a) && a.tagName === "INPUT") { w.__sig = html; return; }
        w.innerHTML = html; w.__sig = html;
      }
    });
    if (focus && focus.no && focus.f && !document.activeElement.closest(".arow-wrap")) {
      const el = document.querySelector(`.arow-wrap [data-no="${focus.no}"][data-f="${focus.f}"]`);
      if (el) { el.focus(); if (focus.pos != null && el.setSelectionRange) try { el.setSelectionRange(focus.pos, focus.pos); } catch (e) { /* select */ } }
    }
    adminBar();
  }
  function adminBar() {
    // update header numbers without re-rendering the list
    const M = A.model;
    const nRes = Object.keys(A.draft.results).filter(k => str(A.draft.results[k].w)).length;
    const changes = changesCount();
    const issues = A.loadErrors.length + M.issues.length;
    const errs = A.loadErrors.length + M.issues.filter(i => i.level === "error").length;
    const p = document.querySelector(".admin-bar > p");
    if (p) p.innerHTML = `<b>${nRes}</b> of ${MATCHES.length} matches have a winner. ${changes ? `<b>${changes}</b> change${changes > 1 ? "s" : ""} not published yet.` : "Draft matches the published file."} ${errs ? `<span class="bad">${errs} problem${errs > 1 ? "s" : ""} to fix.</span>` : ""}`;
    const tab = document.querySelector("[data-tab='check']");
    if (tab) tab.textContent = `Check${issues ? ` (${issues})` : ""}`;
  }
  function adminChange(ev, typing) {
    const el = ev.target;
    if (el.hasAttribute("data-af")) { A.f[el.getAttribute("data-af")] = el.value; const y = window.scrollY; adminRender(); window.scrollTo(0, y); return; }
    if (el.hasAttribute("data-no") && el.hasAttribute("data-f")) {
      const no = +el.getAttribute("data-no"), f = el.getAttribute("data-f");
      if (f === "w" || f === "s") {
        const r = A.draft.results[no] || { w: "", s: "" };
        if (f === "w") { if (el.value === "__raw") return; r.w = el.value; }
        else r.s = el.value;
        if (!str(r.w) && !str(r.s)) delete A.draft.results[no]; else A.draft.results[no] = r;
        if (typing) { saveDraft(); return; }
        adminCommit(false);
        return;
      }
      if (f === "td" || f === "ts" || f === "te") {
        const cur = Object.assign({ date: "", start: "", end: "" }, A.draft.times[no] || {});
        cur[{ td: "date", ts: "start", te: "end" }[f]] = el.value;
        if (!cur.date && !cur.start && !cur.end) delete A.draft.times[no]; else A.draft.times[no] = cur;
        if (cur.date && !cur.start) cur.start = MB[no].start;
        adminCommit(false);
        return;
      }
      if (f === "ta" || f === "tb") {
        const cur = A.draft.teams[no] || ["", ""];
        cur[f === "ta" ? 0 : 1] = el.value;
        if (!cur[0] && !cur[1]) delete A.draft.teams[no]; else A.draft.teams[no] = cur;
        adminCommit(false);
        return;
      }
    }
    if (el.hasAttribute("data-ath")) {
      const key = el.getAttribute("data-ath"), i = +el.getAttribute("data-i"), f = el.getAttribute("data-f");
      const a = A.draft.ath[key] || { p: ["", "", "", ""], n: ["", "", "", ""], m: ["", "", "", ""] };
      a[f] = pad4(a[f]); a[f][i] = el.value;
      A.draft.ath[key] = a;
      saveDraft();
      if (!typing) { adminCompute(); adminBar(); }
      return;
    }
    if (el.hasAttribute("data-march")) {
      A.draft.march = pad4(A.draft.march); A.draft.march[+el.getAttribute("data-march")] = el.value;
      saveDraft(); adminCompute(); adminBar();
      return;
    }
    if (el.hasAttribute("data-ord")) {
      const key = el.getAttribute("data-ord"), i = +el.getAttribute("data-i");
      const arr = (A.draft.order[key] || []).slice();
      while (arr.length <= i) arr.push("");
      arr[i] = el.value;
      if (arr.some(Boolean)) A.draft.order[key] = arr; else delete A.draft.order[key];
      adminCommit(true);
    }
  }
  function download(name, text) {
    const blob = new Blob([text], { type: "text/javascript;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  function adminClick(ev) {
    const t = ev.target.closest("[data-tab], [data-act]");
    if (!t) return;
    if (t.hasAttribute("data-tab")) { A.tab = t.getAttribute("data-tab"); writeHash(A.tab === "check" ? { check: true } : {}); adminRender(); return; }
    const act = t.getAttribute("data-act");
    if (act === "download") { A.draft.updated = nowStamp(); saveDraft(); download("results.js", buildResultsFile(A.draft, A.draft.updated)); return; }
    if (act === "copy") {
      const ta = document.getElementById("export-text");
      const text = ta ? ta.value : buildResultsFile(A.draft, nowStamp());
      const done = () => { t.textContent = "Copied"; setTimeout(() => { t.textContent = "Copy the text"; }, 1800); };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, () => { ta.select(); document.execCommand("copy"); done(); });
      else if (ta) { ta.select(); document.execCommand("copy"); done(); }
      return;
    }
    if (act === "preview") {
      const on = lsGet(LS_PREVIEW) === "1";
      saveDraft();
      lsSet(LS_PREVIEW, on ? null : "1");
      adminRender();
      if (!on) window.open("index.html", "_blank");
      return;
    }
    if (act === "discard") {
      if (!confirm("Throw away the draft and load the published results.js?")) return;
      lsSet(LS_DRAFT, null); lsSet(LS_PREVIEW, null);
      A.draft = clone(A.pub); A.base = A.pubSig;
      adminRender();
      return;
    }
    if (act === "time") { const no = +t.getAttribute("data-no"); A.openTime = A.openTime === no ? null : no; const w = t.closest(".arow-wrap"); if (w) { w.innerHTML = adminRow(A.model.mByNo[no]); w.__sig = ""; } return; }
    if (act === "time-clear") { const no = +t.getAttribute("data-no"); delete A.draft.times[no]; A.openTime = null; adminCommit(false); return; }
    if (act === "teams") { const no = +t.getAttribute("data-no"); A.openTeams = A.openTeams === no ? null : no; const w = t.closest(".arow-wrap"); if (w) { w.innerHTML = adminRow(A.model.mByNo[no]); w.__sig = ""; } return; }
    if (act === "clear-order") { delete A.draft.order[t.getAttribute("data-key")]; adminCommit(true); return; }
    if (act === "goto") {
      const no = +t.getAttribute("data-no"), m = MB[no];
      A.tab = "matches"; A.f = { day: m.date, sport: "", show: "" };
      writeHash({}); adminRender();
      const el = document.querySelector(`.arow-wrap[data-no="${no}"]`);
      if (el) { el.scrollIntoView({ block: "center" }); el.classList.add("flash"); }
    }
  }

  /* ------------------------------------------------------------ boot */
  async function boot() {
    injectChrome();
    if (PAGE === "admin") { await adminBoot(); return; }
    await refresh(true);
    if (PAGE === "schedule") scheduleEvents(app());
    window.addEventListener("hashchange", renderPage);
    setInterval(() => refresh(false), Math.max(30, C.site.refreshSeconds || 120) * 1000);
    setInterval(() => { if (canRerender() && ["home", "schedule", "institutes"].includes(PAGE)) renderPage(); }, 60000);
  }

  // exposed for testing / advanced use
  window.INCI = { compute, entriesFromCalls, buildResultsFile, emptyEntries, parseScore, refresh: () => refresh(false), get model() { return MODEL; }, get admin() { return A; } };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
