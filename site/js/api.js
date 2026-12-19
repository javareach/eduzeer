// Eduzeer: sign-in and the submissions database (Netlify functions under /api).
// The session is an HttpOnly cookie set by the server: this script never sees
// the token. Without sign-in, or when the page is opened as a plain file, the
// site keeps working in demo mode with the work stored only in this browser.
"use strict";

const API = { user: null, available: /^https?:$/.test(location.protocol) };
const USER_KEY = "eduzeer.user"; // name and role only, to draw the header quickly

function rememberUser() {
  try { if (API.user) localStorage.setItem(USER_KEY, JSON.stringify(API.user)); else localStorage.removeItem(USER_KEY); }
  catch (e) { /* storage blocked: fine */ }
}

async function api(path, { method = "GET", body } = {}) {
  const r = await fetch("/api/" + path, { method, credentials: "same-origin",
    headers: { "content-type": "application/json" }, body: body === undefined ? undefined : JSON.stringify(body) });
  const d = await r.json().catch(() => ({}));
  if (r.status === 401 && API.user && path !== "login" && path !== "password") { API.user = null; rememberUser(); afterAuthChange(); }
  if (!r.ok) { const e = new Error(d.error || "Server javob bermadi"); e.status = r.status; throw e; }
  return d;
}

async function signIn(username, password) {
  const d = await api("login", { method: "POST", body: { username, password } });
  API.user = d.user; rememberUser();
  await afterAuthChange();
}
async function signOut() {
  try { await api("logout", { method: "POST" }); } catch (e) { /* cookie expires anyway */ }
  API.user = null; rememberUser();
  S.subs = JSON.parse(JSON.stringify(SEED_SUBS));
  afterAuthChange();
}
const signedIn = role => !!API.user && (!role || API.user.role === role);

// server record -> the shape the Practical work page uses
function toSub(item) {
  const d = new Date(item.createdAt);
  return { id: item.id, server: true, mine: !!API.user && item.owner === API.user.username, student: item.studentName,
    time: String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"),
    result: item.result, approved: item.approved, comment: item.comment, open: item.open, checkedBy: item.checkedBy,
    photo: item.hasPhoto ? "/api/photos/" + encodeURIComponent(item.id) : null };
}

async function syncSubs() {
  if (!API.user) return;
  try {
    const { items } = await api("submissions");
    const server = items.map(toSub);
    const demo = API.user.role === "teacher" ? (S.subs || []).filter(s => s.demo) : [];
    S.subs = server.concat(demo.length ? demo : (API.user.role === "teacher" ? JSON.parse(JSON.stringify(SEED_SUBS)) : []));
    const sel = S.subs.find(x => x.id === S.selSub);
    if (server.length && (!sel || sel.demo)) S.selSub = server[0].id; // newest saved work first
    renderWork();
  } catch (e) { console.warn("sync failed", e); }
}

async function saveSubmission(result, { studentName, checkedBy, proof, answers, photoBlob }) {
  const { proof: _ignored, ...plain } = result;
  const photo = photoBlob ? { mime: photoBlob.type || "image/jpeg", data: await blobToB64(photoBlob) } : undefined;
  const { item } = await api("submissions", { method: "POST", body: { result: plain, studentName, checkedBy, proof, answers, photo } });
  await syncSubs();
  return item;
}

async function updateSubmission(id, fields) {
  try { await api("submissions/" + encodeURIComponent(id), { method: "PATCH", body: fields }); }
  catch (e) { $("wtNote").textContent = "O'zgarish saqlanmadi: " + e.message; }
}

/* ----- header buttons, sign-in and password windows ----- */
function renderAuth() {
  $("authBtn").hidden = !API.available;
  $("authBtn").textContent = API.user ? `${API.user.name} · Chiqish` : "Kirish";
  $("authBtn").setAttribute("aria-label", API.user ? "Tizimdan chiqish" : "Tizimga kirish");
  $("pwBtn").hidden = !API.user;
  document.querySelectorAll("[data-panel]").forEach(b => { b.hidden = !!API.user && b.dataset.panel !== API.user.role; });
  $("sim").textContent = API.user ? (API.user.role === "teacher" ? "Ustoz, 7B sinf" : "O'quvchi, 7B sinf") : "Demo versiya";
}
async function afterAuthChange() {
  renderAuth();
  if (typeof renderTelegram === "function") renderTelegram();
  if (API.user) { setPanel(API.user.role); await syncSubs(); }
  else renderWork();
}
function openDlg(id, focusId) {
  const dlg = $(id); dlg.querySelector("form").reset(); dlg.querySelector(".err").textContent = "";
  if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
  $(focusId).focus();
}
function closeDlg(id) { const dlg = $(id); if (dlg.close) dlg.close(); else dlg.removeAttribute("open"); }

async function initAuth() {
  try { API.user = JSON.parse(localStorage.getItem(USER_KEY) || "null"); } catch (e) { API.user = null; }
  renderAuth();
  $("authBtn").onclick = () => { if (API.user) signOut(); else openDlg("loginDlg", "loginUser"); };
  $("pwBtn").onclick = () => openDlg("pwDlg", "pwOld");
  $("loginCancel").onclick = () => closeDlg("loginDlg");
  $("pwCancel").onclick = () => closeDlg("pwDlg");
  document.querySelectorAll("[data-demo]").forEach(b => b.onclick = () => { const [u, p] = b.dataset.demo.split(":"); $("loginUser").value = u; $("loginPass").value = p; });
  $("loginForm").onsubmit = async e => {
    e.preventDefault();
    const go = $("loginGo"); go.disabled = true; $("loginErr").textContent = "";
    try { await signIn($("loginUser").value, $("loginPass").value); closeDlg("loginDlg"); }
    catch (err) { $("loginErr").textContent = err.status === 404 ? "Kirish faqat sayt serverda ochilganda ishlaydi (netlify dev yoki onlayn)." : err.message; }
    go.disabled = false;
  };
  $("pwForm").onsubmit = async e => {
    e.preventDefault();
    if ($("pwNew").value !== $("pwNew2").value) { $("pwErr").textContent = "Yangi parollar bir xil emas"; return; }
    try { await api("password", { method: "POST", body: { oldPassword: $("pwOld").value, newPassword: $("pwNew").value } }); closeDlg("pwDlg"); $("sim").textContent = "Parol o'zgartirildi"; }
    catch (err) { $("pwErr").textContent = err.message; }
  };
  if (!API.available) return;
  // demo accounts are listed only while the server allows it (DEMO_HINTS)
  try { const d = await (await fetch("/api/login")).json(); $("demoBox").hidden = !d.demo; } catch (e) { $("demoBox").hidden = true; }
  // the cookie decides who is signed in
  try { const d = await api("me"); API.user = d.user; } catch (e) { API.user = null; }
  rememberUser();
  await afterAuthChange();
}
