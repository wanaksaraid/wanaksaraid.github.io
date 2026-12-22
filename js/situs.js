/* Kepala, kaki, dan animasi yang dipakai di semua halaman publik. */
(function () {
  const WA = window.WA, { esc, cfg } = WA;
  WA.logo = `<svg viewBox="0 0 595 395" aria-hidden="true"><path fill-rule="evenodd" d="M0.1 56.2C0.6 58.2 1.8 60.3 2.5 62.4C3.5 64.4 4.2 66.5 5.0 68.5C6.8 72.5 8.3 76.6 10.0 80.6C13.4 88.7 16.6 96.8 20.0 104.9C23.3 113.0 26.6 121.1 30.0 129.1C31.5 133.2 33.3 137.2 34.9 141.2C36.7 145.2 38.1 149.4 40.0 153.4C43.1 161.5 46.6 169.5 49.9 177.6C53.2 185.7 56.4 193.8 59.9 201.9C66.4 218.1 73.1 234.2 79.8 250.4C86.4 266.5 92.9 282.8 99.8 298.9C102.8 307.0 106.4 315.0 109.6 323.1C113.0 331.6 116.3 339.9 122.1 347.4C134.3 362.6 151.0 371.3 169.6 373.1C177.8 373.8 186.4 372.9 193.9 370.8C202.2 368.2 210.1 364.4 218.1 361.2C218.6 359.6 216.8 356.8 216.1 355.1C215.5 353.0 214.4 351.1 213.8 349.0C212.1 345.0 210.2 341.0 208.9 336.9C205.2 328.9 202.2 320.7 198.8 312.6C192.2 296.4 185.4 280.3 178.9 264.1C172.2 247.9 165.5 231.7 158.9 215.5C155.5 207.4 152.3 199.3 148.9 191.2C147.3 187.2 145.6 183.1 143.9 179.1C142.2 175.1 140.7 171.0 138.9 167.0C132.3 150.8 125.7 134.5 118.9 118.4C115.8 110.2 112.3 102.2 109.0 94.1C105.6 85.6 102.4 77.3 96.4 69.9C84.3 54.5 67.2 45.8 48.6 44.1C40.2 43.6 31.7 44.3 24.4 46.8C16.0 49.2 8.2 53.1 0.1 56.2ZM334.8 282.0C333.6 281.6 333.3 278.6 332.5 277.5C331.8 275.9 331.3 274.2 330.5 272.6C329.2 269.4 327.8 266.2 326.6 262.9C323.8 256.5 321.1 249.9 318.6 243.4C313.0 230.4 307.9 217.2 302.4 204.2C291.8 178.1 281.0 152.1 270.2 126.0C265.0 112.9 259.5 99.9 254.2 86.9C251.6 79.9 248.4 73.4 243.8 67.2C238.7 60.7 232.1 54.6 225.1 50.8C222.1 48.6 218.6 47.0 215.2 45.8C212.2 44.3 208.9 43.3 205.5 42.6C199.4 41.0 192.5 40.5 186.0 41.0C179.0 41.1 172.6 43.0 166.4 45.0C163.2 46.6 159.8 47.6 156.6 49.1C153.5 50.6 149.8 51.4 147.0 53.4C173.6 118.0 200.1 182.7 226.8 247.4C228.3 251.4 230.0 255.5 231.8 259.5C233.3 263.6 234.9 267.7 236.8 271.6C240.0 279.8 243.2 287.9 246.8 295.9C248.2 300.0 249.9 304.0 251.6 308.0C253.2 312.1 254.9 316.1 256.6 320.1C259.9 328.7 263.3 337.0 269.2 344.4C275.7 352.6 283.9 359.0 292.6 363.4C300.1 366.8 308.1 369.4 316.9 369.9C325.1 370.7 333.4 369.7 341.1 367.6C345.2 366.2 349.2 364.5 353.2 363.0C355.3 362.1 357.3 361.2 359.4 360.4C361.3 359.4 363.7 359.1 365.4 357.6C360.9 346.7 356.5 335.7 351.9 324.9C353.2 313.9 355.1 303.1 356.9 292.2C358.9 281.3 361.0 270.4 363.5 259.6C366.1 248.6 369.1 237.7 372.4 227.0C380.2 203.8 389.7 180.9 407.4 161.9C416.5 152.3 427.5 144.8 439.2 140.1C444.5 137.9 450.0 136.2 455.6 134.9C458.3 134.1 461.1 133.8 463.8 133.1C466.4 133.1 469.4 131.6 471.9 132.2C470.4 133.3 467.4 134.3 465.4 135.2C463.1 136.5 460.8 137.8 458.5 139.1C453.7 142.2 449.1 145.8 444.8 149.9C436.1 158.2 429.1 167.4 423.2 177.0C417.7 185.9 413.2 195.1 409.0 204.5C405.3 213.5 401.6 222.6 398.9 232.0C395.7 241.0 393.5 250.3 391.1 259.6C389.2 268.7 387.2 277.8 385.9 287.1C384.5 296.2 383.4 305.3 383.0 314.6C382.8 319.3 382.7 323.8 383.0 328.4C383.3 333.0 383.4 338.9 386.6 342.0C390.9 342.5 394.4 339.7 397.9 337.8C401.7 335.4 405.3 332.5 409.0 329.8C416.5 323.9 423.9 317.2 431.0 310.6C445.8 296.8 459.8 281.8 472.8 267.1C496.9 239.3 519.1 210.0 538.2 179.2C547.3 164.7 555.8 149.8 563.1 134.5C566.7 127.1 570.1 119.7 573.2 112.1C576.3 104.8 579.0 97.3 581.8 89.9C583.8 82.4 586.4 75.2 588.0 67.5C590.0 60.3 591.3 52.7 592.5 45.1C593.5 37.7 594.2 30.2 594.4 22.8C594.6 15.0 594.1 7.9 593.6 0.5C591.6 0.5 589.3 2.8 587.4 3.8C585.3 4.7 583.4 6.2 581.2 7.1C577.3 9.7 573.1 11.7 569.0 14.0C564.9 16.1 561.0 18.5 556.8 20.2C552.8 22.3 548.7 24.6 544.5 26.1C528.5 34.3 511.8 40.7 495.5 48.0C493.4 48.6 491.3 49.7 489.2 50.5C487.2 51.2 485.2 52.3 483.1 53.0C479.0 54.6 475.0 56.5 470.9 58.0C466.8 59.8 462.8 61.7 458.6 63.1C454.6 65.1 450.5 66.8 446.4 68.5C438.2 72.3 430.0 76.0 421.9 80.0C413.6 84.3 405.4 88.7 397.4 93.6C380.5 104.1 363.0 118.0 351.1 134.9C340.3 149.7 333.8 166.1 330.1 183.9C327.2 199.6 326.3 216.6 327.8 233.0C328.2 241.4 329.3 249.4 330.5 257.5C331.2 261.6 331.8 265.8 332.8 269.8C332.9 271.9 333.5 273.8 334.0 275.9C333.8 278.0 335.6 280.1 334.8 282.0Z"/></svg>`;
  const halaman = document.body.dataset.halaman || "";
  const T = WA.t || (k => k);
  // Menu utama. Item dengan "sub" tampil sebagai menu turun.
  const MENU = [
    [null, "nav.tentang", "tentang", [["tentang", "nav.profil", "tentang"], ["tentang#tim", "nav.tim", ""], ["tentang#mitra", "nav.mitra", ""]]],
    ["./#proyek", "nav.program", "proyek"], ["kegiatan", "nav.kegiatan", "kegiatan"],
    [null, "nav.publikasi", "publikasi", [["artikel", "nav.artikel", "artikel"], ["kajian", "nav.kajian", "kajian"]]],
    ["galeri", "nav.galeri", "galeri"], ["./#kontak", "nav.kontak", "kontak"]
  ];
  const KAKI = [["tentang", "nav.profil"], ["tentang#tim", "nav.tim"], ["tentang#mitra", "nav.mitra"], ["./#proyek", "nav.program"], ["kegiatan", "nav.kegiatan"], ["artikel", "nav.artikel"], ["kajian", "nav.kajian"], ["galeri", "nav.galeri"], ["./#kontak", "nav.kontak"]];
  const tautan = h => (halaman === "beranda" ? h.replace("./#", "#") : halaman === "tentang" ? h.replace(/^tentang#/, "#") : h);
  const kini = k => (k === halaman ? ' aria-current="page"' : "");
  const pilihBahasa = `<div class="bahasa" role="group" aria-label="${T("bahasa.pilih")}">${[["id", "ID", "Bahasa Indonesia"], ["en", "EN", "English"]].map(([k, n, l]) => `<button type="button" data-bahasa="${k}" aria-pressed="${(WA.bahasa || "id") === k}" aria-label="${l}" lang="${k}">${n}</button>`).join("")}</div>`;

  document.body.insertAdjacentHTML("afterbegin", `<a class="lewati" href="#isi">${T("lewati")}</a>
  <header class="kepala"><div class="wadah">
    <a class="merek" href="./" aria-label="${T("nav.beranda")}">${WA.logo}<span>Wana Aksara<br>Indonesia</span></a>
    <button class="buka" aria-expanded="false" aria-controls="menu" aria-label="${T("nav.menu")}"><i></i><i></i></button>
    <nav class="menu" id="menu" aria-label="Utama">
      ${MENU.map(([h, n, k, sub]) => sub
        ? `<div class="sub${sub.some(x => x[2] && x[2] === halaman) ? " aktif" : ""}"><button type="button" class="sub-buka" aria-expanded="false">${T(n)}<svg viewBox="0 0 12 8" width="12" height="8" aria-hidden="true"><path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2"/></svg></button><div class="sub-isi">${sub.map(([h2, n2, k2]) => `<a href="${tautan(h2)}"${k2 ? kini(k2) : ""}>${T(n2)}</a>`).join("")}</div></div>`
        : `<a href="${tautan(h)}"${kini(k)}>${T(n)}</a>`).join("")}
      ${pilihBahasa}
      <a class="masuk" href="masuk">${T("nav.masuk")}</a>
    </nav></div></header>`);
  document.body.insertAdjacentHTML("beforeend", `<footer class="kaki"><div class="wadah">
    <div class="kaki-atas"><div class="besar">${T("kaki.slogan")}</div>
    <nav aria-label="${T("kaki.utama")}">${KAKI.map(([h, n]) => `<a href="${tautan(h)}">${T(n)}</a>`).join("")}
      <a href="https://www.instagram.com/${esc(cfg.instagram)}/" rel="noopener" target="_blank">Instagram</a>
      <a href="https://wa.me/${esc(cfg.whatsapp)}" rel="noopener" target="_blank">WhatsApp</a></nav></div>
    <div class="kaki-bawah"><span>© ${new Date().getFullYear()} ${esc(cfg.nama)}</span><span>${esc(cfg.alamat)}</span></div>
  </div></footer>`);
  document.querySelectorAll("[data-bahasa]").forEach(b => (b.onclick = () => { if (b.getAttribute("aria-pressed") !== "true") WA.gantiBahasa(b.dataset.bahasa); }));
  // Menu turun Publikasi: klik untuk buka/tutup, tutup saat klik di luar
  document.querySelectorAll(".sub").forEach(d => {
    const b = d.querySelector(".sub-buka"), set = v => { b.setAttribute("aria-expanded", v); d.classList.toggle("terbuka", v); };
    b.addEventListener("click", e => { e.stopPropagation(); set(b.getAttribute("aria-expanded") !== "true"); });
    d.addEventListener("keydown", e => { if (e.key === "Escape") { set(false); b.focus(); } });
    document.addEventListener("click", e => { if (!d.contains(e.target)) set(false); });
  });

  const kepala = document.querySelector(".kepala"), buka = kepala.querySelector(".buka"), menu = kepala.querySelector(".menu");
  const aturMenu = v => { buka.setAttribute("aria-expanded", v); menu.classList.toggle("terbuka", v); kepala.classList.toggle("terbuka", v); };
  buka.addEventListener("click", () => aturMenu(buka.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", e => e.target.closest("a") && aturMenu(false));
  document.addEventListener("keydown", e => { if (e.key === "Escape" && menu.classList.contains("terbuka")) { aturMenu(false); buka.focus(); } });
  const padat = () => kepala.classList.toggle("padat", window.scrollY > 24);
  addEventListener("scroll", padat, { passive: true }); padat();
  WA.akun.saya().then(s => { if (s) { const a = menu.querySelector(".masuk"); a.textContent = T("nav.dasbor"); a.href = "dashboard"; } }).catch(() => {});

  /* ---------- Gerak ---------- */
  const tenang = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const bisa = !tenang && window.gsap && window.Motion;
  WA.bisaGerak = bisa;

  // Lenis: gulir halus, disinkronkan dengan ScrollTrigger
  if (bisa && window.Lenis) {
    const lenis = (WA.lenis = new Lenis({ lerp: 0.11, anchors: { offset: -84 } }));
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // Pecah teks menjadi kata tanpa merusak elemen di dalamnya (misalnya <mark>)
  WA.pecahKata = (el, bungkus) => {
    el.setAttribute("aria-label", el.textContent.replace(/\s+/g, " ").trim());
    if (!/^H[1-6]$/.test(el.tagName)) el.setAttribute("role", "text");
    const hasil = [], jalan = n => [...n.childNodes].forEach(c => {
      if (c.nodeType === 3) {
        const f = document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(k => {
          if (!k) return;
          if (/^\s+$/.test(k)) return f.append(" ");
          const luar = document.createElement("span"); luar.setAttribute("aria-hidden", "true");
          if (bungkus) { luar.className = "kt"; const dalam = document.createElement("span"); dalam.textContent = k; luar.append(dalam); hasil.push(dalam); }
          else { luar.textContent = k; hasil.push(luar); }
          f.append(luar);
        });
        c.replaceWith(f);
      } else if (c.nodeType === 1) jalan(c);
    });
    jalan(el); return hasil;
  };

  // GSAP + ScrollTrigger: judul muncul per kata saat digulir
  WA.judul = (akar = document) => {
    if (!bisa) return;
    akar.querySelectorAll("[data-kata]:not([data-siap])").forEach(el => {
      el.dataset.siap = "1";
      const kata = WA.pecahKata(el, true);
      gsap.from(kata, {
        yPercent: 115, rotate: 5, transformOrigin: "0 100%", duration: 0.9, ease: "power4.out", stagger: 0.07,
        delay: el.tagName === "H1" ? 0.15 : 0,
        scrollTrigger: { trigger: el, start: "top 86%", once: true }
      });
    });
  };

  // Motion: kartu masuk dan hover
  WA.kartu = (akar = document) => {
    if (!bisa) return;
    const { animate, inView, hover } = Motion;
    const daftar = [...akar.querySelectorAll("[data-kartu]:not([data-siap])")];
    daftar.forEach((el, i) => {
      el.dataset.siap = "1";
      if (el.getBoundingClientRect().top > innerHeight * 0.4) {
        el.style.opacity = 0;
        inView(el, () => { animate(el, { opacity: [0, 1], y: [48, 0] }, { type: "spring", stiffness: 110, damping: 20, delay: (i % 3) * 0.07 }); }, { amount: 0.12 });
      }
      const g = el.querySelector(".bingkai img, .bingkai svg");
      if (g) hover(el, () => {
        animate(g, { scale: 1.06 }, { type: "spring", stiffness: 170, damping: 20 });
        return () => animate(g, { scale: 1 }, { type: "spring", stiffness: 170, damping: 24 });
      });
    });
    ScrollTrigger.refresh();
  };
  document.fonts.ready.then(() => bisa && ScrollTrigger.refresh());
  addEventListener("load", () => bisa && ScrollTrigger.refresh());

  /* ---------- Potongan tampilan ---------- */
  const gambar = (u, alt = "") => (WA.url(u) ? `<img src="${WA.url(u)}" alt="${esc(alt)}" loading="lazy" decoding="async">` : "");
  const alamat = t => `baca?t=${encodeURIComponent(t.slug)}`;
  WA.gambar = gambar;
  WA.info = t => `<div class="info">${t.topik ? `<b>${esc(t.topik)}</b>` : ""}<span>${WA.tgl(t.tanggal)}</span>${t.berkas ? "<span>PDF</span>" : ""}${WA.bahasa === "en" && !String(t.judul_en || "").trim() ? '<span lang="id">ID</span>' : ""}</div>`;
  WA.kartuArtikel = (t, kelas = "") => `<a class="kartu ${kelas}" href="${alamat(t)}" data-kartu><div class="bingkai">${gambar(t.sampul)}</div>
    <div><h3><span>${esc(WA.tx(t, "judul"))}</span></h3><p>${esc(WA.tx(t, "ringkasan"))}</p>${WA.info(t)}</div></a>`;
  WA.barisKajian = t => `<a class="kajian-baris" href="${alamat(t)}" data-kartu><div class="bingkai">${gambar(t.sampul)}</div>
    <div><h3><span>${esc(WA.tx(t, "judul"))}</span></h3>${WA.info(t)}</div><p>${esc(WA.tx(t, "ringkasan"))}</p></a>`;
  const STATUS = { rencana: [T("st.rencana"), ""], berjalan: [T("st.giat_berjalan"), "hijau"], selesai: [T("st.selesai"), "merah"] };
  WA.kartuGiat = k => {
    const s = STATUS[k.status] || STATUS.rencana, waktu = [WA.tgl(k.mulai), WA.tgl(k.selesai)].filter(Boolean).join(" " + T("sampai") + " ");
    return `<article class="giat-kartu" data-kartu><div class="bingkai">${gambar(k.sampul)}</div><div class="teks">
      <span class="label ${k.status === "selesai" ? "" : s[1]}">${s[0]}</span><h3>${esc(WA.tx(k, "judul"))}</h3><p>${esc(WA.tx(k, "deskripsi"))}</p>
      ${k.lokasi || waktu ? `<dl>${k.lokasi ? `<div><dt>${T("giat.lokasi")}</dt><dd>${esc(k.lokasi)}</dd></div>` : ""}${waktu ? `<div><dt>${T("giat.waktu")}</dt><dd>${waktu}</dd></div>` : ""}</dl>` : ""}</div></article>`;
  };
  WA.kosong = t => `<p class="kosong">${esc(t)}</p>`;
  WA.gagal = e => WA.kosong(T("umum.gagal") + " " + WA.pesanGalat(e));

  WA.judul();
  WA.kartu();
})();
