/* Dashboard: pemantauan proyek dan pengelolaan isi situs */
(async function () {
  const WA = window.WA, { esc, data, akun, tgl } = WA, app = document.getElementById("aplikasi");
  WA.diDasbor = true;
  const gerak = window.Motion && !matchMedia("(prefers-reduced-motion: reduce)").matches;
  const logo = `<svg viewBox="0 0 595 395" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M0.1 56.2C0.6 58.2 1.8 60.3 2.5 62.4C3.5 64.4 4.2 66.5 5.0 68.5C6.8 72.5 8.3 76.6 10.0 80.6C13.4 88.7 16.6 96.8 20.0 104.9C23.3 113.0 26.6 121.1 30.0 129.1C31.5 133.2 33.3 137.2 34.9 141.2C36.7 145.2 38.1 149.4 40.0 153.4C43.1 161.5 46.6 169.5 49.9 177.6C53.2 185.7 56.4 193.8 59.9 201.9C66.4 218.1 73.1 234.2 79.8 250.4C86.4 266.5 92.9 282.8 99.8 298.9C102.8 307.0 106.4 315.0 109.6 323.1C113.0 331.6 116.3 339.9 122.1 347.4C134.3 362.6 151.0 371.3 169.6 373.1C177.8 373.8 186.4 372.9 193.9 370.8C202.2 368.2 210.1 364.4 218.1 361.2C218.6 359.6 216.8 356.8 216.1 355.1C215.5 353.0 214.4 351.1 213.8 349.0C212.1 345.0 210.2 341.0 208.9 336.9C205.2 328.9 202.2 320.7 198.8 312.6C192.2 296.4 185.4 280.3 178.9 264.1C172.2 247.9 165.5 231.7 158.9 215.5C155.5 207.4 152.3 199.3 148.9 191.2C147.3 187.2 145.6 183.1 143.9 179.1C142.2 175.1 140.7 171.0 138.9 167.0C132.3 150.8 125.7 134.5 118.9 118.4C115.8 110.2 112.3 102.2 109.0 94.1C105.6 85.6 102.4 77.3 96.4 69.9C84.3 54.5 67.2 45.8 48.6 44.1C40.2 43.6 31.7 44.3 24.4 46.8C16.0 49.2 8.2 53.1 0.1 56.2ZM334.8 282.0C333.6 281.6 333.3 278.6 332.5 277.5C331.8 275.9 331.3 274.2 330.5 272.6C329.2 269.4 327.8 266.2 326.6 262.9C323.8 256.5 321.1 249.9 318.6 243.4C313.0 230.4 307.9 217.2 302.4 204.2C291.8 178.1 281.0 152.1 270.2 126.0C265.0 112.9 259.5 99.9 254.2 86.9C251.6 79.9 248.4 73.4 243.8 67.2C238.7 60.7 232.1 54.6 225.1 50.8C222.1 48.6 218.6 47.0 215.2 45.8C212.2 44.3 208.9 43.3 205.5 42.6C199.4 41.0 192.5 40.5 186.0 41.0C179.0 41.1 172.6 43.0 166.4 45.0C163.2 46.6 159.8 47.6 156.6 49.1C153.5 50.6 149.8 51.4 147.0 53.4C173.6 118.0 200.1 182.7 226.8 247.4C228.3 251.4 230.0 255.5 231.8 259.5C233.3 263.6 234.9 267.7 236.8 271.6C240.0 279.8 243.2 287.9 246.8 295.9C248.2 300.0 249.9 304.0 251.6 308.0C253.2 312.1 254.9 316.1 256.6 320.1C259.9 328.7 263.3 337.0 269.2 344.4C275.7 352.6 283.9 359.0 292.6 363.4C300.1 366.8 308.1 369.4 316.9 369.9C325.1 370.7 333.4 369.7 341.1 367.6C345.2 366.2 349.2 364.5 353.2 363.0C355.3 362.1 357.3 361.2 359.4 360.4C361.3 359.4 363.7 359.1 365.4 357.6C360.9 346.7 356.5 335.7 351.9 324.9C353.2 313.9 355.1 303.1 356.9 292.2C358.9 281.3 361.0 270.4 363.5 259.6C366.1 248.6 369.1 237.7 372.4 227.0C380.2 203.8 389.7 180.9 407.4 161.9C416.5 152.3 427.5 144.8 439.2 140.1C444.5 137.9 450.0 136.2 455.6 134.9C458.3 134.1 461.1 133.8 463.8 133.1C466.4 133.1 469.4 131.6 471.9 132.2C470.4 133.3 467.4 134.3 465.4 135.2C463.1 136.5 460.8 137.8 458.5 139.1C453.7 142.2 449.1 145.8 444.8 149.9C436.1 158.2 429.1 167.4 423.2 177.0C417.7 185.9 413.2 195.1 409.0 204.5C405.3 213.5 401.6 222.6 398.9 232.0C395.7 241.0 393.5 250.3 391.1 259.6C389.2 268.7 387.2 277.8 385.9 287.1C384.5 296.2 383.4 305.3 383.0 314.6C382.8 319.3 382.7 323.8 383.0 328.4C383.3 333.0 383.4 338.9 386.6 342.0C390.9 342.5 394.4 339.7 397.9 337.8C401.7 335.4 405.3 332.5 409.0 329.8C416.5 323.9 423.9 317.2 431.0 310.6C445.8 296.8 459.8 281.8 472.8 267.1C496.9 239.3 519.1 210.0 538.2 179.2C547.3 164.7 555.8 149.8 563.1 134.5C566.7 127.1 570.1 119.7 573.2 112.1C576.3 104.8 579.0 97.3 581.8 89.9C583.8 82.4 586.4 75.2 588.0 67.5C590.0 60.3 591.3 52.7 592.5 45.1C593.5 37.7 594.2 30.2 594.4 22.8C594.6 15.0 594.1 7.9 593.6 0.5C591.6 0.5 589.3 2.8 587.4 3.8C585.3 4.7 583.4 6.2 581.2 7.1C577.3 9.7 573.1 11.7 569.0 14.0C564.9 16.1 561.0 18.5 556.8 20.2C552.8 22.3 548.7 24.6 544.5 26.1C528.5 34.3 511.8 40.7 495.5 48.0C493.4 48.6 491.3 49.7 489.2 50.5C487.2 51.2 485.2 52.3 483.1 53.0C479.0 54.6 475.0 56.5 470.9 58.0C466.8 59.8 462.8 61.7 458.6 63.1C454.6 65.1 450.5 66.8 446.4 68.5C438.2 72.3 430.0 76.0 421.9 80.0C413.6 84.3 405.4 88.7 397.4 93.6C380.5 104.1 363.0 118.0 351.1 134.9C340.3 149.7 333.8 166.1 330.1 183.9C327.2 199.6 326.3 216.6 327.8 233.0C328.2 241.4 329.3 249.4 330.5 257.5C331.2 261.6 331.8 265.8 332.8 269.8C332.9 271.9 333.5 273.8 334.0 275.9C333.8 278.0 335.6 280.1 334.8 282.0Z"/></svg>`;

  let saya;
  try { saya = await akun.saya(); } catch (e) { app.innerHTML = `<div class="tunggu"><h1>Dashboard belum bisa dibuka</h1><p>${esc(WA.pesanGalat(e))}</p><button class="tombol" onclick="location.reload()">Coba lagi</button></div>`; return; }
  if (!saya) { location.replace("masuk"); return; }
  const admin = saya.peran === "admin", pengurus = admin || saya.peran === "pengurus", anggota = saya.peran === "anggota";
  const PALET = [["#1F7A4D", "Hijau"], ["#2563EB", "Biru"], ["#7C3AED", "Ungu"], ["#0E9F9A", "Toska"], ["#EA6A1F", "Oranye"], ["#DB2777", "Merah muda"], ["#8B5E34", "Cokelat"], ["#1E3A8A", "Biru tua"]];
  const DIVISI = window.WA_DIVISI || [], SDG = window.WA_SDG || [], JENIS = ["Carousel", "Infografis", "Artikel", "Story", "Reels", "Single post"];
  if (saya.peran === "nonaktif") {
    app.innerHTML = `<div class="tunggu"><h1>Akunmu tidak aktif</h1><p>Hubungi admin Wana Aksara Indonesia kalau menurutmu ini keliru.</p><div class="aksi"><a class="tombol" href="./">Kembali ke situs</a><button class="tombol polos" id="keluar">Keluar</button></div></div>`;
    document.getElementById("keluar").onclick = async () => { await akun.keluar(); location.href = "./"; }; return;
  }
  if (saya.peran === "menunggu") {
    const keluarkan = () => (document.getElementById("keluar").onclick = async () => { await akun.keluar(); location.href = "./"; });
    // Pendaftar lewat Google belum mengisi data diri: minta dilengkapi dulu
    if (!WA.dataLengkap(saya)) {
      const metode = await akun.metode().catch(() => []);
      app.innerHTML = `<div class="tunggu lebar"><h1>Lengkapi data pendaftaran</h1><p>Halo${saya.nama ? " " + esc(saya.nama.split(" ")[0]) : ""}, satu langkah lagi. Isi data di bawah supaya admin bisa memverifikasi akunmu.</p>
        <form class="borang" id="lengkapi" novalidate>${WA.isianDiri(saya, { akun: true, sandiOpsional: metode.includes("email") || metode.includes("google"), tanpaSandi: metode.includes("email") })}<button class="tombol">Kirim pendaftaran</button><p class="kabar salah" id="kabar" hidden></p></form>
        <button class="tautan-polos" id="keluar">Keluar</button></div>`;
      keluarkan();
      const f = document.getElementById("lengkapi"), kb = document.getElementById("kabar"); WA.pasangDiri(f);
      f.onsubmit = async e => {
        e.preventDefault(); kb.hidden = true;
        const salah = [...f.querySelectorAll("input,select,textarea")].find(x => !x.checkValidity()); if (salah) { salah.reportValidity(); return; }
        const b = f.querySelector(":scope > .tombol"); b.disabled = true;
        try {
          const d = WA.ambilDiri(f, { fotoWajib: true, adaFoto: !!saya.foto }), sandi = d.sandi; delete d.sandi;
          if (d.username !== saya.username && !(await akun.usernameTersedia(d.username))) throw new Error("username");
          if (f._foto) d.foto = await data.unggahFoto(f._foto);
          await data.simpan("profil", { id: saya.id, ...d });
          if (sandi) await akun.gantiSandi(sandi);
          location.reload();
        } catch (x) { kb.textContent = WA.pesanGalat(x); kb.hidden = false; b.disabled = false; }
      };
      return;
    }
    app.innerHTML = `<div class="tunggu">${WA.lingkar(saya.foto, saya.nama, "besar")}<h1>Pendaftaranmu sedang diverifikasi</h1><p>Halo ${esc(WA.namaPanggil(saya))}, data pendaftaranmu sudah kami terima. Admin akan memverifikasinya dan menetapkan akunmu sebagai anggota atau pengurus.</p><p>Kabar verifikasi akan dikirim ke <b>${esc(saya.email)}</b>.</p><div class="aksi"><a class="tombol" href="./">Kembali ke situs</a><button class="tombol polos" id="keluar">Keluar</button></div></div>`;
    keluarkan(); return;
  }

  /* ---------- Bantu ---------- */
  const STATUS = { rencana: "Rencana", berjalan: "Berjalan", tertunda: "Tertunda", selesai: "Selesai", belum: "Belum mulai", dikerjakan: "Dikerjakan", draf: "Draf", diajukan: "Diajukan", terbit: "Terbit", menunggu: "Menunggu", anggota: "Anggota", pengurus: "Pengurus", admin: "Admin", nonaktif: "Nonaktif", tinggi: "Tinggi", sedang: "Sedang", rendah: "Rendah", diproses: "Diproses", ditolak: "Ditolak", diterima: "Terdaftar", rapat: "Rapat", kegiatan: "Kegiatan", proyek: "Proyek" };
  const lencana = s => `<span class="status ${esc(s)}">${STATUS[s] || esc(s)}</span>`;
  const hariIni = () => { const d = new Date(); return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };
  const telat = (t, s) => t && s !== "selesai" && t < hariIni();
  const tgl2 = t => tgl(t, 1);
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
      { k: "sumber", n: "Sumber", bantu: "Pisahkan dengan koma" }, { k: "berkas", n: "Berkas PDF kajian atau policy brief", jenis: "pdf", hanya: "kajian" },
      { bagian: "Versi bahasa Inggris (opsional)", bantu: "Diisi kalau ada terjemahannya. Kalau kosong, pengunjung yang memilih English tetap melihat versi Indonesia." },
      { k: "judul_en", n: "Judul (English)" }, { k: "ringkasan_en", n: "Ringkasan (English)", jenis: "panjang" }, { k: "isi_en", n: "Isi (English)", jenis: "panjang", baris: 10, bantu: "Format sama seperti isi: ## untuk judul bagian, **tebal**, *miring*." },
      { pasang: [{ k: "tanggal", n: "Tanggal", jenis: "date", wajib: 1 }, { k: "slug", n: "Alamat tulisan", bantu: "Kosongkan untuk dibuat otomatis dari judul" }] },
      { k: "status", n: "Status", pilihan: admin ? ["draf", "diajukan", "ditolak", "terbit"] : ["draf", "diajukan"], bantu: admin ? "" : "Pilih Diajukan kalau tulisan sudah siap diperiksa dan diterbitkan admin." }
    ],
    kegiatan: [
      { k: "judul", n: "Nama kegiatan", wajib: 1 }, { k: "deskripsi", n: "Deskripsi", jenis: "panjang" }, { k: "sampul", n: "Gambar", jenis: "gambar" },
      { pasang: [{ k: "lokasi", n: "Lokasi" }, { k: "status", n: "Status", pilihan: ["rencana", "berjalan", "selesai"] }] },
      { pasang: [{ k: "mulai", n: "Mulai", jenis: "date" }, { k: "selesai", n: "Selesai", jenis: "date" }] },
      { pasang: [{ k: "urutan", n: "Urutan tampil", jenis: "number" }, { k: "terbit", n: "Tampil di situs", pilihan: [["ya", "Ya"], ["tidak", "Tidak"]] }] },
      { bagian: "Versi bahasa Inggris (opsional)" }, { k: "judul_en", n: "Nama kegiatan (English)" }, { k: "deskripsi_en", n: "Deskripsi (English)", jenis: "panjang" }
    ],
    belajar: [
      { k: "judul", n: "Judul materi", wajib: 1 },
      { pasang: [{ k: "jenis", n: "Bentuk materi", pilihan: [["narasi", "Bacaan (narasi)"], ["video", "Video YouTube"], ["pdf", "Berkas PDF"]] }, { k: "kategori", n: "Kategori", bantu: "Misalnya Penulisan, Kehutanan, Kebijakan, Lapangan" }] },
      { k: "ringkasan", n: "Ringkasan", jenis: "panjang", baris: 2, bantu: "Satu atau dua kalimat, tampil di kartu materi" },
      { k: "youtube", n: "Tautan YouTube", bantu: "Misalnya https://youtu.be/xxxx. Wajib untuk materi video." },
      { k: "berkas", n: "Berkas PDF", jenis: "pdf" },
      { k: "isi", n: "Isi materi", jenis: "naskah" },
      { pasang: [{ k: "sasaran", n: "Untuk siapa", bawaan: "semua", pilihan: [["semua", "Semua (anggota dan pengurus)"], ["anggota", "Anggota saja"], ["pengurus", "Pengurus saja"]] }, { k: "terbit", n: "Tampilkan", bool: 1, bawaan: true, pilihan: [["ya", "Ya"], ["tidak", "Tidak, simpan sebagai draf"]] }] },
      { k: "urutan", n: "Urutan", jenis: "number", nol: 1 }
    ],
    mitra: [
      { k: "nama", n: "Nama mitra", wajib: 1 }, { k: "logo", n: "Logo", jenis: "gambar", potong: 1.5, longgar: 1, bantu: "Sebaiknya PNG berlatar transparan. Logo tampil abu-abu dan berwarna saat disorot." },
      { pasang: [{ k: "kategori", n: "Kategori", bantu: "Misalnya Akademisi, Pemerintah, LSM, Komunitas, Media, atau Industri" }, { k: "tautan", n: "Situs web", bantu: "Misalnya https://ipb.ac.id" }] },
      { k: "deskripsi", n: "Bentuk kolaborasi", jenis: "panjang", bantu: "Satu atau dua kalimat, tampil saat kartu mitra diklik" },
      { k: "deskripsi_en", n: "Bentuk kolaborasi (English, opsional)", jenis: "panjang" },
      { pasang: [{ k: "urutan", n: "Urutan tampil", jenis: "number" }, { k: "tampil", n: "Tampil di situs", bool: 1, bawaan: true, pilihan: [["ya", "Ya"], ["tidak", "Tidak"]] }] }
    ],
    galeri: [
      { k: "gambar", n: "Foto", jenis: "gambar" }, { k: "judul", n: "Keterangan foto", bantu: "Misalnya Penanaman bibit bersama warga Mandrajaya" },
      { k: "judul_en", n: "Keterangan foto (English, opsional)" },
      { pasang: [{ k: "kategori", n: "Kategori", bantu: "Misalnya Lapangan, Diskusi, Edukasi" }, { k: "tanggal", n: "Tanggal", jenis: "date" }] },
      { k: "urutan", n: "Urutan tampil", jenis: "number", bantu: "Angka kecil tampil lebih dulu" }
    ],
    tim: [{ k: "nama", n: "Nama", wajib: 1 }, { k: "jabatan", n: "Jabatan", wajib: 1, pilihan: [["", "Pilih jabatan"], ...DIVISI.map(d => [d, d])] }, { k: "linkedin", n: "Tautan LinkedIn", bantu: "Salin dari profil LinkedIn, misalnya https://www.linkedin.com/in/nama-kamu" }, { k: "foto", n: "Foto", jenis: "gambar", potong: 0.8 }, { pasang: [{ k: "urutan", n: "Urutan tampil", jenis: "number", nol: 1 }, { k: "tampil", n: "Tampil di situs", bool: 1, bawaan: true, pilihan: [["ya", "Ya"], ["tidak", "Tidak"]] }] }],
    proyek: [
      { k: "nama", n: "Nama proyek", wajib: 1 }, { k: "deskripsi", n: "Deskripsi singkat", jenis: "panjang" },
      { pasang: [{ k: "nama_en", n: "Nama proyek (English, opsional)" }, { k: "deskripsi_en", n: "Deskripsi (English, opsional)" }] },
      { k: "lokasi", n: "Nama lokasi", bantu: "Misalnya Desa Mandrajaya, Kabupaten Sukabumi" }, { k: "koordinat", n: "Titik GPS", jenis: "peta" },
      { pasang: [{ k: "mulai", n: "Tanggal mulai", jenis: "date" }, { k: "tenggat", n: "Tanggal selesai", jenis: "date" }] },
      { pasang: [{ k: "penanggung", n: "Penanggung jawab" }, { k: "status", n: "Status", pilihan: ["rencana", "berjalan", "tertunda", "selesai"] }] },
      { pasang: [{ k: "pohon", n: "Jumlah pohon ditanam", jenis: "number", bantu: "Perbarui setiap kali ada penanaman. Isi 0 kalau bukan proyek tanam." }, { k: "luas", n: "Luas area (hektare)", jenis: "number", langkah: "0.01", bantu: "Boleh dikosongkan" }] },
      { k: "publik", n: "Tampil di halaman depan situs", bool: 1, bawaan: true, pilihan: [["ya", "Ya, tampilkan di peta dan statistik"], ["tidak", "Tidak, hanya di dashboard"]] },
      { bagian: "Data awal proyek", bantu: "Tampil di halaman proyek dan di laporan publik." },
      { k: "latar", n: "Latar belakang", jenis: "panjang", baris: 4 }, { k: "tujuan", n: "Tujuan", jenis: "panjang", baris: 3 },
      { pasang: [{ k: "ruang_lingkup", n: "Ruang lingkup", jenis: "panjang" }, { k: "kondisi_awal", n: "Kondisi awal", jenis: "panjang" }] },
      { k: "foto_awal", n: "Foto kondisi awal", jenis: "banyakgambar", bantu: "Bisa pilih beberapa foto sekaligus" },
      { pasang: [{ k: "bibit_target", n: "Jumlah bibit (target)", jenis: "number" }, { k: "peserta_target", n: "Jumlah peserta (target)", jenis: "number" }] },
      { pasang: [{ k: "jenis_tanaman", n: "Jenis tanaman", bantu: "Misalnya Rhizophora mucronata, Avicennia marina" }, { k: "jarak_tanam", n: "Jarak tanam", bantu: "Misalnya 1 x 1 m" }] },
      { k: "sdgs", n: "Poin SDGs", jenis: "sdgs" },
      { k: "warna", n: "Warna proyek di kalender", pilihan: [["", "Otomatis"], ...PALET.map(([w, n]) => [w, n])] },
      { k: "program", n: "Program kegiatan", jenis: "panjang", baris: 6, bantu: "Tulis satu kegiatan per baris, misalnya Survei lokasi, lalu Pembibitan, lalu Penanaman." }
    ]
  };
  const isian = (f, b) => {
    if (f.pasang) return `<div class="dua-isian">${f.pasang.map(x => isian(x, b)).join("")}</div>`;
    if (f.bagian) return `<div class="pemisah-isian"><b>${esc(f.bagian)}</b>${f.bantu ? `<small>${esc(f.bantu)}</small>` : ""}</div>`;
    if ((f.admin && !admin) || (f.hanya && f.hanya !== b.jenis)) return "";
    const v = f.bool ? ((b[f.k] ?? f.bawaan) ? "ya" : "tidak") : b[f.k] ?? "", a = `name="${f.k}"${f.wajib ? " required" : ""}`, bantu = f.bantu ? `<small>${f.bantu}</small>` : "";
    if (f.jenis === "panjang") return `<label class="isian">${f.n}<textarea ${a} rows="${f.baris || 3}">${esc(v)}</textarea>${bantu}</label>`;
    if (f.jenis === "sdgs") return `<fieldset class="isian sdg-pilih"><legend>${f.n}</legend>${SDG.map(([n, nm, w]) => `<label style="--w:${w}"><input type="checkbox" name="sdgs" value="${n}"${(b.sdgs || []).includes(n) ? " checked" : ""}><img class="sdg-ikon" src="${WA.sdgIkon(n)}" alt="" loading="lazy">${esc(nm)}</label>`).join("")}</fieldset>`;
    if (f.jenis === "peta") return `<div class="isian"><span>${f.n}</span><div class="peta peta-pilih"></div><input name="koordinat" value="${b.lat != null ? `${b.lat}, ${b.lng}` : ""}" placeholder="-6.5571, 106.7317" inputmode="decimal" aria-label="Koordinat lintang, bujur"><small>Klik peta untuk menaruh titik, atau tempel koordinat dari Google Maps (klik kanan pada lokasi, lalu klik angkanya).</small></div>`;
    if (f.grup) return `<label class="isian">${f.n}<select ${a}><option value="">Pilih</option>${f.grup.filter(([, d]) => d.length).map(([g, d]) => `<optgroup label="${esc(g)}">${d.map(o => `<option${o === v ? " selected" : ""}>${esc(o)}</option>`).join("")}</optgroup>`).join("")}${v && !f.grup.some(([, d]) => d.includes(v)) ? `<option selected>${esc(v)}</option>` : ""}</select>${bantu}</label>`;
    if (f.pilihan) return `<label class="isian">${f.n}<select ${a}>${(v && !f.pilihan.some(p => (Array.isArray(p) ? p[0] : p) === v) ? [[v, v], ...f.pilihan] : f.pilihan).map(p => (Array.isArray(p) ? p : [p, STATUS[p] || p])).map(([x, y]) => `<option value="${x}"${x === v ? " selected" : ""}>${y}</option>`).join("")}</select>${bantu}</label>`;
    if (f.jenis === "gambar" || f.jenis === "pdf") return `<div class="isian"><span>${f.n}</span><div class="unggah" data-unggah="${f.jenis}"${f.potong ? ` data-potong="${f.potong}"` : ""}${f.longgar ? " data-longgar" : ""}><input type="hidden" ${a} value="${esc(v)}"><span class="lihat">${f.jenis === "gambar" && WA.url(v) ? `<img src="${WA.url(v)}" alt="">` : v ? "Berkas terpasang" : ""}</span><button type="button" class="tombol polos kecil">${v ? "Ganti" : "Pilih"} ${f.jenis === "gambar" ? "gambar" : "PDF"}</button>${v ? '<button type="button" class="tombol polos kecil" data-lepas>Lepas</button>' : ""}<input type="file" accept="${f.jenis === "gambar" ? "image/*" : "application/pdf"}" hidden></div></div>`;
    if (f.jenis === "arsip") return `<div class="isian"><span>${f.n}</span><div class="unggah" data-unggah="arsip" data-folder="${f.folder || "keu"}"><input type="hidden" ${a} value="${esc(v)}"><span class="lihat">${v ? '<a href="#" data-buka-arsip>Berkas terpasang</a>' : ""}</span><button type="button" class="tombol polos kecil">${v ? "Ganti" : "Pilih"} berkas</button>${v ? '<button type="button" class="tombol polos kecil" data-lepas>Lepas</button>' : ""}<input type="file" accept="image/*,application/pdf" hidden></div><small>${f.bantu || "Foto atau PDF. Hanya bisa dibuka pengurus yang berhak, tidak tampil di situs."}</small></div>`;
    if (f.jenis === "banyakgambar") { const r = Array.isArray(v) ? v : []; return `<div class="isian"><span>${f.n}</span><div class="unggah-banyak" data-banyak><input type="hidden" ${a} value="${esc(JSON.stringify(r))}"><div class="jajar">${r.map(u => `<figure data-u="${esc(u)}"><img src="${WA.url(u)}" alt=""><button type="button" aria-label="Lepas foto">×</button></figure>`).join("")}</div><button type="button" class="tombol polos kecil">Tambah foto</button><input type="file" accept="image/*" multiple hidden></div>${bantu}</div>`; }
    if (f.jenis === "naskah") return `<div class="isian"><span>${f.n}</span><div class="penyunting"><div class="alat">
      ${[["## ", "Judul bagian"], ["**", "Tebal"], ["*", "Miring"], ["- ", "Daftar"], ["> ", "Kutipan"], ["tautan", "Tautan"], ["gambar", "Gambar"]].map(([t, n]) => `<button type="button" data-alat="${t}">${n}</button>`).join("")}<input type="file" accept="image/*" hidden></div>
      <div class="belah"><textarea ${a} aria-label="Isi tulisan" placeholder="Mulai menulis di sini. Pratinjau muncul di sebelahnya.">${esc(v)}</textarea><div class="pratinjau"><div class="prosa"></div></div></div></div></div>`;
    return `<label class="isian">${f.n}<input type="${f.jenis || "text"}" ${a}${f.jenis === "number" ? ` min="0" step="${f.langkah || 1}"` : ""} value="${esc(v)}">${bantu}</label>`;
  };

  function borang(tabel, b, judul, selesai, khusus) {
    const d = document.createElement("dialog"), daftarIsian = khusus || ISIAN[tabel];
    const rata = daftarIsian.flatMap(f => f.pasang || [f]).filter(f => f.k);
    if (tabel === "tulisan" || tabel === "proyek" || tabel === "belajar") d.className = "lebar";
    d.innerHTML = `<form><h2>${esc(judul)}</h2>${daftarIsian.map(f => isian(f, b)).join("")}<div class="kaki-dialog"><button type="button" class="tombol polos" data-batal>Batal</button><button class="tombol">Simpan</button></div></form>`;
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
      if (u.dataset.unggah === "pdf") berkas.accept = "application/pdf";
      const lepas = u.querySelector("[data-lepas]"); if (lepas) lepas.onclick = () => { nilai.value = ""; berubah = true; u.querySelector(".lihat").textContent = ""; lepas.remove(); };
      berkas.onchange = async () => {
        const x = berkas.files[0]; if (!x) return;
        if (u.dataset.unggah === "pdf" && x.type !== "application/pdf") return sapa("Pilih berkas PDF.", true);
        if (u.dataset.unggah === "arsip") {
          if (x.size > 10485760) return sapa("Ukuran berkas paling besar 10 MB.", true);
          const t = tombol.textContent; tombol.textContent = "Mengunggah…"; tombol.disabled = true; sibuk++;
          const h = await coba(async () => data.unggahArsip(/^image\//.test(x.type) ? await kecilkan(x) : x, b.proyek_id, u.dataset.folder));
          sibuk--; tombol.textContent = t; tombol.disabled = false; berkas.value = "";
          if (h) { nilai.value = h; berubah = true; u.querySelector(".lihat").textContent = x.name; }
          return;
        }
        if (u.dataset.unggah === "pdf" && (x.size > (WA.contoh ? 1.5e6 : 10485760))) return sapa(WA.contoh ? "Di mode contoh, PDF paling besar 1,5 MB." : "Ukuran PDF paling besar 10 MB.", true);
        let kirim = x;
        if (u.dataset.potong) { try { kirim = await WA.potongFoto(x, { rasio: +u.dataset.potong, lebar: 800, longgar: "longgar" in u.dataset }); } catch (er) { return sapa(er.message, true); } if (!kirim) return; }
        const t = tombol.textContent; tombol.textContent = "Mengunggah…"; tombol.disabled = true;
        const h = await unggah(kirim); tombol.textContent = t; tombol.disabled = false; berkas.value = "";
        if (h) { nilai.value = h; berubah = true; u.querySelector(".lihat").innerHTML = u.dataset.unggah === "gambar" ? `<img src="${WA.url(h)}" alt="">` : "Berkas terpasang"; }
      };
    });
    d.querySelectorAll("[data-buka-arsip]").forEach(a => (a.onclick = async e => { e.preventDefault(); const u = await coba(() => data.tautanArsip(a.closest(".unggah").querySelector("[type=hidden]").value)); if (u) window.open(u, "_blank", "noopener"); }));
    d.querySelectorAll("[data-banyak]").forEach(u => {
      const nilai = u.querySelector("[type=hidden]"), jajar = u.querySelector(".jajar"), berkas = u.querySelector("[type=file]"), tombol = u.querySelector("button.tombol");
      const tulisNilai = () => { nilai.value = JSON.stringify([...jajar.querySelectorAll("figure")].map(x => x.dataset.u)); berubah = true; };
      jajar.onclick = e => { const x = e.target.closest("button"); if (x) { x.closest("figure").remove(); tulisNilai(); } };
      tombol.onclick = () => berkas.click();
      berkas.onchange = async () => {
        const daftar = [...berkas.files]; berkas.value = "";
        for (const [i, x] of daftar.entries()) {
          tombol.textContent = `Mengunggah ${i + 1} dari ${daftar.length}…`; tombol.disabled = true;
          const h = await unggah(x);
          if (h) { jajar.insertAdjacentHTML("beforeend", `<figure data-u="${esc(h)}"><img src="${WA.url(h)}" alt=""><button type="button" aria-label="Lepas foto">×</button></figure>`); tulisNilai(); }
        }
        tombol.textContent = "Tambah foto"; tombol.disabled = false;
      };
    });
    const pp = d.querySelector(".peta-pilih");
    if (pp && window.L) {
      const ko = d.querySelector("[name=koordinat]"), baca = () => { const m = ko.value.match(/(-?\d+(?:\.\d+)?)\s*[,; ]\s*(-?\d+(?:\.\d+)?)/); return m ? [+m[1], +m[2]] : null; };
      const awal = baca(), m = L.map(pp, { scrollWheelZoom: false }).setView(awal || [-2.5, 118], awal ? 11 : 4);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "© OpenStreetMap" }).addTo(m);
      let tanda = awal ? L.circleMarker(awal, { radius: 9, color: "#0F3D2E", fillColor: "#F07A4A", fillOpacity: 1, weight: 3 }).addTo(m) : null;
      const taruh = ll => { if (tanda) tanda.setLatLng(ll); else tanda = L.circleMarker(ll, { radius: 9, color: "#0F3D2E", fillColor: "#F07A4A", fillOpacity: 1, weight: 3 }).addTo(m); };
      m.on("click", e => { taruh(e.latlng); ko.value = `${e.latlng.lat.toFixed(6)}, ${e.latlng.lng.toFixed(6)}`; berubah = true; });
      ko.addEventListener("change", () => { const k = baca(); if (k) { taruh(k); m.setView(k, Math.max(m.getZoom(), 11)); } });
      setTimeout(() => m.invalidateSize(), 60);
    }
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
      const fd = new FormData(f), isi = { ...Object.fromEntries(fd) }, k = f.querySelector(".kaki-dialog .tombol:last-child");
      for (const x of ["mulai", "selesai", "tenggat", "tanggal_surat", "tanggal_lahir"]) if (x in isi && !isi[x]) isi[x] = null;
      for (const x of Object.keys(isi)) if (x.endsWith("_id") && x !== "proyek_id" && !isi[x]) isi[x] = null;
      rata.filter(x => x.bool).forEach(x => (isi[x.k] = isi[x.k] === "ya"));
      for (const x of rata) {
        if (!(x.k in isi)) continue;
        if (x.jenis === "number") { const v = String(isi[x.k] ?? "").trim().replace(",", "."); isi[x.k] = v === "" ? (x.nol ? 0 : null) : Number(v); if (Number.isNaN(isi[x.k])) return sapa(`${x.n} harus berupa angka.`, true); if (isi[x.k] < 0) return sapa(`${x.n} tidak boleh negatif.`, true); }
        if (x.jenis === "date" && !isi[x.k]) isi[x.k] = null;
        if (x.jenis === "banyakgambar") { try { isi[x.k] = JSON.parse(isi[x.k] || "[]"); } catch (e) { isi[x.k] = []; } }
      }
      if (rata.some(x => x.jenis === "sdgs")) isi.sdgs = fd.getAll("sdgs").map(Number);
      if ("koordinat" in isi) {
        const t = isi.koordinat.trim(), m = t.match(/^(-?\d+(?:\.\d+)?)\s*[,; ]\s*(-?\d+(?:\.\d+)?)$/); delete isi.koordinat;
        if (t && !m) return sapa("Koordinat belum benar. Tulis lintang dan bujur, misalnya -6.5571, 106.7317", true);
        if (m && (Math.abs(+m[1]) > 90 || Math.abs(+m[2]) > 180)) return sapa("Koordinat di luar jangkauan. Lintang -90 sampai 90, bujur -180 sampai 180.", true);
        isi.lat = m ? +m[1] : null; isi.lng = m ? +m[2] : null;
      }
      if ("urutan" in isi) isi.urutan = parseInt(isi.urutan) || 0;
      if (tabel === "galeri" && !isi.gambar) return sapa("Pilih fotonya dulu.", true);
      if (tabel === "galeri" && !isi.tanggal) isi.tanggal = null;
      if (tabel === "mitra" && isi.tautan) { isi.tautan = isi.tautan.trim(); if (!/^https?:\/\//i.test(isi.tautan)) isi.tautan = "https://" + isi.tautan; }
      if (isi.linkedin) { isi.linkedin = isi.linkedin.trim(); if (!/^https?:\/\//i.test(isi.linkedin)) isi.linkedin = "https://" + isi.linkedin; if (!/^https:\/\/([a-z]+\.)?linkedin\.com\//i.test(isi.linkedin)) return sapa("Tautan LinkedIn harus diawali https://www.linkedin.com/", true); }
      if (tabel === "kegiatan") isi.terbit = isi.terbit === "ya";
      if (tabel === "belajar") {
        isi.youtube = (isi.youtube || "").trim();
        if (isi.youtube && !ytId(isi.youtube)) return sapa("Tautan YouTube belum dikenali. Salin dari tombol Bagikan di YouTube.", true);
        if (isi.jenis === "video" && !isi.youtube) return sapa("Materi video butuh tautan YouTube.", true);
        if (isi.jenis === "pdf" && !isi.berkas) return sapa("Unggah berkas PDF-nya dulu.", true);
        if (isi.jenis === "narasi" && !isi.isi.trim()) return sapa("Isi materi masih kosong.", true);
      }
      if (tabel === "proyek") { isi.pohon = Math.max(0, parseInt(isi.pohon) || 0); isi.luas = String(isi.luas ?? "").trim() === "" ? null : Math.max(0, parseFloat(String(isi.luas).replace(",", ".")) || 0); }
      if (isi.mulai && (isi.tenggat || isi.selesai) && (isi.tenggat || isi.selesai) < isi.mulai) return sapa("Tanggal akhir lebih awal dari tanggal mulai.", true);
      if (tabel === "tulisan") { isi.slug = WA.slug(isi.slug || isi.judul) || "tulisan-" + Date.now(); isi.jenis = b.jenis; if (!admin && isi.status === "terbit") isi.status = "draf"; if (!admin && isi.status === "ditolak") isi.status = "draf"; if (isi.status !== "draf" && !isi.isi.trim() && !isi.berkas) return sapa(b.jenis === "kajian" ? "Isi kajian masih kosong. Tulis isinya atau unggah berkas PDF." : "Isi tulisan masih kosong.", true); }
      if (tabel === "agenda") {
        const [j, pid] = (isi.kategori || "rapat").split(":"); delete isi.kategori;
        isi.sampai = isi.sampai && isi.sampai !== isi.tanggal ? isi.sampai : null;
        if (isi.sampai && isi.sampai < isi.tanggal) return sapa("Tanggal selesai lebih awal dari tanggal mulai.", true);
        isi.jenis = j; isi.proyek_id = pid || null; isi.warna = j === "proyek" && petaProyek[pid] ? warnaProyek(petaProyek[pid]) : WARNA_TETAP[j] || "";
      }
      if (b.proyek_id && tabel !== "agenda") isi.proyek_id = b.proyek_id;
      if (b.id) isi.id = b.id;
      k.disabled = true;
      const h = await coba(() => data.simpan(tabel, isi)); k.disabled = false;
      if (h) { d.close(); sapa("Tersimpan"); selesai(h); }
    };
  }

  /* ---------- Bantu: proyek, peta, tugas, COPM ---------- */
  const kemajuanProyek = async () => Object.fromEntries((await data.rpc("ringkasan_tugas")).map(x => [x.proyek_id, x]));
  const persenProyek = (rk, id) => (rk[id] && rk[id].total ? Math.round((100 * rk[id].selesai) / rk[id].total) : 0);
  let cachePengurus = null;
  const daftarPengurus = async () => (cachePengurus = cachePengurus || (await data.rpc("daftar_pengurus")));
  // Tugas yang boleh dilihat: pemberi, penerima, dan admin (database juga menyaringnya)
  const tugasTerlihat = async proyek => (await data.daftar("tugas", proyek ? { saring: { proyek_id: proyek }, urut: "tenggat" } : { urut: "tenggat" }))
    .filter(x => admin || x.pembuat === saya.id || x.petugas_id === saya.id);
  const chipSdg = (daftar, panjang) => ((daftar || []).length ? `<div class="sdg-chip">${SDG.filter(([n]) => daftar.includes(n)).map(([n, nm, w]) => `<img class="sdg-ikon${panjang ? " besar" : ""}" src="${WA.sdgIkon(n)}" alt="SDG ${n}: ${esc(nm)}" title="SDG ${n}: ${esc(nm)}" loading="lazy">`).join("")}</div>` : "");
  const durasi = p => {
    if (!p.mulai && !p.tenggat) return "Tanggal belum ditentukan";
    if (!p.mulai || !p.tenggat) return p.mulai ? "Mulai " + tgl2(p.mulai) : "Selesai " + tgl2(p.tenggat);
    const hari = Math.round((new Date(p.tenggat) - new Date(p.mulai)) / 864e5) + 1;
    return `${tgl2(p.mulai)} sampai ${tgl2(p.tenggat)} (${hari >= 60 ? "sekitar " + Math.round(hari / 30) + " bulan" : hari + " hari"})`;
  };
  const WARNA = { rencana: "#F2C14E", berjalan: "#1F7A4D", tertunda: "#D3110B", selesai: "#0F3D2E" };
  function buatPeta(el, daftar, zoom) {
    if (!window.L) { el.innerHTML = '<p class="samar">Peta belum bisa dimuat.</p>'; return; }
    const m = L.map(el, { scrollWheelZoom: false });
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "© OpenStreetMap" }).addTo(m);
    const titik = daftar.map(p => {
      const t = L.circleMarker([p.lat, p.lng], { radius: 9, color: "#fff", weight: 2, fillColor: WARNA[p.status] || "#F07A4A", fillOpacity: 1 }).addTo(m);
      const a = document.createElement("div"); a.className = "peta-pop";
      a.innerHTML = `<b>${esc(p.nama)}</b><span>${esc(p.lokasi || "")}</span><span>${STATUS[p.status] || ""}</span>${daftar.length > 1 ? `<a href="#proyek/${esc(p.id)}">Buka proyek</a>` : ""}`;
      t.bindPopup(a); return [p.lat, p.lng];
    });
    if (titik.length === 1) m.setView(titik[0], zoom || 9); else m.fitBounds(titik, { padding: [30, 30], maxZoom: 10 });
    setTimeout(() => m.invalidateSize(), 80);
  }
  const PRIORITAS = ["tinggi", "sedang", "rendah"];
  const isianTugas = para => [
    { k: "judul", n: "Judul tugas", wajib: 1 },
    { k: "deskripsi", n: "Deskripsi tugas", jenis: "panjang", baris: 4, bantu: "Apa yang harus dikerjakan dan hasil seperti apa yang diharapkan." },
    { pasang: [{ k: "petugas_id", n: "Untuk siapa", wajib: 1, pilihan: [["", "Pilih pengurus"], ...para.map(p => [p.id, p.nama + (p.divisi ? `, ${p.divisi}` : "")])] }, { k: "prioritas", n: "Prioritas", pilihan: PRIORITAS }] },
    { k: "tenggat", n: "Deadline", jenis: "date", wajib: 1 }
  ];
  const isianSurat = () => [
    ...(admin ? [{ pasang: [{ k: "nomor", n: "Nomor surat", bantu: "Diisi admin" }, { k: "status", n: "Status", pilihan: ["diajukan", "diproses", "selesai", "ditolak"] }] }] : []),
    { k: "perihal", n: "Perihal surat", wajib: 1 }, { k: "tujuan", n: "Tujuan surat", wajib: 1, bantu: "Nama atau jabatan penerima, misalnya Dekan Fakultas Kehutanan dan Lingkungan IPB" },
    { pasang: [{ k: "tanggal_surat", n: "Tanggal surat", jenis: "date", wajib: 1 }, { k: "lampiran", n: "Lampiran", bool: 1, pilihan: [["tidak", "Tidak ada"], ["ya", "Ada"]] }] },
    { k: "catatan", n: "Catatan", jenis: "panjang", bantu: "Hal yang perlu diketahui admin, misalnya siapa yang menandatangani." }
  ];
  const isianDesain = (proyek, para) => [
    { pasang: [{ k: "tenggat", n: "Tanggal (deadline)", jenis: "date", wajib: 1 }, { k: "divisi", n: "Divisi atau proyek", wajib: 1, grup: [["Divisi", DIVISI], ["Proyek", proyek]] }] },
    { pasang: [{ k: "nama", n: "Nama pengaju", wajib: 1 }, { k: "jenis", n: "Jenis konten", pilihan: JENIS }] },
    { pasang: [{ k: "judul", n: "Judul konten", wajib: 1 }, { k: "prioritas", n: "Prioritas", pilihan: ["High", "Medium", "Low"] }] },
    { k: "isi", n: "Isi konten", jenis: "panjang", baris: 7, bantu: "Tulis isi kontennya, atau tempel tautan Google Docs." },
    ...(admin ? [{ pasang: [{ k: "pic_id", n: "PIC", pilihan: [["", "Belum ditentukan"], ...para.map(p => [p.id, p.nama])] }, { k: "status", n: "Status", pilihan: ["To Do", "In Progress", "In Review", "Done"] }] }, { k: "unggah", n: "Uploaded", pilihan: ["Queue", "Done"] }] : [])
  ];
  const tautkan = t => esc(t).replace(/https?:\/\/[^\s<]+/g, u => `<a href="${u}" target="_blank" rel="noopener">${u}</a>`);
  function lihatDesain(x) {
    const d = document.createElement("dialog");
    d.innerHTML = `<form method="dialog"><h2>${esc(x.judul)}</h2><dl class="detail">
      <div><dt>Deadline</dt><dd>${tgl2(x.tenggat)}</dd></div><div><dt>Divisi atau proyek</dt><dd>${esc(x.divisi)}</dd></div>
      <div><dt>Jenis konten</dt><dd>${esc(x.jenis)}</dd></div><div><dt>Prioritas</dt><dd><span class="prioritas ${esc(x.prioritas)}">${esc(x.prioritas)}</span></dd></div>
      <div><dt>Pengaju</dt><dd>${esc(x.nama)}</dd></div><div><dt>PIC</dt><dd>${esc(x.pic) || "Belum ditentukan"}</dd></div>
      <div><dt>Status</dt><dd>${esc(x.status)}, uploaded: ${esc(x.unggah)}</dd></div></dl>
      <h3>Isi konten</h3><div class="isi-desain">${x.isi ? tautkan(x.isi) : '<span class="samar">Belum diisi.</span>'}</div>
      <div class="kaki-dialog"><button class="tombol">Tutup</button></div></form>`;
    document.body.append(d); d.showModal(); d.onclose = () => d.remove();
  }
  function kartuTugas(x, namaPengurus, proyek) {
    const pemberi = admin || x.pembuat === saya.id, penerima = x.petugas_id === saya.id;
    return `<article class="tugas prioritas-${esc(x.prioritas || "sedang")}" data-id="${x.id}" tabindex="0" role="button" aria-label="Buka tugas ${esc(x.judul)}">
      <div class="tugas-atas"><span class="prioritas ${esc(x.prioritas || "sedang")}">${STATUS[x.prioritas] || "Sedang"}</span>${proyek ? `<small>${esc(proyek)}</small>` : ""}</div>
      <b>${esc(x.judul)}</b>${x.deskripsi ? `<p class="tugas-desk">${esc(x.deskripsi)}</p>` : ""}
      <small>Untuk ${esc(x.petugas || "-")}${namaPengurus[x.pembuat] ? `, dari ${esc(namaPengurus[x.pembuat])}` : ""}</small>${tenggat(x.tenggat, x.status)}
      ${x.tautan ? `<a class="hasil" href="${WA.url(x.tautan)}" target="_blank" rel="noopener">Lihat hasil yang dikumpulkan</a>${x.dikumpulkan ? `<small>Dikumpulkan ${tgl(x.dikumpulkan)}</small>` : ""}` : ""}
      <div>${penerima && x.status !== "selesai" ? `<button class="tombol kecil" data-kumpul>${x.tautan ? "Ganti tautan" : "Kumpulkan"}</button>` : ""}
      ${pemberi ? `<select aria-label="Status ${esc(x.judul)}" data-status>${["belum", "dikerjakan", "selesai"].map(y => `<option value="${y}"${y === x.status ? " selected" : ""}>${STATUS[y]}</option>`).join("")}</select><button data-ubah-t>Ubah</button><button data-buang-t>Hapus</button>` : ""}</div></article>`;
  }
  function pasangTugas(t, para) {
    isi.querySelectorAll(".tugas[data-id]").forEach(el => {
      const x = t.find(y => y.id === el.dataset.id); if (!x) return;
      const st = el.querySelector("[data-status]");
      if (st) st.onchange = async () => { if (await coba(() => data.simpan("tugas", { id: x.id, status: st.value }))) sapa("Dipindah ke " + STATUS[st.value]); buka(); };
      const u = el.querySelector("[data-ubah-t]"); if (u) u.onclick = () => borang("tugas", x, "Ubah tugas", buka, isianTugas(para));
      const h = el.querySelector("[data-buang-t]"); if (h) h.onclick = async () => { if (await tanya("Hapus tugas ini?", `"${x.judul}" akan dihapus permanen.`, "Hapus tugas")) if ((await coba(() => data.hapus("tugas", x.id))) !== false) { sapa("Tugas dihapus"); buka(); } };
      const k = el.querySelector("[data-kumpul]"); if (k) k.onclick = () => kumpulkan(x);
      // Klik di bagian kartu mana pun (selain tombol) membuka detail tugas
      el.onclick = e => { if (!e.target.closest("button,select,a")) bukaTugas(x, para); };
      el.onkeydown = e => { if ((e.key === "Enter" || e.key === " ") && e.target === el) { e.preventDefault(); bukaTugas(x, para); } };
    });
  }
  function bukaTugas(x, para) {
    const pemberi = admin || x.pembuat === saya.id, penerima = x.petugas_id === saya.id, nm = Object.fromEntries(para.map(p => [p.id, p.nama]));
    const d = document.createElement("dialog");
    d.innerHTML = `<form><p class="samar" style="margin:0">Tugas</p><h2>${esc(x.judul)}</h2><dl class="detail">
      <div><dt>Untuk</dt><dd>${esc(x.petugas || "Belum ada penerima")}</dd></div><div><dt>Dari</dt><dd>${esc(nm[x.pembuat] || "-")}</dd></div>
      <div><dt>Deadline</dt><dd>${x.tenggat ? tgl(x.tenggat) : "Tanpa deadline"} ${telat(x.tenggat, x.status) ? '<small class="telat">Sudah lewat</small>' : ""}</dd></div>
      <div><dt>Prioritas</dt><dd><span class="prioritas ${esc(x.prioritas || "sedang")}">${STATUS[x.prioritas] || "Sedang"}</span></dd></div>
      <div><dt>Status</dt><dd>${lencana(x.status)}</dd></div>
      ${x.tautan ? `<div><dt>Hasil</dt><dd><a href="${WA.url(x.tautan)}" target="_blank" rel="noopener">${esc(x.tautan)}</a><small>Dikumpulkan ${tgl(x.dikumpulkan)}</small></dd></div>` : ""}</dl>
      <h3>Deskripsi</h3><div class="isi-desain">${x.deskripsi ? tautkan(x.deskripsi) : '<span class="samar">Tidak ada deskripsi.</span>'}</div>
      ${penerima && x.status !== "selesai" ? `<label class="isian" style="margin-top:8px">Tautan hasil kerja<input name="tautan" type="url" placeholder="https://drive.google.com/..." value="${esc(x.tautan || "")}"><small>Google Drive, Docs, Canva, atau tautan lain. Pastikan aksesnya terbuka untuk pemberi tugas.</small></label>` : ""}
      ${penerima && x.status === "selesai" ? '<p class="kabar">Tugas ini sudah ditandai selesai oleh pemberi tugas.</p>' : ""}
      ${!penerima && !pemberi ? "" : !x.petugas_id && pemberi ? '<p class="kabar salah">Tugas ini belum punya penerima. Klik Ubah lalu pilih pengurusnya.</p>' : ""}
      ${pemberi ? `<label class="isian">Ubah status<select name="status">${["belum", "dikerjakan", "selesai"].map(y => `<option value="${y}"${y === x.status ? " selected" : ""}>${STATUS[y]}</option>`).join("")}</select></label>` : ""}
      <div class="kaki-dialog">${pemberi ? '<button type="button" class="tombol polos" data-ubah>Ubah tugas</button>' : ""}<button type="button" class="tombol polos" data-batal>Tutup</button>${penerima && x.status !== "selesai" ? `<button class="tombol" value="kumpul">${x.tautan ? "Simpan tautan baru" : "Kumpulkan"}</button>` : pemberi ? '<button class="tombol" value="status">Simpan status</button>' : ""}</div></form>`;
    document.body.append(d); d.showModal(); d.onclose = () => d.remove();
    d.querySelector("[data-batal]").onclick = () => d.close();
    const ub = d.querySelector("[data-ubah]"); if (ub) ub.onclick = () => { d.close(); borang("tugas", x, "Ubah tugas", buka, isianTugas(para)); };
    d.querySelector("form").onsubmit = async e => {
      e.preventDefault(); const f = e.target, ubah = {};
      if (f.tautan) {
        const v = f.tautan.value.trim();
        if (!/^https?:\/\//i.test(v)) return sapa("Tulis tautan hasil kerjamu, diawali https://", true);
        if (v !== x.tautan) ubah.tautan = v;
      }
      if (f.status && f.status.value !== x.status) ubah.status = f.status.value;
      if (!Object.keys(ubah).length) return d.close();
      if (await coba(() => data.simpan("tugas", { id: x.id, ...ubah }))) { d.close(); sapa(ubah.tautan ? "Tugas dikumpulkan. Statusnya sekarang Dikerjakan." : "Status tugas disimpan"); buka(); }
    };
  }
  function kumpulkan(x) {
    const d = document.createElement("dialog");
    d.innerHTML = `<form><h2>Kumpulkan tugas</h2><p><b>${esc(x.judul)}</b></p>${x.deskripsi ? `<p class="samar">${esc(x.deskripsi)}</p>` : ""}
      <label class="isian">Tautan hasil kerja<input name="tautan" type="url" required placeholder="https://drive.google.com/..." value="${esc(x.tautan || "")}"><small>Google Drive, Docs, Canva, atau tautan lain. Pastikan aksesnya terbuka untuk pemberi tugas.</small></label>
      <div class="kaki-dialog"><button type="button" class="tombol polos" data-batal>Batal</button><button class="tombol">Kumpulkan</button></div></form>`;
    document.body.append(d); d.showModal(); d.onclose = () => d.remove();
    d.querySelector("[data-batal]").onclick = () => d.close();
    d.querySelector("form").onsubmit = async e => {
      e.preventDefault(); const v = e.target.tautan.value.trim();
      if (!/^https?:\/\//i.test(v)) return sapa("Tautan harus diawali https://", true);
      if (await coba(() => data.simpan("tugas", { id: x.id, tautan: v }))) { d.close(); sapa("Tugas dikumpulkan. Statusnya sekarang Dikerjakan."); buka(); }
    };
  }
  const JENIS_TANYA = [["teks", "Jawaban singkat"], ["paragraf", "Paragraf"], ["pilihan", "Pilihan ganda"], ["email", "Email"], ["telepon", "Nomor telepon"], ["tautan", "Tautan"], ["angka", "Angka"]];
  // Tombol gabung grup WhatsApp untuk pendaftar yang diterima
  const isiGrup = () => isi.querySelectorAll("[data-grup]").forEach(async el => {
    let wa = null; try { wa = await data.rpc("grup_proyek", { pid: el.dataset.grup }); } catch (e) {}
    el.innerHTML = wa && /^https:\/\//.test(wa) ? `<a class="tombol tombol-wa" href="${esc(wa)}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.6.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.7a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>Gabung grup WhatsApp</a>` : '<p class="samar kecil-teks">Link grup WhatsApp belum disiapkan admin. Cek lagi nanti.</p>';
  });
  // Seleksi pendaftar proyek oleh admin: Terdaftar atau Ditolak
  async function putuskan(x, status) {
    let catatan = "";
    if (status === "ditolak") {
      const d = document.createElement("dialog");
      d.innerHTML = `<form method="dialog" class="borang"><h2>Tolak pendaftaran?</h2><p class="samar">${esc(x.nama)} akan melihat bahwa ia belum terpilih dan diajak ikut proyek lain.</p><label class="isian">Pesan untuk pendaftar (opsional)<textarea name="c" rows="3" placeholder="Misalnya kuota peserta sudah penuh"></textarea></label><div class="kaki-dialog"><button class="tombol polos" value="batal">Batal</button><button class="tombol bahaya" value="ok">Tolak</button></div></form>`;
      document.body.append(d); d.showModal();
      const ok = await new Promise(r => (d.onclose = () => r(d.returnValue === "ok")));
      catatan = d.querySelector("[name=c]").value.trim(); d.remove();
      if (!ok) return false;
    }
    const h = await coba(() => data.simpan("pendaftaran", { id: x.id, status, catatan_admin: catatan }));
    if (h) sapa(status === "diterima" ? `${x.nama} terdaftar. Ia sekarang bisa melihat link grup WhatsApp.` : status === "ditolak" ? `Pendaftaran ${x.nama} ditolak.` : "Dikembalikan ke menunggu.");
    return !!h;
  }
  const keteranganDaftar = x => x.status === "diterima" ? "Selamat, kamu terdaftar di proyek ini."
    : x.status === "ditolak" ? "Maaf, kamu belum terpilih di proyek ini. Kamu tetap bisa mendaftar di proyek lain yang sedang membuka pendaftaran."
    : "Pendaftaranmu sedang diseleksi admin. Hasilnya akan muncul di sini.";
  const tombolSeleksi = x => `<span class="aksi-baris">${x.status !== "diterima" ? `<button class="tombol kecil" data-terima="${x.id}">Terima</button>` : ""}${x.status !== "ditolak" ? `<button class="tombol polos kecil" data-tolak="${x.id}">Tolak</button>` : ""}${x.status !== "menunggu" ? `<button class="tombol polos kecil" data-tunda="${x.id}">Kembalikan</button>` : ""}</span>`;
  const pasangSeleksi = r => {
    isi.querySelectorAll("[data-terima]").forEach(b => (b.onclick = async () => (await putuskan(r.find(x => x.id === b.dataset.terima), "diterima")) && buka()));
    isi.querySelectorAll("[data-tolak]").forEach(b => (b.onclick = async () => (await putuskan(r.find(x => x.id === b.dataset.tolak), "ditolak")) && buka()));
    isi.querySelectorAll("[data-tunda]").forEach(b => (b.onclick = async () => (await putuskan(r.find(x => x.id === b.dataset.tunda), "menunggu")) && buka()));
  };
  function isianDaftar(f, i, lama) {
    const v = lama ? (lama.jawaban || {})[f.label] ?? "" : "", a = `name="f${i}"${f.wajib ? " required" : ""}`;
    const tipe = { email: "email", telepon: "tel", tautan: "url", angka: "number" }[f.jenis] || "text";
    const kontrol = f.jenis === "paragraf" ? `<textarea ${a} rows="3">${esc(v)}</textarea>`
      : f.jenis === "pilihan" ? `<select ${a}><option value="">Pilih</option>${(f.opsi || []).map(o => `<option${o === v ? " selected" : ""}>${esc(o)}</option>`).join("")}</select>`
      : `<input type="${tipe}" ${a} value="${esc(v)}">`;
    return `<label>${esc(f.label)}${f.wajib ? "" : " <small>(boleh dikosongkan)</small>"}${kontrol}</label>`;
  }
  const POLA_WA = /^https:\/\/(chat\.whatsapp\.com|wa\.me|whatsapp\.com)\//i;
  async function aturPendaftaran(p) {
    const grup = await data.satu("proyek_grup", { proyek_id: p.id }).catch(() => null);
    const d = document.createElement("dialog"); d.className = "lebar";
    let daftar = JSON.parse(JSON.stringify(p.formulir || []));
    const baris = (f, i) => `<div class="pertanyaan" data-i="${i}"><input aria-label="Pertanyaan ${i + 1}" placeholder="Tulis pertanyaan" value="${esc(f.label || "")}" data-k="label">
      <select aria-label="Jenis jawaban" data-k="jenis">${JENIS_TANYA.map(([k, n]) => `<option value="${k}"${k === f.jenis ? " selected" : ""}>${n}</option>`).join("")}</select>
      <label class="centang"><input type="checkbox" data-k="wajib"${f.wajib ? " checked" : ""}> Wajib</label><button type="button" class="tombol bahaya kecil" data-hapus>Hapus</button>
      <input class="opsi" aria-label="Pilihan jawaban" placeholder="Pilihan jawaban, pisahkan dengan koma" value="${esc((f.opsi || []).join(", "))}" data-k="opsi"${f.jenis === "pilihan" ? "" : " hidden"}></div>`;
    const gambar = () => { d.querySelector(".daftar-tanya").innerHTML = daftar.map(baris).join("") || '<p class="samar">Belum ada pertanyaan tambahan. Nama dan email pendaftar tetap tercatat.</p>'; };
    const ambil = () => d.querySelectorAll(".pertanyaan").forEach(r => { const f = daftar[r.dataset.i]; f.label = r.querySelector("[data-k=label]").value.trim(); f.jenis = r.querySelector("[data-k=jenis]").value; f.wajib = r.querySelector("[data-k=wajib]").checked; f.opsi = r.querySelector("[data-k=opsi]").value.split(",").map(x => x.trim()).filter(Boolean); });
    d.innerHTML = `<form><h2>Formulir pendaftaran</h2><p class="samar">${esc(p.nama)}</p>
      <label class="saklar"><input type="checkbox" name="buka"${p.pendaftaran_buka ? " checked" : ""}> Pendaftaran dibuka untuk anggota dan pengurus</label>
      <label class="isian" style="margin-top:14px">Link grup WhatsApp proyek<input name="wa" type="url" placeholder="https://chat.whatsapp.com/..." value="${esc(grup?.wa || "")}"><small>Hanya terlihat oleh pendaftar yang kamu terima. Buat di WhatsApp: grup > Undang lewat tautan > Salin tautan.</small></label>
      <h3>Pertanyaan</h3><div class="daftar-tanya"></div><button type="button" class="tombol polos kecil" id="tambah-tanya">Tambah pertanyaan</button>
      <div class="kaki-dialog"><button type="button" class="tombol polos" data-batal>Batal</button><button class="tombol">Simpan formulir</button></div></form>`;
    document.body.append(d); gambar(); d.showModal(); d.onclose = () => d.remove();
    d.querySelector("[data-batal]").onclick = () => d.close();
    d.querySelector("#tambah-tanya").onclick = () => { ambil(); daftar.push({ label: "", jenis: "teks", wajib: true, opsi: [] }); gambar(); d.querySelector(".pertanyaan:last-child input").focus(); };
    d.querySelector(".daftar-tanya").addEventListener("click", e => { if (e.target.dataset.hapus !== undefined) { ambil(); daftar.splice(+e.target.closest(".pertanyaan").dataset.i, 1); gambar(); } });
    d.querySelector(".daftar-tanya").addEventListener("change", e => { if (e.target.dataset.k === "jenis") e.target.closest(".pertanyaan").querySelector(".opsi").hidden = e.target.value !== "pilihan"; });
    d.querySelector("form").onsubmit = async e => {
      e.preventDefault(); ambil();
      if (daftar.some(f => !f.label)) return sapa("Ada pertanyaan yang masih kosong.", true);
      if (new Set(daftar.map(f => f.label.toLowerCase())).size !== daftar.length) return sapa("Ada dua pertanyaan yang sama persis.", true);
      if (daftar.some(f => f.jenis === "pilihan" && !f.opsi.length)) return sapa("Pertanyaan pilihan ganda perlu daftar pilihan.", true);
      const formulir = daftar.map(f => ({ label: f.label, jenis: f.jenis, wajib: f.wajib, ...(f.jenis === "pilihan" ? { opsi: f.opsi } : {}) }));
      const wa = e.target.wa.value.trim();
      if (wa && !POLA_WA.test(wa)) return sapa("Link grup harus diawali https://chat.whatsapp.com/", true);
      if (!(await coba(() => data.simpan("proyek", { id: p.id, pendaftaran_buka: e.target.buka.checked, formulir })))) return;
      if ((wa || grup) && wa !== (grup?.wa || "") && !(await coba(() => (grup ? data.ubahSaring("proyek_grup", { proyek_id: p.id }, { wa }) : data.simpan("proyek_grup", { proyek_id: p.id, wa }))))) return;
      d.close(); sapa("Formulir disimpan"); buka();
    };
  }
  function unduhCsv(nama, baris) {
    const sel = v => { const t = String(v ?? ""); return /[",\n;]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t; };
    const blob = new Blob(["\ufeff" + baris.map(r => r.map(sel).join(",")).join("\r\n")], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = nama; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  /* ---------- Profil akun ---------- */
  /* ---------- Lencana apresiasi (js/lencana.js) ---------- */
  async function lencanaOrang(pid) {
    const sendiri = pid === saya.id;
    const [tulisan, selesai, daftar] = await Promise.all([
      data.daftar("tulisan", { saring: { pembuat: pid } }).catch(() => []),
      sendiri ? data.daftar("belajar_selesai", { saring: { profil_id: pid } }).catch(() => []) : [],
      sendiri || admin ? data.daftar("pendaftaran", { saring: { pembuat: pid } }).catch(() => []) : []
    ]);
    return WA.Lencana.hitung(WA.Lencana.stat({ tulisan, selesai: selesai.length, diterima: daftar.filter(x => x.status === "diterima").length }));
  }
  const panelLencana = (L, ringkas) => {
    const M = WA.Lencana, dapat = [...L.tingkat, ...L.khusus].filter(b => b.dapat);
    return `<section class="panel lencana-panel"><div class="atas-panel"><h2>Lencanamu</h2><a href="#lencana" class="tombol polos kecil">Semua lencana</a></div>
      <div class="lencana-tingkat">${L.kini ? M.medali(L.kini, true, 84) : M.medali(L.berikut, false, 84, L.berikut.isi)}
        <div><b>${L.kini ? "Penulis tingkat " + L.kini.nama : `${L.terbit} dari ${L.berikut.n} tulisan terbit`}</b>
        <span>${L.berikut ? `${L.kurang} tulisan terbit lagi menuju <b>${L.berikut.nama}</b>` : "Kamu sudah mencapai tingkat tertinggi. Luar biasa!"}</span>${L.berikut ? bar(Math.max(0, L.persen)) : ""}</div></div>
      ${ringkas ? (dapat.length ? `<div class="lencana-deret">${dapat.map(b => `<span title="${esc(b.nama)}: ${esc(b.syarat)}">${M.medali(b, true, 46)}</span>`).join("")}</div>` : '<p class="samar">Kirim tulisan pertamamu untuk membuka lencana Pena Pertama.</p>') : ""}</section>`;
  };
  // Rayakan lencana yang baru didapat (dicatat per perangkat)
  async function rayakanLencana() {
    if (saya.peran === "menunggu" || !WA.Lencana) return;
    try {
      const L = await lencanaOrang(saya.id), kunci = "wa-lencana-" + saya.id;
      let lama = null; try { lama = JSON.parse(localStorage.getItem(kunci)); } catch (e) {}
      localStorage.setItem(kunci, JSON.stringify(L.dapat));
      const baru = L.dapat.filter(id => !(lama || []).includes(id));
      if (!baru.length) return;
      const d = document.createElement("dialog"), M = WA.Lencana; d.className = "rayakan";
      d.innerHTML = `<form method="dialog"><div class="sinar" aria-hidden="true"></div><div class="medali-baru">${baru.map(id => M.medali(M.semua(id), true, baru.length > 2 ? 72 : 112)).join("")}</div>
        <h2>${baru.length > 1 ? `Selamat, ${baru.length} lencana baru!` : "Selamat, lencana baru!"}</h2>
        <p>${baru.map(id => `<b>${esc(M.semua(id).nama)}</b>: ${esc(M.semua(id).syarat)}`).join("<br>")}</p>
        <p class="samar">Terima kasih sudah menulis untuk hutan Indonesia. Terus berkarya!</p>
        <div class="kaki-dialog"><a class="tombol polos" href="#lencana" data-tutup>Lihat semua lencana</a><button class="tombol">Mantap!</button></div></form>`;
      document.body.append(d); d.showModal(); d.onclose = () => d.remove();
      d.querySelector("[data-tutup]").onclick = () => d.close();
    } catch (e) { console.warn(e); }
  }
  function bukaProfil(p) {
    const milikku = p.id === saya.id, d = document.createElement("dialog");
    const baris = (k, v) => (v ? `<div><dt>${k}</dt><dd>${v}</dd></div>` : "");
    const ttl = [p.tempat_lahir, p.tanggal_lahir ? tgl(p.tanggal_lahir) : ""].filter(Boolean).join(", ");
    const instansi = p.instansi_jenis === "pt" ? [p.jurusan, p.kampus].filter(Boolean).join(", ") : p.instansi;
    d.innerHTML = `<form method="dialog"><div class="kepala-profil">${WA.lingkar(p.foto, p.nama || p.username, "raksasa")}<div><h2>${esc(p.nama || "@" + p.username)}</h2><p>${esc(jabatan(p))}</p><small>@${esc(p.username)}${p.panggilan ? `, dipanggil ${esc(p.panggilan)}` : ""}</small></div></div>
      <dl class="detail">${baris("Jabatan", esc(jabatan(p)))}${baris("Tempat, tanggal lahir", esc(ttl))}${baris("Jenis kelamin", esc(p.kelamin))}${baris("Asal instansi", esc(instansi))}
        ${baris("Email", esc(p.email) + (!WA.contoh && p.email_terkonfirmasi === false ? ' <small class="telat">Belum dikonfirmasi</small>' : ""))}${baris("Nomor HP", esc(p.hp))}${baris("Alamat", esc(p.alamat))}
        ${baris("Instagram", p.instagram ? `<a href="${WA.tautanIG(p.instagram)}" target="_blank" rel="noopener">@${esc(p.instagram)}</a>` : "")}${baris("LinkedIn", p.linkedin ? `<a href="${WA.tautanLI(p.linkedin)}" target="_blank" rel="noopener">${esc(p.linkedin)}</a>` : "")}
        ${baris("Terdaftar", tgl(p.dibuat))}</dl>
      <div class="lencana-profil" data-lencana-profil></div>
      ${milikku && !WA.dataLengkap(p) ? '<p class="kabar">Beberapa data profilmu belum diisi. Klik Ubah profil untuk melengkapinya.</p>' : ""}
      <div class="kaki-dialog">${milikku ? '<button type="button" class="tombol polos" data-sandi>Ganti kata sandi</button><button type="button" class="tombol polos" data-ubah-profil>Ubah profil</button>' : ""}${admin && !milikku && p.peran !== "admin" ? '<button type="button" class="tombol bahaya" data-hapus-akun>Hapus akun</button>' : ""}${admin && !WA.contoh && p.email_terkonfirmasi === false ? '<button type="button" class="tombol polos" data-konfirmasi>Konfirmasi email</button>' : ""}<button class="tombol">Tutup</button></div></form>`;
    document.body.append(d); d.showModal(); d.onclose = () => d.remove();
    if (WA.Lencana && p.peran !== "menunggu") lencanaOrang(p.id).then(L => {
      const el = d.querySelector("[data-lencana-profil]"), dapat = [...L.tingkat, ...L.khusus].filter(b => b.dapat); if (!el) return;
      el.innerHTML = `<h3>Lencana</h3>${dapat.length ? `<div class="lencana-deret">${dapat.map(b => `<span title="${esc(b.nama)}: ${esc(b.syarat)}">${WA.Lencana.medali(b, true, 44)}<small>${esc(b.nama)}</small></span>`).join("")}</div>` : '<p class="samar">Belum ada lencana.</p>'}`;
    });
    const kf = d.querySelector("[data-konfirmasi]");
    if (kf) kf.onclick = async () => {
      d.close();
      if (!(await tanya("Konfirmasi email ini secara manual?", `Pakai ini kalau email konfirmasi tidak sampai ke ${p.email}. Pastikan email itu memang milik ${p.nama || "@" + p.username}.`, "Konfirmasi"))) return;
      if ((await coba(() => data.rpc("konfirmasi_email", { target: p.id }))) !== false) { sapa("Email dikonfirmasi. Akun ini sekarang bisa masuk dengan kata sandinya."); buka(); }
    };
    const ha = d.querySelector("[data-hapus-akun]");
    if (ha) ha.onclick = async () => {
      d.close();
      if (!(await tanya("Hapus akun ini selamanya?", `Akun ${p.nama || "@" + p.username} (${p.email}) dan profilnya akan dihapus. Email itu bisa dipakai untuk mendaftar lagi. Tindakan ini tidak bisa dibatalkan.`, "Hapus akun"))) return;
      if ((await coba(() => data.rpc("hapus_akun", { target: p.id }))) !== false) { sapa("Akun dihapus"); buka(); }
    };
    if (!milikku) return;
    d.querySelector("[data-ubah-profil]").onclick = () => { d.close(); ubahProfil(); };
    d.querySelector("[data-sandi]").onclick = () => { d.close(); gantiSandi(); };
  }
  function ubahProfil() {
    const d = document.createElement("dialog"); d.className = "lebar-sedang";
    d.innerHTML = `<form class="borang" novalidate><h2>Ubah profil</h2>${WA.isianDiri(saya, { email: true, akun: true, tanpaSandi: true })}
      <div class="kaki-dialog"><button type="button" class="tombol polos" data-batal>Batal</button><button class="tombol">Simpan profil</button></div></form>`;
    document.body.append(d); d.showModal(); d.onclose = () => d.remove();
    const f = d.querySelector("form"); WA.pasangDiri(f); d.querySelector("[data-batal]").onclick = () => d.close();
    f.onsubmit = async e => {
      e.preventDefault();
      const salah = [...f.querySelectorAll("input,select,textarea")].find(x => !x.checkValidity()); if (salah) { salah.reportValidity(); return; }
      const b = f.querySelector(".kaki-dialog .tombol:last-child"); b.disabled = true;
      const ok = await coba(async () => {
        const isiBaru = WA.ambilDiri(f), email = isiBaru.email; delete isiBaru.email;
        if (isiBaru.username !== saya.username && !(await akun.usernameTersedia(isiBaru.username))) throw new Error("username");
        if (f._foto) isiBaru.foto = await data.unggahFoto(f._foto);
        const h = await data.simpan("profil", { id: saya.id, ...isiBaru }); Object.assign(saya, h);
        if (email && email !== saya.email) { await akun.gantiEmail(email); sapa(`Profil disimpan. Buka email ${email} dan klik tautan konfirmasi untuk mengganti email.`); }
        else sapa("Profil disimpan");
        return true;
      });
      b.disabled = false; if (ok) { d.close(); gambarAkunku(); buka(); }
    };
  }
  async function gantiSandi() {
    const metode = await akun.metode().catch(() => []), d = document.createElement("dialog");
    d.innerHTML = `<form class="borang"><h2>${metode.includes("email") ? "Ganti kata sandi" : "Buat kata sandi"}</h2>${metode.includes("email") ? "" : '<p class="samar">Akunmu masuk lewat Google. Buat kata sandi supaya bisa juga masuk dengan username.</p>'}
      <label>Kata sandi baru, minimal 8 karakter<input name="sandi" type="password" required minlength="8" autocomplete="new-password"></label>
      <label>Ulangi kata sandi baru<input name="ulang" type="password" required minlength="8" autocomplete="new-password"></label>
      <p class="samar">Cara masuk yang aktif: ${metode.map(m => ({ email: "username atau email dengan kata sandi", google: "akun Google" }[m] || esc(m))).join(", ") || "email"}.</p>
      <div class="kaki-dialog"><button type="button" class="tombol polos" data-batal>Batal</button><button class="tombol">Simpan kata sandi</button></div></form>`;
    document.body.append(d); d.showModal(); d.onclose = () => d.remove(); d.querySelector("[data-batal]").onclick = () => d.close();
    d.querySelector("form").onsubmit = async e => {
      e.preventDefault(); const f = e.target;
      if (f.sandi.value !== f.ulang.value) return sapa("Kedua kata sandi tidak sama.", true);
      if ((await coba(() => akun.gantiSandi(f.sandi.value))) !== false) { d.close(); sapa("Kata sandi disimpan"); }
    };
  }

  /* ---------- Kalender ---------- */
  const WARNA_TETAP = { rapat: "#D3110B", kegiatan: "#F2C14E" };
  const warnaProyek = p => p.warna || PALET[[...String(p.id)].reduce((a, c) => a + c.charCodeAt(0), 0) % PALET.length][0];
  let petaProyek = {};
  const warnaAgenda = a => WARNA_TETAP[a.jenis] || a.warna || (petaProyek[a.proyek_id] ? warnaProyek(petaProyek[a.proyek_id]) : "#1F7A4D");
  const akhir = a => (a.sampai && a.sampai > a.tanggal ? a.sampai : a.tanggal);
  const tglAgenda = a => (akhir(a) > a.tanggal ? `${tgl(a.tanggal)} sampai ${tgl(a.sampai)}` : tgl(a.tanggal));
  const jam = a => (a.mulai ? a.mulai.slice(0, 5) + (a.selesai ? "–" + a.selesai.slice(0, 5) : "") : "Sepanjang hari");
  const isianAgenda = proyek => [
    { k: "judul", n: "Kegiatan", wajib: 1 },
    { pasang: [{ k: "tanggal", n: "Tanggal mulai", jenis: "date", wajib: 1 }, { k: "sampai", n: "Sampai tanggal", jenis: "date", bantu: "Kosongkan jika hanya satu hari" }] },
    { k: "kategori", n: "Jenis dan warna", pilihan: [["rapat", "Rapat (merah)"], ["kegiatan", "Kegiatan (kuning)"], ...proyek.map(p => ["proyek:" + p.id, "Proyek: " + p.nama])] },
    { pasang: [{ k: "mulai", n: "Jam mulai", jenis: "time" }, { k: "selesai", n: "Jam selesai", jenis: "time" }] },
    { k: "lokasi", n: "Lokasi", bantu: "Tempat atau tautan rapat daring" }, { k: "catatan", n: "Catatan", jenis: "panjang" }
  ];
  let bulanKal = null;
  function lihatAgenda(a, proyek) {
    const d = document.createElement("dialog"), p = petaProyek[a.proyek_id];
    d.innerHTML = `<form method="dialog"><p class="samar" style="margin:0"><span class="titik" style="--w:${warnaAgenda(a)}"></span> ${a.jenis === "proyek" && p ? esc(p.nama) : STATUS[a.jenis]}</p><h2>${esc(a.judul)}</h2>
      <dl class="detail"><div><dt>Tanggal</dt><dd>${tglAgenda(a)}</dd></div><div><dt>Jam</dt><dd>${jam(a)}</dd></div>${a.lokasi ? `<div><dt>Lokasi</dt><dd>${tautkan(a.lokasi)}</dd></div>` : ""}</dl>
      ${a.catatan ? `<h3>Catatan</h3><div class="isi-desain">${tautkan(a.catatan)}</div>` : ""}
      <div class="kaki-dialog">${admin ? '<button type="button" class="tombol bahaya" data-hapus>Hapus</button><button type="button" class="tombol polos" data-ubah-a>Ubah</button>' : ""}<button class="tombol">Tutup</button></div></form>`;
    document.body.append(d); d.showModal(); d.onclose = () => d.remove();
    if (!admin) return;
    d.querySelector("[data-ubah-a]").onclick = () => { d.close(); borang("agenda", { ...a, kategori: a.jenis === "proyek" ? "proyek:" + a.proyek_id : a.jenis }, "Ubah agenda", buka, isianAgenda(proyek)); };
    d.querySelector("[data-hapus]").onclick = async () => { d.close(); if (await tanya("Hapus agenda ini?", `"${a.judul}" akan dihapus dari kalender.`, "Hapus")) if ((await coba(() => data.hapus("agenda", a.id))) !== false) { sapa("Agenda dihapus"); buka(); } };
  }

  const urutkanCopm = (r, cara, kolomTgl) => r.slice().sort((a, b) => {
    const [k, arah] = { "tenggat-naik": [kolomTgl, 1], "tenggat-turun": [kolomTgl, -1], "masuk-turun": ["dibuat", -1], "masuk-naik": ["dibuat", 1] }[cara] || ["dibuat", -1];
    return ((a[k] || "9999") > (b[k] || "9999") ? 1 : (a[k] || "9999") < (b[k] || "9999") ? -1 : 0) * arah;
  });
  const pilihUrut = (nilai, label) => `<label class="urut">Urutkan<select data-urut aria-label="Urutkan ${label}">${[["masuk-turun", "Diajukan terbaru"], ["masuk-naik", "Diajukan terlama"], ["tenggat-naik", `${label} terdekat`], ["tenggat-turun", `${label} terjauh`]].map(([k, n]) => `<option value="${k}"${k === nilai ? " selected" : ""}>${n}</option>`).join("")}</select></label>`;
  /* ---------- Kerangka ---------- */
  const MENU = [["ringkasan", "Ringkasan"], ["proyek", "Proyek"], ["pendaftaran", admin ? "Seleksi pendaftar" : "Pendaftaran Proyek"], ...(pengurus ? [["tugas", "Tugas"]] : []), ["artikel", "Artikel"], ["lencana", "Lencana"], ["belajar", "Learning Hub"], ...(anggota ? [] : [["kalender", "Kalender"], ["kajian", "Kajian"], ["surat", "COPM Surat"], ["desain", "COPM Design"]]), ...(admin ? [["kegiatan", "Kegiatan"], ["galeri", "Galeri"], ["mitra", "Mitra"], ["tim", "Tim"], ["pesan", "Pesan masuk"], ["anggota", "Anggota"]] : [])];
  app.innerHTML = `<div class="dasbor"><aside class="sisi"><div class="baris-atas"><a class="merek" href="#ringkasan">${logo}<span>Wana Aksara<br>Indonesia</span></a><button class="buka-sisi" aria-expanded="false">Menu</button></div>
    <nav aria-label="Dashboard">${MENU.map(([k, n]) => `<a href="#${k}" data-k="${k}">${n}</a>`).join("")}</nav><hr><a href="./">Lihat situs</a><button id="keluar">Keluar</button>
    <button class="akunku" id="akunku" aria-label="Buka profil akunku"></button></aside>
    <main class="ruang">${WA.contoh ? '<div class="pita"><span>Mode contoh. Data hanya tersimpan di peramban ini dan bisa hilang.</span><button id="ulangi">Kembalikan data contoh</button></div>' : ""}<div id="isi"></div></main></div>`;
  const isi = document.getElementById("isi"), sisi = app.querySelector(".sisi"), bukaSisi = app.querySelector(".buka-sisi");
  const jabatan = p => [STATUS[p.peran] || p.peran, p.divisi].filter(Boolean).join(", ");
  const gambarAkunku = () => (document.getElementById("akunku").innerHTML = `${WA.lingkar(saya.foto, saya.nama || saya.username)}<span><b>${esc(saya.nama || "@" + saya.username)}</b><small>${esc(jabatan(saya))}</small></span>`);
  gambarAkunku();
  document.getElementById("akunku").onclick = () => bukaProfil(saya);
  bukaSisi.onclick = () => bukaSisi.setAttribute("aria-expanded", sisi.classList.toggle("terbuka"));
  document.getElementById("keluar").onclick = async () => { await akun.keluar(); location.href = "./"; };
  if (WA.contoh) document.getElementById("ulangi").onclick = async () => { if (await tanya("Kembalikan data contoh?", "Semua perubahan percobaanmu di peramban ini akan dihapus.", "Kembalikan")) { akun.ulangi(); buka(); } };
  const lencanaMenu = async () => {
    if (!pengurus) return;
    try {
      const tg = (await tugasTerlihat()).filter(x => x.petugas_id === saya.id && x.status === "belum").length;
      const [p, a, w, su, de, pd] = admin ? await Promise.all([data.daftar("pesan", { saring: { dibaca: false } }), data.daftar("profil", { saring: { peran: "menunggu" } }), data.daftar("tulisan", { saring: { status: "diajukan" } }), data.daftar("surat", { saring: { status: "diajukan" } }), data.daftar("desain", { saring: { status: "To Do" } }), data.daftar("pendaftaran", { saring: { status: "menunggu" } })]) : [[], [], [], [], [], []];
      [["tugas", tg], ...(admin ? [["pesan", p.length], ["anggota", a.length], ["artikel", w.filter(x => x.jenis === "artikel").length], ["kajian", w.filter(x => x.jenis === "kajian").length], ["surat", su.length], ["desain", de.length], ["pendaftaran", pd.length]] : [])].forEach(([k, n]) => { const m = sisi.querySelector(`[data-k=${k}]`); m.querySelector(".jumlah")?.remove(); if (n) m.insertAdjacentHTML("beforeend", `<span class="jumlah">${n}</span>`); });
    } catch (e) {}
  };
  const atas = (j, p, kanan = "") => `<header class="atas"><div><h1>${j}</h1>${p ? `<p>${p}</p>` : ""}</div><div class="aksi">${kanan}</div></header>`;
  const klik = (s, f) => isi.querySelectorAll(s).forEach(x => (x.onclick = () => f(x.dataset.id, x)));

  /* ---------- Halaman ---------- */
  const H = {
    async ringkasan() {
      const L = WA.Lencana ? await lencanaOrang(saya.id).catch(() => null) : null, pl = L ? panelLencana(L, true) : "";
      const [p, rk, t, w0, ekstra] = await Promise.all([data.daftar("proyek", { urut: "tenggat" }), kemajuanProyek(), pengurus ? tugasTerlihat() : [], data.daftar("tulisan", { urut: "tanggal", turun: true }),
        admin ? Promise.all([data.daftar("surat", { saring: { status: "diajukan" } }), data.daftar("desain", { saring: { status: "To Do" } })]) : [[], []]]);
      const w = admin ? w0 : w0.filter(x => x.pembuat === saya.id), sapaan = `Halo, ${esc(WA.namaPanggil(saya))}`;
      const aktif = p.filter(x => x.status !== "selesai"), nomor = (h, n, l) => `<a href="#${h}"><b>${n}</b><span>${l}</span></a>`, jml = st => w.filter(x => x.status === st).length;
      const kemajuan = `<section class="panel"><h2>${anggota ? "Proyek yang sedang dan akan dilaksanakan" : "Kemajuan proyek"}</h2>${aktif.map(x => { const n = persenProyek(rk, x.id); return `<a class="baris" href="#proyek/${x.id}"><span><b>${esc(x.nama)}</b><small>${x.pendaftaran_buka ? "Pendaftaran dibuka. " : ""}${x.status === "rencana" ? (x.mulai ? "Mulai " + tgl(x.mulai, 1) : "Tanggal mulai belum ditentukan") : `${n}% tugas selesai`}</small></span>${lencana(x.status)}${bar(n)}</a>`; }).join("") || '<p class="samar">Belum ada proyek aktif.</p>'}</section>`;
      if (anggota) return [atas(sapaan, "Ikuti proyek komunitas dan kirim artikelmu.", '<a class="tombol" href="#artikel">Tulis artikel</a>') +
        `<div class="angka">${nomor("proyek", p.filter(x => x.status === "berjalan").length, "proyek berjalan")}${nomor("proyek", p.filter(x => x.pendaftaran_buka).length, "pendaftaran dibuka")}${nomor("artikel", jml("terbit"), "artikelku terbit")}${nomor("artikel", jml("diajukan"), "artikelku diajukan")}</div>
        ${pl}<div class="dua">${kemajuan}<section class="panel"><h2>Artikelku</h2>${w.slice(0, 6).map(x => `<a class="baris" href="#artikel"><span><b>${esc(x.judul)}</b><small>${tgl(x.tanggal, 1)}</small></span>${lencana(x.status)}</a>`).join("") || '<p class="samar">Belum ada artikel. Mulai tulis dari menu Artikel.</p>'}</section></div>`];
      const untukku = t.filter(x => x.status !== "selesai" && (admin ? true : x.petugas_id === saya.id)).sort((a, b) => ((a.tenggat || "9") > (b.tenggat || "9") ? 1 : -1)).slice(0, 6), nama = Object.fromEntries(p.map(x => [x.id, x.nama]));
      const lambat = untukku.filter(x => telat(x.tenggat, x.status)).length;
      return [atas(sapaan, lambat ? `Ada ${lambat} tugas yang melewati deadline.` : "Tidak ada tugas yang melewati deadline.") +
        `<div class="angka">${nomor("proyek", p.filter(x => x.status === "berjalan").length, "proyek berjalan")}${admin ? nomor("artikel", jml("diajukan"), "tulisan menunggu tinjauan") + nomor("surat", ekstra[0].length, "surat diajukan") + nomor("desain", ekstra[1].length, "desain belum dikerjakan") : nomor("tugas", t.filter(x => x.petugas_id === saya.id && x.status === "belum").length, "tugasku belum dikumpulkan") + nomor("artikel", jml("diajukan"), "tulisanku diajukan") + nomor("artikel", jml("draf"), "drafku")}</div>
        ${admin ? "" : pl}<div class="dua">${kemajuan}<section class="panel"><h2>${admin ? "Deadline terdekat" : "Tugas untukku"}</h2>${untukku.map(x => `<a class="baris" href="#tugas"><span><b>${esc(x.judul)}</b><small>${esc(nama[x.proyek_id] || "")}${admin ? ", untuk " + esc(x.petugas || "") : ""}</small></span>${tenggat(x.tenggat, x.status)}</a>`).join("") || '<p class="samar">Tidak ada tugas yang menunggu.</p>'}</section></div>`];
    },
    async proyek(id) {
      if (id) return H.satuProyek(id);
      const [p, rk] = await Promise.all([data.daftar("proyek", { urut: "mulai", turun: true }), kemajuanProyek()]);
      const titik = p.filter(x => x.lat != null && x.lng != null), hit = {};
      p.forEach(x => (x.sdgs || []).forEach(n => (hit[n] = (hit[n] || 0) + 1)));
      const urut = SDG.filter(([n]) => hit[n]).sort((a, b) => hit[b[0]] - hit[a[0]]), maks = Math.max(1, ...Object.values(hit));
      return [atas("Proyek", anggota ? "Proyek komunitas yang sedang dan akan dilaksanakan. Daftar saat pendaftarannya dibuka." : "Peta, capaian SDGs, dan kemajuan semua proyek komunitas.", admin ? '<button class="tombol" id="baru">Tambah proyek</button>' : "") +
        `<div class="angka"><span><b>${p.length}</b><span>proyek tercatat</span></span><span><b>${p.filter(x => x.status === "berjalan").length}</b><span>sedang berjalan</span></span><span><b>${p.filter(x => x.status === "selesai").length}</b><span>selesai dilaksanakan</span></span><span><b>${Object.keys(hit).length}</b><span>dari 17 SDGs tersentuh</span></span></div>
        <div class="dua lebar-peta"><section class="panel"><h2>Peta lokasi proyek</h2>${titik.length ? '<div class="peta" id="peta-semua" role="region" aria-label="Peta lokasi proyek"></div>' : '<p class="samar">Belum ada proyek dengan titik GPS.</p>'}<p class="samar kecil-teks">${titik.length} dari ${p.length} proyek punya titik lokasi.</p></section>
        <section class="panel"><h2>Poin SDGs</h2>${urut.length ? `<div class="sdg-batang">${urut.map(([n, nm, w]) => `<div><img class="sdg-ikon" src="${WA.sdgIkon(n)}" alt="SDG ${n}" loading="lazy"><span class="sdg-nama">${esc(nm)}</span><b>${hit[n]}</b><i style="--w:${w};width:${(100 * hit[n]) / maks}%"></i></div>`).join("")}</div>` : '<p class="samar">Belum ada proyek yang ditandai SDGs.</p>'}</section></div>` +
        (p.length ? `<h2 class="sub">Semua proyek</h2><div class="proyek-grid">${p.map(x => { const n = persenProyek(rk, x.id); return `<a class="panel proyek-kartu" href="#proyek/${x.id}"><div>${lencana(x.status)}${x.pendaftaran_buka ? ' <span class="status terbuka">Pendaftaran dibuka</span>' : ""}</div><h2>${esc(x.nama)}</h2><p>${esc(x.lokasi || x.deskripsi)}</p>${chipSdg(x.sdgs)}${bar(n)}<div class="kaki-kartu"><span>${n}% tugas selesai</span><small>${durasi(x)}</small></div></a>`; }).join("")}</div>` : `<div class="panel">${admin ? "Belum ada proyek. Tambahkan proyek pertama." : "Belum ada proyek."}</div>`),
      () => {
        klik("#baru", () => borang("proyek", { status: "rencana", sdgs: [] }, "Tambah proyek", h => (location.hash = "proyek/" + h.id)));
        const el = isi.querySelector("#peta-semua"); if (el) buatPeta(el, titik);
      }];
    },
    async satuProyek(id) {
      const p = await data.satu("proyek", { id });
      if (!p) return [atas("Proyek tidak ditemukan", "", '<a class="tombol" href="#proyek">Semua proyek</a>')];
      const [, , tabMinta = "ikhtisar", sub] = location.hash.slice(1).split("/");
      const TABS = [["ikhtisar", "Ikhtisar"], ...(pengurus ? [["lapangan", "Data lapangan"], ["keuangan", "Keuangan"], ["tim", "Tim proyek"], ["tugas", "Tugas & catatan"]] : [])];
      const tab = TABS.some(t => t[0] === tabMinta) ? tabMinta : "ikhtisar";
      const kepala = `<p style="margin-bottom:10px"><a href="#proyek">Semua proyek</a></p>` + atas(esc(p.nama), esc(p.deskripsi), admin ? '<button class="tombol polos" id="ubah">Ubah proyek</button><button class="tombol bahaya" id="hapus">Hapus</button>' : "") +
        (TABS.length > 1 ? `<nav class="tab-proyek" aria-label="Bagian proyek">${TABS.map(([k, n]) => `<a href="#proyek/${id}/${k}"${k === tab ? ' aria-current="page"' : ""}>${n}</a>`).join("")}</nav>` : "");
      const pasangKepala = () => {
        klik("#ubah", () => borang("proyek", p, "Ubah proyek", buka));
        klik("#hapus", async () => { if (await tanya("Hapus proyek ini?", `"${p.nama}" beserta semua tugas, catatan, pendaftar, data lapangan, dan keuangannya akan dihapus permanen.`, "Hapus proyek")) if ((await coba(() => data.hapus("proyek", id))) !== false) { sapa("Proyek dihapus"); location.hash = "proyek"; } });
      };
      if (["lapangan", "keuangan", "tim"].includes(tab)) {
        const [h, ps] = await WA.ModulProyek.tab(konteks(), p, tab, sub);
        return [kepala + h, () => { pasangKepala(); if (ps) ps(); }];
      }
      let lap = null;
      if (tab === "ikhtisar") {
        if (pengurus) { const [tanam, pantau, kegiatan] = await Promise.all(["lap_tanam", "lap_pantau", "lap_kegiatan"].map(t => data.daftar(t, { saring: { proyek_id: id } }))); lap = { ringkasan: WA.hitungLaporan(p, { tanam, pantau, kegiatan }) }; }
        else lap = await data.rpc("laporan_proyek", { pid: id }).catch(() => null);
      }
      const [rk, t, c, daftarku, semuaDaftar, para, profil] = await Promise.all([kemajuanProyek(), pengurus ? tugasTerlihat(id) : [], data.daftar("catatan", { saring: { proyek_id: id }, urut: "dibuat", turun: true }),
        data.daftar("pendaftaran", { saring: { proyek_id: id, pembuat: saya.id } }), admin ? data.daftar("pendaftaran", { saring: { proyek_id: id }, urut: "dibuat" }) : [], pengurus ? daftarPengurus() : [], admin ? data.daftar("profil") : []]);
      const n = persenProyek(rk, id), program = String(p.program || "").split("\n").map(x => x.trim()).filter(Boolean), form = p.formulir || [], milikku = daftarku[0];
      const namaPengurus = Object.fromEntries(para.map(x => [x.id, x.nama]));
      const detail = `<section class="panel"><h2>Detail proyek</h2><dl class="detail">
          <div><dt>Lokasi</dt><dd>${esc(p.lokasi || "Belum diisi")}${p.lat != null ? `<small>${Number(p.lat).toFixed(5)}, ${Number(p.lng).toFixed(5)} · <a href="https://www.google.com/maps?q=${p.lat},${p.lng}" target="_blank" rel="noopener">Buka di Google Maps</a></small>` : ""}</dd></div>
          <div><dt>Durasi</dt><dd>${durasi(p)}</dd></div>
          <div><dt>Status</dt><dd>${lencana(p.status)}</dd></div>
          <div><dt>Penanggung jawab</dt><dd>${esc(p.penanggung || "Belum ditentukan")}</dd></div>
          <div><dt>Poin SDGs</dt><dd>${chipSdg(p.sdgs, true) || "Belum ditandai"}</dd></div>
          <div><dt>Kemajuan</dt><dd>${n}% tugas selesai${bar(n)}</dd></div></dl>
          ${program.length ? `<h3>Program kegiatan</h3><ol class="program">${program.map(x => `<li>${esc(x)}</li>`).join("")}</ol>` : ""}</section>`;
      const peta = p.lat != null ? `<section class="panel"><h2>Titik lokasi</h2><div class="peta" id="peta-satu"></div></section>` : "";
      let daftar = "";
      if (admin) daftar = `<section class="panel"><div class="atas-panel"><h2>Pendaftaran ${p.pendaftaran_buka ? '<span class="status terbuka">Dibuka</span>' : '<span class="status">Ditutup</span>'}</h2><div class="aksi"><button class="tombol polos kecil" id="atur-daftar">Atur formulir</button>${semuaDaftar.length ? '<button class="tombol polos kecil" id="unduh">Unduh CSV</button>' : ""}</div></div>
          <p class="samar">${semuaDaftar.length} pendaftar: ${semuaDaftar.filter(x => x.status === "menunggu").length} menunggu, ${semuaDaftar.filter(x => x.status === "diterima").length} terdaftar, ${semuaDaftar.filter(x => x.status === "ditolak").length} ditolak. Pendaftar yang diterima bisa melihat link grup WhatsApp.</p>
          ${semuaDaftar.length ? `<div class="gulir"><table class="tabel"><thead><tr><th>Nama</th>${form.map(f => `<th>${esc(f.label)}</th>`).join("")}<th>Daftar</th><th>Status</th><th></th></tr></thead><tbody>${semuaDaftar.map(x => `<tr><td><b>${esc(x.nama)}</b><small>${esc((profil.find(y => y.id === x.pembuat) || {}).email || "")}</small></td>${form.map(f => `<td>${esc((x.jawaban || {})[f.label] ?? "")}</td>`).join("")}<td>${tgl(x.dibuat, 1)}</td><td>${lencana(x.status || "menunggu")}</td><td>${tombolSeleksi(x)}<button class="tombol bahaya kecil" data-buang data-id="${x.id}" style="margin-top:6px">Hapus</button></td></tr>`).join("")}</tbody></table></div>` : ""}</section>`;
      else if (p.pendaftaran_buka || milikku) daftar = `<section class="panel" id="panel-daftar"><h2>Pendaftaran ${p.pendaftaran_buka ? '<span class="status terbuka">Dibuka</span>' : '<span class="status">Ditutup</span>'}</h2>
          ${milikku ? `<p class="kabar daftar-${milikku.status}">${lencana(milikku.status)} ${keteranganDaftar(milikku)}</p>` : "<p>Proyek ini sedang menerima peserta. Pendaftar akan diseleksi admin.</p>"}
          <p style="margin-top:12px"><a class="tombol kecil" href="#pendaftaran/${p.id}">${milikku ? "Lihat di Pendaftaran Proyek" : "Daftar lewat menu Pendaftaran Proyek"}</a></p></section>`;
      const kolom = s => t.filter(x => x.status === s);
      const tugasHtml = pengurus ? `<div class="atas-panel" style="margin:8px 0 14px"><h2 class="sub" style="margin:0">Tugas</h2><button class="tombol kecil" id="tugas-baru">Tambah tugas</button></div>
        <p class="samar" style="margin-bottom:14px">${admin ? "Semua tugas di proyek ini." : "Hanya tugas yang kamu berikan atau yang diberikan kepadamu."}</p>
        <div class="papan">${["belum", "dikerjakan", "selesai"].map(s => `<section class="kolom"><h2><span>${STATUS[s]}</span><span>${kolom(s).length}</span></h2>${kolom(s).map(x => kartuTugas(x, namaPengurus)).join("") || '<p class="samar kecil-teks">Kosong</p>'}</section>`).join("")}</div>` : "";
      const catatanHtml = `<section class="panel" style="margin-top:24px"><h2>Catatan perkembangan</h2>${pengurus ? '<form class="borang" id="catat" style="margin-bottom:20px"><label>Tulis perkembangan terbaru<textarea name="isi" required maxlength="4000" style="min-height:90px"></textarea></label><button class="tombol kecil">Tambah catatan</button></form>' : ""}
        ${c.map(x => `<div class="catat"><p>${esc(x.isi)}</p><small>${esc(x.penulis)}, ${tgl(x.dibuat)}</small></div>`).join("") || '<p class="samar">Belum ada catatan.</p>'}</section>`;
      return [kepala + (tab === "tugas" ? tugasHtml + catatanHtml :
        WA.ModulProyek.dataAwal(konteks(), p, lap) + `<div class="dua">${detail}${peta || daftar}</div>${peta ? daftar : ""}${pengurus ? "" : catatanHtml}`),
      () => {
        const el = isi.querySelector("#peta-satu"); if (el) buatPeta(el, [p], 11);
        pasangKepala();
        klik("#atur-daftar", () => aturPendaftaran(p));
        klik("#unduh", () => unduhCsv(`pendaftar-${WA.slug(p.nama)}.csv`, [["Nama", "Email", ...form.map(f => f.label), "Tanggal daftar"], ...semuaDaftar.map(x => [x.nama, (profil.find(y => y.id === x.pembuat) || {}).email || "", ...form.map(f => (x.jawaban || {})[f.label] ?? ""), x.dibuat])]));
        if (admin) { buang("pendaftaran", semuaDaftar, "nama"); pasangSeleksi(semuaDaftar); }
        const fd = isi.querySelector("#form-daftar");
        if (fd) fd.onsubmit = async e => {
          e.preventDefault(); const jawaban = {}; form.forEach((f, i) => (jawaban[f.label] = (fd.elements["f" + i]?.value || "").trim()));
          const b = fd.querySelector("button"); b.disabled = true;
          const h = await coba(() => data.simpan("pendaftaran", milikku ? { id: milikku.id, jawaban } : { proyek_id: id, jawaban })); b.disabled = false;
          if (h) { sapa(milikku ? "Jawaban disimpan" : "Kamu terdaftar di proyek ini"); buka(); }
        };
        klik("#ubah-daftar", () => { fd.hidden = false; fd.querySelector("input,textarea,select")?.focus(); });
        klik("#batal-daftar", async () => { if (await tanya("Batalkan pendaftaran?", "Jawabanmu akan dihapus dari daftar peserta proyek ini.", "Batalkan pendaftaran")) if ((await coba(() => data.hapus("pendaftaran", milikku.id))) !== false) { sapa("Pendaftaran dibatalkan"); buka(); } });
        if (pengurus) { klik("#tugas-baru", () => borang("tugas", { proyek_id: id, prioritas: "sedang" }, "Tambah tugas", buka, isianTugas(para))); pasangTugas(t, para); }
        const ct = isi.querySelector("#catat");
        if (ct) ct.onsubmit = async e => { e.preventDefault(); const v = e.target.isi.value.trim(); if (v && (await coba(() => data.simpan("catatan", { proyek_id: id, isi: v, penulis: saya.nama || saya.username })))) { sapa("Catatan ditambahkan"); buka(); } };
      }];
    },
    async tugas() {
      const [t, p, para] = await Promise.all([tugasTerlihat(), data.daftar("proyek"), daftarPengurus()]);
      const nama = Object.fromEntries(p.map(x => [x.id, x.nama])), namaPengurus = Object.fromEntries(para.map(x => [x.id, x.nama]));
      const untukku = t.filter(x => x.petugas_id === saya.id), kuberi = t.filter(x => x.pembuat === saya.id && x.petugas_id !== saya.id), lain = admin ? t.filter(x => x.petugas_id !== saya.id && x.pembuat !== saya.id) : [];
      const urut = r => r.slice().sort((a, b) => (a.status === "selesai") - (b.status === "selesai") || ((a.tenggat || "9") > (b.tenggat || "9") ? 1 : -1));
      const bagian = (j, r, kosong) => `<section class="panel" style="margin-bottom:24px"><h2>${j} (${r.length})</h2>${r.length ? `<div class="daftar-tugas">${urut(r).map(x => kartuTugas(x, namaPengurus, nama[x.proyek_id])).join("")}</div>` : `<p class="samar">${kosong}</p>`}</section>`;
      return [atas("Tugas", "Kumpulkan hasil kerja dalam bentuk tautan. Pemberi tugas yang memindahkannya ke Selesai.") +
        bagian("Untukku", untukku, "Belum ada tugas untukmu.") + bagian("Yang kuberikan", kuberi, "Kamu belum memberi tugas. Tambahkan dari halaman proyek.") + (admin ? bagian("Tugas lain", lain, "Tidak ada tugas lain.") : ""),
      () => pasangTugas(t, para)];
    },
    async surat() {
      const semua = await data.daftar("surat"), r = urutkanCopm(semua.filter(x => !saringSurat || x.status === saringSurat), urutSurat, "tanggal_surat");
      const SS = ["diajukan", "diproses", "selesai", "ditolak"], boleh = x => admin || (x.pembuat === saya.id && x.status === "diajukan");
      return [atas("COPM Surat", admin ? "Isi nomor surat, perbarui statusnya, dan unggah surat yang sudah jadi." : "Ajukan pembuatan surat ke admin. Setelah jadi, suratnya bisa kamu unduh di sini.", '<button class="tombol" id="baru">Ajukan surat</button>') +
        `<div class="angka">${SS.map(s => `<span><b>${semua.filter(x => x.status === s).length}</b><span>${STATUS[s].toLowerCase()}</span></span>`).join("")}</div>
        <section class="panel"><div class="saring kecil">${[["", "Semua"], ...SS.map(s => [s, STATUS[s]])].map(([k, n]) => `<button type="button" data-saring="${k}" aria-pressed="${k === saringSurat}">${n}</button>`).join("")}${pilihUrut(urutSurat, "Tanggal surat")}</div>
        ${r.length ? `<div class="gulir"><table class="tabel"><thead><tr><th>Diisi</th><th>Perihal</th><th>Tanggal surat</th><th>Lampiran</th><th>Nomor</th><th>Status</th><th>Surat jadi</th><th></th></tr></thead><tbody>${r.map(x => `<tr><td>${tgl(x.tanggal_isi, 1)}<small>${esc(x.pengaju)}</small></td><td><b>${esc(x.perihal)}</b><small>Kepada ${esc(x.tujuan)}</small>${x.catatan ? `<small class="catatan-kecil">${esc(x.catatan)}</small>` : ""}</td><td>${tgl(x.tanggal_surat, 1) || "-"}</td><td>${x.lampiran ? "Ada" : "Tidak ada"}</td><td>${esc(x.nomor) || '<small>Belum ada</small>'}</td><td>${lencana(x.status)}</td><td><span class="aksi-baris">${x.berkas ? `<button class="tombol kecil" data-unduh data-id="${x.id}">Unduh</button>` : '<small>Belum ada</small>'}${admin ? `<button class="tombol polos kecil" data-unggah-surat data-id="${x.id}">${x.berkas ? "Ganti" : "Unggah"}</button>` : ""}</span></td><td><span class="aksi-baris">${boleh(x) ? `<button class="tombol polos kecil" data-ubah data-id="${x.id}">${admin ? "Proses" : "Ubah"}</button><button class="tombol bahaya kecil" data-buang data-id="${x.id}">Hapus</button>` : ""}</span></td></tr>`).join("")}</tbody></table></div><input type="file" id="berkas-surat" accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" hidden>` : '<p class="samar">Belum ada surat di sini.</p>'}</section>`,      () => {
        isi.querySelectorAll("[data-saring]").forEach(b => (b.onclick = () => { saringSurat = b.dataset.saring; buka(); }));
        isi.querySelector("[data-urut]").onchange = e => { urutSurat = e.target.value; buka(); };
        klik("#baru", () => borang("surat", { lampiran: false, tanggal_isi: hariIni(), status: "diajukan" }, "Ajukan surat", buka, isianSurat()));
        klik("[data-ubah]", i => borang("surat", r.find(x => x.id === i), admin ? "Proses surat" : "Ubah ajuan surat", buka, isianSurat()));
        klik("[data-unduh]", async (i, b) => {
          const x = r.find(y => y.id === i); b.disabled = true;
          const u = await coba(() => data.tautanSurat(x.berkas, x.nama_berkas || "surat")); b.disabled = false;
          if (u) { const a = document.createElement("a"); a.href = u; a.download = x.nama_berkas || "surat"; a.rel = "noopener"; document.body.append(a); a.click(); a.remove(); }
        });
        const pilihBerkas = isi.querySelector("#berkas-surat"); let untuk = null;
        klik("[data-unggah-surat]", i => { untuk = r.find(y => y.id === i); pilihBerkas.click(); });
        if (pilihBerkas) pilihBerkas.onchange = async () => {
          const f = pilihBerkas.files[0]; pilihBerkas.value = ""; if (!f || !untuk) return;
          if (f.size > 10485760) return sapa("Ukuran berkas paling besar 10 MB.", true);
          if (!/\.(pdf|docx?|jpe?g|png)$/i.test(f.name)) return sapa("Pilih berkas PDF, Word, JPG, atau PNG.", true);
          sapa("Mengunggah surat…");
          const jalur = await coba(() => data.unggahSurat(f, untuk.id)); if (!jalur) return;
          const st = ["diajukan", "diproses"].includes(untuk.status) ? "selesai" : untuk.status;
          if (await coba(() => data.simpan("surat", { id: untuk.id, berkas: jalur, nama_berkas: f.name, status: st }))) { sapa(st === "selesai" && untuk.status !== "selesai" ? "Surat diunggah dan statusnya menjadi Selesai" : "Surat diunggah"); buka(); }
        };
        buang("surat", r, "perihal");
      }];
    },
    async desain() {
      const [semua, p, para] = await Promise.all([data.daftar("desain", { urut: "tenggat" }), data.daftar("proyek", { urut: "nama" }), admin ? daftarPengurus() : []]);
      const SD = ["To Do", "In Progress", "In Review", "Done"], f = saringDesain;
      const r = urutkanCopm(semua.filter(x => (!f.status || x.status === f.status) && (!f.divisi || x.divisi === f.divisi) && (!f.jenis || x.jenis === f.jenis)), urutDesain, "tenggat");
      const boleh = x => admin || (x.pembuat === saya.id && x.status === "To Do"), kelompok = [...new Set(semua.map(x => x.divisi))].sort();
      const pilih = (k, daftar, label) => `<select data-saring-d="${k}" aria-label="Saring ${label}"><option value="">Semua ${label}</option>${daftar.map(v => `<option${v === f[k] ? " selected" : ""}>${esc(v)}</option>`).join("")}</select>`;
      const sel = (x, k, daftar) => `<select data-d="${k}" data-id="${x.id}" aria-label="${k} ${esc(x.judul)}">${daftar.map(([v, l]) => `<option value="${esc(v)}"${(x[k] ?? "") === v ? " selected" : ""}>${esc(l)}</option>`).join("")}</select>`;
      return [atas("COPM Design", admin ? "Pantau semua permintaan desain, tentukan PIC, dan perbarui statusnya." : "Ajukan permintaan desain ke admin. PIC, status, dan unggahan diisi admin.", '<button class="tombol" id="baru">Ajukan desain</button>') +
        `<div class="angka lima"><span><b>${semua.length}</b><span>permintaan</span></span>${SD.map(s => `<span><b>${semua.filter(x => x.status === s).length}</b><span>${s}</span></span>`).join("")}</div>
        <section class="panel"><div class="saring kecil">${[["", "Semua status"], ...SD.map(s => [s, s])].map(([k, n]) => `<button type="button" data-saring-s="${k}" aria-pressed="${k === (f.status || "")}">${n}</button>`).join("")}${pilih("divisi", kelompok, "divisi dan proyek")}${pilih("jenis", JENIS, "jenis konten")}${pilihUrut(urutDesain, "Deadline")}</div>
        ${r.length ? `<div class="gulir"><table class="tabel desain-tabel"><thead><tr><th>Deadline</th><th>Konten</th><th>Prioritas</th><th>PIC</th><th>Status</th><th>Uploaded</th><th></th></tr></thead><tbody>${r.map(x => `<tr><td>${tenggat(x.tenggat, x.status === "Done" ? "selesai" : "")}</td><td><b>${esc(x.judul)}</b><small>${esc(x.jenis)}, ${esc(x.divisi)}</small><small>Diajukan ${esc(x.nama)}</small></td><td><span class="prioritas ${esc(x.prioritas)}">${esc(x.prioritas)}</span></td>
          <td>${admin ? sel(x, "pic_id", [["", "Belum ada"], ...para.map(o => [o.id, o.nama])]) : esc(x.pic) || "<small>Belum ada</small>"}</td><td>${admin ? sel(x, "status", SD.map(s => [s, s])) : `<span class="status d-${WA.slug(x.status)}">${esc(x.status)}</span>`}</td><td>${admin ? sel(x, "unggah", [["Queue", "Queue"], ["Done", "Done"]]) : esc(x.unggah)}</td>
          <td><span class="aksi-baris"><button class="tombol polos kecil" data-lihat data-id="${x.id}">Lihat</button>${boleh(x) ? `<button class="tombol polos kecil" data-ubah data-id="${x.id}">Ubah</button><button class="tombol bahaya kecil" data-buang data-id="${x.id}">Hapus</button>` : ""}</span></td></tr>`).join("")}</tbody></table></div>` : '<p class="samar">Tidak ada permintaan desain yang cocok.</p>'}</section>`,
      () => {
        const nmProyek = p.map(x => x.nama);
        isi.querySelectorAll("[data-saring-s]").forEach(b => (b.onclick = () => { f.status = b.dataset.saringS; buka(); }));
        isi.querySelectorAll("[data-saring-d]").forEach(s => (s.onchange = () => { f[s.dataset.saringD] = s.value; buka(); }));
        isi.querySelector("[data-urut]").onchange = e => { urutDesain = e.target.value; buka(); };
        isi.querySelectorAll("[data-d]").forEach(s => (s.onchange = async () => { const h = await coba(() => data.simpan("desain", { id: s.dataset.id, [s.dataset.d]: s.value || null })); if (h) sapa("Diperbarui"); buka(); }));
        klik("#baru", () => borang("desain", { nama: saya.nama || saya.username, prioritas: "Medium", jenis: "Carousel" }, "Ajukan desain", buka, isianDesain(nmProyek, para)));
        klik("[data-ubah]", i => borang("desain", semua.find(x => x.id === i), "Ubah permintaan desain", buka, isianDesain(nmProyek, para)));
        klik("[data-lihat]", i => lihatDesain(semua.find(x => x.id === i)));
        buang("desain", r, "judul");
      }];
    },
    async tulisan(jenis) {
      const N = jenis === "artikel" ? "Artikel" : "Kajian", URUT = { diajukan: 0, ditolak: 1, draf: 2, terbit: 3 };
      let r = (await data.daftar("tulisan", { saring: { jenis }, urut: "tanggal", turun: true })).filter(x => admin || x.status === "terbit" || x.pembuat === saya.id);
      r = r.slice().sort((a, b) => (URUT[a.status] ?? 4) - (URUT[b.status] ?? 4));
      const boleh = x => admin || (x.pembuat === saya.id && x.status !== "terbit");
      const antre = r.filter(x => x.status === "diajukan").length, kj = jenis === "kajian";
      const ket = admin ? (antre ? `Ada ${antre} ${N.toLowerCase()} yang diajukan dan menunggu verifikasimu. Rilis untuk menerbitkannya ke situs, atau tolak dengan alasan.` : "Tulis, verifikasi, dan terbitkan ke situs.")
        : kj ? "Tulis kajian atau unggah policy brief dalam PDF, lalu ajukan. Admin yang memverifikasi dan merilisnya ke situs." : "Tulis drafmu, lalu ajukan ke admin. Admin yang menyunting dan menerbitkannya ke situs.";
      return [atas(N, ket, `<button class="tombol" id="baru">${kj ? "Unggah kajian" : "Tulis artikel"}</button>`) +
        `<div class="panel">${r.length ? `<div class="gulir"><table class="tabel"><thead><tr><th>Judul</th><th>Tanggal</th><th>Status</th><th></th></tr></thead><tbody>${r.map(x => `<tr><td><b>${esc(x.judul)}</b><small>${esc([x.penulis, x.topik].filter(Boolean).join(", "))}${x.berkas ? ", ada PDF" : ""}</small>${x.status === "ditolak" && x.catatan_admin ? `<small class="telat">Alasan ditolak: ${esc(x.catatan_admin)}</small>` : ""}</td><td>${tgl(x.tanggal, 1)}</td><td>${lencana(x.status)}</td><td><span class="aksi-baris">${admin && x.status === "diajukan" ? `<button class="tombol kecil" data-terbit data-id="${x.id}">Rilis</button><button class="tombol bahaya kecil" data-tolak data-id="${x.id}">Tolak</button>` : ""}<a class="tombol polos kecil" href="baca?t=${encodeURIComponent(x.slug)}" target="_blank">Lihat</a>${boleh(x) ? `<button class="tombol polos kecil" data-ubah data-id="${x.id}">Sunting</button><button class="tombol bahaya kecil" data-buang data-id="${x.id}">Hapus</button>` : ""}</span></td></tr>`).join("")}</tbody></table></div>` : `Belum ada ${N.toLowerCase()}. Mulai dengan ${kj ? "mengunggah kajian pertama" : "menulis draf pertama"}.`}</div>`,
      () => {
        klik("#baru", () => borang("tulisan", { jenis, status: "draf", penulis: saya.nama || saya.username, tanggal: hariIni() }, kj ? "Unggah kajian" : "Tulis artikel", buka));
        klik("[data-ubah]", async i => { let x = await coba(() => data.satu("tulisan", { id: i })); if (!x) return; if (!admin && x.status === "ditolak") x = { ...x, status: "draf" }; borang("tulisan", x, `Sunting ${N.toLowerCase()}`, buka); });
        klik("[data-terbit]", async i => { const x = r.find(y => y.id === i); if (await tanya(`Rilis ${N.toLowerCase()} ini?`, `"${x.judul}" akan langsung tampil di situs.`, "Rilis")) if (await coba(() => data.simpan("tulisan", { id: i, status: "terbit", catatan_admin: "" }))) { sapa("Dirilis ke situs"); buka(); } });
        klik("[data-tolak]", i => {
          const x = r.find(y => y.id === i), d = document.createElement("dialog");
          d.innerHTML = `<form><h2>Tolak ${N.toLowerCase()}</h2><p><b>${esc(x.judul)}</b></p><label class="isian">Alasan penolakan<textarea name="alasan" rows="4" required placeholder="Misalnya: sumber data belum dicantumkan"></textarea><small>Alasan ini terlihat oleh penulisnya supaya bisa diperbaiki dan diajukan lagi.</small></label><div class="kaki-dialog"><button type="button" class="tombol polos" data-batal>Batal</button><button class="tombol bahaya">Tolak</button></div></form>`;
          document.body.append(d); d.showModal(); d.onclose = () => d.remove(); d.querySelector("[data-batal]").onclick = () => d.close();
          d.querySelector("form").onsubmit = async e => { e.preventDefault(); if (await coba(() => data.simpan("tulisan", { id: i, status: "ditolak", catatan_admin: e.target.alasan.value.trim() }))) { d.close(); sapa("Ditolak. Penulis bisa melihat alasannya."); buka(); } };
        });
        buang("tulisan", r, "judul");
      }];
    },
    artikel: () => H.tulisan("artikel"), kajian: () => H.tulisan("kajian"),
    async kalender() {
      const [ag, proyek] = await Promise.all([data.daftar("agenda", { urut: "tanggal" }), data.daftar("proyek", { urut: "nama" })]);
      petaProyek = Object.fromEntries(proyek.map(p => [p.id, p]));
      const hi = hariIni(), awal = bulanKal || hi.slice(0, 7), [th, bl] = awal.split("-").map(Number);
      const pertama = new Date(th, bl - 1, 1), geser = (pertama.getDay() + 6) % 7, jumlah = new Date(th, bl, 0).getDate();
      const iso = n => `${th}-${String(bl).padStart(2, "0")}-${String(n).padStart(2, "0")}`;
      const urut = (a, b) => (a.tanggal + (a.mulai || "")).localeCompare(b.tanggal + (b.mulai || ""));
      const diBulan = ag.filter(a => a.tanggal <= iso(jumlah) && akhir(a) >= iso(1)).sort(urut), datang = ag.filter(a => akhir(a) >= hi).sort(urut).slice(0, 8);
      const namaBulan = pertama.toLocaleDateString("id-ID", { month: "long", year: "numeric" });
      const chip = (a, t) => { const awalnya = a.tanggal === t, lanjut = akhir(a) > a.tanggal; return `<button type="button" class="chip-agenda${lanjut ? " rentang" : ""}${lanjut && !awalnya ? " lanjutan" : ""}${lanjut && akhir(a) !== t ? " bersambung" : ""}" data-agenda="${a.id}" style="--w:${warnaAgenda(a)}" title="${esc(a.judul)}, ${tglAgenda(a)}" aria-label="${esc(a.judul)}, ${tglAgenda(a)}">${awalnya || new Date(t + "T00:00").getDay() === 1 ? `<b>${awalnya && a.mulai ? a.mulai.slice(0, 5) + " " : ""}</b>${esc(a.judul)}` : "&nbsp;"}</button>`; };
      const sel = [...Array(geser).fill(null), ...Array.from({ length: jumlah }, (_, i) => i + 1)];
      while (sel.length % 7) sel.push(null);
      const aktif = proyek.filter(p => p.status !== "selesai");
      const lis = a => `<button type="button" class="baris-agenda" data-agenda="${a.id}"><span class="titik" style="--w:${warnaAgenda(a)}"></span><span><b>${esc(a.judul)}</b><small>${tglAgenda(a)}, ${jam(a)}${a.lokasi ? ", " + esc(a.lokasi) : ""}</small></span></button>`;
      return [atas("Kalender kegiatan", admin ? "Atur jadwal rapat, kegiatan, dan agenda proyek. Klik tanggal untuk menambah agenda." : "Jadwal rapat, kegiatan, dan agenda proyek komunitas.", admin ? '<button class="tombol" id="baru">Tambah agenda</button>' : "") +
        `<section class="panel kalender"><div class="kal-atas"><h2>${namaBulan}</h2><div class="aksi"><button class="tombol polos kecil" data-bulan="-1" aria-label="Bulan sebelumnya">Sebelumnya</button><button class="tombol polos kecil" data-bulan="0">Hari ini</button><button class="tombol polos kecil" data-bulan="1" aria-label="Bulan berikutnya">Berikutnya</button></div></div>
        <div class="legenda"><span><i class="titik" style="--w:${WARNA_TETAP.rapat}"></i>Rapat</span><span><i class="titik" style="--w:${WARNA_TETAP.kegiatan}"></i>Kegiatan</span>${aktif.map(p => `<span><i class="titik" style="--w:${warnaProyek(p)}"></i>${esc(p.nama)}</span>`).join("")}</div>
        <div class="kal-grid" role="grid">${["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map(h => `<div class="kal-hari" role="columnheader">${h}</div>`).join("")}
        ${sel.map(n => { if (!n) return '<div class="kal-sel kosong"></div>'; const t = iso(n), a = diBulan.filter(x => x.tanggal <= t && akhir(x) >= t); return `<div class="kal-sel${t === hi ? " hari-ini" : ""}${admin ? " bisa" : ""}" data-tgl="${t}" role="gridcell" aria-label="${tgl(t)}, ${a.length} agenda"><span class="kal-no">${n}</span>${a.slice(0, 3).map(x => chip(x, t)).join("")}${a.length > 3 ? `<small>+${a.length - 3} lagi</small>` : ""}<span class="kal-titik">${a.map(x => `<i class="titik" style="--w:${warnaAgenda(x)}"></i>`).join("")}</span></div>`; }).join("")}</div></section>
        <div class="dua" style="margin-top:24px"><section class="panel"><h2>Agenda ${namaBulan}</h2>${diBulan.map(lis).join("") || '<p class="samar">Belum ada agenda di bulan ini.</p>'}</section>
        <section class="panel"><h2>Agenda terdekat</h2>${datang.map(lis).join("") || '<p class="samar">Belum ada agenda mendatang.</p>'}</section></div>`,
      () => {
        isi.querySelectorAll("[data-bulan]").forEach(b => (b.onclick = () => { const k = +b.dataset.bulan, d = new Date(th, bl - 1 + k, 1); bulanKal = k ? `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}` : null; buka(); }));
        isi.querySelectorAll("[data-agenda]").forEach(b => (b.onclick = e => { e.stopPropagation(); lihatAgenda(ag.find(a => a.id === b.dataset.agenda), aktif); }));
        klik("#baru", () => borang("agenda", { tanggal: hi, kategori: "rapat" }, "Tambah agenda", buka, isianAgenda(aktif)));
        if (admin) isi.querySelectorAll(".kal-sel.bisa").forEach(c => (c.onclick = () => borang("agenda", { tanggal: c.dataset.tgl, kategori: "rapat" }, "Tambah agenda", buka, isianAgenda(aktif))));
      }];
    },
    async kegiatan() {
      const r = await data.daftar("kegiatan", { urut: "urutan" });
      return [atas("Kegiatan", "Program dan aksi yang tampil di situs.", '<button class="tombol" id="baru">Tambah kegiatan</button>') + `<div class="panel">${r.length ? `<table class="tabel"><thead><tr><th></th><th>Kegiatan</th><th>Status</th><th></th></tr></thead><tbody>${r.map(x => `<tr><td>${WA.url(x.sampul) ? `<img class="mini" src="${WA.url(x.sampul)}" alt="">` : ""}</td><td><b>${esc(x.judul)}</b><small>${esc(x.lokasi)}${x.terbit ? "" : " (disembunyikan)"}</small></td><td>${lencana(x.status)}</td>${tombolBaris(x)}</tr>`).join("")}</tbody></table>` : "Belum ada kegiatan."}</div>`,
      () => { const b = x => ({ ...x, terbit: x.terbit === false ? "tidak" : "ya" }); klik("#baru", () => borang("kegiatan", b({ status: "rencana", urutan: r.length + 1 }), "Tambah kegiatan", buka)); klik("[data-ubah]", i => borang("kegiatan", b(r.find(x => x.id === i)), "Ubah kegiatan", buka)); buang("kegiatan", r, "judul"); }];
    },
    async tim() {
      const r = await data.daftar("tim", { urut: "urutan" });
      const sembunyi = r.filter(x => x.tampil === false).length;
      return [atas("Tim", "Orang yang diperkenalkan di halaman Tentang Kami. Pengurus yang disetujui otomatis masuk ke sini dalam keadaan tersembunyi; tampilkan setelah datanya dicek.", '<button class="tombol" id="baru">Tambah orang</button>') + `${sembunyi ? `<div class="peringatan info"><b>${sembunyi} orang belum ditampilkan.</b> Cek nama, jabatan, dan fotonya, lalu klik Tampilkan.</div>` : ""}<div class="panel">${r.length ? `<table class="tabel"><thead><tr><th></th><th>Nama</th><th>Urutan</th><th>Status</th><th></th></tr></thead><tbody>${r.map(x => `<tr><td>${WA.url(x.foto) ? `<img class="mini" src="${WA.url(x.foto)}" alt="">` : ""}</td><td><b>${esc(x.nama)}</b><small>${esc(x.jabatan)}${x.linkedin ? ", ada LinkedIn" : ""}${x.profil_id ? ", dari akun pengurus" : ""}</small></td><td>${x.urutan}</td><td>${x.tampil === false ? '<span class="status">Tersembunyi</span>' : '<span class="status terbit">Tampil</span>'}<button class="tombol polos kecil" data-tampil="${x.tampil === false ? "ya" : "tidak"}" data-id="${x.id}" style="margin-left:8px">${x.tampil === false ? "Tampilkan" : "Sembunyikan"}</button></td>${tombolBaris(x)}</tr>`).join("")}</tbody></table>` : "Belum ada anggota tim."}</div>`,
      () => {
        klik("#baru", () => borang("tim", { urutan: r.length + 1, tampil: true }, "Tambah orang", buka)); klik("[data-ubah]", i => borang("tim", r.find(x => x.id === i), "Ubah data", buka)); buang("tim", r, "nama");
        klik("[data-tampil]", async (i, b) => { if ((await coba(() => data.simpan("tim", { id: i, tampil: b.dataset.tampil === "ya" }))) !== false) { sapa(b.dataset.tampil === "ya" ? "Ditampilkan di situs" : "Disembunyikan dari situs"); buka(); } });
      }];
    },
    async pendaftaran(id) {
      const [ps, r] = await Promise.all([data.daftar("proyek"), admin ? data.daftar("pendaftaran", { urut: "dibuat" }) : data.daftar("pendaftaran", { saring: { pembuat: saya.id } })]);
      const namaP = pid => (ps.find(x => x.id === pid) || {}).nama || "Proyek terhapus";
      /* ----- Admin: seleksi semua pendaftar ----- */
      if (admin) {
        const profil = await data.daftar("profil"), email = pid => (profil.find(y => y.id === pid) || {}).email || "";
        r.sort((a, b) => String(b.dibuat).localeCompare(String(a.dibuat)));
        const n = st => r.filter(x => (x.status || "menunggu") === st).length;
        return [atas("Seleksi pendaftar", "Terima atau tolak pendaftar proyek. Yang diterima bisa melihat link grup WhatsApp proyek; yang ditolak diberi tahu bahwa mereka bisa ikut proyek lain.") +
          `<div class="saring-belajar" role="group" aria-label="Status">${[["menunggu", "Menunggu"], ["diterima", "Terdaftar"], ["ditolak", "Ditolak"], ["", "Semua"]].map(([k, l], i) => `<button aria-pressed="${i === 0}" data-st="${k}">${l} <small>${k ? n(k) : r.length}</small></button>`).join("")}
          <select id="saring-proyek" aria-label="Proyek" style="margin-left:auto"><option value="">Semua proyek</option>${ps.filter(p => r.some(x => x.proyek_id === p.id)).map(p => `<option value="${p.id}">${esc(p.nama)}</option>`).join("")}</select></div>
          <div class="panel">${r.length ? `<div class="gulir"><table class="tabel" id="tabel-seleksi"><thead><tr><th>Pendaftar</th><th>Proyek</th><th>Jawaban</th><th>Daftar</th><th>Status</th><th></th></tr></thead><tbody>${r.map(x => { const j = Object.entries(x.jawaban || {}); return `<tr data-st="${x.status || "menunggu"}" data-p="${x.proyek_id}"><td><b>${esc(x.nama)}</b><small>${esc(email(x.pembuat))}</small></td><td><a href="#proyek/${x.proyek_id}">${esc(namaP(x.proyek_id))}</a></td><td>${j.length ? `<details><summary>${j.length} jawaban</summary><dl class="jawaban">${j.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v) || "–"}</dd>`).join("")}</dl></details>` : '<span class="samar">–</span>'}</td><td>${tgl(x.dibuat, 1)}</td><td>${lencana(x.status || "menunggu")}${x.catatan_admin ? `<small>${esc(x.catatan_admin)}</small>` : ""}</td><td>${tombolSeleksi(x)}</td></tr>`; }).join("")}</tbody></table></div><p class="samar" id="seleksi-kosong" hidden>Tidak ada pendaftar dengan status ini.</p>` : "Belum ada pendaftar. Buka pendaftaran lewat halaman proyek > Atur formulir."}</div>`,
        () => {
          pasangSeleksi(r);
          let st = "menunggu", pj = "";
          const saring = () => { let k = 0; isi.querySelectorAll("#tabel-seleksi tbody tr").forEach(t => { t.hidden = (st && t.dataset.st !== st) || (pj && t.dataset.p !== pj); if (!t.hidden) k++; }); const e = isi.querySelector("#seleksi-kosong"); if (e) e.hidden = k > 0; };
          isi.querySelectorAll("[data-st]").forEach(b => b.tagName === "BUTTON" && (b.onclick = () => { st = b.dataset.st; isi.querySelectorAll("button[data-st]").forEach(x => x.setAttribute("aria-pressed", x === b)); saring(); }));
          const sp = isi.querySelector("#saring-proyek"); if (sp) sp.onchange = () => { pj = sp.value; saring(); };
          saring();
        }];
      }
      /* ----- Anggota dan pengurus ----- */
      const milik = pid => r.find(x => x.proyek_id === pid), buka_ = ps.filter(p => p.pendaftaran_buka);
      const p = id && ps.find(x => x.id === id);
      if (id && p) {
        const m = milik(p.id), form = p.formulir || [], bisaIsi = p.pendaftaran_buka && (!m || m.status === "menunggu");
        return [`<p style="margin-bottom:10px"><a href="#pendaftaran">Pendaftaran Proyek</a></p>` + atas("Daftar: " + esc(p.nama), esc(p.deskripsi)) +
          `<div class="dua"><section class="panel">${m ? `<p class="kabar daftar-${m.status}">${lencana(m.status)} ${keteranganDaftar(m)}</p>${m.catatan_admin ? `<p class="samar">Pesan admin: ${esc(m.catatan_admin)}</p>` : ""}` : ""}
            ${bisaIsi ? `<form class="borang" id="form-daftar"${m ? " hidden" : ""}><p>${m ? "Ubah jawabanmu selama masih diseleksi." : "Isi formulir ini. Nama dan emailmu tercatat otomatis. Setelah dikirim, admin akan menyeleksi pendaftar."}</p>${form.map((f, i) => isianDaftar(f, i, m)).join("")}<button class="tombol">${m ? "Simpan jawaban" : "Kirim pendaftaran"}</button></form>
              ${m ? '<div class="aksi" style="margin-top:12px"><button class="tombol polos kecil" id="ubah-daftar">Ubah jawaban</button><button class="tombol bahaya kecil" id="batal-daftar">Batalkan pendaftaran</button></div>' : ""}` : !m ? "<p>Pendaftaran proyek ini sudah ditutup.</p>" : ""}
            ${m && m.status === "diterima" ? '<div class="grup-wa" data-grup="' + p.id + '"></div>' : ""}
            ${m && m.status === "ditolak" && buka_.some(x => !milik(x.id)) ? '<p style="margin-top:14px"><a class="tombol polos kecil" href="#pendaftaran">Lihat proyek lain yang membuka pendaftaran</a></p>' : ""}</section>
          <section class="panel"><h2>Tentang proyek</h2><dl class="detail"><div><dt>Lokasi</dt><dd>${esc(p.lokasi || "–")}</dd></div><div><dt>Waktu</dt><dd>${p.mulai ? tgl(p.mulai, 1) : "–"}${p.tenggat ? " sampai " + tgl(p.tenggat, 1) : ""}</dd></div><div><dt>Poin SDGs</dt><dd>${chipSdg(p.sdgs) || "–"}</dd></div></dl><p style="margin-top:14px"><a href="#proyek/${p.id}">Buka halaman proyek</a></p></section></div>`,
        () => {
          isiGrup();
          const fd = isi.querySelector("#form-daftar");
          if (fd) fd.onsubmit = async e => {
            e.preventDefault(); const jawaban = {}; form.forEach((f, i) => (jawaban[f.label] = (fd.elements["f" + i]?.value || "").trim()));
            const b = fd.querySelector("button"); b.disabled = true;
            const h = await coba(() => data.simpan("pendaftaran", m ? { id: m.id, jawaban } : { proyek_id: p.id, jawaban })); b.disabled = false;
            if (h) { sapa(m ? "Jawaban disimpan" : "Pendaftaran terkirim. Tunggu hasil seleksi dari admin."); buka(); }
          };
          klik("#ubah-daftar", () => { fd.hidden = false; fd.querySelector("input,textarea,select")?.focus(); });
          klik("#batal-daftar", async () => { if (await tanya("Batalkan pendaftaran?", "Jawabanmu akan dihapus dari daftar pendaftar proyek ini.", "Batalkan pendaftaran")) if ((await coba(() => data.hapus("pendaftaran", m.id))) !== false) { sapa("Pendaftaran dibatalkan"); location.hash = "pendaftaran"; } });
        }];
      }
      const kartu = x => { const m = milik(x.id); return `<article class="panel kartu-daftar"><div>${m ? lencana(m.status) : '<span class="status terbuka">Dibuka</span>'}</div><h2>${esc(x.nama)}</h2><p class="samar">${esc([x.lokasi, x.mulai ? tgl(x.mulai, 1) + (x.tenggat ? " sampai " + tgl(x.tenggat, 1) : "") : ""].filter(Boolean).join(" · "))}</p>${x.deskripsi ? `<p>${esc(x.deskripsi)}</p>` : ""}${chipSdg(x.sdgs)}<p style="margin-top:auto;padding-top:12px"><a class="tombol${m ? " polos" : ""} kecil" href="#pendaftaran/${x.id}">${m ? "Lihat pendaftaranku" : "Daftar"}</a></p></article>`; };
      return [atas("Pendaftaran Proyek", "Daftar ke proyek yang sedang membuka pendaftaran. Admin akan menyeleksi; kalau diterima, kamu mendapat link grup WhatsApp proyek.") +
        (r.length ? `<section class="panel" style="margin-bottom:24px"><h2>Pendaftaranku</h2>${r.slice().sort((a, b) => String(b.dibuat).localeCompare(String(a.dibuat))).map(x => `<div class="baris-daftar"><div><b><a href="#pendaftaran/${x.proyek_id}">${esc(namaP(x.proyek_id))}</a></b><small>Daftar ${tgl(x.dibuat, 1)}</small><p class="kabar daftar-${x.status}">${lencana(x.status)} ${keteranganDaftar(x)}</p>${x.catatan_admin ? `<small>Pesan admin: ${esc(x.catatan_admin)}</small>` : ""}</div>${x.status === "diterima" ? `<div class="grup-wa" data-grup="${x.proyek_id}"></div>` : ""}</div>`).join("")}</section>` : "") +
        `<h2 class="sub">Proyek yang membuka pendaftaran</h2>${buka_.length ? `<div class="proyek-grid">${buka_.map(kartu).join("")}</div>` : '<div class="panel">Belum ada proyek yang membuka pendaftaran. Cek lagi nanti.</div>'}`,
      () => isiGrup()];
    },
    async lencana() {
      const M = WA.Lencana; if (!M) return [atas("Lencana", "Fitur lencana belum termuat."), () => {}];
      const [L, semua, orang] = await Promise.all([admin ? null : lencanaOrang(saya.id), data.daftar("tulisan", { saring: { status: "terbit" } }).catch(() => []), daftarPengurus().catch(() => [])]);
      const kartu = (b, sejak) => `<div class="kartu-lencana${b.dapat ? " dapat" : b.isi > 0 ? " dikejar" : ""}">${M.medali(b, b.dapat, 76, b.isi || 0)}<b>${esc(b.nama)}</b><small>${esc(b.syarat)}</small>${!b.dapat && b.isi > 0 ? `<span class="label-dikejar">${Math.round(b.isi * 100)}% tercapai</span>` : ""}${b.dapat ? `<span class="label-dapat">${sejak ? "Didapat " + tgl(sejak, 1) : "Didapat"}</span>` : ""}</div>`;
      // Papan penulis: hitung tulisan terbit per pembuat
      const hit = {};
      semua.filter(t => t.pembuat).forEach(t => { const k = t.pembuat; (hit[k] = hit[k] || { n: 0, nama: t.penulis, id: t.pembuat }).n++; });
      const kenal = Object.fromEntries((orang || []).map(o => [o.id, o]));
      const papan = Object.values(hit).filter(x => x.n).sort((a, b) => b.n - a.n).slice(0, 10);
      const bagianSaya = L ? `${panelLencana(L, false)}
        <section class="panel lencana-blok"><h2>Tingkat penulis</h2><p class="samar">Naik tingkat setiap 5 tulisan (artikel atau kajian) yang diterbitkan admin, mengikuti tahap tumbuh pohon. Lencana yang sedang dikejar terisi warna sedikit demi sedikit.</p>
          <div class="grid-lencana">${L.tingkat.map(b => kartu(b, b.sejak)).join("")}</div></section>
        <section class="panel lencana-blok"><h2>Lencana khusus</h2><div class="grid-lencana">${L.khusus.map(b => kartu(b)).join("")}</div></section>` : "";
      const panelPapan = `<section class="panel"><h2>Papan penulis</h2>${papan.length ? `<ol class="papan-penulis">${papan.map((x, i) => {
        const o = kenal[x.id], tk = M.tingkatDari(x.n);
        return `<li${x.id === saya.id ? ' class="saya"' : ""}><span class="urut">${i + 1}</span>${WA.lingkar(o ? o.foto : null, (o && o.nama) || x.nama, "kecil")}<span class="nama"><b>${esc((o && o.nama) || x.nama || "Penulis")}</b><small>${tk ? "Tingkat " + esc(tk.nama) : ""}</small></span>${tk ? M.medali(tk, true, 34) : ""}<b class="jumlah">${x.n}</b></li>`;
      }).join("")}</ol>` : '<p class="samar">Belum ada tulisan terbit.</p>'}</section>`;
      return [atas("Lencana", admin ? "Lencana diberikan otomatis kepada anggota dan pengurus saat tulisannya kamu terbitkan." : "Kumpulkan lencana dengan menulis artikel dan kajian. Semua dihitung otomatis.", admin ? "" : '<a class="tombol" href="#artikel">Tulis artikel</a>') +
        bagianSaya + (admin ? `<section class="panel lencana-blok"><h2>Daftar lencana</h2><div class="grid-lencana">${[...M.TINGKAT, ...M.KHUSUS].map(b => kartu({ ...b, dapat: true })).join("").replace(/<span class="label-dapat">Didapat<\/span>/g, "")}</div></section>` : "") + panelPapan, () => {}];
    },
    async belajar(id) {
      const [r0, selesai] = await Promise.all([data.daftar("belajar", { urut: "urutan" }), data.daftar("belajar_selesai", { saring: { profil_id: saya.id } })]);
      const SASARAN = { anggota: "Khusus anggota", pengurus: "Khusus pengurus" };
      const r = r0.filter(x => admin || (x.terbit !== false && (!x.sasaran || x.sasaran === "semua" || x.sasaran === saya.peran))).sort((a, b) => (a.urutan || 0) - (b.urutan || 0) || String(b.dibuat).localeCompare(String(a.dibuat)));
      const sudah = new Set(selesai.map(x => x.belajar_id)), JENIS_B = { video: "Video", narasi: "Bacaan", pdf: "PDF" };
      const gambar = x => (ytId(x.youtube) ? `<img src="https://i.ytimg.com/vi/${ytId(x.youtube)}/hqdefault.jpg" alt="" loading="lazy">` : `<span class="ikon-materi ${x.jenis}" aria-hidden="true"${WA.url(x.berkas) ? ` data-sampul-pdf="${esc(WA.url(x.berkas))}" data-id="${x.id}"` : ""}>${x.jenis === "pdf" ? "PDF" : "Aa"}</span>`);
      if (id) {
        const x = r.find(y => y.id === id);
        if (!x) return [atas("Materi tidak ditemukan", "", '<a class="tombol" href="#belajar">Kembali ke Learning Hub</a>')];
        const i = r.indexOf(x), lanjut = r[i + 1];
        return [`<p style="margin-bottom:10px"><a href="#belajar">Learning Hub</a></p>` + atas(esc(x.judul), esc([JENIS_B[x.jenis], x.kategori, SASARAN[x.sasaran]].filter(Boolean).join(", ")), (admin ? '<button class="tombol polos" id="ubah">Ubah</button><button class="tombol bahaya" id="hapus">Hapus</button>' : "") + `<button class="tombol${sudah.has(x.id) ? " polos" : ""}" id="tandai">${sudah.has(x.id) ? "✓ Sudah dipelajari" : "Tandai sudah dipelajari"}</button>`) +
          `<article class="panel materi">${x.terbit === false ? '<p class="peringatan info">Draf. Belum terlihat oleh anggota dan pengurus.</p>' : ""}${x.ringkasan ? `<p class="ringkas-materi">${esc(x.ringkasan)}</p>` : ""}
          ${ytId(x.youtube) ? `<div class="video-materi"><iframe src="https://www.youtube-nocookie.com/embed/${ytId(x.youtube)}?rel=0" title="${esc(x.judul)}" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe></div>` : ""}
          ${(x.isi || "").trim() ? `<div class="prosa">${WA.markdown(x.isi)}</div>` : ""}
          ${WA.url(x.berkas) ? `<div class="atas-panel" style="margin-top:20px"><h2>Berkas PDF</h2><a class="tombol polos kecil" href="${WA.url(x.berkas)}" target="_blank" rel="noopener">Buka PDF</a></div><div class="pdf-materi" id="pdf-materi"><p class="samar">Memuat PDF…</p></div>` : ""}</article>
          ${lanjut ? `<a class="panel materi-lanjut" href="#belajar/${lanjut.id}"><small>Materi berikutnya</small><b>${esc(lanjut.judul)}</b></a>` : ""}`,
        () => {
          klik("#ubah", () => borang("belajar", x, "Ubah materi", buka));
          klik("#hapus", async () => { if (await tanya("Hapus materi ini?", `"${x.judul}" akan dihapus permanen.`, "Hapus")) if ((await coba(() => data.hapus("belajar", x.id))) !== false) { sapa("Materi dihapus"); location.hash = "belajar"; } });
          klik("#tandai", async () => { const h = await coba(() => (sudah.has(x.id) ? data.hapusSaring("belajar_selesai", { profil_id: saya.id, belajar_id: x.id }) : data.simpan("belajar_selesai", { profil_id: saya.id, belajar_id: x.id }))); if (h !== false) { sapa(sudah.has(x.id) ? "Tanda dihapus" : "Ditandai sudah dipelajari"); buka(); } });
          const w = isi.querySelector("#pdf-materi"); if (w) tampilPdf(w, WA.url(x.berkas));
        }];
      }
      const kat = [...new Set(r.map(x => x.kategori).filter(Boolean))], n = r.filter(x => x.terbit !== false).length, jadi = r.filter(x => x.terbit !== false && sudah.has(x.id)).length;
      return [atas("Learning Hub", "Panduan menulis, pengetahuan kehutanan, dan materi lain dari admin. Tonton videonya, baca narasinya, atau buka PDF-nya.", admin ? '<button class="tombol" id="baru">Tambah materi</button>' : "") +
        (n ? `<div class="panel kemajuan-belajar"><div><b>${jadi} dari ${n} materi sudah kamu pelajari</b>${bar(n ? Math.round((100 * jadi) / n) : 0)}</div></div>` : "") +
        (kat.length > 1 ? `<div class="saring-belajar" role="group" aria-label="Kategori"><button aria-pressed="true" data-kat="">Semua</button>${kat.map(k => `<button aria-pressed="false" data-kat="${esc(k)}">${esc(k)}</button>`).join("")}</div>` : "") +
        (r.length ? `<div class="materi-grid">${r.map(x => `<a class="panel materi-kartu" href="#belajar/${x.id}" data-kat="${esc(x.kategori)}"><div class="sampul-materi">${gambar(x)}<span class="jenis-materi">${JENIS_B[x.jenis]}</span>${sudah.has(x.id) ? '<span class="cek-materi" aria-label="Sudah dipelajari">✓</span>' : ""}</div><div class="isi-kartu">${x.kategori ? `<small>${esc(x.kategori)}</small>` : ""}<h2>${esc(x.judul)}</h2>${x.ringkasan ? `<p>${esc(x.ringkasan)}</p>` : ""}${SASARAN[x.sasaran] || x.terbit === false ? `<span class="label-materi">${x.terbit === false ? '<span class="status">Draf</span>' : ""}${SASARAN[x.sasaran] ? `<span class="sasaran-materi">${SASARAN[x.sasaran]}</span>` : ""}</span>` : ""}</div></a>`).join("")}</div>` : `<div class="panel">${admin ? "Belum ada materi. Tambahkan panduan pertama, misalnya cara menulis artikel untuk situs." : "Belum ada materi. Admin akan segera menambahkannya."}</div>`),
      () => {
        pasangSampulPdf();
        klik("#baru", () => borang("belajar", { jenis: "narasi", sasaran: "semua", urutan: r.length + 1, terbit: true }, "Tambah materi", h => (location.hash = "belajar/" + h.id)));
        isi.querySelectorAll("[data-kat]").forEach(b => b.tagName === "BUTTON" && (b.onclick = () => { isi.querySelectorAll(".saring-belajar button").forEach(x => x.setAttribute("aria-pressed", x === b)); isi.querySelectorAll(".materi-kartu").forEach(k => (k.hidden = !!b.dataset.kat && k.dataset.kat !== b.dataset.kat)); }));
      }];
    },
    async mitra() {
      const r = await data.daftar("mitra", { urut: "urutan" });
      return [atas("Mitra kolaborasi", "Logo dan keterangan mitra yang tampil di bagian Mitra di beranda.", '<button class="tombol" id="baru">Tambah mitra</button>') + `<div class="panel">${r.length ? `<table class="tabel"><thead><tr><th></th><th>Mitra</th><th>Urutan</th><th>Tampil</th><th></th></tr></thead><tbody>${r.map(x => `<tr><td>${WA.url(x.logo) ? `<img class="mini logo-mini" src="${WA.url(x.logo)}" alt="">` : ""}</td><td><b>${esc(x.nama)}</b><small>${esc([x.kategori, x.tautan].filter(Boolean).join(", "))}</small></td><td>${x.urutan}</td><td>${x.tampil === false ? "Tidak" : "Ya"}</td>${tombolBaris(x)}</tr>`).join("")}</tbody></table>` : "Belum ada mitra. Tambahkan supaya tampil di beranda."}</div>`,
      () => { klik("#baru", () => borang("mitra", { urutan: r.length + 1, tampil: true }, "Tambah mitra", buka)); klik("[data-ubah]", i => borang("mitra", r.find(x => x.id === i), "Ubah mitra", buka)); buang("mitra", r, "nama"); }];
    },
    async galeri() {
      const r = (await data.daftar("galeri", { urut: "urutan" })).sort((a, b) => (a.urutan || 0) - (b.urutan || 0) || String(b.tanggal || "").localeCompare(String(a.tanggal || "")));
      return [atas("Galeri", "Foto di bagian Galeri beranda dan halaman Galeri. Sembilan foto teratas tampil di beranda.", '<button class="tombol polos" id="satu">Tambah satu foto</button><button class="tombol" id="banyak">Unggah banyak foto</button>') +
        `<div class="panel">${r.length ? `<div class="galeri-admin">${r.map(x => `<figure><img src="${WA.url(x.gambar)}" alt="" loading="lazy"><figcaption><b>${esc(x.judul || "Tanpa keterangan")}</b><small>${esc([x.kategori, x.tanggal ? tgl(x.tanggal, 1) : "", "urutan " + x.urutan].filter(Boolean).join(", "))}</small><span class="aksi-baris"><button class="tombol polos kecil" data-ubah data-id="${x.id}">Ubah</button><button class="tombol bahaya kecil" data-buang data-id="${x.id}">Hapus</button></span></figcaption></figure>`).join("")}</div>` : "Belum ada foto. Klik Unggah banyak foto untuk mulai."}</div>`,
      () => {
        klik("#satu", () => borang("galeri", { urutan: r.length + 1, tanggal: hariIni() }, "Tambah foto", buka));
        klik("[data-ubah]", i => borang("galeri", r.find(x => x.id === i), "Ubah foto", buka)); buang("galeri", r, "judul");
        klik("#banyak", () => {
          const d = document.createElement("dialog");
          d.innerHTML = `<form><h2>Unggah banyak foto</h2><p class="samar">Foto diperkecil otomatis sebelum diunggah. Keterangan tiap foto bisa diisi setelahnya lewat tombol Ubah.</p>
            <div class="dua-isian"><label class="isian">Kategori<input name="kategori" placeholder="Misalnya Lapangan"></label><label class="isian">Tanggal<input name="tanggal" type="date" value="${hariIni()}"></label></div>
            <label class="isian">Pilih foto<input name="berkas" type="file" accept="image/*" multiple required></label><p class="kabar" hidden></p>
            <div class="kaki-dialog"><button type="button" class="tombol polos" data-batal>Batal</button><button class="tombol">Unggah</button></div></form>`;
          document.body.append(d); d.showModal(); d.onclose = () => d.remove();
          const f = d.querySelector("form"), kabar = d.querySelector(".kabar");
          d.querySelector("[data-batal]").onclick = () => d.close();
          f.onsubmit = async e => {
            e.preventDefault(); const berkas = [...f.berkas.files]; if (!berkas.length) return;
            f.querySelectorAll("button,input").forEach(x => (x.disabled = true)); kabar.hidden = false;
            let ok = 0, urut = r.reduce((a, x) => Math.max(a, x.urutan || 0), 0);
            for (const [n, b] of berkas.entries()) {
              kabar.textContent = `Mengunggah ${n + 1} dari ${berkas.length}…`;
              try { const url = await data.unggah(await kecilkan(b), b.name); await data.simpan("galeri", { gambar: url, judul: "", kategori: f.kategori.value.trim(), tanggal: f.tanggal.value || null, urutan: ++urut }); ok++; }
              catch (x) { console.error(x); sapa(`${b.name}: ${WA.pesanGalat(x)}`, true); }
            }
            d.close(); sapa(`${ok} foto ditambahkan`); buka();
          };
        });
      }];
    },
    async pesan() {
      const r = await data.daftar("pesan", { urut: "dibuat", turun: true });
      return [atas("Pesan masuk", "Dari formulir kontak di beranda.") + `<div class="panel">${r.map(x => `<div class="catat"><p><b>${esc(x.nama)}</b> ${x.dibaca ? "" : '<span class="label">Baru</span>'}</p><small>${esc(x.email)}, ${tgl(x.dibuat)}</small><p style="margin:10px 0 14px">${esc(x.isi)}</p><div class="aksi"><a class="tombol polos kecil" href="mailto:${encodeURIComponent(x.email)}?subject=${encodeURIComponent("Balasan dari Wana Aksara Indonesia")}">Balas lewat email</a>${x.dibaca ? "" : `<button class="tombol polos kecil" data-baca data-id="${x.id}">Tandai sudah dibaca</button>`}<button class="tombol bahaya kecil" data-buang data-id="${x.id}">Hapus</button></div></div>`).join("") || "Belum ada pesan."}</div>`,
      () => { klik("[data-baca]", async i => { if (await coba(() => data.simpan("pesan", { id: i, dibaca: true }))) buka(); }); buang("pesan", r, "nama"); }];
    },
    async anggota() {
      const r = await data.daftar("profil", { urut: "dibuat", turun: true }), tunggu = r.filter(x => x.peran === "menunggu");
      const lain = r.filter(x => x.peran !== "menunggu" && (!saringPeran || x.peran === saringPeran));
      const siapa = x => `<button type="button" class="orang-baris" data-profil="${x.id}">${WA.lingkar(x.foto, x.nama || x.username)}<span><b>${esc(x.nama || "@" + x.username)}</b><small>${x.nama ? "@" + esc(x.username) + ", " : ""}${esc(x.email)}</small>${!WA.contoh && x.email_terkonfirmasi === false ? '<small class="telat">Email belum dikonfirmasi</small>' : ""}${x.peran === "menunggu" && !WA.dataLengkap(x) ? '<small class="telat">Data pendaftaran belum lengkap</small>' : ""}</span></button>`;
      const pilihDivisi = (x, mati) => `<select data-divisi="${x.id}" aria-label="Divisi ${esc(x.username)}"${mati ? " disabled" : ""}><option value="">${mati ? "Tidak ada" : "Pilih divisi"}</option>${DIVISI.map(d => `<option${d === x.divisi ? " selected" : ""}>${esc(d)}</option>`).join("")}</select>`;
      const hitung = p => r.filter(x => x.peran === p).length;
      return [atas("Anggota dan pengurus", "Setujui pendaftar, tentukan apakah dia anggota atau pengurus, dan atur divisi pengurus.") +
        (tunggu.length ? `<section class="panel" style="margin-bottom:24px"><h2>Menunggu persetujuan (${tunggu.length})</h2><table class="tabel"><thead><tr><th>Pendaftar</th><th>Terima sebagai</th><th>Divisi</th><th></th></tr></thead><tbody>${tunggu.map(x => `<tr data-baru="${x.id}"><td>${siapa(x)}<small>Daftar ${tgl(x.dibuat, 1)}</small></td><td><select data-jadi aria-label="Terima ${esc(x.username)} sebagai"><option value="anggota">Anggota</option><option value="pengurus">Pengurus</option></select></td><td>${pilihDivisi(x, true)}</td><td><span class="aksi-baris"><button class="tombol polos kecil" data-lihat-p="${x.id}">Lihat data</button><button class="tombol kecil" data-terima>Terima</button><button class="tombol bahaya kecil" data-tolak>Tolak</button></span></td></tr>`).join("")}</tbody></table></section>` : "") +
        `<section class="panel"><div class="saring kecil">${[["", "Semua", r.length - tunggu.length], ["pengurus", "Pengurus", hitung("pengurus")], ["anggota", "Anggota", hitung("anggota")], ["admin", "Admin", hitung("admin")], ["nonaktif", "Nonaktif", hitung("nonaktif")]].map(([k, n, j]) => `<button type="button" data-saring="${k}" aria-pressed="${k === saringPeran}">${n} ${j}</button>`).join("")}</div>
        ${lain.length ? `<table class="tabel"><thead><tr><th>Akun</th><th>Peran</th><th>Divisi</th><th></th></tr></thead><tbody>${lain.map(x => `<tr><td>${siapa(x)}</td><td>${x.id === saya.id ? lencana(x.peran) + " <small>Ini akunmu</small>" : `<select data-peran="${x.id}" aria-label="Peran ${esc(x.username)}">${["anggota", "pengurus", "admin", "nonaktif"].map(p => `<option value="${p}"${p === x.peran ? " selected" : ""}>${STATUS[p]}</option>`).join("")}</select>`}</td><td>${pilihDivisi(x, !["pengurus", "admin"].includes(x.peran))}</td><td>${["anggota", "pengurus"].includes(x.peran) && x.id !== saya.id ? `<button class="tombol polos kecil" data-email="${x.id}">Kirim ulang email verifikasi</button>` : ""}</td></tr>`).join("")}</tbody></table>` : '<p class="samar">Tidak ada akun di kelompok ini.</p>'}</section>`,
      () => {
        const nama = x => x.nama || "@" + x.username;
        const simpan = async (x, peran, divisi) => {
          if (peran === "admin" && x.peran !== "admin" && !(await tanya("Jadikan admin?", `${nama(x)} akan bisa mengubah semua isi situs, proyek, dan akun lain.`, "Jadikan admin"))) return buka();
          if (peran === "pengurus" && !divisi) { sapa("Pilih divisinya dulu.", true); return false; }
          const lama = x.peran;
          const ok = await coba(() => data.simpan("profil", { id: x.id, peran, divisi: ["pengurus", "admin"].includes(peran) ? divisi || null : null }));
          if (ok) {
            const teks = `${nama(x)} sekarang ${STATUS[peran].toLowerCase()}${["pengurus", "admin"].includes(peran) && divisi ? ", " + divisi : ""}.`;
            if (lama === "menunggu" && ["anggota", "pengurus", "admin"].includes(peran)) await kirimEmail(x, teks); else sapa(teks);
          }
          buka();
        };
        isi.querySelectorAll("[data-saring]").forEach(b => (b.onclick = () => { saringPeran = b.dataset.saring; buka(); }));
        isi.querySelectorAll("[data-profil],[data-lihat-p]").forEach(b => (b.onclick = () => bukaProfil(r.find(y => y.id === (b.dataset.profil || b.dataset.lihatP)))));
        isi.querySelectorAll("[data-email]").forEach(b => (b.onclick = async () => { b.disabled = true; await kirimEmail(r.find(y => y.id === b.dataset.email), ""); b.disabled = false; }));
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
    async akun() { setTimeout(() => bukaProfil(saya), 50); return H.ringkasan(); }
  };
  async function kirimEmail(x, awal) {
    try {
      const h = await data.kirimVerifikasi(x.id);
      sapa(`${awal} ${h && h.contoh ? "Di mode contoh tidak ada email yang dikirim." : `Email pemberitahuan terkirim ke ${x.email}.`}`.trim());
    } catch (e) { sapa(`${awal} Email pemberitahuan belum terkirim: ${WA.pesanGalat(e)}`.trim(), true); }
  }
  const ytId = u => (String(u || "").match(/(?:youtu\.be\/|v=|shorts\/|embed\/|live\/)([\w-]{11})/) || [])[1];
  // Tampilkan PDF per halaman (pdf.js) di dalam dashboard
  // Sampul PDF (halaman pertama) untuk kartu Learning Hub; disimpan sementara per sesi
  const muatPdfjs = async () => {
    const pdfjs = await import(new URL("vendor/pdf.min.mjs", location.href).href);
    pdfjs.GlobalWorkerOptions.workerSrc = new URL("vendor/pdf.worker.min.mjs", location.href).href;
    return pdfjs;
  };
  async function sampulPdf(el) {
    const url = el.dataset.sampulPdf, kunci = "wa-sampul-" + el.dataset.id + "-" + url.length + "-" + url.slice(-32);
    let src = null; try { src = sessionStorage.getItem(kunci); } catch (e) {}
    try {
      if (!src) {
        const pdfjs = await muatPdfjs(), dok = await pdfjs.getDocument({ url, disableAutoFetch: true, disableStream: true }).promise;
        const hal = await dok.getPage(1), v1 = hal.getViewport({ scale: 1 }), v = hal.getViewport({ scale: 420 / v1.width });
        const c = document.createElement("canvas"); c.width = v.width; c.height = v.height;
        await hal.render({ canvasContext: c.getContext("2d"), viewport: v }).promise;
        src = c.toDataURL("image/webp", 0.82); dok.destroy();
        try { sessionStorage.setItem(kunci, src); } catch (e) {}
      }
      const wadah = el.parentElement; if (!wadah) return;
      wadah.classList.add("ada-sampul-pdf"); wadah.style.setProperty("--sampul", `url("${src}")`);
      el.outerHTML = `<img class="sampul-pdf" src="${src}" alt="">`;
    } catch (e) { console.warn("Sampul PDF gagal dimuat", e); }
  }
  function pasangSampulPdf() {
    const el = [...isi.querySelectorAll("[data-sampul-pdf]")]; if (!el.length) return;
    if (!("IntersectionObserver" in window)) return el.forEach(sampulPdf);
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); sampulPdf(e.target); } }), { rootMargin: "200px" });
    el.forEach(x => io.observe(x));
  }
  async function tampilPdf(wadah, alamat) {
    try {
      const pdfjs = await muatPdfjs();
      const dok = await pdfjs.getDocument({ url: alamat }).promise;
      wadah.innerHTML = "";
      for (let n = 1; n <= dok.numPages; n++) {
        const hal = await dok.getPage(n), v1 = hal.getViewport({ scale: 1 }), skala = (wadah.clientWidth / v1.width) * Math.min(2, devicePixelRatio || 1), v = hal.getViewport({ scale: skala });
        const c = document.createElement("canvas"); c.width = v.width; c.height = v.height; c.setAttribute("aria-label", "Halaman " + n);
        wadah.append(c); await hal.render({ canvasContext: c.getContext("2d"), viewport: v }).promise;
      }
    } catch (e) { console.warn(e); wadah.innerHTML = '<p class="samar">PDF tidak bisa ditampilkan di sini. Pakai tombol Buka PDF.</p>'; }
  }
  // Bekal untuk modul data proyek (js/proyek-modul.js)
  function konteks() { return { data, saya, admin, pengurus, esc, tgl, sapa, coba, tanya, borang, kecilkan, buka, klik, hariIni, unduhCsv, daftarPengurus, bar, isi }; }
  function tombolBaris(x) { return `<td><span class="aksi-baris"><button class="tombol polos kecil" data-ubah data-id="${x.id}">Ubah</button><button class="tombol bahaya kecil" data-buang data-id="${x.id}">Hapus</button></span></td>`; }
  function buang(tabel, r, k) { klik("[data-buang]", async i => { const x = r.find(y => y.id === i); if (await tanya("Hapus data ini?", `"${x[k]}" akan dihapus permanen.`, "Hapus")) if ((await coba(() => data.hapus(tabel, i))) !== false) { sapa("Dihapus"); buka(); } }); }

  let giliran = 0, terakhir = "", saringPeran = "", saringSurat = "", urutSurat = "masuk-turun", urutDesain = "tenggat-naik";
  const saringDesain = { status: "", divisi: "", jenis: "" };
  async function buka() {
    const no = ++giliran, jalur = location.hash.slice(1) || "ringkasan", [k, id] = jalur.split("/"), ada = MENU.some(m => m[0] === k) || k === "akun" ? k : "ringkasan";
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
  setTimeout(rayakanLencana, 1200);
})();
