(async function () {
  const WA = window.WA, $ = s => document.querySelector(s);

  /* Cincin aksara: visi dan misi ditulis melingkar seperti lingkar tahun pohon */
  const CINCIN = [
    [452, "Komunitas literasi dan advokasi yang menjembatani ilmu kehutanan, praktik industri, dan regulasi hukum untuk pengelolaan hutan Indonesia yang berkelanjutan dan berkeadilan. ", 1],
    [494, "Mengembangkan literasi kehutanan dan hukum lingkungan secara terintegrasi. Menerjemahkan hasil kajian ilmiah menjadi rekomendasi kebijakan bagi pengelolaan hutan Indonesia. ", -1],
    [536, "Melakukan advokasi berbasis data dan literasi terhadap isu kehutanan strategis. Membangun ruang kolaborasi lintas disiplin antara akademisi, praktisi, dan regulator di Indonesia. ", 1]
  ];
  const svg = $(".cincin");
  svg.innerHTML = CINCIN.map(([r], i) => `<path id="jalur${i}" fill="none" d="M620 ${620 + r}a${r} ${r} 0 1 1 .01 0"/>`).join("") +
    CINCIN.map(([r, t], i) => `<g data-cincin="${i}"><text textLength="${Math.floor(2 * Math.PI * r) - 8}"><textPath href="#jalur${i}" textLength="${Math.floor(2 * Math.PI * r) - 8}">${WA.esc(t)}</textPath></text></g>`).join("");

  if (WA.bisaGerak) {
    svg.querySelectorAll("[data-cincin]").forEach((g, i) => {
      const arah = CINCIN[i][2];
      gsap.from(g, { opacity: 0, duration: 1.1, delay: 0.5 + i * 0.16, ease: "power1.out" });
      gsap.fromTo(g, { rotation: -24 * arah, svgOrigin: "620 620" }, { rotation: 0, svgOrigin: "620 620", duration: 2.4, delay: 0.3, ease: "power3.out",
        onComplete: () => gsap.fromTo(g, { rotation: 0, svgOrigin: "620 620" }, { rotation: (34 + i * 12) * arah, svgOrigin: "620 620", ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.8 } }) });
    });
    // Pernyataan: tiap kata menebal mengikuti gulir, lalu stabilo menyapu tiga kata kunci
    const p = $(".pernyataan"), kata = WA.pecahKata(p, false);
    const tl = gsap.timeline({ scrollTrigger: { trigger: p, start: "top 80%", end: "bottom 55%", scrub: 0.5 } });
    tl.from(kata, { opacity: 0.16, stagger: 0.1, duration: 0.3, ease: "none" });
    p.querySelectorAll("mark").forEach(m => tl.fromTo(m, { "--sapu": "0%" }, { "--sapu": "100%", duration: 0.7, ease: "power1.inOut" }, kata.indexOf(m.querySelector("span")) * 0.1));
  }

  const isi = async (sel, ambil, gambar, kosong) => {
    const el = $(sel);
    try { const r = await ambil(); el.innerHTML = r.length ? gambar(r) : WA.kosong(kosong); } catch (e) { el.innerHTML = WA.gagal(e); }
    WA.kartu(el);
  };
  const tulisan = (jenis, batas) => () => WA.data.daftar("tulisan", { saring: { jenis, status: "terbit" }, urut: "tanggal", turun: true, batas });
  isi("#daftar-kegiatan", () => WA.data.daftar("kegiatan", { saring: { terbit: true }, urut: "urutan", batas: 2 }), r => r.map(WA.kartuGiat).join(""), "Belum ada kegiatan yang diumumkan.");
  isi("#daftar-artikel", tulisan("artikel", 3), r => r.map((t, i) => WA.kartuArtikel(t, r.length > 2 ? (i ? "samping" : "utama") : "")).join(""), "Artikel pertama sedang disiapkan.");
  isi("#daftar-kajian", tulisan("kajian", 4), r => r.map(WA.barisKajian).join(""), "Kajian pertama sedang disiapkan.");
  isi("#daftar-tim", () => WA.data.daftar("tim", { urut: "urutan" }), r => r.map(o => `<div class="orang" data-kartu><div class="bingkai">${WA.gambar(o.foto, "Foto " + o.nama) || WA.logo}</div><h3>${WA.esc(o.nama)}</h3>${o.jabatan ? `<p class="jabatan">${WA.esc(o.jabatan)}</p>` : ""}${o.divisi ? `<p>${WA.esc(o.divisi)}</p>` : ""}${WA.url(o.linkedin) ? `<a class="linkedin" href="${WA.url(o.linkedin)}" target="_blank" rel="noopener" aria-label="Profil LinkedIn ${WA.esc(o.nama)}">LinkedIn</a>` : ""}</div>`).join(""), "Daftar tim sedang disusun.");

  const f = $("#borang-kontak"), kabar = $("#kabar-kontak");
  f.addEventListener("submit", async e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(f)), b = f.querySelector("button");
    if (d.situs) return;
    b.disabled = true;
    try {
      await WA.data.kirimPesan({ nama: d.nama.trim(), email: d.email.trim(), isi: d.isi.trim() });
      f.reset(); kabar.className = "kabar"; kabar.textContent = "Pesan terkirim. Kami akan membalas lewat email.";
    } catch (x) { kabar.className = "kabar salah"; kabar.textContent = "Pesan belum terkirim. " + WA.pesanGalat(x) + " Kamu juga bisa menghubungi kami lewat WhatsApp."; }
    kabar.hidden = false; b.disabled = false;
  });
  // Gulir ulang ke bagian tujuan setelah isi selesai dimuat
  if (location.hash.length > 1) setTimeout(() => { const t = document.getElementById(location.hash.slice(1)); if (t) WA.lenis ? WA.lenis.scrollTo(t, { immediate: true, offset: -84 }) : t.scrollIntoView(); }, 500);
})();
