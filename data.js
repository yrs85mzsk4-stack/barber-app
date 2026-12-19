// ===================== שכבת אחסון נתונים =====================
// שתי מימושים לאותו ממשק (listIssues/createIssue/updateIssue/ensureLabel):
//  - local  : שומר ב-localStorage של הדפדפן. למצב בדיקה, לפני שיש גיטהאב.
//  - github : שומר כ-Issues בריפו אמיתי בגיטהאב. למצב חי.
// שאר האפליקציה (app.js) לא יודעת באיזה מהם משתמשים — היא תמיד קוראת ל-window.GH.

window.IS_LOCAL_MODE = (window.APP_CONFIG.DATA_MODE || "local") !== "github";

const LocalBackend = (() => {
  const KEY = "barber_app_local_db_v1";
  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return { seq: 1, issues: [] };
  }
  function save(db) {
    localStorage.setItem(KEY, JSON.stringify(db));
  }
  async function listIssues({ labels = "" } = {}) {
    const db = load();
    let out = db.issues;
    if (labels) out = out.filter((i) => i.labels.some((l) => l.name === labels));
    return out.map((i) => ({ ...i, labels: i.labels.map((l) => ({ ...l })) }));
  }
  async function createIssue({ title, body, labels = [] }) {
    const db = load();
    const issue = {
      number: db.seq++,
      title,
      body,
      labels: labels.map((n) => ({ name: n })),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    db.issues.push(issue);
    save(db);
    return issue;
  }
  async function updateIssue(number, { body, labels, state } = {}) {
    const db = load();
    const issue = db.issues.find((i) => i.number === number);
    if (!issue) throw new Error("לא נמצא");
    if (body !== undefined) issue.body = body;
    if (labels !== undefined) issue.labels = labels.map((n) => ({ name: n }));
    issue.updated_at = new Date().toISOString();
    save(db);
    return issue;
  }
  async function ensureLabel() {}
  function resetAll() {
    localStorage.removeItem(KEY);
  }
  return { listIssues, createIssue, updateIssue, ensureLabel, resetAll };
})();

const GitHubBackend = (() => {
  const base = "https://api.github.com";
  function headers() {
    return {
      Authorization: `token ${atob(window.APP_CONFIG.GITHUB_TOKEN_B64)}`,
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json",
    };
  }
  function repoPath() {
    const { GITHUB_OWNER, GITHUB_DATA_REPO } = window.APP_CONFIG;
    return `${base}/repos/${GITHUB_OWNER}/${GITHUB_DATA_REPO}`;
  }
  async function handle(res) {
    if (!res.ok) {
      let msg = `שגיאת GitHub API (${res.status})`;
      try {
        const data = await res.json();
        if (data && data.message) msg += `: ${data.message}`;
      } catch (e) {}
      if (res.status === 401) msg += " — ייתכן שהטוקן שגוי או פג תוקף.";
      if (res.status === 404) msg += " — ייתכן ששם המשתמש/ריפו לא נכונים.";
      if (res.status === 403) msg += " — ייתכן שחרגתם ממכסת הבקשות של גיטהאב (נסו שוב בעוד דקה).";
      throw new Error(msg);
    }
    return res.json();
  }
  async function listIssues({ state = "all", labels = "" } = {}) {
    const params = new URLSearchParams({ state, per_page: "100" });
    if (labels) params.set("labels", labels);
    const res = await fetch(`${repoPath()}/issues?${params}`, { headers: headers() });
    const issues = await handle(res);
    return issues.filter((i) => !i.pull_request);
  }
  async function createIssue({ title, body, labels = [] }) {
    const res = await fetch(`${repoPath()}/issues`, {
      method: "POST",
      headers: headers(),
      body: JSON.stringify({ title, body, labels }),
    });
    return handle(res);
  }
  async function updateIssue(number, { body, labels, state } = {}) {
    const payload = {};
    if (body !== undefined) payload.body = body;
    if (labels !== undefined) payload.labels = labels;
    if (state !== undefined) payload.state = state;
    const res = await fetch(`${repoPath()}/issues/${number}`, {
      method: "PATCH",
      headers: headers(),
      body: JSON.stringify(payload),
    });
    return handle(res);
  }
  async function ensureLabel(name, color) {
    const res = await fetch(`${repoPath()}/labels/${encodeURIComponent(name)}`, { headers: headers() });
    if (res.status === 404) {
      await fetch(`${repoPath()}/labels`, {
        method: "POST",
        headers: headers(),
        body: JSON.stringify({ name, color }),
      });
    }
  }
  return { listIssues, createIssue, updateIssue, ensureLabel };
})();

window.GH = window.IS_LOCAL_MODE ? LocalBackend : GitHubBackend;
