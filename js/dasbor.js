/* Dashboard: pemantauan proyek dan pengelolaan isi situs */
(async function () {
  const WA = window.WA, { esc, data, akun, tgl } = WA, app = document.getElementById("aplikasi");
  WA.diDasbor = true;
  const gerak = window.Motion && !matchMedia("(prefers-reduced-motion: reduce)").matches;
  const logo = `<svg viewBox="0 0 595 395" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M0.1 56.2C0.6 58.2 1.8 60.3 2.5 62.4C3.5 64.4 4.2 66.5 5.0 68.5C6.8 72.5 8.3 76.6 10.0 80.6C13.4 88.7 16.6 96.8 20.0 104.9C23.3 113.0 26.6 121.1 30.0 129.1C31.5 133.2 33.3 137.2 34.9 141.2C36.7 145.2 38.1 149.4 40.0 153.4C43.1 161.5 46.6 169.5 49.9 177.6C53.2 185.7 56.4 193.8 59.9 201.9C66.4 218.1 73.1 234.2 79.8 250.4C86.4 266.5 92.9 282.8 99.8 298.9C102.8 307.0 106.4 315.0 109.6 323.1C113.0 331.6 116.3 339.9 122.1 347.4C134.3 362.6 151.0 371.3 169.6 373.1C177.8 373.8 186.4 372.9 193.9 370.8C202.2 368.2 210.1 364.4 218.1 361.2C218.6 359.6 216.8 356.8 216.1 355.1C215.5 353.0 214.4 351.1 213.8 349.0C212.1 345.0 210.2 341.0 208.9 336.9C205.2 328.9 202.2 320.7 198.8 312.6C192.2 296.4 185.4 280.3 178.9 264.1C172.2 247.9 165.5 231.7 158.9 215.5C155.5 207.4 152.3 199.3 148.9 191.2C147.3 187.2 145.6 183.1 143.9 179.1C142.2 175.1 140.7 171.0 138.9 167.0C132.3 150.8 125.7 134.5 118.9 118.4C115.8 110.2 112.3 102.2 109.0 94.1C105.6 85.6 102.4 77.3 96.4 69.9C84.3 54.5 67.2 45.8 48.6 44.1C40.2 43.6 31.7 44.3 24.4 46.8C16.0 49.2 8.2 53.1 0.1 56.2ZM334.8 282.0C333.6 281.6 333.3 278.6 332.5 277.5C331.8 275.9 331.3 274.2 330.5 272.6C329.2 269.4 327.8 266.2 326.6 262.9C323.8 256.5 321.1 249.9 318.6 243.4C313.0 230.4 307.9 217.2 302.4 204.2C291.8 178.1 281.0 152.1 270.2 126.0C265.0 112.9 259.5 99.9 254.2 86.9C251.6 79.9 248.4 73.4 243.8 67.2C238.7 60.7 232.1 54.6 225.1 50.8C222.1 48.6 218.6 47.0 215.2 45.8C212.2 44.3 208.9 43.3 205.5 42.6C199.4 41.0 192.5 40.5 186.0 41.0C179.0 41.1 172.6 43.0 166.4 45.0C163.2 46.6 159.8 47.6 156.6 49.1C153.5 50.6 149.8 51.4 147.0 53.4C173.6 118.0 200.1 182.7 226.8 247.4C228.3 251.4 230.0 255.5 231.8 259.5C233.3 263.6 234.9 267.7 236.8 271.6C240.0 279.8 243.2 287.9 246.8 295.9C248.2 300.0 249.9 304.0 251.6 308.0C253.2 312.1 254.9 316.1 256.6 320.1C259.9 328.7 263.3 337.0 269.2 344.4C275.7 352.6 283.9 359.0 292.6 363.4C300.1 366.8 308.1 369.4 316.9 369.9C325.1 370.7 333.4 369.7 341.1 367.6C345.2 366.2 349.2 364.5 353.2 363.0C355.3 362.1 357.3 361.2 359.4 360.4C361.3 359.4 363.7 359.1 365.4 357.6C360.9 346.7 356.5 335.7 351.9 324.9C353.2 313.9 355.1 303.1 356.9 292.2C358.9 281.3 361.0 270.4 363.5 259.6C366.1 248.6 369.1 237.7 372.4 227.0C380.2 203.8 389.7 180.9 407.4 161.9C416.5 152.3 427.5 144.8 439.2 140.1C444.5 137.9 450.0 136.2 455.6 134.9C458.3 134.1 461.1 133.8 463.8 133.1C466.4 133.1 469.4 131.6 471.9 132.2C470.4 133.3 467.4 134.3 465.4 135.2C463.1 136.5 460.8 137.8 458.5 139.1C453.7 142.2 449.1 145.8 444.8 149.9C436.1 158.2 429.1 167.4 423.2 177.0C417.7 185.9 413.2 195.1 409.0 204.5C405.3 213.5 401.6 222.6 398.9 232.0C395.7 241.0 393.5 250.3 391.1 259.6C389.2 268.7 387.2 277.8 385.9 287.1C384.5 296.2 383.4 305.3 383.0 314.6C382.8 319.3 382.7 323.8 383.0 328.4C383.3 333.0 383.4 338.9 386.6 342.0C390.9 342.5 394.4 339.7 397.9 337.8C401.7 335.4 405.3 332.5 409.0 329.8C416.5 323.9 423.9 317.2 431.0 310.6C445.8 296.8 459.8 281.8 472.8 267.1C496.9 239.3 519.1 210.0 538.2 179.2C547.3 164.7 555.8 149.8 563.1 134.5C566.7 127.1 570.1 119.7 573.2 112.1C576.3 104.8 579.0 97.3 581.8 89.9C583.8 82.4 586.4 75.2 588.0 67.5C590.0 60.3 591.3 52.7 592.5 45.1C593.5 37.7 594.2 30.2 594.4 22.8C594.6 15.0 594.1 7.9 593.6 0.5C591.6 0.5 589.3 2.8 587.4 3.8C585.3 4.7 583.4 6.2 581.2 7.1C577.3 9.7 573.1 11.7 569.0 14.0C564.9 16.1 561.0 18.5 556.8 20.2C552.8 22.3 548.7 24.6 544.5 26.1C528.5 34.3 511.8 40.7 495.5 48.0C493.4 48.6 491.3 49.7 489.2 50.5C487.2 51.2 485.2 52.3 483.1 53.0C479.0 54.6 475.0 56.5 470.9 58.0C466.8 59.8 462.8 61.7 458.6 63.1C454.6 65.1 450.5 66.8 446.4 68.5C438.2 72.3 430.0 76.0 421.9 80.0C413.6 84.3 405.4 88.7 397.4 93.6C380.5 104.1 363.0 118.0 351.1 134.9C340.3 149.7 333.8 166.1 330.1 183.9C327.2 199.6 326.3 216.6 327.8 233.0C328.2 241.4 329.3 249.4 330.5 257.5C331.2 261.6 331.8 265.8 332.8 269.8C332.9 271.9 333.5 273.8 334.0 275.9C333.8 278.0 335.6 280.1 334.8 282.0Z"/></svg>`;

  let saya;
  try { saya = await akun.saya(); } catch (e) { app.innerHTML = `<div class="tunggu"><h1>Dashboard belum bisa dibuka</h1><p>${esc(WA.pesanGalat(e))}</p><button class="tombol" onclick="location.reload()">Coba lagi</button></div>`; return; }
  if (!saya) { location.replace("masuk.html"); return; }
  const admin = saya.peran === "admin", pengurus = admin || saya.peran === "pengurus", anggota = saya.peran === "anggota";
  const DIVISI = window.WA_DIVISI || [];
  if (saya.peran === "nonaktif") {
    app.innerHTML = `<div class="tunggu"><h1>Akunmu tidak aktif</h1><p>Hubungi admin Wana Aksara Indonesia kalau menurutmu ini keliru.</p><div class="aksi"><a class="tombol" href="index.html">Kembali ke situs</a><button class="tombol polos" id="keluar">Keluar</button></div></div>`;
    document.getElementById("keluar").onclick = async () => { await akun.keluar(); location.href = "index.html"; }; return;
  }
  if (saya.peran === "menunggu") {
    app.innerHTML = `<div class="tunggu"><h1>Akunmu menunggu persetujuan</h1><p>Halo ${esc(saya.nama || "@" + saya.username)}, pendaftaranmu sudah masuk. Dashboard terbuka setelah admin menyetujui akun ini.</p><div class="aksi"><a class="tombol" href="index.html">Kembali ke situs</a><button class="tombol polos" id="keluar">Keluar</button></div></div>`;
    document.getElementById("keluar").onclick = async () => { await akun.keluar(); location.href = "index.html"; }; return;
  }

  /* ---------- Bantu ---------- */
  const STATUS = { rencana: "Rencana", berjalan: "Berjalan", tertunda: "Tertunda", selesai: "Selesai", belum: "Belum mulai", dikerjakan: "Dikerjakan", draf: "Draf", diajukan: "Diajukan", terbit: "Terbit", menunggu: "Menunggu", anggota: "Anggota", pengurus: "Pengurus", admin: "Admin", nonaktif: "Nonaktif" };
  const lencana = s => `<span class="status ${esc(s)}">${STATUS[s] || esc(s)}</span>`;
  const hariIni = () => { const d = new Date(); return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };
  const telat = (t, s) => t && s !== "selesai" && t < hariIni();
  const tenggat = (t, s) => (t ? `<small class="${telat(t, s) ? "telat" : ""}">${telat(t, s) ? "Lewat tenggat " : "Tenggat "}${tgl(t, 1)}</small>` : "<small>Tanpa tenggat</small>");
  const persen = t => (t.length ? Math.round((100 * t.filter(x => x.status === "selesai").length) / t.length) : 0);
  const bar = n => `<div class="bar" role="progressbar" aria-valuenow="${n}" aria-valuemin="0" aria-valuemax="100" aria-label="Kemajuan"><i style="width:${n}%"></i></div>`;
  const sapa = (t, salah) => {
    document.querySelector(".sapa")?.remove();
    const d = document.createElement("div"); d.className = "sapa" + (salah ? " salah" : ""); d.setAttribute("role", "status"); d.textContent = t;
    (document.querySelector("dialog[open]") || document.body).append(d);
    if (gerak) Motion.animate(d, { opacity: [0, 1], y: [20, 0] }, { duration: 0.25 });
    setTimeout(() => d.remove(), salah ? 7000 : 3200);
  };
  const coba = async f => { try { return await f(); } catch (e) { console.error(e); sapa(WA.pesanGalat(e), true); return false; } };
  const tanya = (judul, isi, tombol) => new Promise(ok => {
    const d = document.createElement("dialog");
    d.innerHTML = `<form method="dialog"><h2>${esc(judul)}</h2><p>${esc(isi)}</p><div class="kaki-dialog"><button class="tombol polos" value="">Batal</button><button class="tombol bahaya" value="ya">${esc(tombol)}</button></div></form>`;
    document.body.append(d); d.showModal(); d.onclose = () => { ok(d.returnValue === "ya"); d.remove(); };
  });
  // Perkecil foto sebelum diunggah supaya hemat kuota gratis
  const kecilkan = async berkas => {
    if (!/^image\//.test(berkas.type)) throw new Error("Pilih berkas gambar (JPG, PNG, atau WebP).");
    const b = await createImageBitmap(berkas).catch(() => { throw new Error("Gambar ini tidak bisa dibaca. Coba simpan ulang sebagai JPG."); });
    const maks = WA.contoh ? 900 : 1600, s = Math.min(1, maks / Math.max(b.width, b.height)), c = document.createElement("canvas");
    c.width = Math.round(b.width * s); c.height = Math.round(b.height * s); c.getContext("2d").drawImage(b, 0, 0, c.width, c.height);
    const jadi = t => new Promise(r => c.toBlob(r, t, 0.82));
    let h = await jadi("image/webp"); if (!h || h.type !== "image/webp") h = await jadi("image/jpeg");
    return h;
  };

  /* ---------- Formulir ---------- */
  const ISIAN = {
    tulisan: [
      { k: "judul", n: "Judul", wajib: 1 }, { k: "ringkasan", n: "Ringkasan", jenis: "panjang", bantu: "Satu atau dua kalimat. Tampil di kartu dan di bawah judul." },
      { pasang: [{ k: "topik", n: "Topik", bantu: "Misalnya Mangrove atau Karhutla" }, { k: "penulis", n: "Penulis", wajib: 1 }] },
      { k: "sampul", n: "Gambar sampul", jenis: "gambar" }, { k: "isi", n: "Isi", jenis: "naskah" },
      { k: "sumber", n: "Sumber", bantu: "Pisahkan dengan koma" }, { k: "berkas", n: "Berkas PDF", jenis: "pdf", hanya: "kajian" },
      { pasang: [{ k: "tanggal", n: "Tanggal", jenis: "date", wajib: 1 }, { k: "slug", n: "Alamat tulisan", bantu: "Kosongkan untuk dibuat otomatis dari judul" }] },
      { k: "status", n: "Status", pilihan: admin ? ["draf", "diajukan", "terbit"] : ["draf", "diajukan"], bantu: admin ? "" : "Pilih Diajukan kalau tulisan sudah siap diperiksa dan diterbitkan admin." }
    ],
    kegiatan: [
      { k: "judul", n: "Nama kegiatan", wajib: 1 }, { k: "deskripsi", n: "Deskripsi", jenis: "panjang" }, { k: "sampul", n: "Gambar", jenis: "gambar" },
      { pasang: [{ k: "lokasi", n: "Lokasi" }, { k: "status", n: "Status", pilihan: ["rencana", "berjalan", "selesai"] }] },
      { pasang: [{ k: "mulai", n: "Mulai", jenis: "date" }, { k: "selesai", n: "Selesai", jenis: "date" }] },
      { pasang: [{ k: "urutan", n: "Urutan tampil", jenis: "number" }, { k: "terbit", n: "Tampil di situs", pilihan: [["ya", "Ya"], ["tidak", "Tidak"]] }] }
    ],
    tim: [{ k: "nama", n: "Nama", wajib: 1 }, { k: "divisi", n: "Divisi", pilihan: [["", "Pilih divisi"], ...DIVISI.map(d => [d, d])] }, { k: "jabatan", n: "Jabatan", bantu: "Misalnya Koordinator, Sekretaris, atau Staf" }, { k: "linkedin", n: "Tautan LinkedIn", bantu: "Salin dari profil LinkedIn, misalnya https://www.linkedin.com/in/nama-kamu" }, { k: "foto", n: "Foto", jenis: "gambar" }, { k: "urutan", n: "Urutan tampil", jenis: "number" }],
    proyek: [
      { k: "nama", n: "Nama proyek", wajib: 1 }, { k: "deskripsi", n: "Deskripsi", jenis: "panjang" },
      { pasang: [{ k: "penanggung", n: "Penanggung jawab" }, { k: "status", n: "Status", pilihan: ["rencana", "berjalan", "tertunda", "selesai"] }] },
      { pasang: [{ k: "mulai", n: "Mulai", jenis: "date" }, { k: "tenggat", n: "Tenggat", jenis: "date" }] }
    ],
    tugas: [{ k: "judul", n: "Tugas", wajib: 1 }, { pasang: [{ k: "petugas", n: "Dikerjakan oleh" }, { k: "tenggat", n: "Tenggat", jenis: "date" }] }, { k: "status", n: "Status", pilihan: ["belum", "dikerjakan", "selesai"] }]
  };
  const isian = (f, b) => {
    if (f.pasang) return `<div class="dua-isian">${f.pasang.map(x => isian(x, b)).join("")}</div>`;
    if ((f.admin && !admin) || (f.hanya && f.hanya !== b.jenis)) return "";
    const v = b[f.k] ?? "", a = `name="${f.k}"${f.wajib ? " required" : ""}`, bantu = f.bantu ? `<small>${f.bantu}</small>` : "";
    if (f.jenis === "panjang") return `<label class="isian">${f.n}<textarea ${a} rows="3">${esc(v)}</textarea>${bantu}</label>`;
    if (f.pilihan) return `<label class="isian">${f.n}<select ${a}>${f.pilihan.map(p => (Array.isArray(p) ? p : [p, STATUS[p]])).map(([x, y]) => `<option value="${x}"${x === v ? " selected" : ""}>${y}</option>`).join("")}</select>${bantu}</label>`;
    if (f.jenis === "gambar" || f.jenis === "pdf") return `<div class="isian"><span>${f.n}</span><div class="unggah" data-unggah="${f.jenis}"><input type="hidden" ${a} value="${esc(v)}"><span class="lihat">${f.jenis === "gambar" && WA.url(v) ? `<img src="${WA.url(v)}" alt="">` : v ? "Berkas terpasang" : ""}</span><button type="button" class="tombol polos kecil">${v ? "Ganti" : "Pilih"} ${f.jenis === "gambar" ? "gambar" : "PDF"}</button>${v ? '<button type="button" class="tombol polos kecil" data-lepas>Lepas</button>' : ""}<input type="file" accept="${f.jenis === "gambar" ? "image/*" : "application/pdf"}" hidden></div></div>`;
    if (f.jenis === "naskah") return `<div class="isian"><span>${f.n}</span><div class="penyunting"><div class="alat">
      ${[["## ", "Judul bagian"], ["**", "Tebal"], ["*", "Miring"], ["- ", "Daftar"], ["> ", "Kutipan"], ["tautan", "Tautan"], ["gambar", "Gambar"]].map(([t, n]) => `<button type="button" data-alat="${t}">${n}</button>`).join("")}<input type="file" accept="image/*" hidden></div>
      <div class="belah"><textarea ${a} aria-label="Isi tulisan" placeholder="Mulai menulis di sini. Pratinjau muncul di sebelahnya.">${esc(v)}</textarea><div class="pratinjau"><div class="prosa"></div></div></div></div></div>`;
    return `<label class="isian">${f.n}<input type="${f.jenis || "text"}" ${a} value="${esc(v)}">${bantu}</label>`;
  };

  function borang(tabel, b, judul, selesai) {
    const d = document.createElement("dialog");
    if (tabel === "tulisan") d.className = "lebar";
    d.innerHTML = `<form><h2>${esc(judul)}</h2>${ISIAN[tabel].map(f => isian(f, b)).join("")}<div class="kaki-dialog"><button type="button" class="tombol polos" data-batal>Batal</button><button class="tombol">Simpan</button></div></form>`;
    document.body.append(d); d.showModal(); d.onclose = () => d.remove();
    const f = d.querySelector("form"); let berubah = false, sibuk = 0;
    f.addEventListener("input", () => (berubah = true));
    const tutup = async () => { if (!berubah || (await tanya("Buang perubahan?", "Perubahan yang belum disimpan akan hilang.", "Buang"))) d.close(); };
    d.addEventListener("cancel", e => { e.preventDefault(); tutup(); });
    d.querySelector("[data-batal]").onclick = tutup;

    const unggah = async berkas => { sibuk++; try { return await coba(async () => data.unggah(berkas.type === "application/pdf" ? berkas : await kecilkan(berkas), berkas.name)); } finally { sibuk--; } };
    d.querySelectorAll("[data-unggah]").forEach(u => {
      const [nilai, berkas] = [u.querySelector("[type=hidden]"), u.querySelector("[type=file]")], tombol = u.querySelector("button");
      tombol.onclick = () => berkas.click();
      const lepas = u.querySelector("[data-lepas]"); if (lepas) lepas.onclick = () => { nilai.value = ""; berubah = true; u.querySelector(".lihat").textContent = ""; lepas.remove(); };
      berkas.onchange = async () => {
        const x = berkas.files[0]; if (!x) return;
        if (u.dataset.unggah === "pdf" && (WA.contoh || x.size > 10485760)) return sapa(WA.contoh ? "PDF bisa diunggah setelah database tersambung." : "Ukuran PDF paling besar 10 MB.", true);
        const t = tombol.textContent; tombol.textContent = "Mengunggah…"; tombol.disabled = true;
        const h = await unggah(x); tombol.textContent = t; tombol.disabled = false; berkas.value = "";
        if (h) { nilai.value = h; berubah = true; u.querySelector(".lihat").innerHTML = u.dataset.unggah === "gambar" ? `<img src="${WA.url(h)}" alt="">` : "Berkas terpasang"; }
      };
    });
    const naskah = d.querySelector(".penyunting");
    if (naskah) {
      const t = naskah.querySelector("textarea"), p = naskah.querySelector(".prosa"), g = naskah.querySelector("[type=file]");
      const lihat = () => (p.innerHTML = WA.markdown(t.value) || '<p class="samar">Pratinjau akan muncul di sini.</p>'); lihat(); t.addEventListener("input", lihat);
      const sisip = (x, pilihDari, pilihSampai) => { const a = t.selectionStart; t.setRangeText(x, t.selectionStart, t.selectionEnd, "end"); if (pilihDari != null) t.setSelectionRange(a + pilihDari, a + pilihSampai); t.focus(); t.dispatchEvent(new Event("input", { bubbles: true })); };
      naskah.querySelector(".alat").onclick = e => {
        const a = e.target.dataset.alat; if (!a) return;
        const s = t.value.slice(t.selectionStart, t.selectionEnd);
        if (a === "gambar") return g.click();
        if (a === "tautan") { const i = s || "teks tautan"; return sisip(`[${i}](https://)`, i.length + 3, i.length + 11); }
        if (a === "**" || a === "*") { const i = s || "teks"; return sisip(a + i + a, a.length, a.length + i.length); }
        const awal = t.selectionStart && t.value[t.selectionStart - 1] !== "\n" ? "\n\n" : "";
        sisip(awal + (s || (a === "## " ? "Judul bagian" : "Teks")).split("\n").map(x => a + x).join("\n"));
      };
      g.onchange = async () => { const x = g.files[0]; g.value = ""; if (!x) return; sapa("Mengunggah gambar…"); const h = await unggah(x); if (h) sisip(`\n\n![Keterangan gambar](${h})\n\n`); };
    }
    f.onsubmit = async e => {
      e.preventDefault(); if (sibuk) return sapa("Tunggu sampai unggahan selesai.", true);
      const isi = { ...Object.fromEntries(new FormData(f)) }, k = f.querySelector(".kaki-dialog .tombol:last-child");
      for (const x of ["mulai", "selesai", "tenggat"]) if (x in isi && !isi[x]) isi[x] = null;
      if ("urutan" in isi) isi.urutan = parseInt(isi.urutan) || 0;
      if (isi.linkedin) { isi.linkedin = isi.linkedin.trim(); if (!/^https?:\/\//i.test(isi.linkedin)) isi.linkedin = "https://" + isi.linkedin; if (!/^https:\/\/([a-z]+\.)?linkedin\.com\//i.test(isi.linkedin)) return sapa("Tautan LinkedIn harus diawali https://www.linkedin.com/", true); }
      if (tabel === "kegiatan") isi.terbit = isi.terbit === "ya";
      if (isi.mulai && (isi.tenggat || isi.selesai) && (isi.tenggat || isi.selesai) < isi.mulai) return sapa("Tanggal akhir lebih awal dari tanggal mulai.", true);
      if (tabel === "tulisan") { isi.slug = WA.slug(isi.slug || isi.judul) || "tulisan-" + Date.now(); isi.jenis = b.jenis; if (!admin && isi.status === "terbit") isi.status = "draf"; if (isi.status === "terbit" && !isi.isi.trim()) return sapa("Isi tulisan masih kosong. Lengkapi dulu sebelum diterbitkan.", true); }
      if (b.proyek_id) isi.proyek_id = b.proyek_id;
      if (b.id) isi.id = b.id;
      k.disabled = true;
      const h = await coba(() => data.simpan(tabel, isi)); k.disabled = false;
      if (h) { d.close(); sapa("Tersimpan"); selesai(h); }
    };
  }

  /* ---------- Kerangka ---------- */
  const MENU = [["ringkasan", "Ringkasan"], ["proyek", "Proyek"], ["artikel", "Artikel"], ...(anggota ? [] : [["kajian", "Kajian"]]), ...(admin ? [["kegiatan", "Kegiatan"], ["tim", "Tim"], ["pesan", "Pesan masuk"], ["anggota", "Anggota"]] : []), ["akun", "Akun saya"]];
  app.innerHTML = `<div class="dasbor"><aside class="sisi"><div class="baris-atas"><a class="merek" href="#ringkasan">${logo}<span>Wana Aksara<br>Indonesia</span></a><button class="buka-sisi" aria-expanded="false">Menu</button></div>
    <nav aria-label="Dashboard">${MENU.map(([k, n]) => `<a href="#${k}" data-k="${k}">${n}</a>`).join("")}</nav><hr><a href="index.html">Lihat situs</a><button id="keluar">Keluar</button>
    <div class="akunku"><b>${esc(saya.nama || "@" + saya.username)}</b>${STATUS[saya.peran]}${saya.divisi ? "<br>" + esc(saya.divisi) : ""}</div></aside>
    <main class="ruang">${WA.contoh ? '<div class="pita"><span>Mode contoh. Data hanya tersimpan di peramban ini dan bisa hilang.</span><button id="ulangi">Kembalikan data contoh</button></div>' : ""}<div id="isi"></div></main></div>`;
  const isi = document.getElementById("isi"), sisi = app.querySelector(".sisi"), bukaSisi = app.querySelector(".buka-sisi");
  bukaSisi.onclick = () => bukaSisi.setAttribute("aria-expanded", sisi.classList.toggle("terbuka"));
  document.getElementById("keluar").onclick = async () => { await akun.keluar(); location.href = "index.html"; };
  if (WA.contoh) document.getElementById("ulangi").onclick = async () => { if (await tanya("Kembalikan data contoh?", "Semua perubahan percobaanmu di peramban ini akan dihapus.", "Kembalikan")) { akun.ulangi(); buka(); } };
  const lencanaMenu = async () => {
    if (!admin) return;
    try {
      const [p, a, w] = await Promise.all([data.daftar("pesan", { saring: { dibaca: false } }), data.daftar("profil", { saring: { peran: "menunggu" } }), data.daftar("tulisan", { saring: { status: "diajukan" } })]);
      [["pesan", p.length], ["anggota", a.length], ["artikel", w.filter(x => x.jenis === "artikel").length], ["kajian", w.filter(x => x.jenis === "kajian").length]].forEach(([k, n]) => { const m = sisi.querySelector(`[data-k=${k}]`); m.querySelector(".jumlah")?.remove(); if (n) m.insertAdjacentHTML("beforeend", `<span class="jumlah">${n}</span>`); });
    } catch (e) {}
  };
  const atas = (j, p, kanan = "") => `<header class="atas"><div><h1>${j}</h1>${p ? `<p>${p}</p>` : ""}</div><div class="aksi">${kanan}</div></header>`;
  const klik = (s, f) => isi.querySelectorAll(s).forEach(x => (x.onclick = () => f(x.dataset.id, x)));

  /* ---------- Halaman ---------- */
  const H = {
    async ringkasan() {
      const [p, t, w0] = await Promise.all([data.daftar("proyek", { urut: "tenggat" }), data.daftar("tugas", { urut: "tenggat" }), data.daftar("tulisan", { urut: "tanggal", turun: true })]);
      const w = admin ? w0 : w0.filter(x => x.pembuat === saya.id), sapaan = `Halo, ${esc((saya.nama || saya.username || "").split(" ")[0] || "kawan")}`;
      const aktif = p.filter(x => x.status !== "selesai"), sisa = t.filter(x => x.status !== "selesai"), lambat = sisa.filter(x => telat(x.tenggat, x.status)).length;
      const nomor = (h, n, l) => `<a href="#${h}"><b>${n}</b><span>${l}</span></a>`, jml = st => w.filter(x => x.status === st).length;
      const kemajuan = `<section class="panel"><h2>${anggota ? "Proyek yang sedang dan akan dilaksanakan" : "Kemajuan proyek"}</h2>${aktif.map(x => { const m = t.filter(y => y.proyek_id === x.id), n = persen(m); return `<a class="baris" href="#proyek/${x.id}"><span><b>${esc(x.nama)}</b><small>${x.status === "rencana" ? (x.mulai ? "Mulai " + tgl(x.mulai, 1) : "Tanggal mulai belum ditentukan") : `${m.filter(y => y.status === "selesai").length} dari ${m.length} tugas selesai`}</small></span>${lencana(x.status)}${bar(n)}</a>`; }).join("") || '<p class="samar">Belum ada proyek aktif.</p>'}</section>`;
      if (anggota) return [atas(sapaan, "Kirim artikelmu dan ikuti proyek yang sedang disiapkan komunitas.", '<a class="tombol" href="#artikel">Tulis artikel</a>') +
        `<div class="angka">${nomor("proyek", p.filter(x => x.status === "berjalan").length, "proyek berjalan")}${nomor("proyek", p.filter(x => x.status === "rencana").length, "proyek direncanakan")}${nomor("artikel", jml("terbit"), "artikelku terbit")}${nomor("artikel", jml("diajukan"), "artikelku diajukan")}</div>
        <div class="dua">${kemajuan}<section class="panel"><h2>Artikelku</h2>${w.slice(0, 6).map(x => `<a class="baris" href="#artikel"><span><b>${esc(x.judul)}</b><small>${tgl(x.tanggal, 1)}</small></span>${lencana(x.status)}</a>`).join("") || '<p class="samar">Belum ada artikel. Mulai tulis dari menu Artikel.</p>'}</section></div>`];
      const dekat = sisa.filter(x => x.tenggat).sort((a, b) => (a.tenggat > b.tenggat ? 1 : -1)).slice(0, 6), nama = Object.fromEntries(p.map(x => [x.id, x.nama]));
      return [atas(sapaan, lambat ? `Ada ${lambat} tugas yang melewati tenggat.` : "Tidak ada tugas yang melewati tenggat.") +
        `<div class="angka">${nomor("proyek", p.filter(x => x.status === "berjalan").length, "proyek berjalan")}${nomor("proyek", sisa.length, "tugas belum selesai")}${admin ? nomor("artikel", jml("diajukan"), "tulisan menunggu tinjauan") + nomor("artikel", jml("terbit"), "tulisan terbit") : nomor("artikel", jml("diajukan"), "tulisanku diajukan") + nomor("artikel", jml("draf"), "drafku")}</div>
        <div class="dua">${kemajuan}<section class="panel"><h2>Tenggat terdekat</h2>${dekat.map(x => `<a class="baris" href="#proyek/${x.proyek_id}"><span><b>${esc(x.judul)}</b><small>${esc(nama[x.proyek_id] || "")}</small></span>${tenggat(x.tenggat, x.status)}</a>`).join("") || '<p class="samar">Tidak ada tugas dengan tenggat.</p>'}</section></div>`];
    },
    async proyek(id) {
      if (id) return H.satuProyek(id);
      const [p, t] = await Promise.all([data.daftar("proyek", { urut: "dibuat", turun: true }), data.daftar("tugas")]);
      return [atas("Proyek", anggota ? "Proyek komunitas yang sedang dan akan dilaksanakan." : "Pantau kemajuan dan tenggat semua proyek komunitas.", pengurus ? '<button class="tombol" id="baru">Tambah proyek</button>' : "") +
        (p.length ? `<div class="proyek-grid">${p.map(x => { const m = t.filter(y => y.proyek_id === x.id), n = persen(m); return `<a class="panel proyek-kartu" href="#proyek/${x.id}"><div>${lencana(x.status)}</div><h2>${esc(x.nama)}</h2><p>${esc(x.deskripsi)}</p>${bar(n)}<div class="kaki-kartu"><span>${n}% selesai</span>${tenggat(x.tenggat, x.status)}</div></a>`; }).join("")}</div>` : `<div class="panel">${pengurus ? "Belum ada proyek. Tambahkan proyek pertama untuk mulai memantau." : "Belum ada proyek."}</div>`),
      () => klik("#baru", () => borang("proyek", { status: "rencana" }, "Tambah proyek", h => (location.hash = "proyek/" + h.id)))];
    },
    async satuProyek(id) {
      const [p, t, c] = await Promise.all([data.satu("proyek", { id }), data.daftar("tugas", { saring: { proyek_id: id }, urut: "tenggat" }), data.daftar("catatan", { saring: { proyek_id: id }, urut: "dibuat", turun: true })]);
      if (!p) return [atas("Proyek tidak ditemukan", "", '<a class="tombol" href="#proyek">Semua proyek</a>')];
      const n = persen(t);
      return [`<p style="margin-bottom:10px"><a href="#proyek">Semua proyek</a></p>` + atas(esc(p.nama), esc(p.deskripsi), `${pengurus ? '<button class="tombol" id="tugas-baru">Tambah tugas</button><button class="tombol polos" id="ubah">Ubah</button>' : ""}${admin ? '<button class="tombol bahaya" id="hapus">Hapus</button>' : ""}`) +
        `<div class="panel" style="margin-bottom:24px"><div class="baris ringkas" style="border:0;padding:0"><span><b>${n}% selesai</b><small>Penanggung jawab: ${esc(p.penanggung || "belum ditentukan")}${p.mulai ? ". Mulai " + tgl(p.mulai, 1) : ""}</small></span><span>${lencana(p.status)} ${tenggat(p.tenggat, p.status)}</span>${bar(n)}</div></div>
        <div class="papan">${["belum", "dikerjakan", "selesai"].map(s => { const r = t.filter(x => x.status === s); return `<section class="kolom" data-s="${s}"><h2><span>${STATUS[s]}</span><span>${r.length}</span></h2>${r.map(x => `<article class="tugas" draggable="${pengurus}" data-id="${x.id}"><b>${esc(x.judul)}</b><small>${esc(x.petugas || "Belum ada petugas")}</small>${tenggat(x.tenggat, x.status)}${pengurus ? `<div><select aria-label="Status ${esc(x.judul)}">${["belum", "dikerjakan", "selesai"].map(y => `<option value="${y}"${y === s ? " selected" : ""}>${STATUS[y]}</option>`).join("")}</select><button data-ubah>Ubah</button><button data-buang>Hapus</button></div>` : ""}</article>`).join("")}</section>`; }).join("")}</div>
        <section class="panel"><h2>Catatan perkembangan</h2>${pengurus ? '<form class="borang" id="catat" style="margin-bottom:20px"><label>Tulis perkembangan terbaru<textarea name="isi" required maxlength="4000" style="min-height:90px"></textarea></label><button class="tombol kecil">Tambah catatan</button></form>' : ""}
        ${c.map(x => `<div class="catat"><p>${esc(x.isi)}</p><small>${esc(x.penulis)}, ${tgl(x.dibuat)}</small></div>`).join("") || '<p class="samar">Belum ada catatan.</p>'}</section>`,
      () => {
        if (!pengurus) return;
        const pindah = async (tid, s) => { const x = t.find(y => y.id === tid); if (!x || x.status === s) return; if (await coba(() => data.simpan("tugas", { id: tid, status: s }))) sapa("Dipindah ke " + STATUS[s]); buka(); };
        klik("#tugas-baru", () => borang("tugas", { proyek_id: id, status: "belum", petugas: saya.nama }, "Tambah tugas", buka));
        klik("#ubah", () => borang("proyek", p, "Ubah proyek", buka));
        klik("#hapus", async () => { if (await tanya("Hapus proyek ini?", `"${p.nama}" beserta ${t.length} tugas dan ${c.length} catatannya akan dihapus permanen.`, "Hapus proyek")) if ((await coba(() => data.hapus("proyek", id))) !== false) { sapa("Proyek dihapus"); location.hash = "proyek"; } });
        isi.querySelectorAll(".tugas").forEach(el => {
          const x = t.find(y => y.id === el.dataset.id);
          el.querySelector("select").onchange = e => pindah(x.id, e.target.value);
          el.querySelector("[data-ubah]").onclick = () => borang("tugas", x, "Ubah tugas", buka);
          const b = el.querySelector("[data-buang]"); if (b) b.onclick = async () => { if (await tanya("Hapus tugas ini?", `"${x.judul}" akan dihapus permanen.`, "Hapus tugas")) if ((await coba(() => data.hapus("tugas", x.id))) !== false) { sapa("Tugas dihapus"); buka(); } };
          el.ondragstart = e => e.dataTransfer.setData("text/plain", x.id);
        });
        isi.querySelectorAll(".kolom").forEach(k => { k.ondragover = e => { e.preventDefault(); k.classList.add("atas-kolom"); }; k.ondragleave = () => k.classList.remove("atas-kolom"); k.ondrop = e => { e.preventDefault(); pindah(e.dataTransfer.getData("text/plain"), k.dataset.s); }; });
        isi.querySelector("#catat").onsubmit = async e => { e.preventDefault(); const v = e.target.isi.value.trim(); if (v && (await coba(() => data.simpan("catatan", { proyek_id: id, isi: v, penulis: saya.nama || saya.email })))) { sapa("Catatan ditambahkan"); buka(); } };
      }];
    },
    async tulisan(jenis) {
      const N = jenis === "artikel" ? "Artikel" : "Kajian", URUT = { diajukan: 0, draf: 1, terbit: 2 };
      let r = (await data.daftar("tulisan", { saring: { jenis }, urut: "tanggal", turun: true })).filter(x => admin || x.status === "terbit" || x.pembuat === saya.id);
      if (admin) r = r.slice().sort((a, b) => (URUT[a.status] ?? 3) - (URUT[b.status] ?? 3));
      const boleh = x => admin || (x.pembuat === saya.id && x.status !== "terbit");
      const antre = r.filter(x => x.status === "diajukan").length;
      return [atas(N, admin ? (antre ? `Ada ${antre} tulisan yang diajukan dan menunggu tinjauanmu.` : "Tulis, tinjau, dan terbitkan ke situs.") : "Tulis drafmu, lalu ajukan ke admin. Admin yang menerbitkannya ke situs.", `<button class="tombol" id="baru">Tulis ${N.toLowerCase()}</button>`) +
        `<div class="panel">${r.length ? `<table class="tabel"><thead><tr><th>Judul</th><th>Tanggal</th><th>Status</th><th></th></tr></thead><tbody>${r.map(x => `<tr><td><b>${esc(x.judul)}</b><small>${esc([x.penulis, x.topik].filter(Boolean).join(", "))}</small></td><td>${tgl(x.tanggal, 1)}</td><td>${lencana(x.status)}</td><td><span class="aksi-baris">${admin && x.status === "diajukan" ? `<button class="tombol kecil" data-terbit data-id="${x.id}">Terbitkan</button>` : ""}<a class="tombol polos kecil" href="baca.html?t=${encodeURIComponent(x.slug)}" target="_blank">Lihat</a>${boleh(x) ? `<button class="tombol polos kecil" data-ubah data-id="${x.id}">Sunting</button><button class="tombol bahaya kecil" data-buang data-id="${x.id}">Hapus</button>` : ""}</span></td></tr>`).join("")}</tbody></table>` : `Belum ada ${N.toLowerCase()}. Mulai dengan menulis draf pertama.`}</div>`,
      () => {
        klik("#baru", () => borang("tulisan", { jenis, status: "draf", penulis: saya.nama || saya.username, tanggal: hariIni() }, `Tulis ${N.toLowerCase()}`, buka));
        klik("[data-ubah]", async i => { const x = await coba(() => data.satu("tulisan", { id: i })); if (x) borang("tulisan", x, `Sunting ${N.toLowerCase()}`, buka); });
        klik("[data-terbit]", async i => { const x = r.find(y => y.id === i); if (await tanya("Terbitkan tulisan ini?", `"${x.judul}" akan langsung tampil di situs.`, "Terbitkan")) if (await coba(() => data.simpan("tulisan", { id: i, status: "terbit" }))) { sapa("Diterbitkan"); buka(); } });
        buang("tulisan", r, "judul");
      }];
    },
    artikel: () => H.tulisan("artikel"), kajian: () => H.tulisan("kajian"),
    async kegiatan() {
      const r = await data.daftar("kegiatan", { urut: "urutan" });
      return [atas("Kegiatan", "Program dan aksi yang tampil di situs.", '<button class="tombol" id="baru">Tambah kegiatan</button>') + `<div class="panel">${r.length ? `<table class="tabel"><thead><tr><th></th><th>Kegiatan</th><th>Status</th><th></th></tr></thead><tbody>${r.map(x => `<tr><td>${WA.url(x.sampul) ? `<img class="mini" src="${WA.url(x.sampul)}" alt="">` : ""}</td><td><b>${esc(x.judul)}</b><small>${esc(x.lokasi)}${x.terbit ? "" : " (disembunyikan)"}</small></td><td>${lencana(x.status)}</td>${tombolBaris(x)}</tr>`).join("")}</tbody></table>` : "Belum ada kegiatan."}</div>`,
      () => { const b = x => ({ ...x, terbit: x.terbit === false ? "tidak" : "ya" }); klik("#baru", () => borang("kegiatan", b({ status: "rencana", urutan: r.length + 1 }), "Tambah kegiatan", buka)); klik("[data-ubah]", i => borang("kegiatan", b(r.find(x => x.id === i)), "Ubah kegiatan", buka)); buang("kegiatan", r, "judul"); }];
    },
    async tim() {
      const r = await data.daftar("tim", { urut: "urutan" });
      return [atas("Tim", "Orang yang diperkenalkan di beranda, lengkap dengan divisi, jabatan, dan LinkedIn.", '<button class="tombol" id="baru">Tambah orang</button>') + `<div class="panel">${r.length ? `<table class="tabel"><thead><tr><th></th><th>Nama</th><th>Urutan</th><th></th></tr></thead><tbody>${r.map(x => `<tr><td>${WA.url(x.foto) ? `<img class="mini" src="${WA.url(x.foto)}" alt="">` : ""}</td><td><b>${esc(x.nama)}</b><small>${esc([x.jabatan, x.divisi].filter(Boolean).join(", "))}${x.linkedin ? ", ada LinkedIn" : ""}</small></td><td>${x.urutan}</td>${tombolBaris(x)}</tr>`).join("")}</tbody></table>` : "Belum ada anggota tim. Tambahkan supaya tampil di beranda."}</div>`,
      () => { klik("#baru", () => borang("tim", { urutan: r.length + 1 }, "Tambah orang", buka)); klik("[data-ubah]", i => borang("tim", r.find(x => x.id === i), "Ubah data", buka)); buang("tim", r, "nama"); }];
    },
    async pesan() {
      const r = await data.daftar("pesan", { urut: "dibuat", turun: true });
      return [atas("Pesan masuk", "Dari formulir kontak di beranda.") + `<div class="panel">${r.map(x => `<div class="catat"><p><b>${esc(x.nama)}</b> ${x.dibaca ? "" : '<span class="label">Baru</span>'}</p><small>${esc(x.email)}, ${tgl(x.dibuat)}</small><p style="margin:10px 0 14px">${esc(x.isi)}</p><div class="aksi"><a class="tombol polos kecil" href="mailto:${encodeURIComponent(x.email)}?subject=${encodeURIComponent("Balasan dari Wana Aksara Indonesia")}">Balas lewat email</a>${x.dibaca ? "" : `<button class="tombol polos kecil" data-baca data-id="${x.id}">Tandai sudah dibaca</button>`}<button class="tombol bahaya kecil" data-buang data-id="${x.id}">Hapus</button></div></div>`).join("") || "Belum ada pesan."}</div>`,
      () => { klik("[data-baca]", async i => { if (await coba(() => data.simpan("pesan", { id: i, dibaca: true }))) buka(); }); buang("pesan", r, "nama"); }];
    },
    async anggota() {
      const r = await data.daftar("profil", { urut: "dibuat", turun: true }), tunggu = r.filter(x => x.peran === "menunggu");
      const lain = r.filter(x => x.peran !== "menunggu" && (!saringPeran || x.peran === saringPeran));
      const siapa = x => `<b>${esc(x.nama || "@" + x.username)}</b><small>${x.nama ? "@" + esc(x.username) + ", " : ""}${esc(x.email)}</small>`;
      const pilihDivisi = (x, mati) => `<select data-divisi="${x.id}" aria-label="Divisi ${esc(x.username)}"${mati ? " disabled" : ""}><option value="">${mati ? "Tidak ada" : "Pilih divisi"}</option>${DIVISI.map(d => `<option${d === x.divisi ? " selected" : ""}>${esc(d)}</option>`).join("")}</select>`;
      const hitung = p => r.filter(x => x.peran === p).length;
      return [atas("Anggota dan pengurus", "Setujui pendaftar, tentukan apakah dia anggota atau pengurus, dan atur divisi pengurus.") +
        (tunggu.length ? `<section class="panel" style="margin-bottom:24px"><h2>Menunggu persetujuan (${tunggu.length})</h2><table class="tabel"><thead><tr><th>Pendaftar</th><th>Terima sebagai</th><th>Divisi</th><th></th></tr></thead><tbody>${tunggu.map(x => `<tr data-baru="${x.id}"><td>${siapa(x)}<small>Daftar ${tgl(x.dibuat, 1)}</small></td><td><select data-jadi aria-label="Terima ${esc(x.username)} sebagai"><option value="anggota">Anggota</option><option value="pengurus">Pengurus</option></select></td><td>${pilihDivisi(x, true)}</td><td><span class="aksi-baris"><button class="tombol kecil" data-terima>Terima</button><button class="tombol bahaya kecil" data-tolak>Tolak</button></span></td></tr>`).join("")}</tbody></table></section>` : "") +
        `<section class="panel"><div class="saring kecil">${[["", "Semua", r.length - tunggu.length], ["pengurus", "Pengurus", hitung("pengurus")], ["anggota", "Anggota", hitung("anggota")], ["admin", "Admin", hitung("admin")], ["nonaktif", "Nonaktif", hitung("nonaktif")]].map(([k, n, j]) => `<button type="button" data-saring="${k}" aria-pressed="${k === saringPeran}">${n} ${j}</button>`).join("")}</div>
        ${lain.length ? `<table class="tabel"><thead><tr><th>Akun</th><th>Peran</th><th>Divisi</th></tr></thead><tbody>${lain.map(x => `<tr><td>${siapa(x)}</td><td>${x.id === saya.id ? lencana(x.peran) + " <small>Ini akunmu</small>" : `<select data-peran="${x.id}" aria-label="Peran ${esc(x.username)}">${["anggota", "pengurus", "admin", "nonaktif"].map(p => `<option value="${p}"${p === x.peran ? " selected" : ""}>${STATUS[p]}</option>`).join("")}</select>`}</td><td>${pilihDivisi(x, !["pengurus", "admin"].includes(x.peran))}</td></tr>`).join("")}</tbody></table>` : '<p class="samar">Tidak ada akun di kelompok ini.</p>'}</section>`,
      () => {
        const nama = x => x.nama || "@" + x.username;
        const simpan = async (x, peran, divisi) => {
          if (peran === "admin" && x.peran !== "admin" && !(await tanya("Jadikan admin?", `${nama(x)} akan bisa mengubah semua isi situs, proyek, dan akun lain.`, "Jadikan admin"))) return buka();
          if (peran === "pengurus" && !divisi) { sapa("Pilih divisinya dulu.", true); return false; }
          const ok = await coba(() => data.simpan("profil", { id: x.id, peran, divisi: ["pengurus", "admin"].includes(peran) ? divisi || null : null }));
          if (ok) sapa(`${nama(x)} sekarang ${STATUS[peran].toLowerCase()}${["pengurus", "admin"].includes(peran) && divisi ? ", " + divisi : ""}`);
          buka();
        };
        isi.querySelectorAll("[data-saring]").forEach(b => (b.onclick = () => { saringPeran = b.dataset.saring; buka(); }));
        isi.querySelectorAll("[data-baru]").forEach(tr => {
          const x = r.find(y => y.id === tr.dataset.baru), jadi = tr.querySelector("[data-jadi]"), dv = tr.querySelector("[data-divisi]");
          jadi.onchange = () => { dv.disabled = jadi.value !== "pengurus"; dv.options[0].textContent = dv.disabled ? "Tidak ada" : "Pilih divisi"; if (!dv.disabled) dv.focus(); };
          tr.querySelector("[data-terima]").onclick = () => simpan(x, jadi.value, dv.value);
          tr.querySelector("[data-tolak]").onclick = async () => { if (await tanya("Tolak pendaftar ini?", `${nama(x)} tidak akan bisa membuka dashboard. Kamu bisa mengaktifkannya lagi nanti dari daftar Nonaktif.`, "Tolak")) simpan(x, "nonaktif"); };
        });
        isi.querySelectorAll("[data-peran]").forEach(sel => {
          const x = r.find(y => y.id === sel.dataset.peran), dv = isi.querySelector(`[data-divisi="${x.id}"]`);
          sel.onchange = () => {
            if (sel.value === "pengurus" && !dv.value) { dv.disabled = false; dv.options[0].textContent = "Pilih divisi"; dv.focus(); sapa("Pilih divisi untuk pengurus ini."); return; }
            simpan(x, sel.value, dv.value);
          };
        });
        isi.querySelectorAll("select[data-divisi]").forEach(dv => {
          const x = r.find(y => y.id === dv.dataset.divisi), sel = isi.querySelector(`[data-peran="${x.id}"]`);
          if (!dv.closest("[data-baru]")) dv.onchange = () => { if (dv.value || (sel ? sel.value : x.peran) !== "pengurus") simpan(x, sel ? sel.value : x.peran, dv.value); };
        });
      }];
    },
    async akun() {
      const metode = await akun.metode().catch(() => []), punyaSandi = metode.includes("email");
      return [atas("Akun saya", esc(saya.email)) + `<div class="dua"><form class="panel borang" id="profil"><h2>Profil</h2>
        <p>${lencana(saya.peran)} ${saya.divisi ? esc(saya.divisi) : ""}</p>
        <label>Nama lengkap<input name="nama" maxlength="120" value="${esc(saya.nama)}" autocomplete="name"></label>
        <label>Username<input name="username" required minlength="3" maxlength="30" pattern="[a-z0-9_.]{3,30}" value="${esc(saya.username)}" autocapitalize="none" spellcheck="false"><small>Dipakai untuk masuk bersama kata sandi.</small></label>
        <button class="tombol">Simpan profil</button></form>
        <form class="panel borang" id="sandi"><h2>${punyaSandi ? "Ganti kata sandi" : "Buat kata sandi"}</h2>${punyaSandi ? "" : "<p class=\"samar\">Akunmu masuk lewat Google. Buat kata sandi supaya bisa juga masuk dengan username.</p>"}
        <label>Kata sandi baru, minimal 8 karakter<input name="sandi" type="password" required minlength="8" autocomplete="new-password"></label><button class="tombol">Simpan kata sandi</button>
        <p class="samar">Cara masuk yang aktif: ${metode.map(m => ({ email: "email dan kata sandi", google: "Google" }[m] || esc(m))).join(", ") || "email"}.</p></form></div>`,
      () => {
        isi.querySelector("#profil").onsubmit = async e => {
          e.preventDefault(); const f = e.target, u = f.username.value.trim().toLowerCase();
          if (u !== saya.username && !(await coba(() => akun.usernameTersedia(u)))) return sapa("Username itu sudah dipakai.", true);
          const h = await coba(() => data.simpan("profil", { id: saya.id, nama: f.nama.value.trim(), username: u }));
          if (h) { Object.assign(saya, { nama: h.nama, username: h.username }); sisi.querySelector(".akunku b").textContent = h.nama || "@" + h.username; sapa("Profil disimpan"); }
        };
        isi.querySelector("#sandi").onsubmit = async e => { e.preventDefault(); if ((await coba(() => akun.gantiSandi(e.target.sandi.value))) !== false) { e.target.reset(); sapa("Kata sandi disimpan"); buka(); } };
      }];
    }
  };
  function tombolBaris(x) { return `<td><span class="aksi-baris"><button class="tombol polos kecil" data-ubah data-id="${x.id}">Ubah</button><button class="tombol bahaya kecil" data-buang data-id="${x.id}">Hapus</button></span></td>`; }
  function buang(tabel, r, k) { klik("[data-buang]", async i => { const x = r.find(y => y.id === i); if (await tanya("Hapus data ini?", `"${x[k]}" akan dihapus permanen.`, "Hapus")) if ((await coba(() => data.hapus(tabel, i))) !== false) { sapa("Dihapus"); buka(); } }); }

  let giliran = 0, terakhir = "", saringPeran = "";
  async function buka() {
    const no = ++giliran, jalur = location.hash.slice(1) || "ringkasan", [k, id] = jalur.split("/"), ada = MENU.some(m => m[0] === k) ? k : "ringkasan";
    sisi.querySelectorAll("[data-k]").forEach(a => (a.dataset.k === ada ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
    sisi.classList.remove("terbuka"); bukaSisi.setAttribute("aria-expanded", false);
    try {
      const [html, pasang] = await H[ada](id);
      if (no !== giliran) return;
      isi.innerHTML = html; if (pasang) pasang();
      if (terakhir !== jalur) {
        window.scrollTo(0, 0);
        if (gerak) {
          const { animate, stagger } = Motion, kartu = isi.querySelectorAll(".panel,.angka,.kolom");
          if (kartu.length) animate(kartu, { opacity: [0, 1], y: [16, 0] }, { duration: 0.35, delay: stagger(0.05) });
          isi.querySelectorAll(".bar i").forEach(b => animate(b, { scaleX: [0, 1] }, { duration: 0.8, delay: 0.2, ease: [0.2, 0.8, 0.2, 1] }));
        }
      }
      if (gerak) isi.querySelectorAll(".proyek-kartu").forEach(p => Motion.hover(p, () => { Motion.animate(p, { y: -5 }, { type: "spring", stiffness: 320, damping: 22 }); return () => Motion.animate(p, { y: 0 }, { type: "spring", stiffness: 320, damping: 26 }); }));
      terakhir = jalur;
    } catch (e) { console.error(e); if (no === giliran) { isi.innerHTML = atas("Data belum bisa dimuat", esc(WA.pesanGalat(e)), '<button class="tombol" id="lagi">Coba lagi</button>'); klik("#lagi", buka); } }
    lencanaMenu();
  }
  addEventListener("hashchange", buka); buka();
})();
