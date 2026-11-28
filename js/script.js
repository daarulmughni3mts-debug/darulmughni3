/* =====================================================================
   script.js — membangun halaman dari js/config.js
   Biasanya TIDAK perlu diubah. Ubah isi website di config.js saja.
   ===================================================================== */
(function () {
  "use strict";
  const C = SITE;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (m) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));

  /* ---------- Ikon (SVG) ---------- */
  const ICON = {
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-1.56 19.88v-7H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v7A10 10 0 0 0 12 2z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.6 6.7a4.8 4.8 0 0 1-3.77-4.2V2h-3.4v13.4a2.9 2.9 0 1 1-2.9-2.9c.3 0 .57.04.83.12V9.2a6.3 6.3 0 1 0 5.47 6.2V8.9a8.2 8.2 0 0 0 4.77 1.52V7.03c-.33 0-.66-.03-.99-.1z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.3 5 12 5 12 5s-6.3 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2C2 8.75 2 12 2 12s0 3.25.4 4.8a2.5 2.5 0 0 0 1.76 1.77C5.7 19 12 19 12 19s6.3 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77C22 15.25 22 12 22 12s0-3.25-.4-4.8zM10 15V9l5.2 3z"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.05-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.7 1.2 1.5 1.9 1 .9 1.9 1.2 2.2 1.3.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.8-.1 1.4z"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg>'
  };

  const waLink = (msg) =>
    "https://wa.me/" + C.kontak.whatsapp + "?text=" + encodeURIComponent(msg || C.kontak.pesanWA);

  /* ---------- Gambar + placeholder otomatis bila file belum ada ---------- */
  function placeholder(label) {
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0f5c42"/><stop offset="1" stop-color="#4fae57"/></linearGradient></defs>' +
      '<rect width="800" height="600" fill="url(#g)"/>' +
      '<path d="M400 190l26 70 70-26-26 70 70 26-70 26 26 70-70-26-26 70-26-70-70 26 26-70-70-26 70-26-26-70 70 26z" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="3"/>' +
      '<text x="400" y="470" text-anchor="middle" font-family="Arial,sans-serif" font-size="30" fill="#fff" fill-opacity=".9">' +
      esc(label) + "</text>" +
      '<text x="400" y="510" text-anchor="middle" font-family="Arial,sans-serif" font-size="20" fill="#fff" fill-opacity=".6">Foto belum ditambahkan</text></svg>';
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }
  const img = (src, alt, extra) =>
    '<img src="' + esc(src) + '" alt="' + esc(alt) + '" loading="lazy" data-ph="' + esc(alt) + '" ' + (extra || "") + ">";

  function armImages(root) {
    $$("img[data-ph]", root).forEach((im) => {
      im.addEventListener("error", function onErr() {
        im.removeEventListener("error", onErr);
        if (im.dataset.fallback) im.src = im.dataset.fallback;
        else im.src = placeholder(im.dataset.ph);
      });
    });
  }

  const head = (judul, pengantar) =>
    '<div class="section-head"><h2>' + esc(judul) + "</h2>" +
    (pengantar ? "<p>" + esc(pengantar) + "</p>" : "") + "</div>";

  /* ---------- Judul halaman ---------- */
  document.title = C.nama.utama + " — Pondok Pesantren";
  const md = $('meta[name="description"]');
  if (md) md.setAttribute("content", C.deskripsiSEO);

  /* ---------- Header ---------- */
  const logo = $("#brandLogo");
  logo.src = C.logo;
  $("#brandAr").textContent = C.nama.arab;
  $("#brandTop").textContent = C.nama.atas;
  $("#brandMain").textContent = C.nama.utama;

  $("#nav").innerHTML =
    C.menu.map((m) => '<a href="#' + esc(m.id) + '" data-nav="' + esc(m.id) + '">' + esc(m.teks) + "</a>").join("") +
    '<a class="btn btn-gold btn-sm nav-cta" href="#ppdb">' + esc(C.tombolMenuPPDB) + "</a>";

  /* ---------- Hero ---------- */
  const H = C.hero;
  $("#beranda").innerHTML =
    '<div class="container hero-grid">' +
      '<div class="hero-copy">' +
        (H.lencana ? '<span class="badge">' + esc(H.lencana) + "</span>" : "") +
        "<h1>" + esc(H.judul) + "</h1>" +
        "<p>" + esc(H.deskripsi) + "</p>" +
        '<div class="btn-row">' +
          '<a class="btn btn-gold" href="' + esc(C.ppdb.linkDaftar) + '" target="_blank" rel="noopener">' + esc(C.ppdb.teksDaftar) + "</a>" +
          '<a class="btn btn-ghost" href="' + esc(C.ppdb.linkBrosur) + '" target="_blank" rel="noopener">' + esc(C.ppdb.teksBrosur) + "</a>" +
          '<a class="btn btn-link" href="#video">' + ICON.play + "Tonton video tour</a>" +
        "</div>" +
      "</div>" +
      '<div class="hero-art"><div class="arch-frame">' +
        '<img src="' + esc(H.foto) + '" alt="' + esc(C.nama.utama) + '" data-ph="' + esc(C.nama.utama) + '" data-fallback="' + esc(C.logo) + '" class="hero-img">' +
      "</div></div>" +
    "</div>";

  /* ---------- Profil ---------- */
  const P = C.profil;
  $("#profil").innerHTML =
    '<div class="container">' + head(P.judul) +
      '<div class="profil-grid">' +
        '<div class="prose">' + P.paragraf.map((t) => "<p>" + esc(t) + "</p>").join("") +
          '<dl class="facts">' + P.fakta.map((f) => "<div><dt>" + esc(f.label) + "</dt><dd>" + esc(f.isi) + "</dd></div>").join("") + "</dl>" +
        "</div>" +
        '<div class="visimisi">' +
          '<div class="vm-card"><h3>Visi</h3><p>' + esc(P.visi) + "</p></div>" +
          '<div class="vm-card"><h3>Misi</h3><ul>' + P.misi.map((m) => "<li>" + esc(m) + "</li>").join("") + "</ul></div>" +
        "</div>" +
      "</div>" +
    "</div>";

  /* ---------- Pendiri ---------- */
  const D = C.pendiri;
  $("#pendiri").innerHTML =
    '<div class="container">' + head(D.judul) +
      '<div class="founder">' +
        '<div class="founder-photo"><div class="arch-frame">' + img(D.foto, "Foto " + D.nama) + "</div></div>" +
        '<div class="founder-text">' +
          "<h3>" + esc(D.nama) + "</h3>" +
          '<p class="role">' + esc(D.jabatan) + "</p>" +
          D.bio.map((t) => "<p>" + esc(t) + "</p>").join("") +
          (D.kutipan ? "<blockquote>" + esc(D.kutipan) + "</blockquote>" : "") +
        "</div>" +
      "</div>" +
    "</div>";

  /* ---------- Panca Jiwa ---------- */
  const J = C.pancaJiwa;
  $("#pancajiwa").innerHTML =
    '<div class="container">' + head(J.judul, J.pengantar) +
      '<ol class="panca">' +
        J.daftar.map((j, i) =>
          '<li class="arch-card"><span class="arch-no" aria-hidden="true">' + (i + 1) + "</span>" +
          "<h3>" + esc(j.judul) + "</h3><p>" + esc(j.isi) + "</p></li>").join("") +
      "</ol>" +
    "</div>";

  /* ---------- Galeri (kegiatan & fasilitas) ---------- */
  const galleries = {};
  function buildGallery(sel, data, type) {
    galleries[type] = data.foto;
    $(sel).innerHTML =
      '<div class="container">' + head(data.judul, data.pengantar) +
        '<div class="gallery gallery-' + type + '">' +
          data.foto.map((f, i) =>
            '<figure class="g-item" data-gal="' + type + '" data-i="' + i + '" tabindex="0" role="button" aria-label="Perbesar foto: ' + esc(f.judul) + '">' +
              img(f.src, f.judul) +
              "<figcaption><strong>" + esc(f.judul) + "</strong>" + (f.ket ? "<span>" + esc(f.ket) + "</span>" : "") + "</figcaption>" +
            "</figure>").join("") +
        "</div>" +
      "</div>";
  }
  buildGallery("#kegiatan", C.kegiatan, "kegiatan");
  buildGallery("#fasilitas", C.fasilitas, "fasilitas");

  /* ---------- Video ---------- */
  const V = C.video;
  const videoOK = (v) => v && v.id && v.id.indexOf("GANTI") !== 0 && v.id.indexOf("ID_VIDEO") !== 0;
  function videoCard(v, big) {
    if (!videoOK(v)) {
      return '<div class="video-box video-empty"><p><strong>Video belum diatur.</strong><br>Buka <code>js/config.js</code> lalu isi <code>video.utama.id</code> dengan ID video YouTube.</p></div>';
    }
    return '<button class="video-box" data-yt="' + esc(v.id) + '" aria-label="Putar video: ' + esc(v.judul) + '">' +
      '<img src="https://i.ytimg.com/vi/' + esc(v.id) + "/" + (big ? "maxresdefault" : "hqdefault") + '.jpg" alt="" loading="lazy" data-fb="https://i.ytimg.com/vi/' + esc(v.id) + '/hqdefault.jpg">' +
      '<span class="play">' + ICON.play + "</span>" +
      '<span class="video-title">' + esc(v.judul) + "</span></button>";
  }
  $("#video").innerHTML =
    '<div class="container">' + head(V.judul, V.pengantar) +
      '<div class="video-main">' + videoCard(V.utama, true) + "</div>" +
      (V.lainnya && V.lainnya.length
        ? '<div class="video-more">' + V.lainnya.filter(videoOK).map((v) => videoCard(v, false)).join("") + "</div>" : "") +
    "</div>";
  $$("#video img[data-fb]").forEach((im) =>
    im.addEventListener("load", () => { if (im.naturalWidth <= 120) im.src = im.dataset.fb; }));

  /* ---------- PPDB ---------- */
  const B = C.ppdb;
  $("#ppdb").innerHTML =
    '<div class="container ppdb-grid">' +
      '<div class="ppdb-copy"><h2>' + esc(B.judul) + "</h2><p>" + esc(B.deskripsi) + "</p>" +
        '<div class="btn-row">' +
          '<a class="btn btn-gold" href="' + esc(B.linkDaftar) + '" target="_blank" rel="noopener">' + esc(B.teksDaftar) + "</a>" +
          '<a class="btn btn-ghost" href="' + esc(B.linkBrosur) + '" target="_blank" rel="noopener">' + ICON.doc + esc(B.teksBrosur) + "</a>" +
          '<a class="btn btn-ghost" href="' + esc(waLink("Assalamu'alaikum, saya ingin menanyakan informasi PPDB.")) + '" target="_blank" rel="noopener">' + ICON.wa + "Tanya admin</a>" +
        "</div>" +
      "</div>" +
      '<ol class="steps">' + B.alur.map((a) => "<li>" + esc(a) + "</li>").join("") + "</ol>" +
    "</div>";

  /* ---------- Footer ---------- */
  const K = C.kontak, F = C.footer, S = C.sosmed;
  const sosial = Object.keys(S).filter((k) => S[k] && ICON[k])
    .map((k) => '<a href="' + esc(S[k]) + '" target="_blank" rel="noopener" aria-label="' + k + '">' + ICON[k] + "</a>").join("");
  $("#footer").innerHTML =
    '<div class="footer-main"><div class="container footer-grid">' +
      '<div class="f-brand">' +
        '<div class="f-logo"><img class="logo-square" src="' + esc(C.logo) + '" alt="Logo" width="64" height="64">' +
          '<span class="brand-text"><span class="brand-ar" lang="ar" dir="rtl">' + esc(C.nama.arab) + "</span>" +
          '<span class="brand-top">' + esc(C.nama.atas) + '</span><strong class="brand-main">' + esc(C.nama.utama) + "</strong></span></div>" +
        '<p class="f-addr">' + ICON.pin + "<span>" + esc(K.alamat) + "</span></p>" +
        '<p class="f-mail">' + ICON.mail + '<a href="mailto:' + esc(K.email) + '">' + esc(K.email) + "</a></p>" +
        '<a class="btn btn-gold btn-sm" href="' + esc(waLink()) + '" target="_blank" rel="noopener">' + ICON.wa + "WhatsApp " + esc(K.namaAdmin) + "</a>" +
      "</div>" +
      '<div class="f-col"><h4>' + esc(F.judulMenu) + "</h4>" +
        C.menu.map((m) => '<a href="#' + esc(m.id) + '">' + esc(m.teks) + "</a>").join("") +
        '<a href="#ppdb">PPDB</a></div>' +
      '<div class="f-col"><h4>' + esc(F.judulSosmed) + '</h4><div class="social">' + sosial + "</div></div>" +
    "</div></div>" +
    '<div class="footer-bar">Copyright © ' + new Date().getFullYear() + " " + esc(C.nama.singkat) + " " + esc(F.copyright) + "</div>";

  /* ---------- Tombol WhatsApp melayang ---------- */
  const wf = $("#waFloat");
  wf.href = waLink();
  wf.innerHTML = ICON.wa + '<span>Chat Admin</span>';

  armImages(document);

  /* ---------- Interaksi ---------- */
  // Menu mobile
  const toggle = $("#navToggle"), nav = $("#nav");
  const closeNav = () => { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); };
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) closeNav(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeNav(); });

  // Bayangan header saat scroll
  const header = $("#header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Menu aktif sesuai bagian yang sedang dilihat
  if ("IntersectionObserver" in window) {
    const links = $$("[data-nav]");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          links.forEach((l) => l.classList.toggle("active", l.dataset.nav === en.target.id));
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    C.menu.forEach((m) => { const el = document.getElementById(m.id); if (el) io.observe(el); });
  }

  // Video: muat player hanya saat diklik (hemat kuota)
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-yt]");
    if (!b) return;
    const f = document.createElement("div");
    f.className = "video-box playing";
    f.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(b.dataset.yt) +
      '?autoplay=1&rel=0" title="Video YouTube" allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
    b.replaceWith(f);
  });

  // Lightbox foto
  const lb = $("#lightbox"), lbImg = $("#lbImg"), lbCap = $("#lbCap");
  let cur = { type: null, i: 0 };
  function showLB() {
    const f = galleries[cur.type][cur.i];
    lbImg.onerror = () => { lbImg.onerror = null; lbImg.src = placeholder(f.judul); };
    lbImg.src = f.src; lbImg.alt = f.judul;
    lbCap.textContent = f.judul + (f.ket ? " — " + f.ket : "");
  }
  function openLB(type, i) {
    cur = { type: type, i: i };
    showLB();
    if (typeof lb.showModal === "function") lb.showModal(); else lb.setAttribute("open", "");
  }
  const step = (d) => {
    const n = galleries[cur.type].length;
    cur.i = (cur.i + d + n) % n; showLB();
  };
  document.addEventListener("click", (e) => {
    const g = e.target.closest(".g-item");
    if (g) openLB(g.dataset.gal, +g.dataset.i);
  });
  document.addEventListener("keydown", (e) => {
    const g = e.target.closest && e.target.closest(".g-item");
    if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openLB(g.dataset.gal, +g.dataset.i); }
    if (lb.open) {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    }
  });
  $("#lbClose").addEventListener("click", () => lb.close());
  $("#lbPrev").addEventListener("click", () => step(-1));
  $("#lbNext").addEventListener("click", () => step(1));
  lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });
})();
