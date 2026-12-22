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
  const gambar = () => {
    tampil = penuh ? semua.filter(g => !pilih || g.kategori === pilih) : semua.slice(0, innerWidth < 700 ? 7 : 9);
    el.innerHTML = tampil.map((g, i) => `<button type="button" class="galeri-item" data-i="${i}" aria-label="${esc(T("galeri.buka"))}: ${esc(judul(g) || g.kategori || i + 1)}">
      <img src="${WA.url(g.gambar)}" alt="${esc(judul(g))}" loading="lazy" decoding="async">
      ${judul(g) || g.kategori ? `<span class="galeri-ket">${g.kategori ? `<small>${esc(g.kategori)}</small>` : ""}${judul(g) ? `<b>${esc(judul(g))}</b>` : ""}</span>` : ""}</button>`).join("");
    if (WA.bisaGerak) {
      const { animate, inView } = Motion;
      el.querySelectorAll(".galeri-item").forEach((b, i) => { b.style.opacity = 0; inView(b, () => { animate(b, { opacity: [0, 1], scale: [0.94, 1] }, { duration: 0.6, delay: (i % 6) * 0.05, ease: [0.22, 1, 0.36, 1] }); }, { amount: 0.15 }); });
      window.ScrollTrigger && ScrollTrigger.refresh();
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
  d.className = "lightbox";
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
  el.addEventListener("click", e => { const b = e.target.closest(".galeri-item"); if (b) buka(+b.dataset.i, b); });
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
