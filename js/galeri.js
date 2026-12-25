/* Galeri foto: ringkasan di beranda dan halaman galeri penuh, dengan penampil foto (lightbox) */
(async function () {
  const WA = window.WA, { esc } = WA, T = WA.t;
  const el = document.getElementById("daftar-galeri");
  if (!el) return;
  const penuh = el.classList.contains("penuh"), saring = document.getElementById("galeri-saring");
  let semua = [], tampil = [], pilih = "";
  try { semua = await WA.data.daftar("galeri", { urut: "urutan" }); } catch (e) { el.innerHTML = WA.gagal(e); return; }
  semua.sort((a, b) => (a.urutan || 0) - (b.urutan || 0) || String(b.tanggal || "").localeCompare(String(a.tanggal || "")));
  if (!semua.length) { el.innerHTML = WA.kosong(T("galeri.kosong")); if (!penuh) el.closest("section").querySelector(".taut")?.remove(); return; }

  const judul = g => WA.tx(g, "judul");
  const isiItem = (g, i, salinan) => `<button type="button" class="galeri-item" data-i="${i}"${salinan ? ' aria-hidden="true" tabindex="-1"' : ` aria-label="${esc(T("galeri.buka"))}: ${esc(judul(g) || g.kategori || i + 1)}"`}>
      <img src="${WA.url(g.gambar)}" alt="${salinan ? "" : esc(judul(g))}" loading="lazy" decoding="async" draggable="false">
      ${judul(g) || g.kategori ? `<span class="galeri-ket">${g.kategori ? `<small>${esc(g.kategori)}</small>` : ""}${judul(g) ? `<b>${esc(judul(g))}</b>` : ""}</span>` : ""}</button>`;
  // Beranda: dua baris foto yang terus berjalan berlawanan arah. Bisa digeser, melambat saat disorot, dan ikut laju gulir halaman.
  const jalan = () => {
    tampil = semua.slice(0, 24);
    const baris = tampil.length >= 6 ? [tampil.filter((_, i) => i % 2 === 0), tampil.filter((_, i) => i % 2 === 1)] : [tampil];
    el.classList.add("galeri-jalan"); el.classList.remove("ringkas");
    el.innerHTML = baris.map(r => {
      const ulang = Math.max(1, Math.ceil(10 / r.length)), set = Array.from({ length: ulang }, () => r).flat();
      return `<div class="galeri-baris"><div class="galeri-trek">${[0, 1].map(k => set.map((g, j) => isiItem(g, tampil.indexOf(g), k > 0 || j >= r.length)).join("")).join("")}</div></div>`;
    }).join("");
    if (!WA.bisaGerak) return;
    let dorong = 0;
    if (WA.lenis) WA.lenis.on("scroll", e => (dorong = Math.max(-40, Math.min(40, e.velocity || 0))));
    el.querySelectorAll(".galeri-baris").forEach((b, ri) => {
      const trek = b.querySelector(".galeri-trek"), arah = ri % 2 ? 1 : -1;
      let x = arah > 0 ? -trek.scrollWidth / 2 : 0, laju = 38, sasaran = 38, seret = null, terlihat = false, akhir = performance.now();
      const lebar = () => trek.scrollWidth / 2;
      const langkah = t => {
        const dt = Math.min(0.05, (t - akhir) / 1000); akhir = t;
        laju += (sasaran - laju) * 0.06;
        if (!seret) x += arah * (laju + Math.abs(dorong) * 6) * dt;
        const w = lebar(); if (w > 0) { while (x <= -w) x += w; while (x > 0) x -= w; }
        trek.style.transform = `translate3d(${x}px,0,0)`;
        dorong *= 0.92;
        if (terlihat) requestAnimationFrame(langkah);
      };
      new IntersectionObserver(es => { const v = es[0].isIntersecting; if (v && !terlihat) { terlihat = true; akhir = performance.now(); requestAnimationFrame(langkah); } else if (!v) terlihat = false; }).observe(b);
      b.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") sasaran = 6; });
      b.addEventListener("pointerleave", () => (sasaran = 38));
      b.addEventListener("focusin", () => (sasaran = 0)); b.addEventListener("focusout", () => (sasaran = 38));
      b.addEventListener("pointerdown", e => { seret = { x0: e.clientX, xs: x, pindah: false, id: e.pointerId }; b.classList.add("diseret"); });
      b.addEventListener("pointermove", e => {
        if (!seret) return; const dx = e.clientX - seret.x0;
        if (!seret.pindah && Math.abs(dx) > 6) { seret.pindah = true; try { b.setPointerCapture(seret.id); } catch (er) {} }
        if (seret.pindah) x = seret.xs + dx;
      });
      const lepas = () => { if (seret && seret.pindah) b.dataset.baruSeret = "1"; seret = null; b.classList.remove("diseret"); setTimeout(() => delete b.dataset.baruSeret, 60); };
      b.addEventListener("pointerup", lepas); b.addEventListener("pointercancel", lepas);
    });
  };
  const gambar = () => {
    if (!penuh) return jalan();
    tampil = semua.filter(g => !pilih || g.kategori === pilih);
    el.innerHTML = tampil.map((g, i) => isiItem(g, i)).join("");
    if (WA.bisaGerak) {
      const { animate, inView } = Motion;
      el.querySelectorAll(".galeri-item").forEach((b, i) => { b.style.opacity = 0; inView(b, () => { animate(b, { opacity: [0, 1], scale: [0.94, 1] }, { duration: 0.6, delay: (i % 6) * 0.05, ease: [0.22, 1, 0.36, 1] }); }, { amount: 0.15 }); });
      window.ScrollTrigger && ScrollTrigger.refresh();
      // Miring sedikit mengikuti kursor
      if (matchMedia("(hover: hover)").matches) el.querySelectorAll(".galeri-item").forEach(b => {
        b.addEventListener("pointermove", e => { const r = b.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5; b.style.transform = `perspective(800px) rotateX(${(-py * 6).toFixed(2)}deg) rotateY(${(px * 6).toFixed(2)}deg) translateY(-4px)`; });
        b.addEventListener("pointerleave", () => (b.style.transform = ""));
      });
    }
  };
  if (penuh && saring) {
    const kat = [...new Set(semua.map(g => g.kategori).filter(Boolean))];
    if (kat.length > 1) {
      saring.hidden = false;
      saring.innerHTML = ["", ...kat].map(k => `<button type="button" data-k="${esc(k)}" aria-pressed="${!k}">${esc(k || T("saring.semua"))}</button>`).join("");
      saring.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; pilih = b.dataset.k; saring.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); gambar(); });
    }
  }
  gambar();

  /* ---------- Penampil foto ---------- */
  const d = document.createElement("dialog");
  d.className = "lightbox"; d.setAttribute("data-lenis-prevent", "");
  d.innerHTML = `<div class="lb-atas"><span class="lb-hitung" aria-live="polite"></span><button type="button" class="lb-tutup" aria-label="${T("galeri.tutup")}">×</button></div>
    <figure class="lb-foto"><img alt=""><figcaption></figcaption></figure>
    <button type="button" class="lb-geser lb-kiri" aria-label="${T("galeri.sebelum")}"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4"/></svg></button>
    <button type="button" class="lb-geser lb-kanan" aria-label="${T("galeri.sesudah")}"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.4"/></svg></button>`;
  document.body.append(d);
  const img = d.querySelector("img"), ket = d.querySelector("figcaption"), hitung = d.querySelector(".lb-hitung");
  let kini = 0, asal = null;
  const isi = (i, arah) => {
    kini = (i + tampil.length) % tampil.length;
    const g = tampil[kini];
    img.src = WA.url(g.gambar); img.alt = judul(g);
    ket.innerHTML = [g.kategori ? `<small>${esc(g.kategori)}</small>` : "", judul(g) ? `<b>${esc(judul(g))}</b>` : "", g.tanggal ? `<span>${WA.tgl(g.tanggal)}</span>` : ""].join("");
    hitung.textContent = `${kini + 1} / ${tampil.length}`;
    d.querySelectorAll(".lb-geser").forEach(b => (b.hidden = tampil.length < 2));
    [1, -1].forEach(k => { const n = tampil[(kini + k + tampil.length) % tampil.length]; if (n) new Image().src = WA.url(n.gambar); });
    if (WA.bisaGerak && arah) Motion.animate(img, { opacity: [0, 1], x: [arah * 40, 0] }, { duration: 0.35, ease: [0.22, 1, 0.36, 1] });
  };
  const buka = (i, dari) => {
    asal = dari; isi(i); d.showModal(); document.documentElement.classList.add("terkunci"); WA.lenis && WA.lenis.stop();
    if (WA.bisaGerak) Motion.animate(d.querySelector(".lb-foto"), { opacity: [0, 1], scale: [0.96, 1] }, { duration: 0.3 });
  };
  d.addEventListener("close", () => { document.documentElement.classList.remove("terkunci"); WA.lenis && WA.lenis.start(); asal && asal.focus(); });
  el.addEventListener("click", e => { const b = e.target.closest(".galeri-item"); if (!b || b.closest("[data-baru-seret]")) return; buka(+b.dataset.i, b); });
  d.querySelector(".lb-tutup").onclick = () => d.close();
  d.querySelector(".lb-kiri").onclick = () => isi(kini - 1, -1);
  d.querySelector(".lb-kanan").onclick = () => isi(kini + 1, 1);
  d.addEventListener("click", e => { if (e.target === d) d.close(); });
  d.addEventListener("keydown", e => { if (e.key === "ArrowLeft") isi(kini - 1, -1); if (e.key === "ArrowRight") isi(kini + 1, 1); });
  // Geser dengan jari
  let x0 = null;
  d.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse") x0 = e.clientX; });
  d.addEventListener("pointerup", e => { if (x0 == null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 50) dx < 0 ? isi(kini + 1, 1) : isi(kini - 1, -1); });
})();
