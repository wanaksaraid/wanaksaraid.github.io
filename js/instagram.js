/* Unggahan Instagram terbaru di beranda. Data diisi otomatis oleh Edge Function sinkron-instagram. */
(async function () {
  const WA = window.WA, { esc } = WA, T = WA.t;
  const el = document.getElementById("daftar-ig");
  if (!el) return;
  const IKON = {
    VIDEO: `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>`,
    CAROUSEL_ALBUM: `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><rect x="7" y="7" width="13" height="13" rx="2"/><path d="M4 16V5a1 1 0 0 1 1-1h11"/></svg>`
  };
  const gambar = r => {
    if (!r.length) { el.innerHTML = WA.kosong(T("ig.kosong")); return; }
    el.innerHTML = r.map(p => {
      const ket = String(p.keterangan || "").replace(/\s+/g, " ").trim();
      return `<a class="ig-item" href="${WA.url(p.tautan) || "https://www.instagram.com/" + esc(WA.cfg.instagram || "wanaksara.id") + "/"}" target="_blank" rel="noopener" aria-label="${esc(T("ig.lihat"))}${ket ? ": " + esc(ket.slice(0, 90)) : ""}">
        ${WA.url(p.gambar) ? `<img src="${WA.url(p.gambar)}" alt="" loading="lazy" decoding="async">` : ""}
        ${IKON[p.jenis] ? `<span class="ig-jenis" title="${p.jenis === "VIDEO" ? T("ig.video") : T("ig.album")}">${IKON[p.jenis]}</span>` : ""}
        <span class="ig-ket"><span>${esc(ket.slice(0, 140))}${ket.length > 140 ? "…" : ""}</span>${p.waktu ? `<small>${WA.tgl(p.waktu, 1)}</small>` : ""}</span></a>`;
    }).join("");
    if (WA.bisaGerak) {
      const { animate, inView } = Motion;
      el.querySelectorAll(".ig-item").forEach((a, i) => { a.style.opacity = 0; inView(a, () => { animate(a, { opacity: [0, 1], y: [30, 0] }, { duration: 0.55, delay: (i % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }); }, { amount: 0.15 }); });
    }
  };
  const ambil = () => WA.data.daftar("instagram", { urut: "waktu", turun: true, batas: 8 });
  let r = [];
  try { r = await ambil(); } catch (e) { el.innerHTML = WA.gagal(e); return; }
  gambar(r);
  // Minta server memperbarui bila data sudah lebih dari 1 jam (tidak mengganggu tampilan bila gagal)
  const terbaru = r.reduce((a, p) => Math.max(a, Date.parse(p.disimpan || 0) || 0), 0);
  if (WA.data.sinkronInstagram && Date.now() - terbaru > 3600e3) {
    try { const h = await WA.data.sinkronInstagram(); if (h && h.baru > 0) gambar(await ambil()); } catch (e) { console.info("Instagram belum tersinkron:", e.message); }
  }
})();
