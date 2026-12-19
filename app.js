// ===================== אייקונים =====================
const ICON = {
  home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.7V21h14V9.7"/></svg>`,
  calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4.5" width="18" height="16" rx="3"/><path d="M3 9h18M8 3v4M16 3v4"/></svg>`,
  users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.2"/><path d="M3.5 19c.6-3 2.9-4.6 5.5-4.6S14 16 14.5 19"/><path d="M16 5.2A3.2 3.2 0 0 1 16 11.4M18 14.6c2 .5 3.3 1.9 3.6 4.4"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/></svg>`,
  more: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/></svg>`,
  calPlus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4.5" width="18" height="16" rx="3"/><path d="M3 9h18M8 3v4M16 3v4M12 13v4M10 15h4"/></svg>`,
  list: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 7h12M8 12h12M8 17h12M4 7h.01M4 12h.01M4 17h.01"/></svg>`,
  scissors: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="2.6"/><circle cx="6" cy="18" r="2.6"/><path d="M8.1 7.9 20 18M8.1 16.1 20 6"/></svg>`,
  history: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 2.6-6.4"/><path d="M3 4v4h4"/><path d="M12 8v4l3 2"/></svg>`,
  logout: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"/><path d="M10 17l-5-5 5-5M5 12h11"/></svg>`,
  bell: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9a6 6 0 1 1 12 0c0 5 2 6 2 6H4s2-1 2-6"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>`,
  chev: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>`,
  chevR: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>`,
  moon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A8.5 8.5 0 1 1 11.2 3 6.6 6.6 0 0 0 21 12.8Z"/></svg>`,
  sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19"/></svg>`,
  trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M6 7l1 13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-13"/></svg>`,
  ban: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="m6 6 12 12"/></svg>`,
  chart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V11M10 20V5M16 20v-7M21 20.5H3"/></svg>`,
  phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h3.5l1.5 4-2 1.5a11 11 0 0 0 6.5 6.5l1.5-2 4 1.5V19a1.5 1.5 0 0 1-1.6 1.5C10.5 20 4 13.5 3.5 5.6A1.5 1.5 0 0 1 5 4z"/></svg>`,
  x: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6l12 12M18 6 6 18"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`,
};

/* ===================== קבועים ===================== */
const LABELS = {
  userPending: "user-pending", userApproved: "user-approved", userRejected: "user-rejected",
  apptPending: "appt-pending", apptApproved: "appt-approved", apptRejected: "appt-rejected",
  config: "config",
};
const CONFIG_TITLES = { services: "config:services", availability: "config:availability" };
const WEEKDAYS = ["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי", "שבת"];
const DSH = ["א׳", "ב׳", "ג׳", "ד׳", "ה׳", "ו׳", "ש׳"];
const MSH = ["ינו׳", "פבר׳", "מרץ", "אפר׳", "מאי", "יוני", "יולי", "אוג׳", "ספט׳", "אוק׳", "נוב׳", "דצמ׳"];
const STAT_HE = { pending: "ממתין", approved: "מאושר", rejected: "נדחה" };
const DEFAULT_AVAIL = {
  interval: 30, horizonDays: 14, blocks: [],
  weekly: {
    0: { open: true, from: "17:00", to: "21:00" }, 1: { open: true, from: "17:00", to: "21:00" },
    2: { open: true, from: "17:00", to: "21:00" }, 3: { open: true, from: "17:00", to: "21:00" },
    4: { open: false, from: "17:00", to: "21:00" }, 5: { open: true, from: "17:00", to: "21:00" },
    6: { open: true, from: "17:00", to: "21:00" },
  },
};
const ADMIN_TABS = [
  { id: "home", label: "בית", icon: ICON.home, title: "בית" },
  { id: "cal", label: "יומן", icon: ICON.calendar, title: "יומן" },
  { id: "clients", label: "לקוחות", icon: ICON.users, title: "לקוחות" },
  { id: "more", label: "עוד", icon: ICON.more, title: "עוד" },
];
const CLIENT_TABS = [
  { id: "home", label: "בית", icon: ICON.home, title: "בית" },
  { id: "book", label: "קביעת תור", icon: ICON.calPlus, title: "קביעת תור" },
  { id: "mine", label: "התורים שלי", icon: ICON.list, title: "התורים שלי" },
];

const app = document.getElementById("app");
let appState = { mode: "client", tab: null, cal: { view: "day", date: null }, clientSub: null };

/* ===================== עזר כללי ===================== */
async function sha256Hex(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}
function isTrustedAdminDevice() { return localStorage.getItem("barber_admin_trusted") === "1"; }
function withViewTransition(fn) {
  if (document.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) document.startViewTransition(fn);
  else fn();
}
function getDeviceId() {
  let id = localStorage.getItem("barber_device_id");
  if (!id) { id = "dev_" + Math.random().toString(36).slice(2) + Date.now().toString(36); localStorage.setItem("barber_device_id", id); }
  return id;
}
function safeJSON(s, f) { try { return JSON.parse(s); } catch (e) { return f; } }
function escapeHtml(s) { const d = document.createElement("div"); d.textContent = s ?? ""; return d.innerHTML; }
function initial(n) { return (n || "?").trim().charAt(0); }
const pad = (n) => String(n).padStart(2, "0");
function localDate(d) { return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; }
function addDays(dateStr, n) { const d = new Date(dateStr + "T00:00:00"); d.setDate(d.getDate() + n); return localDate(d); }
function dow(dateStr) { return new Date(dateStr + "T00:00:00").getDay(); }
function toM(t) { const [h, m] = t.split(":").map(Number); return h * 60 + m; }
function fromM(m) { return `${pad(Math.floor(m / 60))}:${pad(m % 60)}`; }
function relTime(iso) {
  const diff = (Date.now() - new Date(iso)) / 1000, m = Math.round(diff / 60), h = Math.round(diff / 3600), d = Math.round(diff / 86400);
  if (diff < 90) return "הרגע"; if (m < 60) return `לפני ${m} דק׳`; if (h < 24) return `לפני ${h} שע׳`; if (d === 1) return "אתמול"; return `לפני ${d} ימים`;
}
function fmtDateTime(iso) {
  const dt = new Date(iso);
  return dt.toLocaleDateString("he-IL", { day: "2-digit", month: "2-digit" }) + " " + dt.toLocaleTimeString("he-IL", { hour: "2-digit", minute: "2-digit" });
}
function dayParts(dateStr) {
  const dt = new Date(dateStr + "T00:00:00");
  return { dow: dt.toLocaleDateString("he-IL", { weekday: "short" }), dnum: dt.toLocaleDateString("he-IL", { day: "numeric" }), mon: dt.toLocaleDateString("he-IL", { month: "short" }) };
}
function dayLabel(dateStr) {
  const t = localDate(new Date()), tm = addDays(t, 1);
  if (dateStr === t) return "היום"; if (dateStr === tm) return "מחר";
  const p = dayParts(dateStr); return `${p.dow}׳ ${p.dnum} ${p.mon}`;
}
function longDate(dateStr) {
  const dt = new Date(dateStr + "T00:00:00");
  return `יום ${dt.toLocaleDateString("he-IL", { weekday: "long" })}, ${dt.getDate()} ב${dt.toLocaleDateString("he-IL", { month: "long" })}`;
}
function greeting() { const h = new Date().getHours(); return h < 12 ? "בוקר טוב" : h < 17 ? "צהריים טובים" : h < 21 ? "ערב טוב" : "לילה טוב"; }
function money(n) { return "₪" + Math.round(n || 0).toLocaleString("he-IL"); }
function showError(err) {
  console.error(err);
  const s = document.getElementById("screen") || app;
  const d = document.createElement("div"); d.className = "error-box"; d.textContent = (err && err.message) || "אירעה שגיאה";
  s.prepend(d);
}
function genTimes(from, to, interval) {
  const [fh, fm] = from.split(":").map(Number), [th, tm] = to.split(":").map(Number);
  const out = []; for (let m = fh * 60 + fm, end = th * 60 + tm; m < end; m += interval) out.push(fromM(m));
  return out;
}
function genSlots(cfg) {
  if (!cfg || !cfg.weekly) return [];
  const now = new Date(), horizon = cfg.horizonDays || 14, interval = cfg.interval || 30, out = [];
  for (let i = 0; i < horizon; i++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
    const w = cfg.weekly[d.getDay()];
    if (!w || !w.open || !w.from || !w.to) continue;
    const ds = localDate(d);
    for (const t of genTimes(w.from, w.to, interval)) out.push({ date: ds, time: t });
  }
  const blocked = cfg.blocks || [];
  const isBlocked = (d) => blocked.some((b) => d >= b.date && d <= (b.to || b.date));
  return out.filter((s) => new Date(s.date + "T" + s.time + ":00") > now && !isBlocked(s.date));
}

/* ===================== קונפיג ושיעורי עזר לנתונים ===================== */
async function getConfigIssue(t) { return (await GH.listIssues({ labels: LABELS.config })).find((i) => i.title === t) || null; }
async function getOrCreateConfig(t, def) {
  let i = await getConfigIssue(t);
  if (!i) i = await GH.createIssue({ title: t, body: JSON.stringify(def, null, 2), labels: [LABELS.config] });
  return i;
}
async function getServices() { const i = await getOrCreateConfig(CONFIG_TITLES.services, []); return { issue: i, services: safeJSON(i.body, []) }; }
async function getAvailability() { const i = await getOrCreateConfig(CONFIG_TITLES.availability, DEFAULT_AVAIL); const cfg = safeJSON(i.body, DEFAULT_AVAIL); cfg.blocks = cfg.blocks || []; return { issue: i, cfg }; }
async function saveConfig(i, o) { return GH.updateIssue(i.number, { body: JSON.stringify(o, null, 2) }); }
async function findMyUserIssue(id) { return (await GH.listIssues({})).find((i) => i.title === `user:${id}`) || null; }
function userStatus(i) {
  if (!i) return "none";
  const l = i.labels.map((x) => x.name);
  if (l.includes(LABELS.userApproved)) return "approved"; if (l.includes(LABELS.userRejected)) return "rejected"; return "pending";
}
function apptStatus(i) {
  const l = i.labels.map((x) => x.name);
  if (l.includes(LABELS.apptApproved)) return "approved"; if (l.includes(LABELS.apptRejected)) return "rejected"; return "pending";
}
function apptBody(i) { return safeJSON(i.body, {}); }
function apptTime(d) { return d.approvedTime || d.time; }
function isAppt(i) { return i.title.startsWith("appt:"); }
function isUser(i) { return i.title.startsWith("user:"); }
async function ensureLabels() {
  const defs = [
    [LABELS.userPending, "fbca04"], [LABELS.userApproved, "0e8a16"], [LABELS.userRejected, "b60205"],
    [LABELS.apptPending, "fbca04"], [LABELS.apptApproved, "0e8a16"], [LABELS.apptRejected, "b60205"],
    [LABELS.config, "5319e7"],
  ];
  await Promise.allSettled(defs.map(([name, color]) => GH.ensureLabel(name, color)));
}

/* ===================== מעטפת + ניווט ===================== */
async function renderShell() {
  const tabs = appState.mode === "admin" ? ADMIN_TABS : CLIENT_TABS;
  let cur = tabs.find((t) => t.id === appState.tab) || tabs[0];
  appState.tab = cur.id;
  app.innerHTML = `
    <header class="appbar"><div class="appbar-in">
      <div class="appbar-title">${cur.title}</div>
      <div class="appbar-side"><button class="ic" id="theme-toggle" title="מצב כהה/בהיר">${window.__DARK ? ICON.sun : ICON.moon}</button></div>
    </div></header>
    ${window.IS_LOCAL_MODE ? `<div class="local-banner">מצב בדיקה מקומי — הנתונים נשמרים רק בדפדפן הזה</div>` : ""}
    <main class="screen" id="screen"><div class="empty">טוען...</div></main>
    <nav class="tabbar"><div class="tabbar-in">${tabs.map((t) => `<button class="tab ${t.id === cur.id ? "active" : ""}" data-tab="${t.id}">${t.id === cur.id ? '<span class="tab-pill"></span>' : ""}${t.icon}<span>${t.label}</span></button>`).join("")}</div></nav>
    <div id="sheet-root" class="sheet-root"></div>`;
  app.querySelectorAll(".tab").forEach((b) => (b.onclick = () => {
    if (appState.tab === b.dataset.tab) return;
    appState.tab = b.dataset.tab; appState.clientSub = null;
    withViewTransition(renderShell);
  }));
  document.body.classList.toggle("dark", !!window.__DARK);
  const tt = document.getElementById("theme-toggle");
  if (tt) tt.onclick = () => { window.__DARK = !window.__DARK; document.body.classList.toggle("dark", !!window.__DARK); tt.innerHTML = window.__DARK ? ICON.sun : ICON.moon; };
  const screen = document.getElementById("screen");
  try {
    if (appState.mode === "admin") await renderAdminScreen(cur.id, screen);
    else await renderClientScreen(cur.id, screen);
  } catch (err) { screen.innerHTML = ""; showError(err); }
}

/* ===================== Bottom sheet ===================== */
function openSheet(html) {
  const root = document.getElementById("sheet-root");
  root.innerHTML = `<div class="backdrop" data-close="1"></div><div class="sheet"><div class="grab"></div><div class="sheet-body">${html}</div></div>`;
  root.offsetHeight;
  root.classList.add("open");
  root.querySelector("[data-close]").onclick = closeSheet;
  return root.querySelector(".sheet-body");
}
function closeSheet() {
  const root = document.getElementById("sheet-root");
  if (!root) return;
  root.classList.remove("open");
  setTimeout(() => { if (root) root.innerHTML = ""; }, 350);
}

/* ===================== מסכי לקוח ===================== */
async function renderClientScreen(tab, screen) {
  const deviceId = window.__CLIENT_ID, user = window.__CLIENT || {};
  const [{ services }, { cfg }, issues] = await Promise.all([getServices(), getAvailability(), GH.listIssues({})]);
  const myAppts = issues.filter((i) => isAppt(i) && i.title.startsWith(`appt:${deviceId}:`));
  if (tab === "home") {
    const now = new Date();
    const upcoming = myAppts.filter((i) => apptStatus(i) !== "rejected").map((i) => ({ i, d: apptBody(i) }))
      .filter((x) => new Date(x.d.date + "T" + apptTime(x.d) + ":00") > now).sort((a, b) => (a.d.date + apptTime(a.d)).localeCompare(b.d.date + apptTime(b.d)));
    const next = upcoming[0];
    screen.innerHTML = `
      <div class="idbar"><div class="id"><div class="avatar">${escapeHtml(initial(user.name))}</div><div><div class="id-name">${greeting()}, ${escapeHtml((user.name || "").split(" ")[0])}</div><div class="id-role">${escapeHtml(window.APP_CONFIG.BUSINESS_NAME)}</div></div></div></div>
      ${next ? `<button class="card next" id="next-card"><div class="k">התור הבא שלך</div><div class="big">${escapeHtml(next.d.service || "")}</div><div class="meta">${dayLabel(next.d.date)} · בשעה ${apptTime(next.d)}${apptStatus(next.i) === "pending" ? " · ממתין לאישור" : ""}</div></button>` :
        `<div class="card"><h2>הגיע הזמן לרענון?</h2><p class="sub" style="margin-top:6px">קביעת תור לוקחת פחות מדקה — בלשונית "קביעת תור".</p></div>`}
      <div class="sec-title">השירותים שלנו</div>
      <ul class="list">${services.map((s) => `<li class="row"><span><strong>${escapeHtml(s.name)}</strong>${s.minutes ? `<div class="when">${s.minutes} דק׳</div>` : ""}</span><span class="num">₪${s.price}</span></li>`).join("") || `<li class="row"><span class="muted">טרם הוגדרו שירותים</span></li>`}</ul>`;
    const nc = document.getElementById("next-card"); if (nc) nc.onclick = () => openMyApptSheet(next.i);
    return;
  }
  if (tab === "mine") {
    const mine = myAppts.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    screen.innerHTML = `${mine.length === 0 ? `<div class="empty">אין עדיין בקשות תורים.<br>עברו ל"קביעת תור" כדי להזמין.</div>` : `<ul class="list">${mine.map((i) => renderMyApptRow(i)).join("")}</ul>`}`;
    screen.querySelectorAll("[data-open]").forEach((b) => (b.onclick = () => openMyApptSheet(myAppts.find((i) => i.number === Number(b.dataset.open)))));
    return;
  }
  // tab === book
  const slots = genSlots(cfg);
  const taken = new Set(issues.filter((i) => isAppt(i) && apptStatus(i) !== "rejected").map((i) => { const d = apptBody(i); return `${d.date}|${apptTime(d)}`; }));
  const sel = { serviceIdx: null, date: null, time: null };
  screen.innerHTML = `<div class="card" id="booking"></div>`;
  const booking = document.getElementById("booking");
  const freeFor = (date) => slots.filter((s) => s.date === date && !taken.has(`${s.date}|${s.time}`));
  function draw() {
    const dates = [...new Set(slots.map((s) => s.date))].filter((d) => freeFor(d).length).sort();
    if (!dates.length) { booking.innerHTML = `<h2>קביעת תור</h2><p class="sub" style="margin-top:8px">אין כרגע זמנים פנויים. נסו שוב מאוחר יותר.</p>`; return; }
    if (!dates.includes(sel.date)) { sel.date = dates[0]; sel.time = null; }
    const times = freeFor(sel.date);
    if (sel.time && !times.some((t) => t.time === sel.time)) sel.time = null;
    const ready = sel.serviceIdx !== null && sel.time;
    booking.innerHTML = `<h2>קביעת תור</h2>
      <div class="step-label">בחירת שירות</div>
      <div class="srv-list">${services.map((s, i) => `<button type="button" class="srv ${sel.serviceIdx === i ? "sel" : ""}" data-si="${i}"><span class="srv-name">${escapeHtml(s.name)}</span><span class="srv-meta">${s.minutes ? `${s.minutes} דק׳ · ` : ""}₪${s.price}</span></button>`).join("")}</div>
      <div class="step-label">בחירת יום</div>
      <div class="daypills">${dates.map((d) => { const p = dayParts(d); return `<button type="button" class="daypill ${sel.date === d ? "sel" : ""}" data-d="${d}"><span class="dow">${p.dow}׳</span><span class="dnum">${p.dnum}</span><span class="mon">${p.mon}</span></button>`; }).join("")}</div>
      <div class="step-label">בחירת שעה</div>
      <div class="chips">${times.map((t) => `<button type="button" class="chip ${sel.time === t.time ? "sel" : ""}" data-t="${t.time}">${t.time}</button>`).join("")}</div>
      <div class="summary">${ready ? `<span>${escapeHtml(services[sel.serviceIdx].name)}</span><span>${dayLabel(sel.date)} · ${sel.time}</span>` : `<span class="muted">בחרו שירות, יום ושעה</span>`}</div>
      <button class="btn" id="confirm" ${ready ? "" : "disabled"}>אישור תור</button>`;
    booking.querySelectorAll(".srv").forEach((b) => (b.onclick = () => { sel.serviceIdx = Number(b.dataset.si); draw(); }));
    booking.querySelectorAll(".daypill").forEach((b) => (b.onclick = () => { sel.date = b.dataset.d; sel.time = null; draw(); }));
    booking.querySelectorAll(".chip").forEach((b) => (b.onclick = () => { sel.time = b.dataset.t; draw(); }));
    const c = document.getElementById("confirm");
    if (c) c.onclick = async () => {
      const s = services[sel.serviceIdx];
      try {
        await GH.createIssue({ title: `appt:${deviceId}:${Date.now()}`, body: JSON.stringify({ deviceId, name: user.name, phone: user.phone, service: s.name, price: s.price, minutes: s.minutes, date: sel.date, time: sel.time }, null, 2), labels: [LABELS.apptPending] });
        appState.tab = "mine"; renderShell();
      } catch (err) { showError(err); }
    };
  }
  draw();
}
function renderMyApptRow(issue) {
  const d = apptBody(issue), st = apptStatus(issue), t = apptTime(d), ch = d.approvedTime && d.approvedTime !== d.time;
  return `<button class="row" data-open="${issue.number}"><span><strong>${escapeHtml(d.service || "")}</strong><div class="when">${dayLabel(d.date)} · ${t}${ch ? ` · ביקשתם ${d.time}, עודכן` : ""}</div></span><span class="badge ${st}">${STAT_HE[st]}</span></button>`;
}
function openMyApptSheet(issue) {
  if (!issue) return;
  const d = apptBody(issue), st = apptStatus(issue);
  openSheet(`
    <div class="sh-title"><h2>${escapeHtml(d.service || "")}</h2><span class="badge ${st}">${STAT_HE[st]}</span></div>
    <div class="kv"><div><span>מועד</span><b>${longDate(d.date)}</b></div><div><span>שעה</span><b>${apptTime(d)}</b></div>${d.price != null ? `<div><span>מחיר</span><b>${money(d.price)}</b></div>` : ""}</div>
    ${st !== "rejected" ? `<p class="hint" style="margin-top:4px">לביטול או שינוי תור יש לפנות ישירות לספר.</p>` : ""}`);
}

/* ===================== מסכי ניהול ===================== */
async function renderAdminScreen(tab, screen) {
  const issues = await GH.listIssues({});
  window.__ALL_ISSUES = issues;
  if (tab === "home") return renderAdminHome(screen, issues);
  if (tab === "cal") return renderAdminCal(screen, issues);
  if (tab === "clients") return renderAdminClients(screen, issues);
  if (tab === "more") return renderAdminMore(screen, issues);
}

function renderAdminHome(screen, issues) {
  const todayStr = localDate(new Date());
  const pendingAppts = issues.filter((i) => isAppt(i) && apptStatus(i) === "pending");
  const pendingUsers = issues.filter((i) => isUser(i) && userStatus(i) === "pending");
  const approved = issues.filter((i) => isAppt(i) && apptStatus(i) === "approved").map((i) => ({ i, d: apptBody(i) }));
  const todays = approved.filter((x) => x.d.date === todayStr).sort((a, b) => apptTime(a.d).localeCompare(apptTime(b.d)));
  const upcoming = approved.map((x) => ({ ...x, dt: new Date(x.d.date + "T" + apptTime(x.d) + ":00") })).filter((x) => x.dt > new Date()).sort((a, b) => a.dt - b.dt);
  const next = upcoming[0];
  screen.innerHTML = `
    <div style="margin:2px 2px 2px"><div class="hello">${greeting()}, ${escapeHtml(window.APP_CONFIG.BARBER_NAME)} 👋</div><div class="hello-date">${longDate(todayStr)}</div></div>
    <div class="tiles">
      <button class="tile" data-go="cal"><div class="tnum">${todays.length}</div><div class="tlbl">תורים היום</div></button>
      <button class="tile ${pendingAppts.length ? "alert" : ""}" data-go="cal"><div class="tnum">${pendingAppts.length}</div><div class="tlbl">בקשות ממתינות</div></button>
      <button class="tile ${pendingUsers.length ? "alert" : ""}" data-go="clients"><div class="tnum">${pendingUsers.length}</div><div class="tlbl">נרשמים חדשים</div></button>
    </div>
    ${next ? `<button class="card next" id="next-card" style="width:100%;text-align:start"><div class="k">התור הבא</div><div class="big">${escapeHtml(next.d.name)}</div><div class="meta">${escapeHtml(next.d.service || "")} · ${dayLabel(next.d.date)} בשעה ${apptTime(next.d)}</div></button>` : ""}
    <div class="sec-title">התורים של היום</div>
    ${todays.length ? `<ul class="list">${todays.map((x) => `<button class="row" data-open-appt="${x.i.number}"><span><strong>${apptTime(x.d)}</strong> · ${escapeHtml(x.d.name)}<div class="when">${escapeHtml(x.d.service || "")}</div></span><span class="badge approved">מאושר</span></button>`).join("")}</ul>` : `<div class="card"><p class="sub" style="margin:0">אין תורים מאושרים להיום.</p></div>`}
    ${pendingAppts.length ? `<div class="sec-title" style="margin-top:18px">ממתינים לאישורך</div><ul class="list">${pendingAppts.slice(0, 4).map((i) => { const d = apptBody(i); return `<button class="row" data-open-appt="${i.number}"><span><strong>${escapeHtml(d.name)}</strong><div class="when">${escapeHtml(d.service || "")} · ${dayLabel(d.date)} ${d.time}</div></span><span class="badge pending">ממתין</span></button>`; }).join("")}</ul>` : ""}`;
  screen.querySelectorAll("[data-go]").forEach((b) => (b.onclick = () => { appState.tab = b.dataset.go; withViewTransition(renderShell); }));
  const nc = screen.querySelector("#next-card"); if (nc) nc.onclick = () => openApptSheet(next.i);
  screen.querySelectorAll("[data-open-appt]").forEach((b) => (b.onclick = () => openApptSheet(issues.find((i) => i.number === Number(b.dataset.openAppt)))));
}

/* ---------- יומן ---------- */
function renderAdminCal(screen, issues) {
  appState.cal.date = appState.cal.date || localDate(new Date());
  const view = appState.cal.view, date = appState.cal.date;
  const appts = issues.filter((i) => isAppt(i) && apptStatus(i) !== "rejected");
  const countsByDate = {};
  appts.forEach((i) => { const d = apptBody(i).date; countsByDate[d] = (countsByDate[d] || 0) + 1; });
  screen.innerHTML = `
    <div class="row" style="background:none;border:none;padding:0;margin-bottom:14px;gap:10px">
      <div class="seg" style="margin:0;flex:1">${[["day", "יום"], ["week", "שבוע"], ["month", "חודש"]].map(([k, l]) => `<button class="${view === k ? "on" : ""}" data-view="${k}">${l}</button>`).join("")}</div>
      <button class="btn small" id="new-appt" style="flex:none;width:40px;height:40px;padding:0;border-radius:50%;font-size:1.3rem;line-height:1">+</button>
    </div>
    <div id="cal-body"></div>`;
  screen.querySelectorAll("[data-view]").forEach((b) => (b.onclick = () => { appState.cal.view = b.dataset.view; renderAdminCal(screen, issues); }));
  document.getElementById("new-appt").onclick = () => openManualBookSheet(null, view === "day" ? date : null);
  const body = document.getElementById("cal-body");
  if (view === "day") drawDay(body, date, appts, countsByDate);
  else if (view === "week") drawWeek(body, date, countsByDate);
  else drawMonth(body, date, countsByDate, appts);
}
function navHeader(label, onPrev, onNext, onToday) {
  return `<div class="row" style="margin-bottom:12px"><button class="btn small ghost" id="nav-today">היום</button><strong style="flex:1;text-align:center">${label}</strong><div style="display:flex;gap:4px"><button class="btn small ghost" id="nav-prev">${ICON.chevR}</button><button class="btn small ghost" id="nav-next">${ICON.chev}</button></div></div>`;
}
function wireNav(container, { prev, next, today }) {
  container.querySelector("#nav-prev").onclick = prev;
  container.querySelector("#nav-next").onclick = next;
  container.querySelector("#nav-today").onclick = today;
}
function drawDay(container, date, appts, countsByDate) {
  const cfgPromise = getAvailability();
  container.innerHTML = navHeader(longDate(date)) + weekStripHtml(date, countsByDate) + `<div id="day-grid"><div class="empty">טוען...</div></div>`;
  wireNav(container, { prev: () => { appState.cal.date = addDays(date, -1); renderAdminCal(document.getElementById("screen"), window.__ALL_ISSUES); }, next: () => { appState.cal.date = addDays(date, 1); renderAdminCal(document.getElementById("screen"), window.__ALL_ISSUES); }, today: () => { appState.cal.date = localDate(new Date()); renderAdminCal(document.getElementById("screen"), window.__ALL_ISSUES); } });
  container.querySelectorAll("[data-pick]").forEach((b) => (b.onclick = () => { appState.cal.date = b.dataset.pick; renderAdminCal(document.getElementById("screen"), window.__ALL_ISSUES); }));
  cfgPromise.then(({ cfg }) => {
    const grid = document.getElementById("day-grid");
    if (!grid) return;
    const w = cfg.weekly[dow(date)];
    const blocked = (cfg.blocks || []).some((b) => date >= b.date && date <= (b.to || b.date));
    if (blocked) { grid.innerHTML = `<div class="closed-day">${ICON.ban}<b>יום חסום</b><span>הוגדרה חסימה בעמוד "זמנים"</span></div>`; return; }
    if (!w || !w.open) { grid.innerHTML = `<div class="closed-day">${ICON.clock}<b>סגור</b><span>יום ${WEEKDAYS[dow(date)]} אינו יום פעילות</span></div>`; return; }
    const o = toM(w.from), c = toM(w.to), PPM = 1.3, H = (c - o) * PPM;
    let hrs = "", lines = "";
    for (let m = Math.ceil(o / 60) * 60; m <= c; m += 60) { hrs += `<span class="dg-h" style="top:${(m - o) * PPM}px">${fromM(m)}</span>`; lines += `<i class="dg-line" style="top:${(m - o) * PPM}px"></i>`; }
    const dayAppts = appts.filter((i) => apptBody(i).date === date);
    const evs = dayAppts.map((i) => {
      const d = apptBody(i), st = apptStatus(i), start = toM(apptTime(d)), dur = d.minutes || 30, ht = Math.max(dur * PPM - 3, 30);
      return `<button class="ev ${st}" data-open-appt="${i.number}" style="top:${(start - o) * PPM + 1}px;height:${ht}px"><span class="ev-t">${apptTime(d)}${st === "pending" ? " · ממתין" : ""}</span><b>${escapeHtml(d.name)}</b>${ht > 50 ? `<span>${escapeHtml(d.service || "")}</span>` : ""}</button>`;
    }).join("");
    const now = new Date();
    const nowM = now.getHours() * 60 + now.getMinutes();
    const nowl = (date === localDate(now) && nowM >= o && nowM <= c) ? `<i class="nowline" style="top:${(nowM - o) * PPM}px"></i>` : "";
    grid.innerHTML = `<div class="dgrid"><div class="dg-hours" style="height:${H}px">${hrs}</div><div class="dg-body" style="height:${H}px">${lines}${evs}${nowl}</div></div>${dayAppts.length === 0 ? `<p class="hint">אין תורים ביום זה.</p>` : ""}`;
    grid.querySelectorAll("[data-open-appt]").forEach((b) => (b.onclick = () => openApptSheet(window.__ALL_ISSUES.find((i) => i.number === Number(b.dataset.openAppt)))));
  });
}
function weekStripHtml(selDate, countsByDate) {
  const ws = addDays(selDate, -dow(selDate));
  let h = "";
  for (let i = 0; i < 7; i++) {
    const x = addDays(ws, i);
    h += `<button class="wk ${x === selDate ? "on" : ""} ${x === localDate(new Date()) ? "today" : ""}" data-pick="${x}"><span>${DSH[i]}</span><b>${new Date(x + "T00:00:00").getDate()}</b><i class="${countsByDate[x] ? "has" : ""}"></i></button>`;
  }
  return `<div class="wkstrip">${h}</div>`;
}
function drawWeek(container, date, countsByDate) {
  const ws = addDays(date, -dow(date)), we = addDays(ws, 6);
  const label = `${new Date(ws + "T00:00:00").getDate()}–${new Date(we + "T00:00:00").getDate()} ב${new Date(we + "T00:00:00").toLocaleDateString("he-IL", { month: "long" })}`;
  let rows = "";
  for (let i = 0; i < 7; i++) {
    const x = addDays(ws, i), n = countsByDate[x] || 0;
    rows += `<button class="row" data-pick="${x}"><span><strong>${WEEKDAYS[dow(x)]}</strong><div class="when">${dayLabel(x)}</div></span><span class="badge ${n ? "approved" : ""}" style="${n ? "" : "background:var(--cream2);color:var(--gray)"}">${n ? `${n} תורים` : "אין תורים"}</span></button>`;
  }
  container.innerHTML = navHeader(label) + `<ul class="list">${rows}</ul>`;
  wireNav(container, { prev: () => { appState.cal.date = addDays(date, -7); renderAdminCal(document.getElementById("screen"), window.__ALL_ISSUES); }, next: () => { appState.cal.date = addDays(date, 7); renderAdminCal(document.getElementById("screen"), window.__ALL_ISSUES); }, today: () => { appState.cal.date = localDate(new Date()); renderAdminCal(document.getElementById("screen"), window.__ALL_ISSUES); } });
  container.querySelectorAll("[data-pick]").forEach((b) => (b.onclick = () => { appState.cal.date = b.dataset.pick; appState.cal.view = "day"; renderAdminCal(document.getElementById("screen"), window.__ALL_ISSUES); }));
}
function drawMonth(container, date, countsByDate, appts) {
  const dt = new Date(date + "T00:00:00");
  const first = new Date(dt.getFullYear(), dt.getMonth(), 1);
  const start = addDays(localDate(first), -first.getDay());
  const today = localDate(new Date());
  let cells = "";
  for (let i = 0; i < 42; i++) {
    const x = addDays(start, i), other = new Date(x + "T00:00:00").getMonth() !== dt.getMonth(), n = countsByDate[x] || 0;
    cells += `<button class="mcell ${other ? "other" : ""} ${x === today ? "today" : ""} ${x === date ? "on" : ""}" data-pick="${x}"><b>${new Date(x + "T00:00:00").getDate()}</b><span class="mdots">${n ? "<i></i>".repeat(Math.min(3, n)) : ""}</span></button>`;
  }
  const label = `${dt.toLocaleDateString("he-IL", { month: "long" })} ${dt.getFullYear()}`;
  container.innerHTML = navHeader(label) + `<div class="mgrid">${DSH.map((d) => `<span class="mhead">${d}</span>`).join("")}${cells}</div>`;
  wireNav(container, {
    prev: () => { appState.cal.date = localDate(new Date(dt.getFullYear(), dt.getMonth() - 1, 1)); renderAdminCal(document.getElementById("screen"), window.__ALL_ISSUES); },
    next: () => { appState.cal.date = localDate(new Date(dt.getFullYear(), dt.getMonth() + 1, 1)); renderAdminCal(document.getElementById("screen"), window.__ALL_ISSUES); },
    today: () => { appState.cal.date = localDate(new Date()); renderAdminCal(document.getElementById("screen"), window.__ALL_ISSUES); },
  });
  container.querySelectorAll("[data-pick]").forEach((b) => (b.onclick = () => { appState.cal.date = b.dataset.pick; appState.cal.view = "day"; renderAdminCal(document.getElementById("screen"), window.__ALL_ISSUES); }));
}

/* ---------- כרטיס תור (sheet) ---------- */
async function openApptSheet(issue) {
  if (!issue) return;
  const d = apptBody(issue), st = apptStatus(issue);
  if (st === "rejected") {
    openSheet(`<div class="sh-title"><h2>${escapeHtml(d.name)}</h2><span class="badge ${st}">${STAT_HE[st]}</span></div>
      <div class="kv"><div><span>טלפון</span><b>${escapeHtml(d.phone || "")}</b></div><div><span>שירות</span><b>${escapeHtml(d.service || "")}</b></div><div><span>מועד</span><b>${longDate(d.date)}</b></div></div>`);
    return;
  }
  const { services } = await getServices();
  const curTime = apptTime(d);
  const svcIdx = Math.max(0, services.findIndex((s) => s.name === d.service));
  const body = openSheet(`
    <div class="sh-title"><h2>${escapeHtml(d.name)}</h2><span class="badge ${st}">${STAT_HE[st]}</span></div>
    <div class="kv"><div><span>טלפון</span><b>${escapeHtml(d.phone || "")}</b></div>${st === "pending" ? `<div><span>שעה מבוקשת</span><b>${d.time}</b></div>` : ""}</div>
    <form id="edit-form">
      <label>שירות<select name="service">${services.map((s, i) => `<option value="${i}" ${i === svcIdx ? "selected" : ""}>${escapeHtml(s.name)} — ₪${s.price}</option>`).join("")}</select></label>
      <label>תאריך<input type="date" name="date" value="${d.date}" required></label>
      <label>שעה<input type="time" name="time" value="${curTime}" required></label>
      <div class="btn-row">
        ${st === "pending"
          ? `<button type="submit" class="btn approve">אישור</button><button type="button" class="btn reject" id="rej-btn">דחייה</button>`
          : `<button type="submit" class="btn">שמירת שינויים</button><button type="button" class="btn reject" id="cancel-btn">ביטול התור</button>`}
      </div>
    </form>`);
  const form = body.querySelector("#edit-form");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const svc = services[Number(fd.get("service"))];
    d.service = svc.name; d.price = svc.price; d.minutes = svc.minutes;
    d.date = fd.get("date"); d.approvedTime = fd.get("time");
    try { await GH.updateIssue(issue.number, { body: JSON.stringify(d, null, 2), labels: [LABELS.apptApproved] }); closeSheet(); renderShell(); } catch (err) { showError(err); }
  });
  const rej = body.querySelector("#rej-btn");
  if (rej) rej.onclick = async () => { try { await GH.updateIssue(issue.number, { labels: [LABELS.apptRejected] }); closeSheet(); renderShell(); } catch (err) { showError(err); } };
  const can = body.querySelector("#cancel-btn");
  if (can) can.onclick = async () => { try { await GH.updateIssue(issue.number, { labels: [LABELS.apptRejected] }); closeSheet(); renderShell(); } catch (err) { showError(err); } };
}

async function openManualBookSheet(prefillDeviceId, prefillDate) {
  const [issues, { services }] = await Promise.all([GH.listIssues({}), getServices()]);
  const users = issues.filter((i) => isUser(i) && userStatus(i) === "approved").map((i) => ({ d: safeJSON(i.body, {}) })).filter((u) => u.d.deviceId);
  if (!users.length) { showError(new Error("אין עדיין לקוחות מאושרים לקבוע עבורם תור")); return; }
  if (!services.length) { showError(new Error("יש להוסיף קודם שירות אחד לפחות")); return; }
  const body = openSheet(`
    <div class="sh-title"><h2>קביעת תור ללקוח</h2></div>
    <form id="manual-form">
      <label>לקוח<select name="client" ${prefillDeviceId ? "disabled" : ""}>${users.map((u) => `<option value="${escapeHtml(u.d.deviceId)}" ${u.d.deviceId === prefillDeviceId ? "selected" : ""}>${escapeHtml(u.d.name)} · ${escapeHtml(u.d.phone || "")}</option>`).join("")}</select></label>
      <label>שירות<select name="service">${services.map((s, i) => `<option value="${i}">${escapeHtml(s.name)} — ₪${s.price}</option>`).join("")}</select></label>
      <label>תאריך<input type="date" name="date" value="${prefillDate || localDate(new Date())}" required></label>
      <label>שעה<input type="time" name="time" required></label>
      <button type="submit" class="btn approve">קביעת התור</button>
    </form>`);
  const form = body.querySelector("#manual-form");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const deviceId = prefillDeviceId || fd.get("client");
    const u = users.find((x) => x.d.deviceId === deviceId);
    if (!u) { showError(new Error("לא נמצא לקוח")); return; }
    const svc = services[Number(fd.get("service"))];
    const date = fd.get("date"), time = fd.get("time");
    try {
      await GH.createIssue({ title: `appt:${deviceId}:${Date.now()}`, body: JSON.stringify({ deviceId, name: u.d.name, phone: u.d.phone, service: svc.name, price: svc.price, minutes: svc.minutes, date, time, approvedTime: time }, null, 2), labels: [LABELS.apptApproved] });
      closeSheet(); renderShell();
    } catch (err) { showError(err); }
  });
}

/* ---------- לקוחות ---------- */
function renderAdminClients(screen, issues) {
  window.__ALL_ISSUES = issues;
  if (appState.clientSub) return renderClientDetail(screen, issues, appState.clientSub);
  const users = issues.filter(isUser).sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  const pendingUsers = users.filter((u) => userStatus(u) === "pending"); const approved = users.filter((u) => userStatus(u) === "approved");
  screen.innerHTML = `
    <div class="tiles">
      <div class="tile"><div class="tnum">${users.length}</div><div class="tlbl">סה״כ נרשמו</div></div>
      <div class="tile"><div class="tnum">${approved.length}</div><div class="tlbl">מאושרים</div></div>
      <div class="tile ${pendingUsers.length ? "alert" : ""}"><div class="tnum">${pendingUsers.length}</div><div class="tlbl">ממתינים</div></div>
    </div>
    <div class="sec-title">כל הנרשמים</div>
    <ul class="list">${users.map((u) => { const d = safeJSON(u.body, {}); const st = userStatus(u);
      return `<li class="row"><button class="id" style="background:none;border:none;cursor:pointer;flex:1;text-align:start;font:inherit;color:inherit" data-open-client="${d.deviceId || ""}"><div class="avatar sm">${escapeHtml(initial(d.name))}</div><div><div class="id-name" style="font-size:.98rem">${escapeHtml(d.name)}</div><div class="when">${escapeHtml(d.phone)} · נרשם ${relTime(u.created_at)}</div></div></button>
        ${st === "pending" ? `<div class="btn-row" style="flex:0 0 auto"><button class="btn approve small" data-action="approve" data-number="${u.number}">אישור</button><button class="btn reject small" data-action="reject" data-number="${u.number}">דחייה</button></div>` : `<span class="badge ${st}">${STAT_HE[st]}</span>`}</li>`; }).join("") || `<li class="empty">אין עדיין נרשמים</li>`}</ul>`;
  screen.querySelectorAll("button[data-action]").forEach((btn) => btn.addEventListener("click", async (e) => {
    e.stopPropagation();
    const label = btn.dataset.action === "approve" ? LABELS.userApproved : LABELS.userRejected;
    try { await GH.updateIssue(Number(btn.dataset.number), { labels: [label] }); renderShell(); } catch (err) { showError(err); }
  }));
  screen.querySelectorAll("[data-open-client]").forEach((b) => (b.onclick = () => { if (!b.dataset.openClient) return; appState.clientSub = b.dataset.openClient; renderShell(); }));
}
function renderClientDetail(screen, issues, deviceId) {
  const userIssue = issues.find((i) => i.title === `user:${deviceId}`);
  const d = userIssue ? safeJSON(userIssue.body, {}) : {};
  const st = userStatus(userIssue);
  const hist = issues.filter((i) => isAppt(i) && i.title.startsWith(`appt:${deviceId}:`)).sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  const approvedCount = hist.filter((i) => apptStatus(i) === "approved").length;
  const revenue = hist.filter((i) => apptStatus(i) === "approved").reduce((s, i) => s + (apptBody(i).price || 0), 0);
  screen.innerHTML = `
    <button class="link" id="back-clients" style="margin-bottom:10px">${ICON.chev} חזרה</button>
    <div class="idbar"><div class="id"><div class="avatar lg">${escapeHtml(initial(d.name))}</div><div><div class="id-name" style="font-size:1.15rem">${escapeHtml(d.name)}</div><div class="id-role">${escapeHtml(d.phone || "")}</div></div></div></div>
    ${st === "pending" ? `<div class="btn-row" style="margin-bottom:14px"><button class="btn approve" data-action="approve">אישור החשבון</button><button class="btn reject" data-action="reject">דחייה</button></div>` : ""}
    ${st === "approved" ? `<button class="btn" id="book-for-client" style="margin-bottom:14px">${ICON.calPlus} קביעת תור ללקוח זה</button>` : ""}
    <div class="tiles"><div class="tile"><div class="tnum">${approvedCount}</div><div class="tlbl">ביקורים</div></div><div class="tile"><div class="tnum" style="font-size:1.3rem">${money(revenue)}</div><div class="tlbl">סה״כ הכנסה</div></div></div>
    <div class="sec-title">היסטוריית תורים</div>
    ${hist.length ? `<ul class="list">${hist.map((i) => { const bd = apptBody(i), s2 = apptStatus(i); return `<button class="row" data-open-appt="${i.number}"><span><strong>${escapeHtml(bd.service || "")}</strong><div class="when">${dayLabel(bd.date)} · ${apptTime(bd)}</div></span><span class="badge ${s2}">${STAT_HE[s2]}</span></button>`; }).join("")}</ul>` : `<div class="card"><p class="sub" style="margin:0">אין עדיין היסטוריה.</p></div>`}`;
  document.getElementById("back-clients").onclick = () => { appState.clientSub = null; renderShell(); };
  const approveBtn = screen.querySelector('[data-action="approve"]'); if (approveBtn) approveBtn.onclick = async () => { try { await GH.updateIssue(userIssue.number, { labels: [LABELS.userApproved] }); renderShell(); } catch (err) { showError(err); } };
  const rejectBtn = screen.querySelector('[data-action="reject"]'); if (rejectBtn) rejectBtn.onclick = async () => { try { await GH.updateIssue(userIssue.number, { labels: [LABELS.userRejected] }); appState.clientSub = null; renderShell(); } catch (err) { showError(err); } };
  const bookBtn = document.getElementById("book-for-client"); if (bookBtn) bookBtn.onclick = () => openManualBookSheet(deviceId, null);
  screen.querySelectorAll("[data-open-appt]").forEach((b) => (b.onclick = () => openApptSheet(hist.find((i) => i.number === Number(b.dataset.openAppt)))));
}

/* ---------- עוד ---------- */
async function renderAdminMore(screen, issues) {
  screen.innerHTML = `
    <div class="card" style="padding:6px 16px"><div class="menu">
      <button class="menu-item" data-sub="services"><span class="mic c-teal">${ICON.scissors}</span><span>שירותים ומחירים</span><span class="chev">${ICON.chev}</span></button>
      <button class="menu-item" data-sub="hours"><span class="mic c-amber">${ICON.clock}</span><span>שעות וימי פעילות</span><span class="chev">${ICON.chev}</span></button>
      <button class="menu-item" data-sub="stats"><span class="mic c-violet">${ICON.chart}</span><span>הכנסות וסטטיסטיקות</span><span class="chev">${ICON.chev}</span></button>
      <button class="menu-item" data-sub="history"><span class="mic c-gray">${ICON.history}</span><span>היסטוריית תורים</span><span class="chev">${ICON.chev}</span></button>
      ${window.IS_LOCAL_MODE ? `<button class="menu-item" id="reset-local"><span class="mic c-red">${ICON.trash}</span><span>איפוס נתוני בדיקה מקומיים</span><span class="chev">${ICON.chev}</span></button>` : ""}
      ${isTrustedAdminDevice() ? `<button class="menu-item" id="forget-device"><span class="mic c-gray">${ICON.trash}</span><span>הפסקת זיהוי אוטומטי של המכשיר הזה</span><span class="chev">${ICON.chev}</span></button>` : ""}
      <button class="menu-item" id="logout"><span class="mic c-red">${ICON.logout}</span><span>יציאה מניהול</span><span class="chev">${ICON.chev}</span></button>
    </div></div>
    <div id="sub"></div>`;
  const sub = document.getElementById("sub");
  document.getElementById("logout").onclick = () => { window.__IS_ADMIN = false; sessionStorage.removeItem("is_admin"); sessionStorage.setItem("admin_logged_out", "1"); boot(); };
  const fd = document.getElementById("forget-device");
  if (fd) fd.onclick = () => { localStorage.removeItem("barber_admin_trusted"); boot(); };
  const rl = document.getElementById("reset-local");
  if (rl) rl.onclick = () => { if (confirm("לאפס את כל נתוני הבדיקה המקומיים? פעולה זו לא ניתנת לביטול.")) { LocalBackend.resetAll(); boot(); } };
  screen.querySelectorAll("[data-sub]").forEach((b) => (b.onclick = () => openSub(b.dataset.sub)));
  async function openSub(which) {
    if (which === "services") {
      const { issue: servicesIssue, services } = await getServices();
      sub.innerHTML = `<div class="card"><h3>שירותים ומחירים</h3><div id="sl" style="margin-top:12px"></div>
        <h3 style="margin-top:18px">הוספת שירות</h3>
        <form id="asf" style="margin-top:10px"><label>שם השירות<input name="name" required></label><label>משך (דקות)<input name="minutes" type="number" min="5" step="5" placeholder="30"></label><label>מחיר (₪)<input name="price" type="number" min="0" required></label><button type="submit" class="btn">הוספה</button></form></div>`;
      const el = document.getElementById("sl");
      const draw = () => { el.innerHTML = services.length ? `<ul class="list">${services.map((s, i) => `<li class="row"><span><strong>${escapeHtml(s.name)}</strong><div class="when">${s.minutes ? `${s.minutes} דק׳ · ` : ""}₪${s.price}</div></span><button class="btn reject small" data-idx="${i}">מחיקה</button></li>`).join("")}</ul>` : `<p class="sub">עדיין לא הוגדרו שירותים.</p>`;
        el.querySelectorAll("button[data-idx]").forEach((b) => b.addEventListener("click", async () => { services.splice(Number(b.dataset.idx), 1); await saveConfig(servicesIssue, services); draw(); })); };
      draw();
      document.getElementById("asf").addEventListener("submit", async (e) => { e.preventDefault(); const fd2 = new FormData(e.target);
        services.push({ name: fd2.get("name").trim(), price: Number(fd2.get("price")), minutes: Number(fd2.get("minutes")) || null });
        try { await saveConfig(servicesIssue, services); e.target.reset(); draw(); } catch (err) { showError(err); } });
    } else if (which === "hours") {
      await openHours(sub);
    } else if (which === "stats") {
      await openStats(sub, issues);
    } else if (which === "history") {
      const hist = (await GH.listIssues({})).filter((i) => isAppt(i) && apptStatus(i) !== "pending").sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at)).slice(0, 40);
      sub.innerHTML = `<div class="sec-title">היסטוריית תורים</div>${hist.length ? `<ul class="list">${hist.map((issue) => { const d = apptBody(issue); const st = apptStatus(issue); return `<li class="row"><div><strong>${escapeHtml(d.name)}</strong><div class="when">${escapeHtml(d.service || "")} · ${dayLabel(d.date)} · ${apptTime(d)}</div></div><span class="badge ${st}">${STAT_HE[st]}</span></li>`; }).join("")}</ul>` : `<div class="card"><p class="sub" style="margin:0">אין עדיין היסטוריה.</p></div>`}`;
    }
    sub.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}

async function openHours(sub) {
  const { issue: availIssue, cfg } = await getAvailability(); cfg.weekly = cfg.weekly || {}; cfg.blocks = cfg.blocks || [];
  sub.innerHTML = `
    <div class="card"><h3>שעות פעילות שבועיות</h3>
      <p class="sub" style="margin:4px 0 14px">מגדירים פעם אחת — הזמנים נפתחים אוטומטית לכל השבועות הקרובים. ימים סגורים לא מוצגים ללקוחות.</p>
      <label style="flex-direction:row;align-items:center;justify-content:space-between">מרווח בין תורים
        <select id="interval" style="width:auto">${[15, 20, 30, 45, 60].map((v) => `<option value="${v}" ${(cfg.interval || 30) === v ? "selected" : ""}>כל ${v} דק׳</option>`).join("")}</select></label>
      <div class="wk-list" style="margin-top:14px">${WEEKDAYS.map((nm, d) => { const w = cfg.weekly[d] || { open: false, from: "17:00", to: "21:00" };
        return `<div class="wk-row ${w.open ? "" : "off"}" data-d="${d}"><label class="wk-toggle"><input type="checkbox" ${w.open ? "checked" : ""} data-k="open"><span>${nm}</span></label>
          <div class="wk-times"><input type="time" value="${w.from || "17:00"}" data-k="from" ${w.open ? "" : "disabled"}><span>–</span><input type="time" value="${w.to || "21:00"}" data-k="to" ${w.open ? "" : "disabled"}></div></div>`; }).join("")}</div>
      <div class="apply-row"><span class="sub" style="margin:0">החלת שעה אחידה על כל הימים הפתוחים:</span>
        <div class="wk-times"><input type="time" id="mfrom" value="17:00"><span>–</span><input type="time" id="mto" value="21:00"></div>
        <button class="btn small ghost" id="apply-all">החל על כולם</button></div>
      <div id="prev" class="preview"></div></div>
    <div class="card"><h3>ימים חסומים וחופשות</h3><p class="sub" style="margin:4px 0 12px">בטווח התאריכים שתגדירו לא יוצגו ללקוחות שעות פנויות, גם אם היום פתוח בלוח השבועי.</p>
      <div id="block-list"></div>
      <form id="bf" style="margin-top:10px"><label>מתאריך<input name="from" type="date" required></label><label>עד תאריך (אופציונלי)<input name="to" type="date"></label><label>תיאור (אופציונלי)<input name="label" placeholder="לדוגמה: חופשה"></label><button type="submit" class="btn ghost">הוספת חסימה</button></form></div>`;
  const prev = document.getElementById("prev");
  function updatePreview() {
    const s = genSlots(cfg); const byDate = {}; s.forEach((x) => { (byDate[x.date] = byDate[x.date] || []).push(x.time); }); const days = Object.keys(byDate).sort().slice(0, 7);
    prev.innerHTML = `<div class="prev-head">נפתחו ${s.length} זמנים ל-${cfg.horizonDays || 14} הימים הקרובים</div><ul class="list" style="margin-top:10px">${days.length ? days.map((d) => { const ts = byDate[d].sort(); return `<li class="row"><span>${dayLabel(d)}</span><span class="when">${ts[0]}–${ts[ts.length - 1]} · ${ts.length} תורים</span></li>`; }).join("") : `<p class="sub">אין ימים פתוחים.</p>`}</ul>`;
  }
  updatePreview();
  document.getElementById("interval").addEventListener("change", async (e) => { cfg.interval = Number(e.target.value); await saveConfig(availIssue, cfg); updatePreview(); });
  sub.querySelectorAll(".wk-row").forEach((row) => { const d = Number(row.dataset.d); row.querySelectorAll("input").forEach((inp) => inp.addEventListener("change", async () => {
    const w = cfg.weekly[d] || { open: false, from: "17:00", to: "21:00" }; const k = inp.dataset.k; w[k] = k === "open" ? inp.checked : inp.value; cfg.weekly[d] = { ...w };
    if (k === "open") { row.classList.toggle("off", !inp.checked); row.querySelectorAll('input[data-k="from"],input[data-k="to"]').forEach((x) => (x.disabled = !inp.checked)); }
    await saveConfig(availIssue, cfg); updatePreview();
  })); });
  document.getElementById("apply-all").addEventListener("click", async () => {
    const f = document.getElementById("mfrom").value, t = document.getElementById("mto").value;
    for (let d = 0; d < 7; d++) { const w = cfg.weekly[d]; if (w && w.open) { w.from = f; w.to = t; cfg.weekly[d] = { ...w }; } }
    await saveConfig(availIssue, cfg); await openHours(sub);
  });
  const bl = document.getElementById("block-list");
  const drawB = () => {
    const s = [...(cfg.blocks || [])].sort((a, b) => a.date.localeCompare(b.date));
    bl.innerHTML = s.length ? s.map((b, i) => `<div class="blk-row" style="margin-bottom:8px"><span class="blk-dates">${dayLabel(b.date)}${b.to && b.to !== b.date ? ` – ${dayLabel(b.to)}` : ""}${b.label ? ` · ${escapeHtml(b.label)}` : ""}</span><button class="btn reject small" data-i="${i}">הסרה</button></div>`).join("") : `<p class="sub">אין ימים חסומים כרגע.</p>`;
    bl.querySelectorAll("button[data-i]").forEach((b) => b.addEventListener("click", async () => {
      const sorted = [...(cfg.blocks || [])].sort((a, b2) => a.date.localeCompare(b2.date));
      const target = sorted[Number(b.dataset.i)];
      cfg.blocks = cfg.blocks.filter((x) => x !== target);
      await saveConfig(availIssue, cfg); drawB(); updatePreview();
    }));
  };
  drawB();
  document.getElementById("bf").addEventListener("submit", async (e) => {
    e.preventDefault(); const fd2 = new FormData(e.target);
    const from = fd2.get("from"), to = fd2.get("to") || from, label = (fd2.get("label") || "").trim();
    if (to < from) { showError(new Error("תאריך הסיום חייב להיות אחרי תאריך ההתחלה")); return; }
    cfg.blocks = cfg.blocks || []; cfg.blocks.push({ date: from, to, label });
    await saveConfig(availIssue, cfg); e.target.reset(); drawB(); updatePreview();
  });
}

async function openStats(sub, issues) {
  const today = localDate(new Date());
  const days7 = [...Array(7)].map((_, i) => addDays(today, i - 6));
  const approved = issues.filter((i) => isAppt(i) && apptStatus(i) === "approved").map(apptBody);
  const revOn = (d) => approved.filter((x) => x.date === d).reduce((s, x) => s + (x.price || 0), 0);
  const bars = days7.map((d) => ({ d, v: revOn(d), cur: d === today }));
  const max = Math.max(1, ...bars.map((b) => b.v));
  const weekFrom = addDays(today, -6);
  const weekRevenue = approved.filter((x) => x.date >= weekFrom && x.date <= today).reduce((s, x) => s + (x.price || 0), 0);
  const weekCount = approved.filter((x) => x.date >= weekFrom && x.date <= today).length;
  const pendingCount = issues.filter((i) => isAppt(i) && apptStatus(i) === "pending").length;
  const newClients = issues.filter((i) => isUser(i) && new Date(i.created_at) >= new Date(Date.now() - 7 * 86400000)).length;
  sub.innerHTML = `<div class="card">
    <div class="sub" style="margin-bottom:2px">הכנסות מאושרות ב-7 הימים האחרונים</div>
    <div class="num" style="font-size:2.1rem">${money(weekRevenue)}</div>
    <div class="chart">${bars.map((b) => `<div class="bar ${b.cur ? "cur" : ""}"><i style="height:${Math.max(4, (b.v / max) * 100)}%"></i><span>${DSH[dow(b.d)]}</span></div>`).join("")}</div>
    <div class="metrics"><div class="metric"><b>${weekCount}</b><span>תורים השבוע</span></div><div class="metric"><b>${pendingCount}</b><span>ממתינים לאישור</span></div><div class="metric"><b>${newClients}</b><span>לקוחות חדשים השבוע</span></div><div class="metric"><b>${weekCount ? money(weekRevenue / weekCount) : "—"}</b><span>ממוצע לתור</span></div></div>
  </div>`;
}

/* ===================== מסכי כניסה (ללא טאב-בר) ===================== */
function authShell(inner) {
  document.body.classList.toggle("dark", !!window.__DARK);
  app.innerHTML = `<div class="auth">${window.IS_LOCAL_MODE ? `<div class="local-banner" style="margin-bottom:14px;border-radius:12px">מצב בדיקה מקומי — הנתונים נשמרים רק בדפדפן הזה</div>` : ""}<div class="brand"><div class="mk">${escapeHtml(initial(window.APP_CONFIG.BUSINESS_NAME.replace("המספרה של ", "")))}</div><div class="bn">${escapeHtml(window.APP_CONFIG.BUSINESS_NAME)}</div><div class="bt">תספורות בתיאום מראש</div></div>${inner}</div>`;
}
function renderRegister(deviceId) {
  authShell(`<div class="card"><h2>הרשמה</h2><p class="sub">רישום חד-פעמי. הספר יאשר אתכם ואז תוכלו לבחור תור.</p>
    <form id="reg-form"><label>שם מלא<input name="name" required placeholder="ישראל ישראלי"></label><label>טלפון<input name="phone" type="tel" required placeholder="05X-XXXXXXX"></label><button type="submit" class="btn">שליחת בקשת הרשמה</button></form></div>`);
  document.getElementById("reg-form").addEventListener("submit", async (e) => {
    e.preventDefault(); const fd = new FormData(e.target);
    try { await GH.createIssue({ title: `user:${deviceId}`, body: JSON.stringify({ name: fd.get("name").trim(), phone: fd.get("phone").trim(), deviceId }, null, 2), labels: [LABELS.userPending] }); boot(); } catch (err) { showError(err); }
  });
}
function renderPending() {
  authShell(`<div class="card center"><h2>הבקשה נשלחה</h2><p class="sub" style="margin-top:8px">ממתינים לאישור הספר. אפשר לחזור ולבדוק בהמשך.</p><button class="btn ghost" id="r">רענון</button></div>`);
  document.getElementById("r").onclick = boot;
}
function renderRejected() {
  authShell(`<div class="card center"><h2>הבקשה לא אושרה</h2><p class="sub" style="margin-top:8px">אפשר לפנות לספר ישירות לבירור.</p></div>`);
}
function renderAdminLogin() {
  authShell(`<div class="card center"><h2>כניסת ספר</h2><p class="sub" style="margin-top:8px">אזור ניהול.</p>
    <form id="pin-form"><label>קוד כניסה<input name="pin" type="password" inputmode="numeric" required autocomplete="off"></label>
    <label style="display:flex;align-items:center;gap:8px;margin-top:10px;font-weight:400"><input type="checkbox" name="remember" checked style="width:auto"> לזכור את המכשיר הזה</label>
    <button type="submit" class="btn">כניסה</button></form>
    ${window.ADMIN_ENTRY ? "" : `<button class="link" id="back" style="margin-top:10px">חזרה</button>`}</div>`);
  const back = document.getElementById("back"); if (back) back.onclick = boot;
  document.getElementById("pin-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const pin = fd.get("pin") || "";
    const hash = await sha256Hex(pin);
    if (hash === window.APP_CONFIG.ADMIN_PIN_HASH) {
      sessionStorage.setItem("is_admin", "1");
      if (fd.get("remember")) localStorage.setItem("barber_admin_trusted", "1");
      appState = { mode: "admin", tab: "home", cal: { view: "day", date: null }, clientSub: null };
      renderShell();
    } else {
      showError(new Error("קוד שגוי"));
    }
  });
}

/* ===================== בוט ===================== */
async function boot() {
  try {
    await ensureLabels();
    if (sessionStorage.getItem("is_admin") !== "1" && isTrustedAdminDevice() && sessionStorage.getItem("admin_logged_out") !== "1") {
      sessionStorage.setItem("is_admin", "1");
    }
    if (sessionStorage.getItem("is_admin") === "1") { appState = { mode: "admin", tab: ADMIN_TABS.some((t) => t.id === appState.tab) ? appState.tab : "home", cal: appState.cal || { view: "day", date: null }, clientSub: appState.clientSub || null }; return renderShell(); }
    if (window.ADMIN_ENTRY) return renderAdminLogin();
    const id = getDeviceId(); const ui = await findMyUserIssue(id); const st = userStatus(ui);
    if (st === "none") return renderRegister(id);
    if (st === "pending") return renderPending();
    if (st === "rejected") return renderRejected();
    window.__CLIENT = safeJSON(ui.body, {}); window.__CLIENT_ID = id;
    appState = { mode: "client", tab: CLIENT_TABS.some((t) => t.id === appState.tab) ? appState.tab : "home", cal: { view: "day", date: null }, clientSub: null };
    return renderShell();
  } catch (err) { app.innerHTML = ""; showError(err); }
}

window.__DARK = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
if (window.matchMedia) window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
  window.__DARK = e.matches; document.body.classList.toggle("dark", !!window.__DARK);
  const tt = document.getElementById("theme-toggle"); if (tt) tt.innerHTML = window.__DARK ? ICON.sun : ICON.moon;
});

document.addEventListener("DOMContentLoaded", boot);
