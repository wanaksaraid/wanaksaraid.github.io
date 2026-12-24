/* Data proyek di dashboard: data awal, data lapangan rutin, keuangan, dan tim proyek.
   Setiap pengurus hanya bisa mengisi modul yang ditugaskan kepadanya di tab Tim proyek;
   semua isian tersimpan dengan proyek_id yang sama sehingga terkumpul di satu proyek. */
(function () {
  const WA = window.WA;
  const TUGAS = [
    ["koordinator", "Koordinator proyek", "Mengisi semua modul dan mengatur tim proyek"],
    ["kegiatan", "Kegiatan & peserta", "Catatan kegiatan, daftar hadir, jumlah peserta"],
    ["tanam", "Penanaman", "Blok, jenis, jumlah batang, jarak, luas"],
    ["pantau", "Pemantauan tanaman", "Hidup, mati, disulam, pertumbuhan, hama"],
    ["tapak", "Kondisi tapak", "Pasang surut, substrat, salinitas, sampah, abrasi"],
    ["dokumentasi", "Dokumentasi", "Foto sebelum, saat, sesudah dan video"],
    ["keuangan", "Keuangan", "RAB, transaksi, bukti, pencairan"]
  ];
  const NAMA_TUGAS = Object.fromEntries(TUGAS.map(([k, n]) => [k, n]));
  const JENIS_KEG = [["penanaman", "Penanaman"], ["pembersihan", "Pembersihan"], ["pemeliharaan", "Pemeliharaan"], ["pelatihan", "Pelatihan"], ["lainnya", "Lainnya"]];
  const KAT_RAB = [["alat", "Alat"], ["bahan", "Bahan"], ["konsumsi", "Konsumsi"], ["honor", "Honor"], ["transport", "Transportasi"], ["sewa", "Sewa"], ["lainnya", "Lainnya"]];
  const JENIS_BUKTI = [["undangan", "Undangan"], ["absensi", "Absensi"], ["tanda_terima", "Tanda terima"], ["notulensi", "Notulensi"], ["cv_narasumber", "CV narasumber"], ["penawaran", "Penawaran harga"], ["lainnya", "Lainnya"]];
  const ST_CAIR = { diajukan: "Diajukan", diverifikasi: "Diverifikasi", dicairkan: "Dicairkan", ditolak: "Ditolak" };
  const TAHAP = [["sebelum", "Sebelum"], ["saat", "Saat kegiatan"], ["sesudah", "Sesudah"]];
  const BATAS_ALAT = 5e6;
  const nm = (daftar, k) => (daftar.find(x => x[0] === k) || [, k])[1];
  const rp = n => "Rp" + Math.round(+n || 0).toLocaleString("id-ID");
  const angka = (n, d = 0) => (n == null || n === "" ? "–" : Number(n).toLocaleString("id-ID", { maximumFractionDigits: d }));
  const jumlah = (r, k) => r.reduce((a, x) => a + (+x[k] || 0), 0);
  const urutTgl = r => r.slice().sort((a, b) => String(b.tanggal || "").localeCompare(String(a.tanggal || "")) || String(b.dibuat || "").localeCompare(String(a.dibuat || "")));

  // Persen hidup = bibit hidup / bibit ditanam × 100. Bibit ditanam = jumlah penanaman di blok yang sama sampai tanggal pemantauan.
  const ditanamBlok = (tanam, m) => jumlah(tanam.filter(t => t.tanggal <= m.tanggal && (!m.blok || t.blok === m.blok)), "jumlah");
  const persenHidup = (tanam, pantau) => {
    const akhir = {}; urutTgl(pantau).forEach(m => { if (!(m.blok in akhir)) akhir[m.blok] = m; });
    const r = Object.values(akhir), dt = r.reduce((a, m) => a + ditanamBlok(tanam, m), 0);
    return { hidup: r.length ? jumlah(r, "hidup") : null, persen: dt > 0 ? Math.round((1000 * jumlah(r, "hidup")) / dt) / 10 : null };
  };
  WA.hitungLaporan = (p, d) => {
    const ph = persenHidup(d.tanam, d.pantau);
    return {
      ditanam: jumlah(d.tanam, "jumlah"), luas_tanam: jumlah(d.tanam, "luas"), blok: new Set(d.tanam.map(t => t.blok).filter(Boolean)).size,
      hidup: ph.hidup, persen_hidup: ph.persen, kegiatan: d.kegiatan.length, peserta_l: jumlah(d.kegiatan, "peserta_l"), peserta_p: jumlah(d.kegiatan, "peserta_p")
    };
  };

  // Lokasi foto dari data EXIF (GPS) pada JPEG. Dibaca sebelum foto diperkecil karena pengecilan menghapus EXIF.
  WA.bacaGps = async f => {
    try {
      if (!/jpe?g/i.test(f.type)) return null;
      const b = new DataView(await f.slice(0, 262144).arrayBuffer());
      if (b.getUint16(0) !== 0xffd8) return null;
      let o = 2;
      while (o < b.byteLength - 10) {
        const m = b.getUint16(o), len = b.getUint16(o + 2);
        if (m === 0xffe1 && b.getUint32(o + 4) === 0x45786966) {
          const t = o + 10, le = b.getUint16(t) === 0x4949, u16 = x => b.getUint16(x, le), u32 = x => b.getUint32(x, le);
          const ifd = t + u32(t + 4); let gps = 0;
          for (let i = 0; i < u16(ifd); i++) { const e = ifd + 2 + i * 12; if (u16(e) === 0x8825) gps = t + u32(e + 8); }
          if (!gps) return null;
          const v = {};
          for (let i = 0; i < u16(gps); i++) {
            const e = gps + 2 + i * 12, tag = u16(e), tipe = u16(e + 2), n = u32(e + 4);
            if (tag === 1 || tag === 3) v[tag] = String.fromCharCode(b.getUint8(e + 8));
            if ((tag === 2 || tag === 4) && tipe === 5 && n === 3) { const p = t + u32(e + 8), r = k => u32(p + k * 8) / (u32(p + k * 8 + 4) || 1); v[tag] = r(0) + r(1) / 60 + r(2) / 3600; }
          }
          if (v[2] == null || v[4] == null) return null;
          const lat = v[2] * (v[1] === "S" ? -1 : 1), lng = v[4] * (v[3] === "W" ? -1 : 1);
          return lat || lng ? { lat: +lat.toFixed(6), lng: +lng.toFixed(6) } : null;
        }
        if ((m & 0xff00) !== 0xff00) break;
        o += 2 + len;
      }
    } catch (e) { console.warn(e); }
    return null;
  };
  const lokasiSaya = () => new Promise((ok, no) => {
    if (!navigator.geolocation) return no(new Error("Perangkat ini tidak bisa membaca lokasi."));
    navigator.geolocation.getCurrentPosition(p => ok({ lat: +p.coords.latitude.toFixed(6), lng: +p.coords.longitude.toFixed(6) }), () => no(new Error("Izin lokasi ditolak atau lokasi tidak ditemukan.")), { enableHighAccuracy: true, timeout: 15000 });
  });
  const ytId = u => (String(u).match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/) || [])[1];

  /* ---------- Data awal (tab Ikhtisar) ---------- */
  WA.ModulProyek = {
    TUGAS,
    dataAwal(K, p, lap) {
      const { esc } = K, r = lap && lap.ringkasan, ditanam = r ? r.ditanam : 0;
      const target = p.bibit_target ? Math.min(100, Math.round((100 * ditanam) / p.bibit_target)) : null;
      const blok = (j, t) => (String(t || "").trim() ? `<div><h3>${j}</h3><div class="prosa kecil">${WA.markdown(t)}</div></div>` : "");
      const isiAwal = [blok("Latar belakang", p.latar), blok("Tujuan", p.tujuan), blok("Ruang lingkup", p.ruang_lingkup), blok("Kondisi awal", p.kondisi_awal)].join("");
      const foto = (p.foto_awal || []).filter(WA.url);
      return `<div class="angka angka-proyek">
          <span><b>${angka(ditanam)}${p.bibit_target ? `<small> / ${angka(p.bibit_target)}</small>` : ""}</b><span>bibit ditanam${target != null ? ` (${target}% target)` : ""}</span>${target != null ? K.bar(target) : ""}</span>
          <span><b>${r && r.persen_hidup != null ? angka(r.persen_hidup, 1) + "%" : "–"}</b><span>persen hidup${r && r.hidup != null ? `, ${angka(r.hidup)} bibit hidup` : ""}</span></span>
          <span><b>${angka((r ? r.peserta_l + r.peserta_p : 0))}${p.peserta_target ? `<small> / ${angka(p.peserta_target)}</small>` : ""}</b><span>peserta (${angka(r ? r.peserta_l : 0)} L, ${angka(r ? r.peserta_p : 0)} P)</span></span>
          <span><b>${angka(r ? r.kegiatan : 0)}</b><span>kegiatan lapangan tercatat</span></span>
        </div>
        <section class="panel data-awal"><div class="atas-panel"><h2>Data awal proyek</h2></div>
          <dl class="detail detail-4">
            <div><dt>Luas</dt><dd>${p.luas != null ? angka(p.luas, 2) + " ha" : "–"}</dd></div>
            <div><dt>Jumlah bibit (target)</dt><dd>${p.bibit_target ? angka(p.bibit_target) : "–"}</dd></div>
            <div><dt>Jenis tanaman</dt><dd>${esc(p.jenis_tanaman || "–")}</dd></div>
            <div><dt>Jarak tanam</dt><dd>${esc(p.jarak_tanam || "–")}</dd></div>
            <div><dt>Jumlah peserta (target)</dt><dd>${p.peserta_target ? angka(p.peserta_target) : "–"}</dd></div>
          </dl>
          ${isiAwal ? `<div class="awal-grid">${isiAwal}</div>` : `<p class="samar">${K.admin ? "Latar belakang, tujuan, ruang lingkup, dan kondisi awal belum diisi. Klik Ubah proyek untuk mengisinya." : "Data awal belum diisi admin."}</p>`}
          ${foto.length ? `<h3>Foto kondisi awal</h3><div class="foto-awal">${foto.map(u => `<a href="${WA.url(u)}" target="_blank" rel="noopener"><img src="${WA.url(u)}" alt="Foto kondisi awal" loading="lazy"></a>`).join("")}</div>` : ""}
        </section>`;
    },

    /* ---------- Tab lain ---------- */
    async tab(K, p, tab, sub) {
      const { data, saya, admin, pengurus, esc, tgl } = K;
      const pt = await data.daftar("proyek_tim", { saring: { proyek_id: p.id } });
      const tugasku = (pt.find(x => x.profil_id === saya.id) || {}).tugas || [];
      const koord = admin || tugasku.includes("koordinator");
      const boleh = m => admin || (pengurus && (tugasku.includes(m) || tugasku.includes("koordinator")));
      const lihatKeu = admin || boleh("keuangan") || (pengurus && ["General Coordinator", "Financial Operations Officer"].includes(saya.divisi));
      const bisaUbah = x => admin || koord || x.pembuat === saya.id;
      const aksi = (x, t) => (bisaUbah(x) ? `<td><span class="aksi-baris"><button class="tombol polos kecil" data-ubah="${t}" data-id="${x.id}">Ubah</button><button class="tombol bahaya kecil" data-hapus="${t}" data-id="${x.id}">Hapus</button></span></td>` : "<td></td>");
      const tambah = (m, t, label) => (boleh(m) ? `<button class="tombol kecil" data-tambah="${t}">${label}</button>` : "");
      const kunci = m => (boleh(m) ? "" : `<p class="samar kecil-teks">Kamu bisa melihat data ini. Untuk mengisi, minta koordinator proyek atau admin menugaskanmu ke modul ${NAMA_TUGAS[m]} di tab Tim proyek.</p>`);
      const csv = t => `<button class="tombol polos kecil" data-csv="${t}">Unduh CSV</button>`;
      const subNav = (daftar, aktif) => `<nav class="sub-tab" aria-label="Bagian">${daftar.map(([k, n]) => `<a href="#proyek/${p.id}/${tab}/${k}"${k === aktif ? ' aria-current="page"' : ""}>${n}</a>`).join("")}</nav>`;

      /* ===== Tim proyek ===== */
      if (tab === "tim") {
        const para = await K.daftarPengurus(), nama = Object.fromEntries(para.map(x => [x.id, x]));
        const html = `<section class="panel"><div class="atas-panel"><h2>Tim proyek</h2>${koord ? '<button class="tombol kecil" id="tim-tambah">Tambah anggota tim</button>' : ""}</div>
          <p class="samar">Setiap pengurus hanya bisa mengisi modul yang ditugaskan kepadanya. Semua isian dari siapa pun langsung tersimpan di proyek ini, jadi data lapangan dan keuangan terkumpul di satu tempat.</p>
          ${pt.length ? `<div class="gulir"><table class="tabel"><thead><tr><th>Nama</th><th>Tugas</th>${koord ? "<th></th>" : ""}</tr></thead><tbody>${pt.map(x => { const o = nama[x.profil_id] || {}; return `<tr><td><b>${esc(o.nama || "Pengurus")}</b><small>${esc(o.divisi || "")}</small></td><td><div class="chip-tugas">${x.tugas.map(t => `<span class="${t === "koordinator" ? "utama" : ""}">${NAMA_TUGAS[t] || t}</span>`).join("") || '<span class="samar">Belum ada tugas</span>'}</div></td>${koord ? `<td><span class="aksi-baris"><button class="tombol polos kecil" data-tim-ubah="${x.profil_id}">Ubah tugas</button><button class="tombol bahaya kecil" data-tim-hapus="${x.profil_id}">Keluarkan</button></span></td>` : ""}</tr>`; }).join("")}</tbody></table></div>` : `<p>${koord ? "Belum ada anggota tim. Tambahkan pengurus lalu pilih modul yang mereka isi." : "Belum ada anggota tim proyek."}</p>`}
          <h3 style="margin-top:22px">Modul dan isinya</h3><ul class="daftar-modul">${TUGAS.map(([k, n, d]) => `<li><b>${n}</b><span>${d}</span></li>`).join("")}</ul></section>`;
        const pasang = () => {
          const dialogTim = (profil_id) => {
            const lama = pt.find(x => x.profil_id === profil_id), d = document.createElement("dialog");
            d.innerHTML = `<form class="borang"><h2>${lama ? "Ubah tugas" : "Tambah anggota tim"}</h2>
              <label class="isian">Pengurus<select name="profil" required ${lama ? "disabled" : ""}><option value="">Pilih pengurus</option>${para.filter(o => lama ? o.id === profil_id : !pt.some(x => x.profil_id === o.id)).map(o => `<option value="${o.id}"${o.id === profil_id ? " selected" : ""}>${esc(o.nama)}${o.divisi ? " (" + esc(o.divisi) + ")" : ""}</option>`).join("")}</select></label>
              <fieldset class="isian centang"><legend>Modul yang diisi</legend>${TUGAS.map(([k, n, ket]) => `<label><input type="checkbox" name="tugas" value="${k}"${lama && lama.tugas.includes(k) ? " checked" : ""}><span><b>${n}</b><small>${ket}</small></span></label>`).join("")}</fieldset>
              <div class="kaki-dialog"><button type="button" class="tombol polos" data-batal>Batal</button><button class="tombol">Simpan</button></div></form>`;
            document.body.append(d); d.showModal(); d.onclose = () => d.remove();
            d.querySelector("[data-batal]").onclick = () => d.close();
            d.querySelector("form").onsubmit = async e => {
              e.preventDefault(); const f = e.target, id = profil_id || f.profil.value, tugas = [...f.querySelectorAll("[name=tugas]:checked")].map(x => x.value);
              if (!id) return K.sapa("Pilih pengurusnya dulu.", true);
              const h = await K.coba(() => (lama ? data.ubahSaring("proyek_tim", { proyek_id: p.id, profil_id: id }, { tugas }) : data.simpan("proyek_tim", { proyek_id: p.id, profil_id: id, tugas })));
              if (h !== false) { d.close(); K.sapa("Tim proyek disimpan"); K.buka(); }
            };
          };
          K.klik("#tim-tambah", () => dialogTim(null));
          K.isi.querySelectorAll("[data-tim-ubah]").forEach(b => (b.onclick = () => dialogTim(b.dataset.timUbah)));
          K.isi.querySelectorAll("[data-tim-hapus]").forEach(b => (b.onclick = async () => {
            if (await K.tanya("Keluarkan dari tim proyek?", "Data yang sudah diisinya tetap tersimpan.", "Keluarkan")) if ((await K.coba(() => data.hapusSaring("proyek_tim", { proyek_id: p.id, profil_id: b.dataset.timHapus }))) !== false) { K.sapa("Dikeluarkan dari tim"); K.buka(); }
          }));
        };
        return [html, pasang];
      }

      /* ===== Data lapangan ===== */
      if (tab === "lapangan") {
        const BAG = [["kegiatan", "Kegiatan & peserta"], ["tanam", "Penanaman"], ["pantau", "Pemantauan"], ["tapak", "Kondisi tapak"], ["dokumentasi", "Dokumentasi"]];
        const s = BAG.some(b => b[0] === sub) ? sub : "kegiatan";
        const [kegiatan, tanam, pantau, tapak, dok] = await Promise.all(["lap_kegiatan", "lap_tanam", "lap_pantau", "lap_tapak", "lap_dokumen"].map(t => data.daftar(t, { saring: { proyek_id: p.id } }).then(urutTgl)));
        const semua = { lap_kegiatan: kegiatan, lap_tanam: tanam, lap_pantau: pantau, lap_tapak: tapak, lap_dokumen: dok };
        const ISI = {
          lap_kegiatan: [{ pasang: [{ k: "tanggal", n: "Tanggal", jenis: "date", wajib: 1 }, { k: "jenis", n: "Jenis kegiatan", pilihan: JENIS_KEG }] },
            { k: "uraian", n: "Uraian kegiatan", jenis: "panjang", wajib: 1 },
            { pasang: [{ k: "kendala", n: "Kendala", jenis: "panjang" }, { k: "tindak_lanjut", n: "Tindak lanjut", jenis: "panjang" }] },
            { bagian: "Peserta" }, { pasang: [{ k: "peserta_l", n: "Jumlah laki-laki", jenis: "number", nol: 1 }, { k: "peserta_p", n: "Jumlah perempuan", jenis: "number", nol: 1 }] },
            { k: "daftar_hadir", n: "Daftar hadir", jenis: "panjang", baris: 5, bantu: "Satu nama per baris. Tidak tampil di situs publik." },
            { k: "berkas_hadir", n: "Scan atau foto daftar hadir (opsional)", jenis: "arsip", folder: "hadir" }],
          lap_tanam: [{ pasang: [{ k: "tanggal", n: "Tanggal tanam", jenis: "date", wajib: 1 }, { k: "blok", n: "Blok / petak", bantu: "Misalnya A1. Pakai nama yang sama saat pemantauan." }] },
            { pasang: [{ k: "jenis", n: "Jenis mangrove", bantu: "Misalnya Rhizophora mucronata" }, { k: "jumlah", n: "Jumlah batang", jenis: "number", nol: 1, wajib: 1 }] },
            { pasang: [{ k: "jarak", n: "Jarak tanam", bantu: "Misalnya 1 x 1 m" }, { k: "luas", n: "Luas tertanam (ha)", jenis: "number", langkah: "0.0001", bantu: "Misalnya 0,25" }] }],
          lap_pantau: [{ pasang: [{ k: "tanggal", n: "Tanggal pemantauan", jenis: "date", wajib: 1 }, { k: "blok", n: "Blok / petak", bantu: "Sama dengan blok penanaman supaya persen hidup terhitung" }] },
            { pasang: [{ k: "hidup", n: "Bibit hidup", jenis: "number", nol: 1 }, { k: "mati", n: "Bibit mati", jenis: "number", nol: 1 }] },
            { k: "sulam", n: "Bibit disulam", jenis: "number", nol: 1 },
            { pasang: [{ k: "tinggi", n: "Tinggi rata-rata (cm)", jenis: "number", langkah: "0.1" }, { k: "diameter", n: "Diameter rata-rata (mm)", jenis: "number", langkah: "0.1" }] },
            { pasang: [{ k: "daun", n: "Jumlah daun rata-rata", jenis: "number", langkah: "0.1" }, { k: "hama", n: "Hama / penyakit", bantu: "Kosongkan jika tidak ada" }] },
            { k: "catatan", n: "Catatan", jenis: "panjang" }],
          lap_tapak: [{ pasang: [{ k: "tanggal", n: "Tanggal pengamatan", jenis: "date", wajib: 1 }, { k: "blok", n: "Blok / petak" }] },
            { pasang: [{ k: "pasang_surut", n: "Pasang surut", bantu: "Misalnya surut, genangan 20 cm, pukul 09.00" }, { k: "substrat", n: "Substrat", pilihan: [["", "Pilih"], "Lumpur", "Lumpur berpasir", "Pasir", "Liat", "Berbatu", "Lainnya"].map(x => (Array.isArray(x) ? x : [x, x])) }] },
            { pasang: [{ k: "salinitas", n: "Salinitas (ppt)", jenis: "number", langkah: "0.1" }, { k: "sampah", n: "Sampah", pilihan: [["", "Pilih"], ["tidak ada", "Tidak ada"], ["sedikit", "Sedikit"], ["sedang", "Sedang"], ["banyak", "Banyak"]] }] },
            { k: "abrasi", n: "Abrasi", pilihan: [["", "Pilih"], ["tidak ada", "Tidak ada"], ["ringan", "Ringan"], ["sedang", "Sedang"], ["berat", "Berat"]] },
            { k: "catatan", n: "Catatan", jenis: "panjang" }],
          lap_dokumen: [{ pasang: [{ k: "tanggal", n: "Tanggal", jenis: "date", wajib: 1 }, { k: "tahap", n: "Tahap", pilihan: TAHAP }] },
            { k: "keterangan", n: "Keterangan" }, { k: "peta", n: "Lokasi (geotag)", jenis: "peta" }]
        };
        const JUDUL = { lap_kegiatan: "kegiatan", lap_tanam: "penanaman", lap_pantau: "pemantauan", lap_tapak: "pengamatan tapak", lap_dokumen: "dokumentasi" };
        const ph = persenHidup(tanam, pantau);
        let isiBag = "";
        if (s === "kegiatan") isiBag = `<div class="atas-panel"><h2>Kegiatan & peserta</h2><div class="aksi">${kegiatan.length ? csv("lap_kegiatan") : ""}${tambah("kegiatan", "lap_kegiatan", "Catat kegiatan")}</div></div>${kunci("kegiatan")}
          <p class="samar">${kegiatan.length} kegiatan, ${angka(jumlah(kegiatan, "peserta_l") + jumlah(kegiatan, "peserta_p"))} kehadiran peserta (${angka(jumlah(kegiatan, "peserta_l"))} laki-laki, ${angka(jumlah(kegiatan, "peserta_p"))} perempuan).</p>
          ${kegiatan.length ? `<div class="gulir"><table class="tabel"><thead><tr><th>Tanggal</th><th>Kegiatan</th><th>Kendala dan tindak lanjut</th><th>Peserta</th><th></th></tr></thead><tbody>${kegiatan.map(x => `<tr><td>${tgl(x.tanggal, 1)}</td><td><b>${nm(JENIS_KEG, x.jenis)}</b><small>${esc(x.uraian)}</small></td><td>${x.kendala ? `<small><b>Kendala:</b> ${esc(x.kendala)}</small>` : ""}${x.tindak_lanjut ? `<small><b>Tindak lanjut:</b> ${esc(x.tindak_lanjut)}</small>` : ""}</td><td><b>${x.peserta_l + x.peserta_p}</b><small>${x.peserta_l} L, ${x.peserta_p} P${x.daftar_hadir ? `, ${x.daftar_hadir.split("\n").filter(Boolean).length} nama` : ""}${x.berkas_hadir ? ` · <a href="#" data-arsip="${esc(x.berkas_hadir)}">scan</a>` : ""}</small></td>${aksi(x, "lap_kegiatan")}</tr>`).join("")}</tbody></table></div>` : '<p class="samar">Belum ada kegiatan tercatat.</p>'}`;
        if (s === "tanam") {
          const perBlok = {}; tanam.forEach(t => { const k = t.blok || "Tanpa blok"; perBlok[k] = perBlok[k] || { jumlah: 0, luas: 0, jenis: new Set() }; perBlok[k].jumlah += +t.jumlah || 0; perBlok[k].luas += +t.luas || 0; if (t.jenis) perBlok[k].jenis.add(t.jenis); });
          isiBag = `<div class="atas-panel"><h2>Penanaman</h2><div class="aksi">${tanam.length ? csv("lap_tanam") : ""}${tambah("tanam", "lap_tanam", "Catat penanaman")}</div></div>${kunci("tanam")}
            <div class="angka kecil-angka"><span><b>${angka(jumlah(tanam, "jumlah"))}</b><span>batang ditanam${p.bibit_target ? ` dari target ${angka(p.bibit_target)}` : ""}</span></span><span><b>${angka(jumlah(tanam, "luas"), 2)}</b><span>ha tertanam</span></span><span><b>${Object.keys(perBlok).length}</b><span>blok/petak</span></span></div>
            ${Object.keys(perBlok).length > 1 ? `<div class="blok-grid">${Object.entries(perBlok).map(([b, v]) => `<div><b>${esc(b)}</b><span>${angka(v.jumlah)} batang${v.luas ? `, ${angka(v.luas, 2)} ha` : ""}</span><small>${esc([...v.jenis].join(", "))}</small></div>`).join("")}</div>` : ""}
            ${tanam.length ? `<div class="gulir"><table class="tabel"><thead><tr><th>Tanggal</th><th>Blok</th><th>Jenis</th><th>Jumlah</th><th>Jarak</th><th>Luas</th><th></th></tr></thead><tbody>${tanam.map(x => `<tr><td>${tgl(x.tanggal, 1)}</td><td>${esc(x.blok || "–")}</td><td><i>${esc(x.jenis || "–")}</i></td><td>${angka(x.jumlah)}</td><td>${esc(x.jarak || "–")}</td><td>${x.luas != null ? angka(x.luas, 4) + " ha" : "–"}</td>${aksi(x, "lap_tanam")}</tr>`).join("")}</tbody></table></div>` : '<p class="samar">Belum ada penanaman tercatat.</p>'}`;
        }
        if (s === "pantau") isiBag = `<div class="atas-panel"><h2>Pemantauan tanaman</h2><div class="aksi">${pantau.length ? csv("lap_pantau") : ""}${tambah("pantau", "lap_pantau", "Catat pemantauan")}</div></div>${kunci("pantau")}
          <div class="angka kecil-angka"><span><b>${ph.persen != null ? angka(ph.persen, 1) + "%" : "–"}</b><span>persen hidup terbaru</span></span><span><b>${ph.hidup != null ? angka(ph.hidup) : "–"}</b><span>bibit hidup</span></span><span><b>${angka(jumlah(pantau, "sulam"))}</b><span>total disulam</span></span></div>
          <p class="rumus">Persen hidup = bibit hidup ÷ bibit ditanam × 100. Bibit ditanam dihitung dari penanaman di blok yang sama sampai tanggal pemantauan.</p>
          ${pantau.length ? `<div class="gulir"><table class="tabel"><thead><tr><th>Tanggal</th><th>Blok</th><th>Hidup</th><th>Mati</th><th>Disulam</th><th>% hidup</th><th>Tinggi</th><th>Diameter</th><th>Daun</th><th>Hama</th><th></th></tr></thead><tbody>${pantau.map(x => { const dt = ditanamBlok(tanam, x), ps = dt ? Math.round((1000 * x.hidup) / dt) / 10 : null; return `<tr><td>${tgl(x.tanggal, 1)}</td><td>${esc(x.blok || "Semua")}</td><td>${angka(x.hidup)}</td><td>${angka(x.mati)}</td><td>${angka(x.sulam)}</td><td><b class="${ps != null && ps < 70 ? "teks-merah" : ""}">${ps != null ? angka(ps, 1) + "%" : "–"}</b><small>dari ${angka(dt)}</small></td><td>${x.tinggi != null ? angka(x.tinggi, 1) + " cm" : "–"}</td><td>${x.diameter != null ? angka(x.diameter, 1) + " mm" : "–"}</td><td>${angka(x.daun, 1)}</td><td>${esc(x.hama || "–")}</td>${aksi(x, "lap_pantau")}</tr>`; }).join("")}</tbody></table></div>` : '<p class="samar">Belum ada pemantauan tercatat.</p>'}`;
        if (s === "tapak") isiBag = `<div class="atas-panel"><h2>Kondisi tapak</h2><div class="aksi">${tapak.length ? csv("lap_tapak") : ""}${tambah("tapak", "lap_tapak", "Catat kondisi tapak")}</div></div>${kunci("tapak")}
          ${tapak.length ? `<div class="gulir"><table class="tabel"><thead><tr><th>Tanggal</th><th>Blok</th><th>Pasang surut</th><th>Substrat</th><th>Salinitas</th><th>Sampah</th><th>Abrasi</th><th></th></tr></thead><tbody>${tapak.map(x => `<tr><td>${tgl(x.tanggal, 1)}</td><td>${esc(x.blok || "–")}</td><td>${esc(x.pasang_surut || "–")}</td><td>${esc(x.substrat || "–")}</td><td>${x.salinitas != null ? angka(x.salinitas, 1) + " ppt" : "–"}</td><td>${esc(x.sampah || "–")}</td><td>${esc(x.abrasi || "–")}</td>${aksi(x, "lap_tapak")}</tr>`).join("")}</tbody></table></div>` : '<p class="samar">Belum ada pengamatan tapak.</p>'}`;
        if (s === "dokumentasi") {
          const tit = dok.filter(x => x.lat != null);
          isiBag = `<div class="atas-panel"><h2>Dokumentasi</h2><div class="aksi">${boleh("dokumentasi") ? '<button class="tombol kecil" id="dok-tambah">Unggah dokumentasi</button>' : ""}</div></div>${kunci("dokumentasi")}
            <p class="samar">${dok.filter(x => x.jenis === "foto").length} foto, ${dok.filter(x => x.jenis === "video").length} video, ${tit.length} bertitik lokasi. Lokasi diambil otomatis dari data GPS foto, atau dari lokasi perangkat saat mengunggah.</p>
            ${tit.length && window.L ? '<div class="peta" id="peta-dok" style="height:300px;margin-bottom:18px"></div>' : ""}
            ${dok.length ? TAHAP.map(([k, n]) => { const r = dok.filter(x => x.tahap === k); return r.length ? `<h3>${n} <small class="samar">(${r.length})</small></h3><div class="dok-grid">${r.map(x => `<figure>${x.jenis === "video" ? `<a class="dok-video" href="${WA.url(x.berkas)}" target="_blank" rel="noopener">${ytId(x.berkas) ? `<img src="https://i.ytimg.com/vi/${ytId(x.berkas)}/mqdefault.jpg" alt="" loading="lazy">` : ""}<span>▶ Video</span></a>` : `<a href="${WA.url(x.berkas)}" target="_blank" rel="noopener"><img src="${WA.url(x.berkas)}" alt="${esc(x.keterangan)}" loading="lazy"></a>`}<figcaption><b>${esc(x.keterangan || "Tanpa keterangan")}</b><small>${tgl(x.tanggal, 1)}${x.lat != null ? ` · <a href="https://www.google.com/maps?q=${x.lat},${x.lng}" target="_blank" rel="noopener">📍 ${Number(x.lat).toFixed(4)}, ${Number(x.lng).toFixed(4)}</a>` : " · tanpa lokasi"}</small>${bisaUbah(x) ? `<span class="aksi-baris"><button class="tombol polos kecil" data-ubah="lap_dokumen" data-id="${x.id}">Ubah</button><button class="tombol bahaya kecil" data-hapus="lap_dokumen" data-id="${x.id}">Hapus</button></span>` : ""}</figcaption></figure>`).join("")}</div>` : ""; }).join("") : '<p class="samar">Belum ada dokumentasi.</p>'}`;
        }
        const html = subNav(BAG, s) + `<section class="panel">${isiBag}</section>`;
        const pasang = () => {
          const MODUL = { lap_kegiatan: "kegiatan", lap_tanam: "tanam", lap_pantau: "pantau", lap_tapak: "tapak", lap_dokumen: "dokumentasi" };
          K.isi.querySelectorAll("[data-tambah]").forEach(b => (b.onclick = () => { const t = b.dataset.tambah; K.borang(t, { proyek_id: p.id, tanggal: K.hariIni(), ...(t === "lap_kegiatan" ? { jenis: "penanaman" } : t === "lap_dokumen" ? { tahap: "saat" } : {}) }, "Catat " + JUDUL[t], K.buka, ISI[t]); }));
          K.isi.querySelectorAll("[data-ubah]").forEach(b => (b.onclick = () => { const t = b.dataset.ubah, x = semua[t].find(y => y.id === b.dataset.id); K.borang(t, x, "Ubah " + JUDUL[t], K.buka, ISI[t]); }));
          K.isi.querySelectorAll("[data-hapus]").forEach(b => (b.onclick = async () => { if (await K.tanya("Hapus data ini?", "Data akan dihapus permanen dari proyek ini.", "Hapus")) if ((await K.coba(() => data.hapus(b.dataset.hapus, b.dataset.id))) !== false) { K.sapa("Dihapus"); K.buka(); } }));
          K.isi.querySelectorAll("[data-csv]").forEach(b => (b.onclick = () => {
            const t = b.dataset.csv, r = semua[t]; if (!r.length) return;
            const kolom = Object.keys(r[0]).filter(k => !["id", "proyek_id", "pembuat"].includes(k));
            K.unduhCsv(`${t.replace("lap_", "")}-${WA.slug(p.nama)}.csv`, [kolom, ...r.map(x => kolom.map(k => x[k] ?? ""))]);
          }));
          K.isi.querySelectorAll("[data-arsip]").forEach(a => (a.onclick = async e => { e.preventDefault(); const u = await K.coba(() => data.tautanArsip(a.dataset.arsip)); if (u) window.open(u, "_blank", "noopener"); }));
          const pd = K.isi.querySelector("#peta-dok");
          if (pd) {
            const m = L.map(pd, { scrollWheelZoom: false }); L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "© OpenStreetMap" }).addTo(m);
            const tit = dok.filter(x => x.lat != null), w = { sebelum: "#D3110B", saat: "#F2C14E", sesudah: "#1F7A4D" };
            tit.forEach(x => L.circleMarker([x.lat, x.lng], { radius: 7, color: "#fff", weight: 2, fillColor: w[x.tahap], fillOpacity: 1 }).addTo(m).bindPopup(`<b>${esc(nm(TAHAP, x.tahap))}</b><br>${esc(x.keterangan || "")}<br>${x.jenis === "foto" ? `<img src="${WA.url(x.berkas)}" style="width:180px;border-radius:6px;margin-top:6px">` : ""}`));
            m.fitBounds(L.latLngBounds(tit.map(x => [x.lat, x.lng])), { padding: [30, 30], maxZoom: 16 });
          }
          K.klik("#dok-tambah", () => dialogDokumentasi(K, p));
        };
        return [html, pasang];
      }

      /* ===== Keuangan ===== */
      if (tab === "keuangan") {
        if (!lihatKeu) return [`<section class="panel"><h2>Keuangan</h2><p>Keuangan proyek hanya bisa dilihat admin, divisi General Coordinator dan Financial Operations Officer, serta pengurus yang ditugaskan di modul Keuangan proyek ini.</p></section>`];
        const BAG = [["rab", "RAB vs realisasi"], ["transaksi", "Transaksi"], ["bukti", "Bukti"], ["pencairan", "Pencairan"]];
        const s = BAG.some(b => b[0] === sub) ? sub : "rab";
        const [rab, trx, bukti, cair] = await Promise.all(["keu_rab", "keu_transaksi", "keu_bukti", "keu_pencairan"].map(t => data.daftar(t, { saring: { proyek_id: p.id } })));
        rab.sort((a, b) => (a.urutan || 0) - (b.urutan || 0) || String(a.dibuat).localeCompare(String(b.dibuat)));
        const semua = { keu_rab: rab, keu_transaksi: urutTgl(trx), keu_bukti: urutTgl(bukti), keu_pencairan: urutTgl(cair) };
        const total = x => (+x.volume || 0) * (+x.harga || 0), real = id => jumlah(trx.filter(t => t.rab_id === id), "nominal");
        const totRab = rab.reduce((a, x) => a + total(x), 0), totReal = jumlah(trx, "nominal");
        const dicair = jumlah(cair.filter(x => x.status === "dicairkan"), "nominal"), kembali = jumlah(cair, "pengembalian");
        const butuh = rab.filter(x => x.kategori === "alat" && +x.harga > BATAS_ALAT).map(x => ({ x, n: new Set(bukti.filter(b => b.jenis === "penawaran" && b.rab_id === x.id).map(b => (b.pemasok || b.id).toLowerCase())).size })).filter(o => o.n < 2);
        const pilihRab = [["", "Tidak terkait komponen RAB"], ...rab.map(x => [x.id, x.komponen])];
        const ISI = {
          keu_rab: [{ pasang: [{ k: "kategori", n: "Kategori", pilihan: KAT_RAB }, { k: "komponen", n: "Komponen", wajib: 1, bantu: "Misalnya Bibit Rhizophora" }] },
            { pasang: [{ k: "volume", n: "Volume", jenis: "number", langkah: "0.01", nol: 1 }, { k: "satuan", n: "Satuan", bantu: "Misalnya batang, paket, orang" }] },
            { k: "harga", n: "Harga satuan (Rp)", jenis: "number", nol: 1, bantu: `Alat dengan harga satuan di atas ${rp(BATAS_ALAT)} wajib punya penawaran dari minimal 2 pemasok di menu Bukti.` }],
          keu_transaksi: [{ pasang: [{ k: "tanggal", n: "Tanggal", jenis: "date", wajib: 1 }, { k: "rab_id", n: "Komponen RAB", pilihan: pilihRab }] },
            { pasang: [{ k: "penerima", n: "Penerima / toko", wajib: 1 }, { k: "hp", n: "Nomor HP", jenis: "tel" }] },
            { k: "nominal", n: "Nominal (Rp)", jenis: "number", nol: 1, wajib: 1 }, { k: "nota", n: "Scan nota", jenis: "arsip", folder: "keu" }, { k: "keterangan", n: "Keterangan" }],
          keu_bukti: [{ pasang: [{ k: "jenis", n: "Jenis bukti", pilihan: JENIS_BUKTI }, { k: "tanggal", n: "Tanggal", jenis: "date" }] },
            { k: "judul", n: "Judul / keterangan", bantu: "Misalnya Undangan rapat persiapan 12 Januari" }, { k: "berkas", n: "Berkas", jenis: "arsip", folder: "keu" },
            { bagian: "Khusus penawaran harga", bantu: `Wajib untuk alat di atas ${rp(BATAS_ALAT)}: unggah penawaran dari minimal 2 pemasok berbeda untuk komponen yang sama.` },
            { pasang: [{ k: "rab_id", n: "Komponen RAB", pilihan: pilihRab }, { k: "pemasok", n: "Nama pemasok" }] }, { k: "nominal", n: "Harga penawaran (Rp)", jenis: "number" }],
          keu_pencairan: [{ pasang: [{ k: "termin", n: "Termin", wajib: 1, bantu: "Misalnya Termin 1" }, { k: "tanggal", n: "Tanggal", jenis: "date" }] },
            { k: "nominal", n: "Nominal (Rp)", jenis: "number", nol: 1, wajib: 1 },
            { k: "status", n: "Status verifikasi", admin: 1, pilihan: Object.entries(ST_CAIR) },
            { pasang: [{ k: "pengembalian", n: "Pengembalian sisa dana (Rp)", jenis: "number", nol: 1 }, { k: "tanggal_kembali", n: "Tanggal pengembalian", jenis: "date" }] },
            { k: "catatan", n: "Catatan", jenis: "panjang" }]
        };
        const JUDUL = { keu_rab: "komponen RAB", keu_transaksi: "transaksi", keu_bukti: "bukti", keu_pencairan: "pencairan" };
        const berkas = v => (v ? `<a href="#" data-arsip="${esc(v)}">Lihat</a>` : "–");
        let isiBag = "";
        if (s === "rab") isiBag = `<div class="atas-panel"><h2>RAB vs realisasi</h2><div class="aksi">${rab.length ? csv("keu_rab") : ""}${tambah("keuangan", "keu_rab", "Tambah komponen")}</div></div>
          ${rab.length ? `<div class="gulir"><table class="tabel rab"><thead><tr><th>Komponen</th><th>Volume</th><th>Harga satuan</th><th>Total</th><th>Realisasi</th><th>Sisa</th><th></th></tr></thead><tbody>${rab.map(x => { const t = total(x), r = real(x.id), kurang = butuh.find(o => o.x.id === x.id); return `<tr><td><b>${esc(x.komponen)}</b><small>${nm(KAT_RAB, x.kategori)}${kurang ? ` · <span class="teks-merah">Penawaran ${kurang.n}/2</span>` : ""}</small></td><td>${angka(x.volume, 2)} ${esc(x.satuan)}</td><td>${rp(x.harga)}</td><td>${rp(t)}</td><td>${rp(r)}${t ? K.bar(Math.min(100, Math.round((100 * r) / t))) : ""}</td><td class="${t - r < 0 ? "teks-merah" : ""}">${rp(t - r)}</td>${aksi(x, "keu_rab")}</tr>`; }).join("")}</tbody>
          <tfoot><tr><th>Jumlah</th><th></th><th></th><th>${rp(totRab)}</th><th>${rp(jumlah(trx.filter(t => t.rab_id), "nominal"))}</th><th>${rp(totRab - jumlah(trx.filter(t => t.rab_id), "nominal"))}</th><th></th></tr></tfoot></table></div>` : '<p class="samar">Belum ada komponen RAB.</p>'}
          ${trx.some(t => !t.rab_id) ? `<p class="samar kecil-teks">${rp(jumlah(trx.filter(t => !t.rab_id), "nominal"))} transaksi belum dikaitkan ke komponen RAB.</p>` : ""}`;
        if (s === "transaksi") isiBag = `<div class="atas-panel"><h2>Transaksi</h2><div class="aksi">${trx.length ? csv("keu_transaksi") : ""}${tambah("keuangan", "keu_transaksi", "Catat transaksi")}</div></div>
          ${trx.length ? `<div class="gulir"><table class="tabel"><thead><tr><th>Tanggal</th><th>Penerima / toko</th><th>Komponen</th><th>Nominal</th><th>Nota</th><th></th></tr></thead><tbody>${semua.keu_transaksi.map(x => `<tr><td>${tgl(x.tanggal, 1)}</td><td><b>${esc(x.penerima)}</b><small>${esc(x.hp)}${x.keterangan ? " · " + esc(x.keterangan) : ""}</small></td><td>${esc((rab.find(r => r.id === x.rab_id) || {}).komponen || "–")}</td><td>${rp(x.nominal)}</td><td>${x.nota ? berkas(x.nota) : '<span class="teks-merah">Belum ada</span>'}</td>${aksi(x, "keu_transaksi")}</tr>`).join("")}</tbody></table></div>` : '<p class="samar">Belum ada transaksi.</p>'}`;
        if (s === "bukti") isiBag = `<div class="atas-panel"><h2>Bukti</h2><div class="aksi">${tambah("keuangan", "keu_bukti", "Unggah bukti")}</div></div>
          <div class="chip-tugas" style="margin-bottom:14px">${JENIS_BUKTI.map(([k, n]) => `<span>${n}: ${bukti.filter(b => b.jenis === k).length}</span>`).join("")}</div>
          ${bukti.length ? `<div class="gulir"><table class="tabel"><thead><tr><th>Jenis</th><th>Keterangan</th><th>Tanggal</th><th>Berkas</th><th></th></tr></thead><tbody>${semua.keu_bukti.map(x => `<tr><td>${nm(JENIS_BUKTI, x.jenis)}</td><td><b>${esc(x.judul || "–")}</b>${x.jenis === "penawaran" ? `<small>${esc(x.pemasok || "Pemasok?")}${x.nominal != null ? ", " + rp(x.nominal) : ""}${x.rab_id ? " · " + esc((rab.find(r => r.id === x.rab_id) || {}).komponen || "") : ""}</small>` : ""}</td><td>${x.tanggal ? tgl(x.tanggal, 1) : "–"}</td><td>${berkas(x.berkas)}</td>${aksi(x, "keu_bukti")}</tr>`).join("")}</tbody></table></div>` : '<p class="samar">Belum ada bukti.</p>'}`;
        if (s === "pencairan") isiBag = `<div class="atas-panel"><h2>Pencairan</h2><div class="aksi">${tambah("keuangan", "keu_pencairan", "Ajukan pencairan")}</div></div>
          <p class="samar">Status verifikasi diubah oleh admin.</p>
          ${cair.length ? `<div class="gulir"><table class="tabel"><thead><tr><th>Termin</th><th>Nominal</th><th>Tanggal</th><th>Status</th><th>Pengembalian sisa</th><th></th></tr></thead><tbody>${semua.keu_pencairan.map(x => `<tr><td><b>${esc(x.termin)}</b>${x.catatan ? `<small>${esc(x.catatan)}</small>` : ""}</td><td>${rp(x.nominal)}</td><td>${x.tanggal ? tgl(x.tanggal, 1) : "–"}</td><td><span class="status cair-${x.status}">${ST_CAIR[x.status]}</span></td><td>${+x.pengembalian ? rp(x.pengembalian) + (x.tanggal_kembali ? `<small>${tgl(x.tanggal_kembali, 1)}</small>` : "") : "–"}</td>${aksi(x, "keu_pencairan")}</tr>`).join("")}</tbody></table></div>` : '<p class="samar">Belum ada pencairan.</p>'}`;
        const html = `<div class="angka kecil-angka"><span><b>${rp(totRab)}</b><span>total RAB</span></span><span><b>${rp(totReal)}</b><span>realisasi${totRab ? ` (${Math.round((100 * totReal) / totRab)}%)` : ""}</span></span><span><b class="${totRab - totReal < 0 ? "teks-merah" : ""}">${rp(totRab - totReal)}</b><span>sisa anggaran</span></span><span><b>${rp(dicair)}</b><span>dicairkan${kembali ? `, ${rp(kembali)} dikembalikan` : ""}</span></span></div>
          ${butuh.length ? `<div class="peringatan"><b>Penawaran harga belum lengkap.</b> Alat di atas ${rp(BATAS_ALAT)} butuh penawaran dari minimal 2 pemasok: ${butuh.map(o => `${esc(o.x.komponen)} (${o.n}/2)`).join(", ")}. Unggah di bagian Bukti dengan jenis Penawaran harga.</div>` : ""}
          ${!boleh("keuangan") ? '<p class="samar kecil-teks">Kamu hanya bisa melihat. Pengisian keuangan dilakukan pengurus yang ditugaskan di modul Keuangan.</p>' : ""}` + subNav(BAG, s) + `<section class="panel">${isiBag}</section>`;
        const pasang = () => {
          K.isi.querySelectorAll("[data-tambah]").forEach(b => (b.onclick = () => { const t = b.dataset.tambah; K.borang(t, { proyek_id: p.id, ...({ keu_rab: { kategori: "bahan", volume: 1, urutan: rab.length + 1 }, keu_transaksi: { tanggal: K.hariIni() }, keu_bukti: { jenis: "undangan", tanggal: K.hariIni() }, keu_pencairan: { tanggal: K.hariIni(), termin: "Termin " + (cair.length + 1) } })[t] }, (t === "keu_pencairan" ? "Ajukan " : "Tambah ") + JUDUL[t], K.buka, ISI[t]); }));
          K.isi.querySelectorAll("[data-ubah]").forEach(b => (b.onclick = () => { const t = b.dataset.ubah, x = semua[t].find(y => y.id === b.dataset.id); K.borang(t, x, "Ubah " + JUDUL[t], K.buka, ISI[t]); }));
          K.isi.querySelectorAll("[data-hapus]").forEach(b => (b.onclick = async () => { if (await K.tanya("Hapus data ini?", "Data keuangan akan dihapus permanen.", "Hapus")) if ((await K.coba(() => data.hapus(b.dataset.hapus, b.dataset.id))) !== false) { K.sapa("Dihapus"); K.buka(); } }));
          K.isi.querySelectorAll("[data-arsip]").forEach(a => (a.onclick = async e => { e.preventDefault(); const u = await K.coba(() => data.tautanArsip(a.dataset.arsip)); if (u) window.open(u, "_blank", "noopener"); }));
          K.isi.querySelectorAll("[data-csv]").forEach(b => (b.onclick = () => {
            const t = b.dataset.csv;
            if (t === "keu_rab") return K.unduhCsv(`rab-${WA.slug(p.nama)}.csv`, [["Kategori", "Komponen", "Volume", "Satuan", "Harga satuan", "Total", "Realisasi", "Sisa"], ...rab.map(x => [nm(KAT_RAB, x.kategori), x.komponen, x.volume, x.satuan, x.harga, total(x), real(x.id), total(x) - real(x.id)])]);
            K.unduhCsv(`transaksi-${WA.slug(p.nama)}.csv`, [["Tanggal", "Penerima/toko", "Nomor HP", "Komponen", "Nominal", "Keterangan"], ...semua.keu_transaksi.map(x => [x.tanggal, x.penerima, x.hp, (rab.find(r => r.id === x.rab_id) || {}).komponen || "", x.nominal, x.keterangan])]);
          }));
        };
        return [html, pasang];
      }
      return [""];
    }
  };

  /* ---------- Unggah dokumentasi (banyak foto, lokasi otomatis) ---------- */
  function dialogDokumentasi(K, p) {
    const { esc } = K, d = document.createElement("dialog");
    d.className = "lebar-sedang";
    d.innerHTML = `<form class="borang"><h2>Unggah dokumentasi</h2>
      <div class="dua-isian"><label class="isian">Tahap<select name="tahap">${TAHAP.map(([k, n]) => `<option value="${k}"${k === "saat" ? " selected" : ""}>${n}</option>`).join("")}</select></label><label class="isian">Tanggal<input name="tanggal" type="date" value="${K.hariIni()}" required></label></div>
      <label class="isian">Keterangan<input name="keterangan" placeholder="Misalnya Penanaman blok A bersama warga"></label>
      <fieldset class="isian pilih-jenis"><legend>Jenis</legend><label><input type="radio" name="jenis" value="foto" checked> Foto</label><label><input type="radio" name="jenis" value="video"> Video (tautan)</label></fieldset>
      <label class="isian" data-untuk="foto">Pilih foto<input name="berkas" type="file" accept="image/*" multiple><small>Bisa pilih banyak foto sekaligus. Lokasi dibaca dari data GPS foto (aktifkan lokasi di kamera HP).</small></label>
      <label class="isian" data-untuk="video" hidden>Tautan video<input name="video" type="url" placeholder="https://youtu.be/... atau tautan Google Drive"><small>Unggah videonya ke YouTube (boleh tidak publik) atau Google Drive, lalu tempel tautannya.</small></label>
      <div class="isian"><span>Lokasi cadangan</span><div class="aksi"><button type="button" class="tombol polos kecil" data-lokasi>Pakai lokasi saya sekarang</button><span class="samar kecil-teks" data-ket-lokasi>Dipakai untuk foto tanpa data GPS dan untuk video.</span></div></div>
      <ul class="daftar-unggah" aria-live="polite"></ul>
      <div class="kaki-dialog"><button type="button" class="tombol polos" data-batal>Batal</button><button class="tombol">Unggah</button></div></form>`;
    document.body.append(d); d.showModal(); d.onclose = () => d.remove();
    const f = d.querySelector("form"), daftar = d.querySelector(".daftar-unggah"); let cadangan = null;
    d.querySelector("[data-batal]").onclick = () => d.close();
    f.querySelectorAll("[name=jenis]").forEach(r => (r.onchange = () => { const v = f.jenis.value; f.querySelectorAll("[data-untuk]").forEach(x => (x.hidden = x.dataset.untuk !== v)); }));
    f.berkas.onchange = async () => {
      daftar.innerHTML = "";
      for (const x of f.berkas.files) { const g = await WA.bacaGps(x); x._gps = g; daftar.insertAdjacentHTML("beforeend", `<li>${esc(x.name)} <small>${g ? `📍 ${g.lat}, ${g.lng}` : "tanpa data GPS"}</small></li>`); }
    };
    d.querySelector("[data-lokasi]").onclick = async e => {
      const b = e.target; b.disabled = true; b.textContent = "Mencari lokasi…";
      try { cadangan = await lokasiSaya(); d.querySelector("[data-ket-lokasi]").textContent = `📍 ${cadangan.lat}, ${cadangan.lng}`; b.textContent = "Perbarui lokasi"; }
      catch (er) { K.sapa(er.message, true); b.textContent = "Pakai lokasi saya sekarang"; }
      b.disabled = false;
    };
    f.onsubmit = async e => {
      e.preventDefault();
      const dasar = { proyek_id: p.id, tahap: f.tahap.value, tanggal: f.tanggal.value, keterangan: f.keterangan.value.trim() };
      const tombol = f.querySelector(".kaki-dialog .tombol:last-child");
      if (f.jenis.value === "video") {
        const u = f.video.value.trim(); if (!/^https?:\/\//i.test(u)) return K.sapa("Tempel tautan video yang diawali https://", true);
        tombol.disabled = true;
        const h = await K.coba(() => K.data.simpan("lap_dokumen", { ...dasar, jenis: "video", berkas: u, lat: cadangan?.lat ?? null, lng: cadangan?.lng ?? null }));
        if (h) { d.close(); K.sapa("Video ditambahkan"); K.buka(); } else tombol.disabled = false;
        return;
      }
      const berkas = [...f.berkas.files]; if (!berkas.length) return K.sapa("Pilih fotonya dulu.", true);
      tombol.disabled = true; let ok = 0;
      for (const [i, x] of berkas.entries()) {
        tombol.textContent = `Mengunggah ${i + 1} dari ${berkas.length}…`;
        const g = x._gps || (await WA.bacaGps(x)) || cadangan;
        const h = await K.coba(async () => { const url = await K.data.unggah(await K.kecilkan(x), x.name); return K.data.simpan("lap_dokumen", { ...dasar, jenis: "foto", berkas: url, lat: g ? g.lat : null, lng: g ? g.lng : null }); });
        if (h) ok++;
      }
      d.close(); K.sapa(`${ok} foto ditambahkan`); K.buka();
    };
  }
})();
