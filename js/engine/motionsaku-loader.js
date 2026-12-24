/* ============================================================
   MotionSaku — js/core/0000-resource-bridge.js
   Jembatan resource tersemat. Semua isi <script type="text/plain">
   asli (gambar webp data-URI, WASM kamera, lisensi) diekstrak ke
   assets/resources/*.js yang mendaftar ke window.__MOTIONSAKU_RES__.
   File ini membuat ulang node <script type="text/plain" id="...">di DOM
   sehingga kode inti (app.core.js) yang membaca
   document.getElementById(id).textContent tetap bekerja tanpa diubah.
   Harus dimuat SEBELUM js/core/app.core.js.
   ============================================================ */
(function () {
  "use strict";
  var reg = window.__MOTIONSAKU_RES__;
  if (!reg) return;
  var host = document.body || document.head || document.documentElement;
  var frag = document.createDocumentFragment();
  Object.keys(reg).forEach(function (id) {
    var item = reg[id] || {};
    var el = document.createElement("script");
    el.type = item.type || "text/plain";
    el.id = id;
    el.textContent = String(item.content == null ? "" : item.content);
    frag.appendChild(el);
  });
  host.appendChild(frag);
})();
