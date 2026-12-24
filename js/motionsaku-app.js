/* MotionSaku App: beranda, editor simpel, dan setting. */
(function () {
  "use strict";
  const $ = (s) => document.querySelector(s),
    root = document.documentElement;
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  };

  /* Ikon Lucide (lisensi ISC, lucide.dev) */
  const ICONS = {
    play: '<polygon points="6 3 20 12 6 21 6 3"/>',
    pause:
      '<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',
    back: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    settings:
      '<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',
    download:
      '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',
    image:
      '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
    eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    trash:
      '<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  };
  const icon = (name) =>
    '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">' +
    ICONS[name] +
    "</svg>";
  function btn(name, text, fn, cls) {
    const b = el("button", cls);
    b.type = "button";
    b.onclick = fn;
    if (name) b.innerHTML = icon(name);
    if (text) b.append(el("span", "", text));
    return b;
  }

  /* Tema */
  const THEMES = {
    light: "Terang",
    dark: "Gelap",
    glass: "Liquid Glass",
    brutal: "Neubrutalism",
    clay: "Claymorphism",
    swiss: "Swiss Minimal",
    cyber: "Cyberpunk Neon",
    win95: "Windows 95",
    onebit: "1-bit Retro",
    paper: "Papercut Art",
    sketch: "Drawing Hand Art",
    vapor: "Vaporwave",
  };
  let saved;
  try {
    saved = localStorage.getItem("ms-theme");
  } catch (e) {}
  function setTheme(id) {
    root.dataset.theme = id;
    try {
      localStorage.setItem("ms-theme", id);
    } catch (e) {}
    for (const b of document.querySelectorAll("[data-pick]"))
      b.setAttribute("aria-pressed", b.dataset.pick === id);
  }

  /* Setting: profil, tautan, tema */
  const settings = el("dialog", "msSettings");
  settings.innerHTML =
    '<div class="profile"><img src="assets/profil.jpg" alt="Foto profil Muhammad Hilmy"><h3>Muhammad Hilmy</h3><span class="hint">Owner &amp; Pembuat Web/Aplikasi MotionSaku</span></div>' +
    '<div class="links"><a href="https://www.instagram.com/hirumidev" target="_blank" rel="noopener">Instagram @hirumidev</a><a href="https://github.com/HirumiSann" target="_blank" rel="noopener">GitHub HirumiSann</a></div><h2>Tema</h2>';
  const grid = el("div", "themes");
  for (const [id, name] of Object.entries(THEMES)) {
    const b = btn("", name, () => setTheme(id));
    b.dataset.pick = id;
    grid.append(b);
  }
  settings.append(
    grid,
    el("h2"),
    btn("", "Tutup", () => settings.close(), "pri"),
  );
  settings.onclick = (e) => {
    if (e.target === settings) settings.close();
  };
  document.body.append(settings);
  setTheme(
    THEMES[saved]
      ? saved
      : matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light",
  );
  const settingsBtn = (cls) =>
    btn("settings", "Setting", () => settings.showModal(), cls);

  /* Beranda */
  const home = el("main");
  home.id = "sk";
  const link = el("input");
  link.type = "url";
  link.placeholder = "Tempel tautan lalu tekan Enter";
  link.setAttribute("aria-label", "Tautan proyek");
  function importLink() {
    if (!link.value.trim()) return link.focus();
    $("#homeAMLink").click();
    const d = $(".amImportDialog");
    if (!d) return;
    const field = d.querySelector("[data-share]");
    field.value = link.value.trim();
    field.dispatchEvent(new Event("input", { bubbles: true }));
    d.querySelector("[data-import]").click();
  }
  link.onkeydown = (e) => {
    if (e.key === "Enter") importLink();
  };
  const top = el("div", "top");
  top.append(el("h1", "", "MotionSaku"), settingsBtn());
  const row = el("div", "row");
  row.append(
    link,
    btn("link", "Buka", importLink, "pri"),
    btn("file", "Pilih file XML", () => $("#projectInput").click()),
  );
  const bar = $("#projectSelectionBar");
  bar.append(btn("", "Batal", () => ui.exitProjectSelection()));
  home.append(
    top,
    row,
    el("h2", "", "Draft saya"),
    el(
      "p",
      "hint",
      "Tekan lama (atau klik kanan) sebuah draft untuk memilih dan menghapusnya.",
    ),
    $("#projectList"),
    bar,
  );
  document.body.append(home);

  /* Editor */
  const file = el("input");
  file.type = "file";
  file.hidden = true;
  document.body.append(file);
  const editor = window.omsTemplateEditor;
  let panel, range, clockText, playBtn, key, frame, playing;
  const total = () => +model.project.duration || 1;
  const fmt = (t) =>
    Math.floor(t / 60) + ":" + (t % 60).toFixed(1).padStart(4, "0");
  function commit() {
    ui.rebuildAll();
    editor.seek(model.time);
    ui.saveLocal(false);
  }
  function change(layers, fn) {
    layers.forEach(fn);
    commit();
    render();
  }
  file.onchange = async () => {
    if (!file.files[0]) return;
    try {
      await editor.replace(key, file.files[0]);
    } catch (e) {
      alert(e.message);
    }
    render();
  };
  function pick(slot) {
    key = slot.key;
    file.accept = slot.type + "/*";
    file.value = "";
    file.click();
  }
  function actions(item, layers) {
    const hidden = layers.every((l) => l.hidden);
    item.append(
      btn(
        "eye",
        hidden ? "Tampilkan" : "Sembunyikan",
        () => change(layers, (l) => (l.hidden = !hidden)),
        "push",
      ),
      btn("trash", "Hapus", () => {
        if (confirm("Hapus dari proyek? Tidak bisa dibatalkan."))
          change(layers, (l) => model.removeLayer(l.id));
      }),
    );
  }
  function render() {
    panel.textContent = "";
    for (const s of editor.collect().filter((s) => s.type !== "audio")) {
      const item = el("div", "item"),
        thumb = btn("", "", () => pick(s), "thumb");
      thumb.setAttribute("aria-label", "Ganti media");
      if (s.type === "image" && s.layers[0].dataUrl)
        thumb.style.backgroundImage = 'url("' + s.layers[0].dataUrl + '")';
      item.append(
        thumb,
        btn(
          "image",
          s.type === "video" ? "Ganti video" : "Ganti foto",
          () => pick(s),
          "pri",
        ),
      );
      actions(item, s.layers);
      panel.append(item);
    }
    for (const l of model.layers.filter((l) => l.type === "text")) {
      const item = el("div", "item"),
        text = el("textarea");
      text.value = l.text || "";
      text.setAttribute("aria-label", "Isi teks");
      text.onchange = () => {
        l.text = text.value;
        commit();
      };
      item.append(text);
      actions(item, [l]);
      panel.append(item);
    }
    range.max = total();
  }
  function tick() {
    if (!panel.isConnected) return;
    if (document.activeElement !== range) range.value = model.time;
    clockText[0].textContent = fmt(model.time);
    clockText[1].textContent = fmt(total());
    if (playing !== model.playing) {
      playing = model.playing;
      playBtn.innerHTML = icon(playing ? "pause" : "play");
      playBtn.setAttribute("aria-label", playing ? "Jeda" : "Putar");
    }
    frame = requestAnimationFrame(tick);
  }
  async function exportVideo() {
    $("#openExport").click();
    await new Promise((r) => setTimeout(r, 300));
    $('#exportSheet [data-export-format="video"] button').click();
  }
  function decorate() {
    const box = $("#omsTemplateEditor");
    if (!box || box.querySelector("#skPanel")) return;
    panel = el("div");
    panel.id = "skPanel";
    const time = el("div");
    time.id = "skTime";
    range = el("input");
    range.type = "range";
    range.min = 0;
    range.step = 0.01;
    range.setAttribute("aria-label", "Durasi");
    range.oninput = () => editor.seek(+range.value);
    playBtn = btn("play", "", () => editor.togglePlay(), "pri");
    clockText = [el("span"), el("span")];
    const ctrl = el("div", "ctrl");
    ctrl.append(clockText[0], playBtn, clockText[1]);
    time.append(range, ctrl);
    box.append(time, panel);
    box.querySelector("header").append(
      btn(
        "back",
        "Kembali",
        () => {
          editor.close();
          $("#backHome").click();
        },
        "mine",
      ),
      settingsBtn("mine push"),
      btn("download", "Ekspor MP4", exportVideo, "mine pri"),
    );
    playing = undefined;
    render();
    cancelAnimationFrame(frame);
    tick();
  }
  /* Impor tautan membuka editor langsung, jadi open() ikut dibungkus. */
  const open = editor.open;
  editor.open = (...args) => {
    const ok = open.apply(editor, args);
    if (ok) decorate();
    return ok;
  };
  const show = ui.showEditor.bind(ui);
  ui.showEditor = (...args) => {
    const r = show(...args);
    setTimeout(() => {
      if (model.project) editor.open();
    }, 150);
    return r;
  };
  $("#exportResultVideo").controls = true;
  try {
    window.omsI18n.setLanguage("id");
  } catch (e) {}
})();
