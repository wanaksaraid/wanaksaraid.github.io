/* Halaman daftar: artikel, kajian, dan kegiatan */
(async function () {
  const WA = window.WA, jenis = document.body.dataset.halaman, el = document.getElementById("daftar"), saring = document.getElementById("saring");
  const giat = jenis === "kegiatan";
  let semua = [], pilih = "", cari = "";
  const T = WA.t, NAMA = { rencana: T("st.rencana"), berjalan: T("st.giat_berjalan"), selesai: T("st.selesai") };
  const tampil = () => {
    const q = cari.toLowerCase();
    const r = semua.filter(t => (!pilih || (giat ? t.status : t.topik) === pilih) && (!q || [t.judul, t.ringkasan, t.deskripsi, t.lokasi, t.topik, t.judul_en, t.ringkasan_en, t.deskripsi_en].join(" ").toLowerCase().includes(q)));
    el.innerHTML = r.length ? r.map(giat ? WA.kartuGiat : jenis === "kajian" ? WA.barisKajian : (t, i) => WA.kartuArtikel(t, "")).join("")
      : WA.kosong(semua.length ? T("saring.tidak_cocok") : T("saring.kosong"));
    WA.kartu(el);
  };
  try {
    semua = giat ? await WA.data.daftar("kegiatan", { saring: { terbit: true }, urut: "urutan" })
      : await WA.data.daftar("tulisan", { saring: { jenis, status: "terbit" }, urut: "tanggal", turun: true });
  } catch (e) { el.innerHTML = WA.gagal(e); return; }
  const grup = [...new Set(semua.map(t => (giat ? t.status : t.topik)).filter(Boolean))];
  if (semua.length > 1) {
    saring.innerHTML = (grup.length > 1 ? ["", ...grup].map(g => `<button type="button" data-g="${WA.esc(g)}" aria-pressed="${!g}">${WA.esc(g ? NAMA[g] || g : T("saring.semua"))}</button>`).join("") : "") + `<input type="search" placeholder="${T("saring.cari")}" aria-label="${T("saring.label")}">`;
    saring.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; pilih = b.dataset.g; saring.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); tampil(); });
    saring.querySelector("input").addEventListener("input", e => { cari = e.target.value.trim(); tampil(); });
  } else saring.hidden = true;
  tampil();
})();
