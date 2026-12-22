/* Beranda: peta dan capaian proyek komunitas */
(async function () {
  const WA = window.WA, { esc } = WA, $ = s => document.querySelector(s);
  const bagian = $("#proyek"), angkaEl = $("#jejak-angka"), daftarEl = $("#jejak-daftar"), sdgEl = $("#jejak-sdg"), petaEl = $("#peta-jejak");
  if (!bagian) return;
  const SDG = window.WA_SDG || [];
  const PALET = ["#1F7A4D", "#2563EB", "#7C3AED", "#0E9F9A", "#EA6A1F", "#DB2777", "#8B5E34", "#1E3A8A"];
  const STATUS = { rencana: "Direncanakan", berjalan: "Berjalan", tertunda: "Tertunda", selesai: "Selesai" };
  const warna = p => p.warna || PALET[[...String(p.id)].reduce((a, c) => a + c.charCodeAt(0), 0) % PALET.length];
  const ribuan = n => Number(n).toLocaleString("id-ID", { maximumFractionDigits: 2 });
  const bulan = t => (t ? new Date(t + "T00:00").toLocaleDateString("id-ID", { month: "short", year: "numeric" }) : "");

  let r;
  try { r = await WA.data.rpc("proyek_publik"); } catch (e) { angkaEl.innerHTML = WA.gagal(e); bagian.querySelector(".jejak-peta").hidden = true; return; }
  if (!r.length) { angkaEl.innerHTML = WA.kosong("Proyek pertama sedang disiapkan. Nantikan kabarnya di sini."); bagian.querySelector(".jejak-peta").hidden = true; return; }

  /* ---------- Angka capaian ---------- */
  const pohon = r.reduce((a, p) => a + (p.pohon || 0), 0), luas = r.reduce((a, p) => a + (+p.luas || 0), 0);
  const relawan = r.reduce((a, p) => a + (p.relawan || 0), 0), lokasi = new Set(r.filter(p => p.lat != null).map(p => p.lokasi || p.lat + "," + p.lng)).size;
  const sdg = new Set(r.flatMap(p => p.sdgs || []));
  const kecil = [
    [r.length, "proyek"], [r.filter(p => p.status === "berjalan").length, "sedang berjalan"], [r.filter(p => p.status === "selesai").length, "sudah selesai"],
    [lokasi, "titik lokasi"], [relawan, "relawan mendaftar"], luas ? [luas, "hektare dipulihkan"] : [sdg.size, "tujuan SDGs"]
  ];
  angkaEl.innerHTML = `<div class="angka-utama"><svg viewBox="0 0 120 120" aria-hidden="true" class="cincin-tahun">${[54, 44, 34, 24, 14].map((q, i) => `<circle cx="60" cy="60" r="${q}" style="--i:${i}"/>`).join("")}</svg>
      <b data-angka="${pohon}">${ribuan(pohon)}</b><span>pohon sudah ditanam bersama warga dan relawan</span></div>` +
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
  daftarEl.innerHTML = `<h3>${r.length} proyek</h3><ul>${r.map(p => `<li><button type="button" data-proyek="${p.id}" style="--w:${warna(p)}"${p.lat == null ? " disabled" : ""}>
      <span class="titik-proyek"></span><span class="isi"><b>${esc(p.nama)}</b><small>${esc(p.lokasi || "Lokasi belum ditentukan")}</small>
      <span class="meta"><i class="st st-${p.status}">${STATUS[p.status] || esc(p.status)}</i>${p.pohon ? `<i>${ribuan(p.pohon)} pohon</i>` : ""}${p.relawan ? `<i>${ribuan(p.relawan)} relawan</i>` : ""}</span></span></button></li>`).join("")}</ul>`;

  /* ---------- SDGs ---------- */
  sdgEl.innerHTML = `<p><b>${sdg.size} dari 17 Tujuan Pembangunan Berkelanjutan</b> disentuh proyek kami.</p><div class="sdg-baris">${SDG.map(([n, nm, w]) => `<span class="${sdg.has(n) ? "kena" : ""}" style="--w:${w}" title="SDG ${n}: ${esc(nm)}${sdg.has(n) ? "" : " (belum disentuh)"}"><b>${n}</b><small>${esc(nm)}</small></span>`).join("")}</div>`;

  /* ---------- Peta: dimuat saat bagian ini mendekati layar ---------- */
  const muat = () => new Promise((ok, gagal) => {
    if (window.L) return ok();
    const c = document.createElement("link"); c.rel = "stylesheet"; c.href = "vendor/peta.css"; document.head.append(c);
    const s = document.createElement("script"); s.src = "vendor/peta.js"; s.onload = ok; s.onerror = gagal; document.head.append(s);
  });
  const pasangPeta = async () => {
    try { await muat(); } catch (e) { petaEl.innerHTML = WA.kosong("Peta belum bisa dimuat. Periksa koneksi internetmu."); return; }
    const titik = r.filter(p => p.lat != null && p.lng != null);
    const m = L.map(petaEl, { scrollWheelZoom: false, zoomControl: true, attributionControl: true });
    L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", { maxZoom: 19, subdomains: "abcd", attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> © <a href="https://carto.com/attributions">CARTO</a>' }).addTo(m);
    const penanda = {};
    titik.forEach(p => {
      const ikon = L.divIcon({ className: "pin-proyek", html: `<span class="pin${p.status === "berjalan" ? " hidup" : ""}" style="--w:${warna(p)}"></span>`, iconSize: [30, 30], iconAnchor: [15, 15], popupAnchor: [0, -14] });
      penanda[p.id] = L.marker([p.lat, p.lng], { icon: ikon, title: p.nama, keyboard: true }).addTo(m).bindPopup(`<div class="popup-proyek" style="--w:${warna(p)}">
        <i class="st st-${p.status}">${STATUS[p.status] || esc(p.status)}</i><h4>${esc(p.nama)}</h4><p class="lok">${esc(p.lokasi)}</p>
        ${p.deskripsi ? `<p>${esc(p.deskripsi)}</p>` : ""}
        <dl>${p.pohon ? `<div><dt>Pohon</dt><dd>${ribuan(p.pohon)}</dd></div>` : ""}${+p.luas ? `<div><dt>Luas</dt><dd>${ribuan(p.luas)} ha</dd></div>` : ""}${p.relawan ? `<div><dt>Relawan</dt><dd>${ribuan(p.relawan)}</dd></div>` : ""}${p.mulai ? `<div><dt>Waktu</dt><dd>${bulan(p.mulai)}${p.tenggat ? " sampai " + bulan(p.tenggat) : ""}</dd></div>` : ""}</dl>
        ${(p.sdgs || []).length ? `<div class="sdg-mini">${SDG.filter(([n]) => p.sdgs.includes(n)).map(([n, nm, w]) => `<span style="--w:${w}" title="${esc(nm)}">SDG ${n}</span>`).join("")}</div>` : ""}</div>`, { maxWidth: 300 });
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
  if ("IntersectionObserver" in window) {
    const o = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { o.disconnect(); pasangPeta(); } }, { rootMargin: "600px 0px" });
    o.observe(petaEl);
  } else pasangPeta();
  if (window.ScrollTrigger) ScrollTrigger.refresh();
})();
