/* Beranda: peta dan capaian proyek komunitas */
(async function () {
  const WA = window.WA, { esc } = WA, T = WA.t, $ = s => document.querySelector(s);
  const bagian = $("#proyek"), angkaEl = $("#jejak-angka"), daftarEl = $("#jejak-daftar"), sdgEl = $("#jejak-sdg"), petaEl = $("#peta-jejak");
  if (!bagian) return;
  const SDG = window.WA_SDG || [];
  const PALET = ["#1F7A4D", "#2563EB", "#7C3AED", "#0E9F9A", "#EA6A1F", "#DB2777", "#8B5E34", "#1E3A8A"];

  const STATUS = { rencana: T("st.rencana"), berjalan: T("st.berjalan"), tertunda: T("st.tertunda"), selesai: T("st.selesai") };
  const warna = p => p.warna || PALET[[...String(p.id)].reduce((a, c) => a + c.charCodeAt(0), 0) % PALET.length];
  const ribuan = n => Number(n).toLocaleString(WA.lokal || "id-ID", { maximumFractionDigits: 2 });
  const bulan = t => (t ? new Date(t + "T00:00").toLocaleDateString(WA.lokal || "id-ID", { month: "short", year: "numeric" }) : "");

  let r;
  try { r = await WA.data.rpc("proyek_publik"); } catch (e) { angkaEl.innerHTML = WA.gagal(e); bagian.querySelector(".jejak-peta").hidden = true; return; }
  if (!r.length) { angkaEl.innerHTML = WA.kosong(T("jejak.kosong")); bagian.querySelector(".jejak-peta").hidden = true; return; }

  /* ---------- Angka capaian ---------- */
  const pohon = r.reduce((a, p) => a + (p.pohon || 0), 0), luas = r.reduce((a, p) => a + (+p.luas || 0), 0);
  const relawan = r.reduce((a, p) => a + (p.relawan || 0), 0), lokasi = new Set(r.filter(p => p.lat != null).map(p => p.lokasi || p.lat + "," + p.lng)).size;
  const sdg = new Set(r.flatMap(p => p.sdgs || []));
  const kecil = [
    [r.length, T("jejak.proyek")], [r.filter(p => p.status === "berjalan").length, T("jejak.berjalan")], [r.filter(p => p.status === "selesai").length, T("jejak.selesai")],
    [lokasi, T("jejak.lokasi")], [relawan, T("jejak.relawan")], luas ? [luas, T("jejak.hektare")] : [sdg.size, T("jejak.sdgs")]
  ];
  angkaEl.innerHTML = `<div class="angka-utama"><svg viewBox="0 0 120 120" aria-hidden="true" class="cincin-tahun">${[54, 44, 34, 24, 14].map((q, i) => `<circle cx="60" cy="60" r="${q}" style="--i:${i}"/>`).join("")}</svg>
      <b data-angka="${pohon}">${ribuan(pohon)}</b><span>${T("jejak.pohon")}</span></div>` +
    kecil.map(([n, t]) => `<div class="angka-kecil"><b data-angka="${n}">${ribuan(n)}</b><span>${t}</span></div>`).join("");
  if (WA.bisaGerak) {
    angkaEl.querySelectorAll("[data-angka]").forEach(b => {
      const akhir = +b.dataset.angka, o = { n: 0 };
      if (!akhir) return;
      b.textContent = "0";
      gsap.to(o, { n: akhir, duration: akhir > 50 ? 1.8 : 1, ease: "power2.out", scrollTrigger: { trigger: angkaEl, start: "top 85%", once: true },
        onUpdate: () => (b.textContent = ribuan(akhir % 1 ? Math.round(o.n * 10) / 10 : Math.round(o.n))), onComplete: () => (b.textContent = ribuan(akhir)) });
    });
  }

  /* ---------- Daftar proyek ---------- */
  daftarEl.innerHTML = `<h3>${T("jejak.n_proyek", { n: r.length })}</h3><ul>${r.map(p => `<li><button type="button" data-proyek="${p.id}" style="--w:${warna(p)}"${p.lat == null ? " disabled" : ""}>
      <span class="titik-proyek"></span><span class="isi"><b>${esc(WA.tx(p, "nama"))}</b><small>${esc(p.lokasi || T("jejak.belum_lokasi"))}</small>
      <span class="meta"><i class="st st-${p.status}">${STATUS[p.status] || esc(p.status)}</i>${p.pohon ? `<i>${T("jejak.n_pohon", { n: ribuan(p.pohon) })}</i>` : ""}${p.relawan ? `<i>${T("jejak.n_relawan", { n: ribuan(p.relawan) })}</i>` : ""}</span></span></button><button type="button" class="buka-laporan" data-laporan="${p.id}" aria-label="${esc(T("lap.lihat"))}: ${esc(WA.tx(p, "nama"))}">${T("lap.lihat")}</button></li>`).join("")}</ul>`;

  /* ---------- SDGs ---------- */
  sdgEl.innerHTML = `<p>${T("jejak.sdg_kalimat", { n: sdg.size })}</p><div class="sdg-baris">${SDG.map(([n, nm, w]) => `<span class="${sdg.has(n) ? "kena" : ""}" title="SDG ${n}: ${esc(T("sdg." + n) || nm)}${sdg.has(n) ? "" : T("jejak.belum_sdg")}"><img src="${WA.sdgIkon(n)}" alt="SDG ${n}: ${esc(T("sdg." + n) || nm)}${sdg.has(n) ? "" : T("jejak.belum_sdg")}" loading="lazy"></span>`).join("")}</div>`;

  /* ---------- Peta: dimuat saat bagian ini mendekati layar ---------- */
  const muat = () => new Promise((ok, gagal) => {
    if (window.L) return ok();
    const c = document.createElement("link"); c.rel = "stylesheet"; c.href = "vendor/peta.css"; document.head.append(c);
    const s = document.createElement("script"); s.src = "vendor/peta.js"; s.onload = ok; s.onerror = gagal; document.head.append(s);
  });
  const pasangPeta = async () => {
    try { await muat(); } catch (e) { petaEl.innerHTML = WA.kosong(T("jejak.peta_gagal")); return; }
    const titik = r.filter(p => p.lat != null && p.lng != null);
    const m = L.map(petaEl, { scrollWheelZoom: false, zoomControl: true, attributionControl: true });
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' }).addTo(m);
    const penanda = {};
    titik.forEach(p => {
      const ikon = L.divIcon({ className: "pin-proyek", html: `<span class="pin${p.status === "berjalan" ? " hidup" : ""}" style="--w:${warna(p)}"></span>`, iconSize: [30, 30], iconAnchor: [15, 15], popupAnchor: [0, -14] });
      penanda[p.id] = L.marker([p.lat, p.lng], { icon: ikon, title: WA.tx(p, "nama"), keyboard: true }).addTo(m).bindPopup(`<div class="popup-proyek" style="--w:${warna(p)}">
        <i class="st st-${p.status}">${STATUS[p.status] || esc(p.status)}</i><h4>${esc(WA.tx(p, "nama"))}</h4><p class="lok">${esc(p.lokasi)}</p>
        ${WA.tx(p, "deskripsi") ? `<p>${esc(WA.tx(p, "deskripsi"))}</p>` : ""}
        <dl>${p.pohon ? `<div><dt>${T("jejak.pohon_l")}</dt><dd>${ribuan(p.pohon)}</dd></div>` : ""}${+p.luas ? `<div><dt>${T("jejak.luas_l")}</dt><dd>${ribuan(p.luas)} ha</dd></div>` : ""}${p.relawan ? `<div><dt>${T("jejak.relawan_l")}</dt><dd>${ribuan(p.relawan)}</dd></div>` : ""}${p.mulai ? `<div><dt>${T("jejak.waktu_l")}</dt><dd>${bulan(p.mulai)}${p.tenggat ? " " + T("sampai") + " " + bulan(p.tenggat) : ""}</dd></div>` : ""}</dl>
        <button type="button" class="tombol kecil" data-laporan="${p.id}">${T("lap.lihat")}</button>
        ${(p.sdgs || []).length ? `<div class="sdg-mini">${SDG.filter(([n]) => p.sdgs.includes(n)).map(([n, nm, w]) => `<img src="${WA.sdgIkon(n)}" alt="SDG ${n}: ${esc(T("sdg." + n) || nm)}" title="SDG ${n}: ${esc(T("sdg." + n) || nm)}">`).join("")}</div>` : ""}</div>`, { maxWidth: 300 });
    });
    if (titik.length > 1) m.fitBounds(L.latLngBounds(titik.map(p => [p.lat, p.lng])), { padding: [48, 48], maxZoom: 10 });
    else if (titik.length) m.setView([titik[0].lat, titik[0].lng], 10);
    else m.setView([-2.5, 118], 4);
    daftarEl.querySelectorAll("[data-proyek]").forEach(b => (b.onclick = () => {
      const t = penanda[b.dataset.proyek]; if (!t) return;
      daftarEl.querySelectorAll("[aria-current]").forEach(x => x.removeAttribute("aria-current")); b.setAttribute("aria-current", "true");
      m.flyTo(t.getLatLng(), 12, { duration: WA.bisaGerak ? 1.2 : 0 }); setTimeout(() => t.openPopup(), WA.bisaGerak ? 1250 : 0);
      if (innerWidth < 900) petaEl.scrollIntoView({ behavior: WA.bisaGerak ? "smooth" : "auto", block: "center" });
    }));
  };
  /* ---------- Laporan proyek: panel dari sebelah kanan (tanpa data keuangan) ---------- */
  const panel = document.createElement("dialog");
  panel.className = "laci-laporan"; panel.setAttribute("aria-label", T("lap.judul"));
  document.body.append(panel);
  let asal = null;
  const tutupLaci = () => {
    if (!panel.open) return;
    if (WA.bisaGerak) Motion.animate(panel, { x: [0, 60], opacity: [1, 0] }, { duration: 0.22 }).finished.then(() => panel.close()); else panel.close();
  };
  panel.addEventListener("cancel", e => { e.preventDefault(); tutupLaci(); });
  panel.addEventListener("click", e => { if (e.target === panel || e.target.closest("[data-tutup]")) tutupLaci(); });
  panel.addEventListener("close", () => { document.documentElement.classList.remove("terkunci"); WA.lenis && WA.lenis.start(); asal && asal.focus(); });
  const md = t => WA.markdown(String(t || ""));
  const blokLap = (j, isi) => (isi ? `<section><h3>${j}</h3>${isi}</section>` : "");
  const NAMA_KEG = k => T("keg." + k);
  const bukaLaporan = async (id, dari) => {
    asal = dari; const p0 = r.find(x => x.id === id) || {};
    panel.innerHTML = `<div class="laci" style="--w:${warna(p0)}"><button type="button" class="laci-tutup" data-tutup aria-label="${T("lap.tutup")}">×</button><div class="laci-isi" data-lenis-prevent tabindex="-1"><p class="samar">${T("lap.memuat")}</p></div></div>`;
    panel.showModal(); document.documentElement.classList.add("terkunci"); WA.lenis && WA.lenis.stop();
    if (WA.bisaGerak) Motion.animate(panel.querySelector(".laci"), { x: ["100%", "0%"] }, { duration: 0.45, ease: [0.22, 1, 0.36, 1] });
    let L;
    try { L = await WA.data.rpc("laporan_proyek", { pid: id }); } catch (e) { panel.querySelector(".laci-isi").innerHTML = WA.gagal(e); return; }
    if (!L || !L.proyek) { panel.querySelector(".laci-isi").innerHTML = WA.kosong(T("lap.kosong")); return; }
    const p = L.proyek, rk = L.ringkasan || {}, pesertaN = (rk.peserta_l || 0) + (rk.peserta_p || 0);
    const target = p.bibit_target ? Math.min(100, Math.round((100 * rk.ditanam) / p.bibit_target)) : null;
    const perBlok = {}; (L.pantau || []).forEach(m => (perBlok[m.blok || "–"] = m));
    const tapak = (L.tapak || [])[0], dok = L.dokumen || [];
    const ytId = u => (String(u).match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/) || [])[1];
    const isiDok = ["sebelum", "saat", "sesudah"].map(k => { const d = dok.filter(x => x.tahap === k); return d.length ? `<h4>${T("lap." + k)}</h4><div class="laci-foto">${d.map(x => x.jenis === "video" ? `<a class="laci-video" href="${WA.url(x.berkas)}" target="_blank" rel="noopener">${ytId(x.berkas) ? `<img src="https://i.ytimg.com/vi/${ytId(x.berkas)}/mqdefault.jpg" alt="" loading="lazy">` : ""}<span>▶ ${T("lap.video")}</span></a>` : `<a href="${WA.url(x.berkas)}" target="_blank" rel="noopener"><img src="${WA.url(x.berkas)}" alt="${esc(x.keterangan)}" loading="lazy"><span>${esc(x.keterangan)}${x.lat != null ? " · 📍" : ""}</span></a>`).join("")}</div>` : ""; }).join("");
    panel.querySelector(".laci-isi").innerHTML = `
      <header class="laci-kepala"><i class="st st-${p.status}">${STATUS[p.status] || esc(p.status)}</i><h2>${esc(WA.tx(p, "nama"))}</h2><p>${esc(p.lokasi || "")}${p.mulai ? ` · ${bulan(p.mulai)}${p.tenggat ? " " + T("sampai") + " " + bulan(p.tenggat) : ""}` : ""}</p>
        ${(p.sdgs || []).length ? `<div class="sdg-mini">${SDG.filter(([n]) => p.sdgs.includes(n)).map(([n, nm]) => `<img src="${WA.sdgIkon(n)}" alt="SDG ${n}: ${esc(T("sdg." + n) || nm)}" title="SDG ${n}: ${esc(T("sdg." + n) || nm)}">`).join("")}</div>` : ""}</header>
      <div class="laci-angka">
        <div><b>${ribuan(rk.ditanam || 0)}</b><span>${T("lap.ditanam")}${p.bibit_target ? `, ${T("lap.target", { n: ribuan(p.bibit_target) })}` : ""}</span>${target != null ? `<i class="laci-bar"><i style="width:${target}%"></i></i>` : ""}</div>
        <div><b>${rk.persen_hidup != null ? ribuan(rk.persen_hidup) + "%" : "–"}</b><span>${T("lap.hidup")}</span></div>
        <div><b>${ribuan(pesertaN)}</b><span>${T("lap.peserta", { l: ribuan(rk.peserta_l || 0), p: ribuan(rk.peserta_p || 0) })}</span></div>
        <div><b>${ribuan(rk.kegiatan || 0)}</b><span>${T("lap.kegiatan")}</span></div>
      </div>
      ${WA.tx(p, "deskripsi") ? `<p class="laci-desk">${esc(WA.tx(p, "deskripsi"))}</p>` : ""}
      ${blokLap(T("lap.awal"), `<dl class="laci-dl">${[["lap.luas", p.luas != null ? ribuan(p.luas) + " ha" : ""], ["lap.bibit", p.bibit_target ? ribuan(p.bibit_target) : ""], ["lap.jenis", p.jenis_tanaman], ["lap.jarak", p.jarak_tanam], ["lap.peserta_t", p.peserta_target ? ribuan(p.peserta_target) : ""]].filter(x => x[1]).map(([k, v]) => `<div><dt>${T(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
        ${[["lap.latar", p.latar], ["lap.tujuan", p.tujuan], ["lap.lingkup", p.ruang_lingkup], ["lap.kondisi", p.kondisi_awal]].filter(x => String(x[1] || "").trim()).map(([k, v]) => `<h4>${T(k)}</h4><div class="prosa laci-prosa" lang="id">${md(v)}</div>`).join("")}
        ${(p.foto_awal || []).filter(WA.url).length ? `<div class="laci-foto">${p.foto_awal.filter(WA.url).map(u => `<a href="${WA.url(u)}" target="_blank" rel="noopener"><img src="${WA.url(u)}" alt="" loading="lazy"></a>`).join("")}</div>` : ""}`)}
      ${(L.tanam || []).length ? blokLap(T("lap.tanam"), `<table class="laci-tabel"><thead><tr><th>${T("lap.blok")}</th><th>${T("lap.jenis")}</th><th>${T("lap.batang")}</th><th>${T("lap.jarak")}</th></tr></thead><tbody>${L.tanam.map(x => `<tr><td>${esc(x.blok || "–")}</td><td><i>${esc(x.jenis || "–")}</i></td><td>${ribuan(x.jumlah)}</td><td>${esc(x.jarak || "–")}</td></tr>`).join("")}</tbody></table>`) : ""}
      ${Object.keys(perBlok).length ? blokLap(T("lap.pantau"), `<div class="laci-hidup">${Object.entries(perBlok).map(([b, m]) => `<div><span><b>${T("lap.blok")} ${esc(b)}</b><small>${WA.tgl(m.tanggal, 1)}${m.tinggi != null ? ` · ${T("lap.tinggi")} ${ribuan(m.tinggi)} cm` : ""}${m.hama ? ` · ${T("lap.hama")}: ${esc(m.hama)}` : ""}</small></span><b>${m.persen != null ? ribuan(m.persen) + "%" : "–"}</b><i class="laci-bar"><i style="width:${Math.min(100, m.persen || 0)}%"></i></i></div>`).join("")}</div><p class="samar kecil">${T("lap.rumus")}</p>`) : ""}
      ${tapak ? blokLap(T("lap.tapak"), `<dl class="laci-dl">${[["lap.pasang", tapak.pasang_surut], ["lap.substrat", tapak.substrat], ["lap.salinitas", tapak.salinitas != null ? ribuan(tapak.salinitas) + " ppt" : ""], ["lap.sampah", tapak.sampah], ["lap.abrasi", tapak.abrasi]].filter(x => x[1]).map(([k, v]) => `<div><dt>${T(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl><p class="samar kecil">${WA.tgl(tapak.tanggal)}</p>`) : ""}
      ${(L.kegiatan || []).length ? blokLap(T("lap.linimasa"), `<ol class="laci-garis">${L.kegiatan.map(k => `<li><small>${WA.tgl(k.tanggal)}</small><b>${NAMA_KEG(k.jenis)}${k.peserta_l + k.peserta_p ? ` · ${T("lap.peserta", { l: k.peserta_l, p: k.peserta_p }).replace(/^peserta |^participants /, (k.peserta_l + k.peserta_p) + " ")}` : ""}</b>${k.uraian ? `<p lang="id">${esc(k.uraian)}</p>` : ""}${k.kendala ? `<p lang="id"><em>${T("lap.kendala")}:</em> ${esc(k.kendala)}</p>` : ""}${k.tindak_lanjut ? `<p lang="id"><em>${T("lap.tl")}:</em> ${esc(k.tindak_lanjut)}</p>` : ""}</li>`).join("")}</ol>`) : ""}
      ${dok.length ? blokLap(T("lap.dok"), isiDok) : ""}`;
  };
  document.addEventListener("click", e => { const b = e.target.closest("[data-laporan]"); if (b) { e.preventDefault(); bukaLaporan(b.dataset.laporan, b); } });

  if ("IntersectionObserver" in window) {
    const o = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { o.disconnect(); pasangPeta(); } }, { rootMargin: "600px 0px" });
    o.observe(petaEl);
  } else pasangPeta();
  if (window.ScrollTrigger) ScrollTrigger.refresh();
})();
