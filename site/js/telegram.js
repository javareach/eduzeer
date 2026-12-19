// Eduzeer: connect parents to the Telegram bot and send reports (see netlify/functions/telegram.mjs).
"use strict";

const TG = { enabled: false, bot: null };

async function loadTelegram() {
  if (!API.available) return renderTelegram();
  try { Object.assign(TG, await (await fetch("/api/telegram/status")).json()); } catch (e) { TG.enabled = false; }
  renderTelegram();
}

function renderTelegram() {
  const student = signedIn("student"), teacher = signedIn("teacher");
  $("tgLinkBtn").hidden = !(TG.enabled && TG.bot && student);
  $("wtTgSend").hidden = !(TG.enabled && TG.bot && teacher);
  $("wtTgSetup").hidden = !(TG.enabled && !TG.bot && teacher);
  $("tgInfo").textContent = !TG.enabled ? "Telegram bot hali sozlanmagan. Hozircha chapda namuna ko'rsatilgan."
    : !TG.bot ? "Ustoz botni bir marta ulashi kerak (Amaliy ish sahifasida \"Telegram botni ulash\")."
    : student ? `Havolani ota-onangizga yuboring. U @${TG.bot} botida Start'ni bossa, hisobotlar unga keladi. Havola 24 soat va bir marta ishlaydi.`
    : `Bot: @${TG.bot}. Havolani olish uchun o'quvchi sifatida tizimga kiring.`;
}

async function telegramLink() {
  try {
    const d = await api("telegram/link", { method: "POST", body: {} });
    $("tgOpen").href = d.url; $("tgOpen").hidden = false;
    $("tgInfo").textContent = `Havola tayyor (${d.hours} soat amal qiladi): ${d.url}`;
  } catch (e) { $("tgInfo").textContent = e.message; }
}

async function telegramSetup() {
  try { const d = await api("telegram/setup", { method: "POST", body: {} }); TG.bot = d.bot; $("wtNote").textContent = `Telegram bot ulandi: @${d.bot}.`; renderTelegram(); }
  catch (e) { $("wtNote").textContent = e.message; }
}

async function telegramSend() {
  try {
    const d = await api("telegram/send", { method: "POST", body: {} });
    $("wtNote").textContent = d.parents ? `Hisobot ${d.sent} ta ota-onaga yuborildi.` : "Hali hech bir ota-ona botga ulanmagan.";
  } catch (e) { $("wtNote").textContent = e.message; }
}
