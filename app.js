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
  moon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A8.5 8.5 0 1 1 11.2 3 6.6 6.6 0 0 0 21 12.8Z"/></svg>`,
  sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19"/></svg>`,
  trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M6 7l1 13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-13"/></svg>`,
};

/* ===================== קבועים ===================== */
const LABELS = {
  userPending: "user-pending", userApproved: "user-approved", userRejected: "user-rejected",
  apptPending: "appt-pending", apptApproved: "appt-approved", apptRejected: "appt-rejected",
  config: "config",
};
const CONFIG_TITLES = { services: "config:services", availability: "config:availability" };
const WEEKDAYS = ["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי", "שבת"];
const STAT_HE = { pending: "ממתין", approved: "מאושר", rejected: "נדחה" };
const DEFAULT_AVAIL = {
  interval: 30, horizonDays: 14, extra: [],
  weekly: {
    0: { open: true, from: "17:00", to: "21:00" }, 1: { open: true, from: "17:00", to: "21:00" },
    2: { open: true, from: "17:00", to: "21:00" }, 3: { open: true, from: "17:00", to: "21:00" },
    4: { open: false, from: "17:00", to: "21:00" }, 5: { open: true, from: "17:00", to: "21:00" },
    6: { open: true, from: "17:00", to: "21:00" },
  },
};
const ADMIN_TABS = [
  { id: "home", label: "בית", icon: ICON.home, title: "בית" },
  { id: "appointments", label: "תורים", icon: ICON.calendar, title: "תורים" },
  { id: "clients", label: "לקוחות", icon: ICON.users, title: "לקוחות" },
  { id: "hours", label: "זמנים", icon: ICON.clock, title: "שעות פתיחה" },
  { id: "more", label: "עוד", icon: ICON.more, title: "עוד" },
];
const CLIENT_TABS = [
  { id: "book", label: "קביעת תור", icon: ICON.calPlus, title: "קביעת תור" },
  { id: "mine", label: "התורים שלי", icon: ICON.list, title: "התורים שלי" },
];

const app = document.getElementById("app");
let appState = { mode: "client", tab: null };

/* ===================== עזר ===================== */
function getDeviceId() {
  let id = localStorage.getItem("barber_device_id");
  if (!id) {
    id = "dev_" + Math.random().toString(36).slice(2) + Date.now().toString(36);
    localStorage.setItem("barber_device_id", id);
  }
  return id;
}
function safeJSON(s, f) { try { return JSON.parse(s); } catch (e) { return f; } }
function escapeHtml(s) { const d = document.createElement("div"); d.textContent = s ?? ""; return d.innerHTML; }
function initial(n) { return (n || "?").trim().charAt(0); }
function localDate(d) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; }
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
  const t = localDate(new Date()), tm = localDate(new Date(Date.now() + 86400000));
  if (dateStr === t) return "היום"; if (dateStr === tm) return "מחר";
  const p = dayParts(dateStr); return `${p.dow}׳ ${p.dnum} ${p.mon}`;
}
function greeting() { const h = new Date().getHours(); return h < 12 ? "בוקר טוב" : h < 17 ? "צהריים טובים" : h < 21 ? "ערב טוב" : "לילה טוב"; }
function showError(err) {
  console.error(err);
  const s = document.getElementById("screen") || app;
  const d = document.createElement("div"); d.className = "error-box"; d.textContent = (err && err.message) || "אירעה שגיאה";
  s.prepend(d);
}
function genTimes(from, to, interval) {
  const [fh, fm] = from.split(":").map(Number), [th, tm] = to.split(":").map(Number);
  const out = []; for (let m = fh * 60 + fm, end = th * 60 + tm; m < end; m += interval) out.push(String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0"));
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
  (cfg.extra || []).forEach((e) => { if (!out.some((s) => s.date === e.date && s.time === e.time)) out.push(e); });
  return out.filter((s) => new Date(s.date + "T" + s.time + ":00") > now);
}

/* ===================== קונפיג ===================== */
async function getConfigIssue(t) { return (await GH.listIssues({ labels: LABELS.config })).find((i) => i.title === t) || null; }
async function getOrCreateConfig(t, def) {
  let i = await getConfigIssue(t);
  if (!i) i = await GH.createIssue({ title: t, body: JSON.stringify(def, null, 2), labels: [LABELS.config] });
  return i;
}
async function getServices() { const i = await getOrCreateConfig(CONFIG_TITLES.services, []); return { issue: i, services: safeJSON(i.body, []) }; }
async function getAvailability() { const i = await getOrCreateConfig(CONFIG_TITLES.availability, DEFAULT_AVAIL); return { issue: i, cfg: safeJSON(i.body, DEFAULT_AVAIL) }; }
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
      <div class="appbar-side"><button class="ic" id="theme-toggle" title="מצב כהה/בהיר">${window.__DARK ? ICON.sun : ICON.moon}</button><span class="ic">${ICON.bell}</span></div>
    </div></header>
    ${window.IS_LOCAL_MODE ? `<div class="local-banner">מצב בדיקה מקומי — הנתונים נשמרים רק בדפדפן הזה</div>` : ""}
    <main class="screen" id="screen"><div class="empty">טוען...</div></main>
    <nav class="tabbar"><div class="tabbar-in">${tabs.map((t) => `<button class="tab ${t.id === cur.id ? "active" : ""}" data-tab="${t.id}"><span class="tab-ic">${t.icon}</span><span>${t.label}</span></button>`).join("")}</div></nav>`;
  app.querySelectorAll(".tab").forEach((b) => (b.onclick = () => { appState.tab = b.dataset.tab; renderShell(); }));
  document.body.classList.toggle("dark", !!window.__DARK);
  const tt = document.getElementById("theme-toggle");
  if (tt) tt.onclick = () => { window.__DARK = !window.__DARK; document.body.classList.toggle("dark", !!window.__DARK); tt.innerHTML = window.__DARK ? ICON.sun : ICON.moon; };
  const screen = document.getElementById("screen");
  try {
    if (appState.mode === "admin") await renderAdminScreen(cur.id, screen);
    else await renderClientScreen(cur.id, screen);
  } catch (err) { screen.innerHTML = ""; showError(err); }
}

/* ===================== מסכי לקוח ===================== */
async function renderClientScreen(tab, screen) {
  const deviceId = window.__CLIENT_ID, user = window.__CLIENT || {};
  const [{ services }, { cfg }, issues] = await Promise.all([getServices(), getAvailability(), GH.listIssues({})]);
  if (tab === "mine") {
    const mine = issues.filter((i) => i.title.startsWith(`appt:${deviceId}:`)).sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    screen.innerHTML = `<div class="idbar"><div class="id"><div class="avatar">${escapeHtml(initial(user.name))}</div><div><div class="id-name">${escapeHtml(user.name)}</div><div class="id-role">לקוח מאושר</div></div></div></div>
      ${mine.length === 0 ? `<div class="empty">אין עדיין בקשות תורים.<br>עברו ל"קביעת תור" כדי להזמין.</div>` : `<ul class="list">${mine.map(renderMyAppt).join("")}</ul>`}
      <div style="text-align:center;margin-top:18px"><button class="link" id="admin-link-client">כניסת ספר</button></div>`;
    document.getElementById("admin-link-client").onclick = renderAdminLogin;
    return;
  }
  const slots = genSlots(cfg);
  const taken = new Set(issues.filter((i) => i.title.startsWith("appt:") && apptStatus(i) !== "rejected").map((i) => { const d = safeJSON(i.body, {}); return `${d.date}|${d.approvedTime || d.time}`; }));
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
function renderMyAppt(issue) {
  const d = safeJSON(issue.body, {}), st = apptStatus(issue), t = d.approvedTime || d.time, ch = d.approvedTime && d.approvedTime !== d.time;
  return `<li class="row"><div><strong>${escapeHtml(d.service || "")}</strong><div class="when">${dayLabel(d.date)} · ${t}${ch ? ` · ביקשתם ${d.time}, עודכן` : ""}</div></div><span class="badge ${st}">${STAT_HE[st]}</span></li>`;
}

/* ===================== מסכי ניהול ===================== */
async function renderAdminScreen(tab, screen) {
  const issues = await GH.listIssues({});
  if (tab === "home") return renderAdminHome(screen, issues);
  if (tab === "appointments") return renderAdminAppts(screen, issues);
  if (tab === "clients") return renderAdminClients(screen, issues);
  if (tab === "hours") return renderAdminHours(screen);
  if (tab === "more") return renderAdminMore(screen, issues);
}

function renderAdminHome(screen, issues) {
  const todayStr = localDate(new Date());
  const pendingAppts = issues.filter((i) => i.title.startsWith("appt:") && apptStatus(i) === "pending");
  const pendingUsers = issues.filter((i) => i.title.startsWith("user:") && userStatus(i) === "pending");
  const approved = issues.filter((i) => i.title.startsWith("appt:") && apptStatus(i) === "approved").map((i) => ({ i, d: safeJSON(i.body, {}) }));
  const todays = approved.filter((x) => x.d.date === todayStr).sort((a, b) => (a.d.approvedTime || a.d.time).localeCompare(b.d.approvedTime || b.d.time));
  const upcoming = approved.map((x) => ({ ...x, dt: new Date(x.d.date + "T" + (x.d.approvedTime || x.d.time) + ":00") })).filter((x) => x.dt > new Date()).sort((a, b) => a.dt - b.dt);
  const next = upcoming[0];
  const todayLong = new Date().toLocaleDateString("he-IL", { weekday: "long", day: "numeric", month: "long" });
  screen.innerHTML = `
    <div style="margin:2px 2px 2px"><div class="hello">${greeting()}, ${escapeHtml(window.APP_CONFIG.BARBER_NAME)} 👋</div><div class="hello-date">${todayLong}</div></div>
    <div class="tiles">
      <button class="tile" data-go="appointments"><div class="tnum">${todays.length}</div><div class="tlbl">תורים היום</div></button>
      <button class="tile ${pendingAppts.length ? "alert" : ""}" data-go="appointments"><div class="tnum">${pendingAppts.length}</div><div class="tlbl">בקשות ממתינות</div></button>
      <button class="tile ${pendingUsers.length ? "alert" : ""}" data-go="clients"><div class="tnum">${pendingUsers.length}</div><div class="tlbl">נרשמים חדשים</div></button>
    </div>
    ${next ? `<div class="card next"><div class="k">התור הבא</div><div class="big">${escapeHtml(next.d.name)}</div><div class="meta">${escapeHtml(next.d.service || "")} · ${dayLabel(next.d.date)} בשעה ${next.d.approvedTime || next.d.time}</div></div>` : ""}
    <div class="sec-title">התורים של היום</div>
    ${todays.length ? `<ul class="list">${todays.map((x) => `<li class="row"><div><strong>${x.d.approvedTime || x.d.time}</strong> · ${escapeHtml(x.d.name)}<div class="when">${escapeHtml(x.d.service || "")}</div></div><span class="badge approved">מאושר</span></li>`).join("")}</ul>` : `<div class="card"><p class="sub" style="margin:0">אין תורים מאושרים להיום.</p></div>`}
    ${pendingAppts.length ? `<div class="sec-title" style="margin-top:18px">ממתינים לאישורך</div><ul class="list">${pendingAppts.slice(0, 3).map((i) => { const d = safeJSON(i.body, {}); return `<li class="row"><div><strong>${escapeHtml(d.name)}</strong><div class="when">${escapeHtml(d.service || "")} · ${dayLabel(d.date)} ${d.time}</div></div><button class="btn small" data-go="appointments">טיפול</button></li>`; }).join("")}</ul>` : ""}`;
  screen.querySelectorAll("[data-go]").forEach((b) => (b.onclick = () => { appState.tab = b.dataset.go; renderShell(); }));
}

function renderAdminAppts(screen, issues) {
  const pendingAppts = issues.filter((i) => i.title.startsWith("appt:") && apptStatus(i) === "pending");
  const ck = (d) => `${d.date}|${d.time}`; const counts = {};
  pendingAppts.forEach((i) => { const d = safeJSON(i.body, {}); counts[ck(d)] = (counts[ck(d)] || 0) + 1; });
  const upcoming = issues.filter((i) => i.title.startsWith("appt:") && apptStatus(i) === "approved").map((i) => safeJSON(i.body, {})).map((d) => ({ d, dt: new Date(d.date + "T" + (d.approvedTime || d.time) + ":00") })).filter((x) => x.dt > new Date()).sort((a, b) => a.dt - b.dt);
  screen.innerHTML = `
    <div class="sec-title">בקשות ממתינות ${pendingAppts.length ? `(${pendingAppts.length})` : ""}</div>
    ${pendingAppts.length === 0 ? `<div class="card"><p class="sub" style="margin:0">אין בקשות תורים ממתינות.</p></div>` :
      pendingAppts.map((issue) => { const d = safeJSON(issue.body, {}); const con = counts[ck(d)] > 1;
      return `<div class="card appt"><div class="appt-top"><span class="appt-name">${escapeHtml(d.name)}</span>${con ? `<span class="conflict">התנגשות</span>` : ""}</div>
        <div class="muted">${escapeHtml(d.phone)} · ${escapeHtml(d.service || "")}${d.minutes ? ` · ${d.minutes} דק׳` : ""} · ₪${d.price ?? ""}</div>
        <div class="req">מבוקש: ${dayLabel(d.date)} · ${d.time}</div>
        <form class="inline-form" data-number="${issue.number}"><label>שעה לאישור<input type="time" name="finalTime" value="${d.time}" /></label>
        <div class="btn-row"><button type="submit" class="btn approve">אישור</button><button type="button" class="btn reject" data-number="${issue.number}">דחייה</button></div></form></div>`; }).join("")}
    <div class="sec-title" style="margin-top:18px">תורים מאושרים קרובים</div>
    ${upcoming.length ? `<ul class="list">${upcoming.map((x) => `<li class="row"><div><strong>${dayLabel(x.d.date)} · ${x.d.approvedTime || x.d.time}</strong><div class="when">${escapeHtml(x.d.name)} · ${escapeHtml(x.d.service || "")}</div></div><span class="badge approved">מאושר</span></li>`).join("")}</ul>` : `<div class="card"><p class="sub" style="margin:0">אין עדיין תורים מאושרים קרובים.</p></div>`}`;
  screen.querySelectorAll("form.inline-form").forEach((form) => form.addEventListener("submit", async (e) => {
    e.preventDefault(); const n = Number(form.dataset.number); const d = safeJSON(pendingAppts.find((i) => i.number === n).body, {}); d.approvedTime = new FormData(form).get("finalTime");
    try { await GH.updateIssue(n, { body: JSON.stringify(d, null, 2), labels: [LABELS.apptApproved] }); renderShell(); } catch (err) { showError(err); }
  }));
  screen.querySelectorAll(".reject").forEach((btn) => btn.addEventListener("click", async () => {
    try { await GH.updateIssue(Number(btn.dataset.number), { labels: [LABELS.apptRejected] }); renderShell(); } catch (err) { showError(err); }
  }));
}

function renderAdminClients(screen, issues) {
  const users = issues.filter((i) => i.title.startsWith("user:")).sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  const pendingUsers = users.filter((u) => userStatus(u) === "pending"); const approved = users.filter((u) => userStatus(u) === "approved").length;
  screen.innerHTML = `
    <div class="tiles">
      <div class="tile"><div class="tnum">${users.length}</div><div class="tlbl">סה״כ נרשמו</div></div>
      <div class="tile"><div class="tnum">${approved}</div><div class="tlbl">מאושרים</div></div>
      <div class="tile ${pendingUsers.length ? "alert" : ""}"><div class="tnum">${pendingUsers.length}</div><div class="tlbl">ממתינים</div></div>
    </div>
    <div class="sec-title">כל הנרשמים</div>
    <ul class="list">${users.map((u) => { const d = safeJSON(u.body, {}); const st = userStatus(u);
      return `<li class="row"><div class="id"><div class="avatar sm">${escapeHtml(initial(d.name))}</div><div><div class="id-name" style="font-size:.98rem">${escapeHtml(d.name)}</div><div class="when">${escapeHtml(d.phone)} · נרשם ${fmtDateTime(u.created_at)} (${relTime(u.created_at)})</div></div></div>
        ${st === "pending" ? `<div class="btn-row" style="flex:0 0 auto"><button class="btn approve small" data-action="approve" data-number="${u.number}">אישור</button><button class="btn reject small" data-action="reject" data-number="${u.number}">דחייה</button></div>` : `<span class="badge ${st}">${STAT_HE[st]}</span>`}</li>`; }).join("")}</ul>`;
  screen.querySelectorAll("button[data-action]").forEach((btn) => btn.addEventListener("click", async () => {
    const label = btn.dataset.action === "approve" ? LABELS.userApproved : LABELS.userRejected;
    try { await GH.updateIssue(Number(btn.dataset.number), { labels: [label] }); renderShell(); } catch (err) { showError(err); }
  }));
}

async function renderAdminHours(screen) {
  const { issue: availIssue, cfg } = await getAvailability(); cfg.weekly = cfg.weekly || {}; cfg.extra = cfg.extra || [];
  screen.innerHTML = `
    <div class="card"><h2>שעות פעילות שבועיות</h2>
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
    <div class="card"><h3>זמן חד-פעמי (חריג)</h3><p class="sub" style="margin:4px 0 12px">פתיחת שעה בודדת מעבר ללוח הקבוע.</p>
      <div id="extra-list"></div>
      <form id="xf" style="margin-top:10px"><label>תאריך<input name="date" type="date" required></label><label>שעה<input name="time" type="time" required></label><button type="submit" class="btn">הוספה</button></form></div>`;
  const prev = document.getElementById("prev");
  function updatePreview() {
    const s = genSlots(cfg); const byDate = {}; s.forEach((x) => { (byDate[x.date] = byDate[x.date] || []).push(x.time); }); const days = Object.keys(byDate).sort().slice(0, 7);
    prev.innerHTML = `<div class="prev-head">נפתחו ${s.length} זמנים ל-${cfg.horizonDays || 14} הימים הקרובים</div><ul class="list" style="margin-top:10px">${days.length ? days.map((d) => { const ts = byDate[d].sort(); return `<li class="row"><span>${dayLabel(d)}</span><span class="when">${ts[0]}–${ts[ts.length - 1]} · ${ts.length} תורים</span></li>`; }).join("") : `<p class="sub">אין ימים פתוחים.</p>`}</ul>`;
  }
  updatePreview();
  document.getElementById("interval").addEventListener("change", async (e) => { cfg.interval = Number(e.target.value); await saveConfig(availIssue, cfg); updatePreview(); });
  screen.querySelectorAll(".wk-row").forEach((row) => { const d = Number(row.dataset.d); row.querySelectorAll("input").forEach((inp) => inp.addEventListener("change", async () => {
    const w = cfg.weekly[d] || { open: false, from: "17:00", to: "21:00" }; const k = inp.dataset.k; w[k] = k === "open" ? inp.checked : inp.value; cfg.weekly[d] = { ...w };
    if (k === "open") { row.classList.toggle("off", !inp.checked); row.querySelectorAll('input[data-k="from"],input[data-k="to"]').forEach((x) => (x.disabled = !inp.checked)); }
    await saveConfig(availIssue, cfg); updatePreview();
  })); });
  document.getElementById("apply-all").addEventListener("click", async () => {
    const f = document.getElementById("mfrom").value, t = document.getElementById("mto").value;
    for (let d = 0; d < 7; d++) { const w = cfg.weekly[d]; if (w && w.open) { w.from = f; w.to = t; cfg.weekly[d] = { ...w }; } }
    await saveConfig(availIssue, cfg); renderShell();
  });
  const xl = document.getElementById("extra-list");
  const drawX = () => {
    const s = [...(cfg.extra || [])].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
    xl.innerHTML = s.length ? `<ul class="list">${s.map((x) => `<li class="row"><span>${dayLabel(x.date)} · ${x.time}</span><button class="btn reject small" data-d="${x.date}" data-t="${x.time}">הסרה</button></li>`).join("")}</ul>` : `<p class="sub">אין זמנים חד-פעמיים.</p>`;
    xl.querySelectorAll("button[data-d]").forEach((b) => b.addEventListener("click", async () => { cfg.extra = cfg.extra.filter((x) => !(x.date === b.dataset.d && x.time === b.dataset.t)); await saveConfig(availIssue, cfg); drawX(); updatePreview(); }));
  };
  drawX();
  document.getElementById("xf").addEventListener("submit", async (e) => {
    e.preventDefault(); const fd = new FormData(e.target); const date = fd.get("date"), time = fd.get("time");
    cfg.extra = cfg.extra || []; if (!cfg.extra.some((x) => x.date === date && x.time === time)) cfg.extra.push({ date, time });
    await saveConfig(availIssue, cfg); e.target.reset(); drawX(); updatePreview();
  });
}

async function renderAdminMore(screen, issues) {
  screen.innerHTML = `
    <div class="card" style="padding:6px 16px"><div class="menu">
      <button class="menu-item" data-sub="services"><span class="mic">${ICON.scissors}</span><span>שירותים ומחירים</span><span class="chev">${ICON.chev}</span></button>
      <button class="menu-item" data-sub="history"><span class="mic">${ICON.history}</span><span>היסטוריית תורים</span><span class="chev">${ICON.chev}</span></button>
      ${window.IS_LOCAL_MODE ? `<button class="menu-item" id="reset-local"><span class="mic">${ICON.trash}</span><span>איפוס נתוני בדיקה מקומיים</span><span class="chev">${ICON.chev}</span></button>` : ""}
      <button class="menu-item" id="logout"><span class="mic">${ICON.logout}</span><span>יציאה מניהול</span><span class="chev">${ICON.chev}</span></button>
    </div></div>
    <div id="sub"></div>`;
  const sub = document.getElementById("sub");
  document.getElementById("logout").onclick = () => { window.__IS_ADMIN = false; sessionStorage.removeItem("is_admin"); boot(); };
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
      document.getElementById("asf").addEventListener("submit", async (e) => { e.preventDefault(); const fd = new FormData(e.target);
        services.push({ name: fd.get("name").trim(), price: Number(fd.get("price")), minutes: Number(fd.get("minutes")) || null });
        try { await saveConfig(servicesIssue, services); e.target.reset(); draw(); } catch (err) { showError(err); } });
    } else if (which === "history") {
      const hist = (await GH.listIssues({})).filter((i) => i.title.startsWith("appt:") && apptStatus(i) !== "pending").sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at)).slice(0, 40);
      sub.innerHTML = `<div class="sec-title">היסטוריית תורים</div>${hist.length ? `<ul class="list">${hist.map((issue) => { const d = safeJSON(issue.body, {}); const st = apptStatus(issue); return `<li class="row"><div><strong>${escapeHtml(d.name)}</strong><div class="when">${escapeHtml(d.service || "")} · ${dayLabel(d.date)} · ${d.approvedTime || d.time}</div></div><span class="badge ${st}">${STAT_HE[st]}</span></li>`; }).join("")}</ul>` : `<div class="card"><p class="sub" style="margin:0">אין עדיין היסטוריה.</p></div>`}`;
    }
    sub.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}

/* ===================== מסכי כניסה (ללא טאב-בר) ===================== */
function authShell(inner) {
  document.body.classList.toggle("dark", !!window.__DARK);
  app.innerHTML = `<div class="auth">${window.IS_LOCAL_MODE ? `<div class="local-banner" style="margin-bottom:14px">מצב בדיקה מקומי — הנתונים נשמרים רק בדפדפן הזה</div>` : ""}<div class="brand"><div class="mk">${escapeHtml(initial(window.APP_CONFIG.BUSINESS_NAME.replace("המספרה של ", "")))}</div><div class="bn">${escapeHtml(window.APP_CONFIG.BUSINESS_NAME)}</div><div class="bt">תספורות בתיאום מראש</div></div>${inner}</div>`;
}
function renderRegister(deviceId) {
  authShell(`<div class="card"><h2>הרשמה</h2><p class="sub">רישום חד-פעמי. הספר יאשר אתכם ואז תוכלו לבחור תור.</p>
    <form id="reg-form"><label>שם מלא<input name="name" required placeholder="ישראל ישראלי"></label><label>טלפון<input name="phone" type="tel" required placeholder="05X-XXXXXXX"></label><button type="submit" class="btn">שליחת בקשת הרשמה</button></form></div>
    <div style="text-align:center"><button class="link" id="admin-link">כניסת ספר</button></div>`);
  document.getElementById("reg-form").addEventListener("submit", async (e) => {
    e.preventDefault(); const fd = new FormData(e.target);
    try { await GH.createIssue({ title: `user:${deviceId}`, body: JSON.stringify({ name: fd.get("name").trim(), phone: fd.get("phone").trim(), deviceId }, null, 2), labels: [LABELS.userPending] }); boot(); } catch (err) { showError(err); }
  });
  document.getElementById("admin-link").onclick = renderAdminLogin;
}
function renderPending() {
  authShell(`<div class="card center"><h2>הבקשה נשלחה</h2><p class="sub" style="margin-top:8px">ממתינים לאישור הספר. אפשר לחזור ולבדוק בהמשך.</p><button class="btn ghost" id="r">רענון</button></div>
    <div style="text-align:center"><button class="link" id="admin-link">כניסת ספר</button></div>`);
  document.getElementById("r").onclick = boot;
  document.getElementById("admin-link").onclick = renderAdminLogin;
}
function renderRejected() {
  authShell(`<div class="card center"><h2>הבקשה לא אושרה</h2><p class="sub" style="margin-top:8px">אפשר לפנות לספר ישירות לבירור.</p></div>
    <div style="text-align:center"><button class="link" id="admin-link">כניסת ספר</button></div>`);
  document.getElementById("admin-link").onclick = renderAdminLogin;
}
function renderAdminLogin() {
  authShell(`<div class="card center"><h2>כניסת ספר</h2><p class="sub" style="margin-top:8px">אזור ניהול.</p>
    <form id="pin-form"><label>קוד כניסה<input name="pin" type="password" inputmode="numeric" required></label><button type="submit" class="btn">כניסה</button></form>
    <button class="link" id="back" style="margin-top:10px">חזרה</button></div>`);
  document.getElementById("back").onclick = boot;
  document.getElementById("pin-form").addEventListener("submit", (e) => {
    e.preventDefault();
    if (new FormData(e.target).get("pin") === window.APP_CONFIG.ADMIN_PIN) { sessionStorage.setItem("is_admin", "1"); appState = { mode: "admin", tab: "home" }; renderShell(); }
    else showError(new Error("קוד שגוי"));
  });
}

/* ===================== בוט ===================== */
async function boot() {
  try {
    await ensureLabels();
    if (sessionStorage.getItem("is_admin") === "1") { appState = { mode: "admin", tab: ADMIN_TABS.some((t) => t.id === appState.tab) ? appState.tab : "home" }; return renderShell(); }
    const id = getDeviceId(); const ui = await findMyUserIssue(id); const st = userStatus(ui);
    if (st === "none") return renderRegister(id);
    if (st === "pending") return renderPending();
    if (st === "rejected") return renderRejected();
    window.__CLIENT = safeJSON(ui.body, {}); window.__CLIENT_ID = id;
    appState = { mode: "client", tab: CLIENT_TABS.some((t) => t.id === appState.tab) ? appState.tab : "book" };
    return renderShell();
  } catch (err) { app.innerHTML = ""; showError(err); }
}

window.__DARK = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
if (window.matchMedia) window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
  window.__DARK = e.matches; document.body.classList.toggle("dark", !!window.__DARK);
  const tt = document.getElementById("theme-toggle"); if (tt) tt.innerHTML = window.__DARK ? ICON.sun : ICON.moon;
});

document.addEventListener("DOMContentLoaded", boot);
