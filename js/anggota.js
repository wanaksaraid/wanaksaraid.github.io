/* Formulir data diri anggota dan pemotong foto.
   Dipakai di halaman Daftar (masuk.html) dan di dashboard. */
(function () {
  const WA = window.WA, esc = WA.esc;

  // Daftar perguruan tinggi dari PDDikti, dimuat saat dibutuhkan saja
  let kampus = null;
  WA.muatKampus = () => (kampus = kampus || fetch("aset/data/kampus.json").then(r => (r.ok ? r.json() : [])).catch(() => []));

  // Saran program studi yang umum. Jurusan lain tetap bisa diketik sendiri.
  const JURUSAN = ["Agribisnis", "Agronomi dan Hortikultura", "Agroteknologi", "Akuntansi", "Antropologi", "Arsitektur", "Arsitektur Lanskap", "Biokimia", "Biologi", "Bisnis Digital",
    "Desain Komunikasi Visual", "Ekonomi Pembangunan", "Ekonomi Sumberdaya dan Lingkungan", "Ekonomi Syariah", "Farmasi", "Filsafat", "Fisika", "Geofisika", "Geografi", "Hubungan Internasional",
    "Ilmu Administrasi Negara", "Ilmu Gizi", "Ilmu Hukum", "Ilmu Kelautan", "Ilmu Keluarga dan Konsumen", "Ilmu Komputer", "Ilmu Komunikasi", "Ilmu Pemerintahan", "Ilmu Politik", "Ilmu Tanah",
    "Kedokteran", "Kedokteran Gigi", "Kedokteran Hewan", "Kehutanan", "Keperawatan", "Kesehatan Masyarakat", "Kimia", "Konservasi Sumberdaya Hutan dan Ekowisata", "Manajemen", "Manajemen Hutan",
    "Manajemen Sumberdaya Perairan", "Matematika", "Meteorologi Terapan", "Pendidikan Bahasa Indonesia", "Pendidikan Bahasa Inggris", "Pendidikan Biologi", "Pendidikan Geografi", "Pendidikan Guru Sekolah Dasar",
    "Pendidikan Matematika", "Perencanaan Wilayah dan Kota", "Peternakan", "Proteksi Tanaman", "Psikologi", "Sastra Indonesia", "Sastra Inggris", "Silvikultur", "Sistem Informasi", "Sosiologi",
    "Statistika", "Teknik Elektro", "Teknik Industri", "Teknik Informatika", "Teknik Kimia", "Teknik Lingkungan", "Teknik Mesin", "Teknik Pertanian dan Biosistem", "Teknik Sipil",
    "Teknologi Hasil Hutan", "Teknologi Hasil Perairan", "Teknologi Industri Pertanian", "Teknologi Pangan", "Akuakultur", "Pemanfaatan Sumberdaya Perikanan", "Penyuluhan Pertanian"];

  const WAJIB = ["nama", "panggilan", "tempat_lahir", "tanggal_lahir", "kelamin", "hp", "alamat", "instagram", "linkedin"];
  WA.dataLengkap = p => !!p && WAJIB.every(k => p[k]) && (p.instansi_jenis === "umum" ? !!p.instansi : p.instansi_jenis === "pt" ? !!(p.kampus && p.jurusan) : false);
  WA.namaPanggil = p => (p && (p.panggilan || (p.nama || "").split(" ")[0] || p.username)) || "kawan";
  WA.tautanIG = u => (u ? "https://www.instagram.com/" + encodeURIComponent(u) + "/" : "");
  WA.tautanLI = u => (u ? "https://www.linkedin.com/in/" + encodeURIComponent(u) + "/" : "");

  const lingkar = (foto, nama, kelas = "") => `<span class="lingkar ${kelas}">${WA.url(foto) ? `<img src="${WA.url(foto)}" alt="">` : `<span>${esc(((nama || "?").trim()[0] || "?").toUpperCase())}</span>`}</span>`;
  WA.lingkar = lingkar;

  /* ---------- Isian data diri ---------- */
  WA.isianDiri = (p = {}, o = {}) => {
    const v = k => esc(p[k] ?? ""), wj = o.wajib === false ? "" : " required";
    const pt = p.instansi_jenis !== "umum";
    return `<div class="isian-foto">${lingkar(p.foto, p.nama, "besar")}<div><b>Foto profil</b><small>Wajah terlihat jelas. Kamu bisa mengatur potongannya setelah memilih.</small>
        <button type="button" class="tombol polos kecil" data-pilih-foto>${p.foto ? "Ganti foto" : "Pilih foto"}</button><input type="file" accept="image/*" hidden data-foto></div></div>
      <label>Nama lengkap<input name="nama" maxlength="120" autocomplete="name" value="${v("nama")}"${wj}></label>
      <div class="dua-isian"><label>Nama panggilan<input name="panggilan" maxlength="40" value="${v("panggilan")}"${wj}><small>Dipakai untuk sapaan di dashboard</small></label>
        <label>Jenis kelamin<select name="kelamin"${wj}><option value="">Pilih</option>${["Laki-laki", "Perempuan"].map(x => `<option${p.kelamin === x ? " selected" : ""}>${x}</option>`).join("")}</select></label></div>
      <div class="dua-isian"><label>Tempat lahir<input name="tempat_lahir" maxlength="80" value="${v("tempat_lahir")}"${wj}></label>
        <label>Tanggal lahir<input name="tanggal_lahir" type="date" max="${new Date().toISOString().slice(0, 10)}" value="${v("tanggal_lahir")}"${wj}></label></div>
      <fieldset class="pilih-instansi"><legend>Asal instansi</legend>
        <label><input type="radio" name="instansi_jenis" value="pt"${pt ? " checked" : ""}> Perguruan tinggi</label>
        <label><input type="radio" name="instansi_jenis" value="umum"${pt ? "" : " checked"}> Umum</label></fieldset>
      <div data-bagian="pt"${pt ? "" : " hidden"}>
        <label>Perguruan tinggi<input name="kampus" list="daftar-kampus" maxlength="200" autocomplete="off" placeholder="Ketik untuk mencari, misalnya Institut Pertanian Bogor" value="${v("kampus")}"><small>Daftar dari PDDikti. Kalau kampusmu tidak muncul, ketik saja namanya.</small></label>
        <label>Program studi atau jurusan<input name="jurusan" list="daftar-jurusan" maxlength="200" autocomplete="off" placeholder="Misalnya Kehutanan" value="${v("jurusan")}"></label>
        <datalist id="daftar-kampus"></datalist><datalist id="daftar-jurusan">${JURUSAN.sort().map(j => `<option value="${j}">`).join("")}</datalist></div>
      <div data-bagian="umum"${pt ? " hidden" : ""}><label>Nama instansi atau pekerjaan<input name="instansi" maxlength="200" placeholder="Misalnya komunitas, perusahaan, atau sekolah" value="${v("instansi")}"></label></div>
      <div class="dua-isian"><label>Nomor HP (WhatsApp)<input name="hp" type="tel" inputmode="tel" maxlength="20" placeholder="08xxxxxxxxxx" value="${v("hp")}"${wj}></label>
        ${o.email ? `<label>Email<input name="email" type="email" autocomplete="email" value="${v("email")}" required></label>` : ""}</div>
      <label>Alamat<textarea name="alamat" rows="2" maxlength="500"${wj}>${v("alamat")}</textarea></label>
      <div class="dua-isian"><label>Instagram<span class="awalan"><span>instagram.com/</span><input name="instagram" maxlength="30" autocapitalize="none" spellcheck="false" value="${v("instagram")}"${wj}></span></label>
        <label>LinkedIn<span class="awalan"><span>linkedin.com/in/</span><input name="linkedin" maxlength="100" autocapitalize="none" spellcheck="false" value="${v("linkedin")}"${wj}></span></label></div>
      ${o.akun ? `<div class="dua-isian"><label>Username<input name="username" minlength="3" maxlength="30" pattern="[a-z0-9_.]{3,30}" autocomplete="username" autocapitalize="none" spellcheck="false" value="${v("username")}" required><small>Huruf kecil, angka, titik, atau garis bawah</small></label>
        ${o.tanpaSandi ? "" : `<label>Kata sandi${o.sandiOpsional ? " (boleh dikosongkan)" : ""}<input name="sandi" type="password" minlength="8" autocomplete="new-password"${o.sandiOpsional ? "" : " required"}><small>Minimal 8 karakter${o.sandiOpsional ? ". Isi kalau ingin bisa masuk dengan username." : ""}</small></label>`}</div>` : ""}`;
  };

  WA.pasangDiri = f => {
    f._foto = null;
    const tampil = () => { const j = f.querySelector("[name=instansi_jenis]:checked")?.value; f.querySelector("[data-bagian=pt]").hidden = j !== "pt"; f.querySelector("[data-bagian=umum]").hidden = j !== "umum"; };
    f.querySelectorAll("[name=instansi_jenis]").forEach(r => r.addEventListener("change", tampil));
    const k = f.querySelector("[name=kampus]");
    k.addEventListener("focus", async () => {
      const dl = f.querySelector("#daftar-kampus"); if (dl.childElementCount) return;
      dl.innerHTML = (await WA.muatKampus()).map(n => `<option value="${esc(n)}">`).join("");
    }, { once: true });
    // Tempel tautan profil lengkap: ambil username-nya saja
    const bersih = (nama, pola) => { const i = f.querySelector(`[name=${nama}]`); i.addEventListener("change", () => { const m = i.value.trim().match(pola); i.value = (m ? m[1] : i.value).replace(/^@/, "").replace(/\/+$/, "").trim(); }); };
    bersih("instagram", /instagram\.com\/([^/?#\s]+)/i); bersih("linkedin", /linkedin\.com\/in\/([^/?#\s]+)/i);
    const u = f.querySelector("[name=username]"); if (u) u.addEventListener("input", () => (u.value = u.value.toLowerCase().replace(/\s/g, "")));
    const inp = f.querySelector("[data-foto]");
    f.querySelector("[data-pilih-foto]").onclick = () => inp.click();
    inp.onchange = async () => {
      const x = inp.files[0]; inp.value = ""; if (!x) return;
      try {
        const b = await WA.potongFoto(x, { rasio: 1, lebar: 600, bulat: true }); if (!b) return;
        f._foto = b; f.querySelector(".isian-foto .lingkar").innerHTML = `<img src="${URL.createObjectURL(b)}" alt="">`;
        f.querySelector("[data-pilih-foto]").textContent = "Ganti foto";
      } catch (e) { alert(e.message); }
    };
  };

  // Mengambil dan memeriksa isian. Melempar pesan yang bisa langsung ditampilkan.
  WA.ambilDiri = (f, o = {}) => {
    const d = Object.fromEntries(new FormData(f)), t = k => (d[k] ?? "").toString().trim();
    const h = {
      nama: t("nama"), panggilan: t("panggilan"), tempat_lahir: t("tempat_lahir"), tanggal_lahir: t("tanggal_lahir") || null,
      kelamin: t("kelamin"), instansi_jenis: t("instansi_jenis"), hp: t("hp").replace(/[^0-9+ -]/g, ""), alamat: t("alamat"),
      instagram: t("instagram").replace(/^@/, ""), linkedin: t("linkedin")
    };
    h.instansi = h.instansi_jenis === "umum" ? t("instansi") : ""; h.kampus = h.instansi_jenis === "pt" ? t("kampus") : ""; h.jurusan = h.instansi_jenis === "pt" ? t("jurusan") : "";
    if (o.wajib !== false) {
      if (h.instansi_jenis === "pt" && !(h.kampus && h.jurusan)) throw new Error("Isi perguruan tinggi dan program studimu.");
      if (h.instansi_jenis === "umum" && !h.instansi) throw new Error("Isi nama instansi atau pekerjaanmu.");
      if (o.fotoWajib && !f._foto && !o.adaFoto) throw new Error("Pilih foto profil dulu.");
    }
    if (h.hp && !/^[0-9+ -]{8,20}$/.test(h.hp)) throw new Error("Nomor HP belum benar. Contoh: 081234567890");
    if (h.instagram && !/^[A-Za-z0-9._]{1,30}$/.test(h.instagram)) throw new Error("Username Instagram hanya boleh huruf, angka, titik, dan garis bawah.");
    if (h.linkedin && !/^[A-Za-z0-9_-]{1,100}$/.test(h.linkedin)) throw new Error("Username LinkedIn hanya boleh huruf, angka, tanda minus, dan garis bawah.");
    if ("email" in d) h.email = t("email");
    if ("username" in d) { h.username = t("username").toLowerCase(); if (!/^[a-z0-9_.]{3,30}$/.test(h.username)) throw new Error("Username 3 sampai 30 huruf kecil, angka, titik, atau garis bawah."); }
    if ("sandi" in d) h.sandi = d.sandi;
    return h;
  };

  /* ---------- Pemotong foto ---------- */
  WA.potongFoto = (berkas, { rasio = 1, lebar = 600, bulat = false, longgar = false } = {}) => new Promise(async (selesai, gagal) => {
    if (!/^image\//.test(berkas.type)) return gagal(new Error("Pilih berkas gambar (JPG, PNG, atau WebP)."));
    const alamat = URL.createObjectURL(berkas), img = new Image();
    img.src = alamat;
    try { await img.decode(); } catch (e) { return gagal(new Error("Gambar ini tidak bisa dibaca. Coba simpan ulang sebagai JPG.")); }
    const W = Math.min(360, innerWidth - 72), H = Math.round(W / rasio), base = Math.max(W / img.naturalWidth, H / img.naturalHeight);
    // longgar: gambar boleh diperkecil sampai utuh di dalam bingkai (untuk logo), sisa bingkai transparan
    const zMin = longgar ? Math.min(W / img.naturalWidth, H / img.naturalHeight) / base : 1;
    const d = document.createElement("dialog"); d.className = "pemotong";
    d.innerHTML = `<form method="dialog"><h2>${longgar ? "Atur logo" : "Atur foto"}</h2><p class="samar">${longgar ? "Geser dan perkecil sampai seluruh logo terlihat. Area kotak-kotak akan transparan." : "Geser foto untuk mengatur posisi. Pakai penggeser untuk memperbesar."}</p>
      <div class="panggung${bulat ? " bulat" : ""}${longgar ? " longgar" : ""}" style="width:${W}px;height:${H}px" tabindex="0" aria-label="Area foto. Pakai tombol panah untuk menggeser."><img alt="" draggable="false" src="${alamat}" style="width:${img.naturalWidth}px;height:${img.naturalHeight}px"></div>
      <label class="isian">Perbesar<input type="range" min="${zMin.toFixed(3)}" max="4" step="0.01" value="${longgar ? zMin.toFixed(3) : 1}"></label>
      <div class="kaki-dialog"><button type="button" class="tombol polos" data-batal>Batal</button><button class="tombol" value="ok">${longgar ? "Pakai logo" : "Pakai foto"}</button></div></form>`;
    document.body.append(d);
    const im = d.querySelector("img"), geser = d.querySelector("[type=range]"), pg = d.querySelector(".panggung");
    let z = longgar ? zMin : 1, s = base * z, x = (W - img.naturalWidth * s) / 2, y = (H - img.naturalHeight * s) / 2;
    const batas = (v, ruang) => Math.min(Math.max(0, ruang), Math.max(Math.min(0, ruang), v));
    const pas = () => { s = base * z; x = batas(x, W - img.naturalWidth * s); y = batas(y, H - img.naturalHeight * s); im.style.transform = `translate(${x}px,${y}px) scale(${s})`; };
    const zoom = nz => { const cx = (W / 2 - x) / s, cy = (H / 2 - y) / s; z = Math.min(4, Math.max(zMin, nz)); const ns = base * z; x = W / 2 - cx * ns; y = H / 2 - cy * ns; geser.value = z; pas(); };
    pas();
    geser.oninput = () => zoom(+geser.value);
    let tarik = null;
    pg.onpointerdown = e => { tarik = { px: e.clientX, py: e.clientY, x, y }; pg.setPointerCapture(e.pointerId); };
    pg.onpointermove = e => { if (!tarik) return; x = tarik.x + e.clientX - tarik.px; y = tarik.y + e.clientY - tarik.py; pas(); };
    pg.onpointerup = pg.onpointercancel = () => (tarik = null);
    pg.onwheel = e => { e.preventDefault(); zoom(z * (e.deltaY < 0 ? 1.08 : 1 / 1.08)); };
    pg.onkeydown = e => { const k = { ArrowLeft: [10, 0], ArrowRight: [-10, 0], ArrowUp: [0, 10], ArrowDown: [0, -10] }[e.key]; if (k) { e.preventDefault(); x += k[0]; y += k[1]; pas(); } else if (e.key === "+" || e.key === "=") zoom(z * 1.1); else if (e.key === "-") zoom(z / 1.1); };
    const tutup = h => { URL.revokeObjectURL(alamat); d.remove(); selesai(h); };
    d.querySelector("[data-batal]").onclick = () => d.close("");
    d.addEventListener("close", () => {
      if (d.returnValue !== "ok") return tutup(null);
      const c = document.createElement("canvas"); c.width = lebar; c.height = Math.round(lebar / rasio);
      const k = c.width / W;
      c.getContext("2d").drawImage(img, x * k, y * k, img.naturalWidth * s * k, img.naturalHeight * s * k);
      c.toBlob(b => (b && b.type === "image/webp" ? tutup(b) : c.toBlob(tutup, "image/jpeg", 0.85)), "image/webp", 0.85);
    });
    d.showModal();
  });
})();
