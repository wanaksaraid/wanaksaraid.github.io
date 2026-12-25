/* Mitra kolaborasi di beranda: saring per kategori, kartu berbalik saat disorot, detail saat diklik */
(async function () {
  const WA = window.WA, { esc } = WA, T = WA.t;
  const el = document.getElementById("daftar-mitra"), saring = document.getElementById("mitra-saring");
  if (!el) return;
  let semua = [], pilih = "";
  try { semua = (await WA.data.daftar("mitra", { urut: "urutan" })).filter(m => m.tampil !== false); } catch (e) { el.innerHTML = WA.gagal(e); return; }
  if (!semua.length) { el.innerHTML = WA.kosong(T("mitra.kosong")); return; }

  const inisial = n => String(n).split(/\s+/).filter(w => /^[A-Za-z0-9]/.test(w)).slice(0, 3).map(w => w[0]).join("").toUpperCase();
  const logo = m => (WA.url(m.logo) ? `<img src="${WA.url(m.logo)}" alt="" loading="lazy" decoding="async">` : `<span class="mitra-inisial" aria-hidden="true">${esc(inisial(m.nama))}</span>`);
  const desk = m => WA.tx(m, "deskripsi");
  const gambar = () => {
    const r = semua.filter(m => !pilih || m.kategori === pilih);
    el.innerHTML = r.map(m => `<button type="button" class="mitra-kartu" data-id="${m.id}" aria-label="${esc(T("mitra.detail", { n: m.nama }))}">
      <span class="mitra-muka">${logo(m)}<span class="mitra-nama">${esc(m.nama)}</span></span>
      <span class="mitra-belakang">${m.kategori ? `<small>${esc(m.kategori)}</small>` : ""}<b>${esc(m.nama)}</b>${desk(m) ? `<span>${esc(desk(m).slice(0, 120))}${desk(m).length > 120 ? "…" : ""}</span>` : ""}</span></button>`).join("");
    if (WA.bisaGerak) {
      const { animate, inView } = Motion;
      el.querySelectorAll(".mitra-kartu").forEach((b, i) => { b.style.opacity = 0; inView(b, () => { animate(b, { opacity: [0, 1], y: [24, 0] }, { type: "spring", stiffness: 120, damping: 18, delay: (i % 8) * 0.04 }); }, { amount: 0.2 }); });
    }
  };
  const kat = [...new Set(semua.map(m => m.kategori).filter(Boolean))];
  if (kat.length > 1 && saring) {
    saring.hidden = false;
    saring.innerHTML = ["", ...kat].map(k => `<button type="button" data-k="${esc(k)}" aria-pressed="${!k}">${esc(k || T("mitra.semua"))}<i>${k ? semua.filter(m => m.kategori === k).length : semua.length}</i></button>`).join("");
    saring.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; pilih = b.dataset.k; saring.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); gambar(); });
  }
  gambar();

  // Detail mitra
  el.addEventListener("click", e => {
    const b = e.target.closest(".mitra-kartu"); if (!b) return;
    const m = semua.find(x => x.id === b.dataset.id), d = document.createElement("dialog");
    d.className = "mitra-dialog"; d.setAttribute("data-lenis-prevent", "");
    d.innerHTML = `<button type="button" class="lb-tutup" aria-label="${T("galeri.tutup")}">×</button><div class="mitra-dialog-logo">${logo(m)}</div>
      ${m.kategori ? `<small>${esc(m.kategori)}</small>` : ""}<h3>${esc(m.nama)}</h3>${desk(m) ? `<p>${esc(desk(m))}</p>` : ""}
      ${WA.url(m.tautan) ? `<a class="tombol" href="${WA.url(m.tautan)}" target="_blank" rel="noopener">${T("mitra.kunjungi")}</a>` : ""}`;
    document.body.append(d); d.showModal();
    if (WA.bisaGerak) Motion.animate(d, { opacity: [0, 1], scale: [0.94, 1] }, { type: "spring", stiffness: 260, damping: 24 });
    d.querySelector(".lb-tutup").onclick = () => d.close();
    d.addEventListener("click", x => { if (x.target === d) d.close(); });
    d.addEventListener("close", () => { d.remove(); b.focus(); });
  });
})();
