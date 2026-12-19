// Eduzeer: Parent page: weekly Telegram report preview.
"use strict";

/* ================= PARENT ================= */
function renderParent() {
  const msgs = [
    `Assalomu alaykum! Alining bu haftalik hisoboti.\nDavomat: 5/5 kun.\nBSB (matematika): 12/20.`,
    `Asosiy sabab: <b>kasrlar</b> (8 xatoning 5 tasi). Bu 5–6-sinf mavzusi, hozirgi algebrani shu qiyinlashtirmoqda.\nYaxshi tomoni: kasrlar bo'yicha natija 3 haftada 40% dan 71% ga o'sdi.`,
    `<b>Uyda 10 daqiqa:</b> bir dona nonni 4 bo'lakka, ikkinchisini 3 bo'lakka bo'ling. Alidan so'rang: "1/4 va 2/3 ni qo'shsak, qancha bo'ladi?" To'g'ri javob: 11/12.`
  ];
  $("tg").innerHTML = msgs.map(m => `<div class="bub">${m.split("\n").map(l => l).join("<br>")}<div class="tm">19:30</div></div>`).join("") + `<div class="bub voice"><b>▶</b><span></span><small>0:42 · ovozli xabar</small></div>`;
}
