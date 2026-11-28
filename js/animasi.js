/* =====================================================================
   animasi.js — Loading screen + animasi klik & interaksi
   Dimuat SETELAH script.js. Biasanya tidak perlu diubah.
   Pengaturan cepat ada di objek ANIM di bawah.
   ===================================================================== */
(function () {
  "use strict";

  const ANIM = {
    minTampilMs: 1600,   // loading screen minimal tampil sekian ms (supaya logo sempat terlihat)
    maksTampilMs: 6000,  // batas paling lama (jika koneksi lambat)
    ripple: true,        // efek lingkaran di setiap klik
    muncul: true         // animasi muncul saat scroll
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. LOADING SCREEN ---------- */
  const loader = $("#loader");
  const fill = $("#loaderFill");
  const status = $("#loaderStatus");
  const t0 = Date.now();
  let progress = 0, finished = false;

  function setProgress(p) {
    progress = Math.max(progress, Math.min(p, 100));
    if (fill) fill.style.transform = "scaleX(" + progress / 100 + ")";
    if (status) status.textContent = progress >= 100 ? "Bismillah…" : "Memuat " + Math.round(progress) + "%";
  }

  // Maju pelan sampai ±90% selagi menunggu halaman benar-benar siap
  const tick = setInterval(() => {
    if (progress < 90) setProgress(progress + (90 - progress) * 0.07 + 0.4);
  }, 90);

  function selesai() {
    if (finished || !loader) return;
    finished = true;
    clearInterval(tick);
    setProgress(100);
    const sisa = Math.max(0, ANIM.minTampilMs - (Date.now() - t0));
    setTimeout(() => {
      loader.classList.add("is-done");
      document.documentElement.classList.add("loaded");
      setTimeout(() => loader.classList.add("is-removed"), 900);
      jalankanMuncul();
    }, sisa + 250);
  }

  if (loader) {
    // Tunggu: seluruh halaman + font + gambar utama (hero)
    const tunggu = [];
    tunggu.push(new Promise((r) => {
      if (document.readyState === "complete") r(); else window.addEventListener("load", r, { once: true });
    }));
    if (document.fonts && document.fonts.ready) tunggu.push(document.fonts.ready.catch(() => {}));
    const hero = $(".hero-img");
    if (hero && !hero.complete) {
      tunggu.push(new Promise((r) => { hero.addEventListener("load", r, { once: true }); hero.addEventListener("error", r, { once: true }); }));
    }
    Promise.all(tunggu).then(selesai);
    setTimeout(selesai, ANIM.maksTampilMs);
  }

  /* ---------- 2. MUNCUL SAAT SCROLL ---------- */
  function jalankanMuncul() {
    if (!ANIM.muncul || reduce || !("IntersectionObserver" in window)) return;
    const targets = [
      [".section-head", 0], [".prose", 0], [".vm-card", 0.1], [".facts", 0.15],
      [".founder-photo", 0], [".founder-text", 0.12], [".arch-card", 0.08],
      [".g-item", 0.06], [".video-main", 0], [".video-more > *", 0.1],
      [".ppdb-copy", 0], [".steps li", 0.1], [".footer-grid > *", 0.1]
    ];
    document.documentElement.classList.add("js-anim");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

    targets.forEach(([sel, gap]) => {
      $$(sel).forEach((el, i) => {
        el.classList.add("reveal");
        // jeda bertahap, maksimal 5 elemen agar tidak terlalu lama
        el.style.setProperty("--d", (Math.min(i, 5) * gap).toFixed(2) + "s");
        io.observe(el);
      });
    });
  }

  /* ---------- 3. RIPPLE DI SETIAP KLIK / SENTUHAN ---------- */
  if (ANIM.ripple && !reduce) {
    document.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      if (loader && !loader.classList.contains("is-done")) return;
      const lb = $("#lightbox");
      const host = lb && lb.open ? lb : document.body;
      const r = document.createElement("span");
      r.className = "click-ripple";
      // di latar gelap (footer, PPDB, lightbox, header) pakai warna putih
      if (e.target.closest && e.target.closest(".section-ppdb, .section-green, .site-footer, .site-header, .lightbox")) r.classList.add("in-dark");
      r.style.left = e.clientX + "px";
      r.style.top = e.clientY + "px";
      host.appendChild(r);
      r.addEventListener("animationend", () => r.remove(), { once: true });
    }, { passive: true });
  }

  /* ---------- 4. EFEK TEKAN PADA GALERI ---------- */
  document.addEventListener("pointerdown", (e) => {
    const g = e.target.closest && e.target.closest(".g-item");
    if (g) g.classList.add("is-pressed");
  }, { passive: true });
  ["pointerup", "pointercancel", "pointerleave", "dragend"].forEach((ev) =>
    document.addEventListener(ev, () => $$(".g-item.is-pressed").forEach((g) => g.classList.remove("is-pressed")), { passive: true }));

  /* ---------- 5. LIGHTBOX: buka, tutup, geser foto ---------- */
  const lb = $("#lightbox"), lbImg = $("#lbImg"), lbCap = $("#lbCap");
  let arah = "next";

  if (lb) {
    // Foto membesar dari posisi foto yang diklik
    document.addEventListener("click", (e) => {
      const g = e.target.closest(".g-item");
      if (!g) return;
      const b = g.getBoundingClientRect();
      lb.style.setProperty("--ox", (b.left + b.width / 2) + "px");
      lb.style.setProperty("--oy", (b.top + b.height / 2) + "px");
      g.classList.remove("is-picked"); void g.offsetWidth; g.classList.add("is-picked");
      g.addEventListener("animationend", () => g.classList.remove("is-picked"), { once: true });
    }, true);

    // Tutup dengan animasi
    let menutup = false;
    function tutupAnimasi() {
      if (menutup || !lb.open) return;
      if (reduce) { lb.close(); return; }
      menutup = true;
      lb.classList.add("is-closing");
      setTimeout(() => { lb.classList.remove("is-closing"); lb.close(); menutup = false; }, 280);
    }
    lb.addEventListener("cancel", (e) => { e.preventDefault(); tutupAnimasi(); }); // tombol Esc
    const cl = $("#lbClose");
    if (cl) cl.addEventListener("click", (e) => { e.stopImmediatePropagation(); tutupAnimasi(); }, true);
    lb.addEventListener("click", (e) => { if (e.target === lb) { e.stopImmediatePropagation(); tutupAnimasi(); } }, true);

    // Arah geser foto
    const set = (a) => () => { arah = a; };
    const pv = $("#lbPrev"), nx = $("#lbNext");
    if (pv) pv.addEventListener("click", set("prev"), true);
    if (nx) nx.addEventListener("click", set("next"), true);
    document.addEventListener("keydown", (e) => {
      if (!lb.open) return;
      if (e.key === "ArrowLeft") arah = "prev";
      if (e.key === "ArrowRight") arah = "next";
    }, true);

    // Setiap kali foto berganti → jalankan animasi geser
    if (lbImg && "MutationObserver" in window) {
      new MutationObserver(() => {
        if (reduce) return;
        lbImg.classList.remove("swap-next", "swap-prev");
        void lbImg.offsetWidth;
        lbImg.classList.add(arah === "prev" ? "swap-prev" : "swap-next");
        if (lbCap) { lbCap.classList.remove("swap"); void lbCap.offsetWidth; lbCap.classList.add("swap"); }
        arah = "next";
      }).observe(lbImg, { attributes: true, attributeFilter: ["src"] });
    }

    // Geser jari di HP (swipe) untuk ganti foto
    let sx = 0, sy = 0;
    lb.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    lb.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) (dx < 0 ? $("#lbNext") : $("#lbPrev")).click();
    }, { passive: true });
  }

  /* ---------- 6. KLIK MENU → JUDUL BAGIAN BERDENYUT ---------- */
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || reduce) return;
    const id = a.getAttribute("href").slice(1);
    const sec = id && document.getElementById(id);
    if (!sec) return;
    const h = $("h2, h1", sec);
    if (!h) return;
    setTimeout(() => {
      h.classList.remove("target-pulse"); void h.offsetWidth; h.classList.add("target-pulse");
      h.addEventListener("animationend", () => h.classList.remove("target-pulse"), { once: true });
    }, 650);
  });
})();
