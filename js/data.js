/* Lapisan data. Seluruh halaman hanya bicara lewat WA.data dan WA.akun,
   baik saat memakai Supabase maupun mode contoh (localStorage). */
(function () {
  // Alamat lama seperti /artikel.html ditampilkan sebagai /artikel
  if (location.protocol === "https:" && /\.html$/.test(location.pathname))
    history.replaceState(null, "", location.pathname.replace(/(index)?\.html$/, "") + location.search + location.hash);
  const cfg = window.WA_CONFIG || {};
  const WA = (window.WA = window.WA || {});
  WA.cfg = cfg;
  WA.contoh = !(cfg.supabaseUrl && cfg.supabaseKey);
  const PUBLIK = { tulisan: 1, kegiatan: 1, tim: 1, mitra: 1, galeri: 1, instagram: 1 };
  const KOLOM_RINGAN = "id,jenis,slug,judul,ringkasan,judul_en,ringkasan_en,topik,penulis,sampul,berkas,tanggal,status,pembuat,catatan_admin";

  const urutkan = (baris, o) => {
    let r = baris.filter(b => Object.entries(o.saring || {}).every(([k, v]) => b[k] === v));
    if (o.urut) r = r.slice().sort((a, b) => {
      const x = a[o.urut] ?? "", y = b[o.urut] ?? "";
      return (x > y ? 1 : x < y ? -1 : 0) * (o.turun ? -1 : 1);
    });
    return o.batas ? r.slice(0, o.batas) : r;
  };
  const terjemah = e => {
    const m = (e && e.message) || String(e);
    if (e && e.dariFungsi) return m;
    if (/Invalid login/i.test(m)) return "Email/username atau kata sandi tidak cocok.";
    if (/already registered/i.test(m)) return "Email ini sudah punya akun. Coba tab Masuk, atau klik Lupa kata sandi. Kalau dulu pernah mencoba masuk dengan Google memakai email ini, pakai tombol Google. Kalau tetap tidak bisa, minta admin menghapus akun lama itu.";
    if (/not confirmed/i.test(m)) return "Email belum dikonfirmasi. Buka email dari kami dan klik tautan konfirmasinya, lalu masuk lagi.";
    if (/saving new user|username/i.test(m)) return "Username itu sudah dipakai atau tidak valid. Pakai 3 sampai 30 huruf kecil, angka, titik, atau garis bawah.";
    if (/provider is not enabled|Unsupported provider/i.test(m)) return "Masuk dengan Google belum diaktifkan admin di Supabase.";
    if (/password/i.test(m) && /(least|short|weak)/i.test(m)) return "Kata sandi terlalu lemah. Pakai minimal 8 karakter, campur huruf dan angka.";
    if (/Failed to fetch|NetworkError|Load failed/i.test(m)) return "Database tidak bisa dihubungi. Periksa internet, atau buka Supabase untuk memastikan proyek tidak dijeda.";
    if (/row-level security|permission denied/i.test(m)) return "Akunmu tidak punya izin untuk tindakan ini.";
    if (/duplicate key.*slug/i.test(m)) return "Alamat tulisan (slug) sudah dipakai. Ubah judul atau slug-nya.";
    if (/email rate limit/i.test(m)) return "Batas pengiriman email Supabase sudah habis untuk saat ini, jadi email konfirmasi tidak bisa dikirim. Coba lagi sekitar 1 jam lagi. Admin bisa mengatasinya dengan memasang Gmail SMTP di Supabase (lihat PANDUAN.md).";
    if (/rate limit/i.test(m)) return "Terlalu banyak percobaan. Coba lagi beberapa menit lagi.";
    return m;
  };
  WA.pesanGalat = terjemah;

  /* ---------- Mode contoh ---------- */
  function buatContoh() {
    const KUNCI = "wa-contoh-v10", SESI = "wa-contoh-sesi";
    const baru = () => JSON.parse(JSON.stringify({ ...window.WA_AWAL, ...window.WA_CONTOH }));
    let memori = null;
    const baca = () => {
      if (memori) return memori;
      try { memori = JSON.parse(localStorage.getItem(KUNCI)); } catch (e) {}
      return (memori = memori || baru());
    };
    const tulis = () => {
      try { localStorage.setItem(KUNCI, JSON.stringify(memori)); }
      catch (e) { throw new Error("Penyimpanan peramban penuh. Sambungkan database untuk mengunggah gambar lagi."); }
    };
    let sesi = null;
    try { sesi = localStorage.getItem(SESI); } catch (e) {}
    const saya = () => baca().profil.find(p => p.id === sesi) || null;
    const namaDari = id => { const p = baca().profil.find(x => x.id === id); return p ? p.nama || "@" + p.username : ""; };
    // Meniru pemicu di database supaya mode contoh berperilaku sama
    const pemicu = (t, x, lama, admin) => {
      if (t === "tugas") {
        if (!lama) Object.assign(x, { status: "belum", tautan: "", dikumpulkan: null });
        if (lama && x.tautan !== lama.tautan) { x.dikumpulkan = x.tautan ? new Date().toISOString() : null; if (x.tautan && x.status === "belum") x.status = "dikerjakan"; }
        if (x.petugas_id) x.petugas = namaDari(x.petugas_id);
      }
      if (t === "surat" && !admin && !lama) Object.assign(x, { nomor: "", status: "diajukan", tanggal_isi: new Date().toISOString().slice(0, 10) });
      if (t === "surat" && !lama) x.pengaju = namaDari(x.pembuat);
      if (t === "desain" && !admin && !lama) Object.assign(x, { pic_id: null, status: "To Do", unggah: "Queue" });
      if (t === "desain") x.pic = x.pic_id ? namaDari(x.pic_id) : "";
      if (t === "pendaftaran") {
        x.nama = namaDari(x.pembuat);
        if (!admin) { x.status = lama ? lama.status : "menunggu"; x.catatan_admin = lama ? lama.catatan_admin : ""; }
        else if (!lama || x.status !== lama.status) x.diputus = x.status && x.status !== "menunggu" ? new Date().toISOString() : null;
      }
      if (t === "keu_pencairan" && !admin) x.status = lama ? lama.status : "diajukan";
    };
    return {
      data: {
        async daftar(t, o = {}) { return urutkan(baca()[t] || [], o); },
        async satu(t, saring) { return (baca()[t] || []).find(b => Object.entries(saring).every(([k, v]) => b[k] === v)) || null; },
        async simpan(t, b) {
          const d = baca(); d[t] = d[t] || [];
          const i = d[t].findIndex(x => x.id === b.id), lama = i >= 0 ? d[t][i] : null, admin = saya()?.peran === "admin";
          if (t === "tulisan" && d[t].some(x => x.slug === b.slug && x.id !== b.id)) throw new Error("duplicate key slug");
          if (t === "pendaftaran" && !lama && d[t].some(x => x.proyek_id === b.proyek_id && x.pembuat === sesi)) throw new Error("Kamu sudah terdaftar di proyek ini.");
          let hasil = lama ? { ...lama, ...b } : { ...b, id: "x" + Date.now() + Math.random().toString(36).slice(2, 6), dibuat: new Date().toISOString(), pembuat: sesi };
          pemicu(t, hasil, lama, admin);
          if (lama) d[t][i] = hasil; else d[t].push(hasil);
          tulis(); return hasil;
        },
        async rpc(nama, arg) {
          const d = baca();
          if (nama === "konfirmasi_email") return null;
          if (nama === "laporan_proyek") return laporanLokal(d, arg.pid);
          if (nama === "grup_proyek") { const s = saya(), g = (d.proyek_grup || []).find(x => x.proyek_id === arg.pid); if (!g) return null; return ["admin", "pengurus"].includes(s?.peran) || (d.pendaftaran || []).some(x => x.proyek_id === arg.pid && x.pembuat === s?.id && x.status === "diterima") ? g.wa : null; }
          if (nama === "proyek_publik") return d.proyek.filter(p => p.publik !== false).map(p => ({ id: p.id, nama: p.nama, deskripsi: p.deskripsi, status: p.status, lokasi: p.lokasi, lat: p.lat, lng: p.lng, sdgs: p.sdgs || [], mulai: p.mulai, tenggat: p.tenggat, warna: p.warna || "", pohon: p.pohon || 0, luas: p.luas ?? null, relawan: d.pendaftaran.filter(x => x.proyek_id === p.id).length }));
          if (nama === "hapus_akun") { d.profil = d.profil.filter(p => p.id !== arg.target); tulis(); return null; }
          if (nama === "daftar_pengurus") return d.profil.filter(p => ["pengurus", "admin"].includes(p.peran)).map(p => ({ id: p.id, nama: p.nama || "@" + p.username, username: p.username, divisi: p.divisi }));
          if (nama === "ringkasan_tugas") return [...new Set(d.tugas.map(x => x.proyek_id))].map(id => { const r = d.tugas.filter(x => x.proyek_id === id); return { proyek_id: id, total: r.length, selesai: r.filter(x => x.status === "selesai").length }; });
          return [];
        },
        async ubahSaring(t, saring, patch) {
          const d = baca(); (d[t] || []).forEach(x => { if (Object.entries(saring).every(([k, v]) => x[k] === v)) Object.assign(x, patch); }); tulis(); return true;
        },
        async hapusSaring(t, saring) { const d = baca(); d[t] = (d[t] || []).filter(x => !Object.entries(saring).every(([k, v]) => x[k] === v)); tulis(); },
        async unggahArsip(berkas) { return await this.unggah(berkas); },
        async tautanArsip(jalur) { return jalur; },
        async hapus(t, id) {
          const d = baca(); d[t] = d[t].filter(x => x.id !== id);
          if (t === "proyek") for (const k of ["tugas", "catatan", "pendaftaran", "proyek_tim", "lap_kegiatan", "lap_tanam", "lap_pantau", "lap_tapak", "lap_dokumen", "keu_rab", "keu_transaksi", "keu_bukti", "keu_pencairan"]) d[k] = (d[k] || []).filter(x => x.proyek_id !== id);
          tulis();
        },
        async kirimPesan(p) { const d = baca(); d.pesan.push({ id: "x" + Date.now(), ...p, dibaca: false, dibuat: new Date().toISOString() }); tulis(); },
        async unggah(blob) { return await new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(blob); }); },
        async unggahSurat(berkas) { return await this.unggah(berkas); },
        async unggahFoto(blob) { return await this.unggah(blob); },
        async kirimVerifikasi() { return { contoh: true }; },
        async tautanSurat(jalur) { return jalur; }
      },
      akun: {
        async saya() { return saya(); },
        // Satu formulir untuk semua: peran akun menentukan isi dashboard
        async masuk(identitas) {
          const k = identitas.trim().toLowerCase(), p = baca().profil.find(x => x.username === k || x.email === k);
          if (!p) throw new Error("Invalid login credentials");
          sesi = p.id; try { localStorage.setItem(SESI, sesi); } catch (e) {}
        },
        async daftar(isi) {
          const d = baca(), { sandi, ...p } = isi;
          if (d.profil.some(x => x.username === p.username)) throw new Error("username");
          if (d.profil.some(x => x.email === p.email.toLowerCase())) throw new Error("User already registered");
          d.profil.push({ ...p, id: "u-" + Date.now(), email: p.email.toLowerCase(), peran: "menunggu", divisi: null, email_terkonfirmasi: true, dibuat: new Date().toISOString() }); tulis();
          return false;
        },
        async unggahFotoDaftar(blob) { return await new Promise(ok => { const r = new FileReader(); r.onload = () => ok(r.result); r.readAsDataURL(blob); }); },
        async gantiEmail() { throw new Error("Email hanya bisa diganti setelah database tersambung."); },
        async google() { throw new Error("Masuk dengan Google aktif setelah database tersambung."); },
        async lupa() { throw new Error("Atur ulang kata sandi aktif setelah database tersambung."); },
        async usernameTersedia(u) { return /^[a-z0-9_.]{3,30}$/.test(u) && !baca().profil.some(p => p.username === u); },
        async metode() { return ["email"]; },
        saatPemulihan() {},
        async keluar() { sesi = null; try { localStorage.removeItem(SESI); } catch (e) {} },
        async gantiSandi() { throw new Error("Kata sandi hanya bisa diubah setelah database tersambung."); },
        ulangi() { memori = baru(); tulis(); }
      }
    };
  }

  /* ---------- Supabase ---------- */
  function buatSupabase() {
    const sb = window.supabaseBuat(cfg.supabaseUrl, cfg.supabaseKey, { auth: { flowType: "pkce" } });
    const halaman = n => new URL(n, location.href).href.split("#")[0].split("?")[0];
    const jalan = async q => { const { data, error } = await q; if (error) throw error; return data; };
    let cadangan = null;
    const ambilCadangan = async t => {
      if (!cadangan) cadangan = fetch("cadangan/data.json").then(r => (r.ok ? r.json() : Promise.reject())).catch(() => window.WA_AWAL);
      return (await cadangan)[t] || [];
    };
    const batasWaktu = p => Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error("Failed to fetch")), 9000))]);
    // Halaman publik tetap tampil dari cadangan bila database sedang tidak bisa dihubungi.
    const tahan = async (t, ambil, cadang) => {
      if (!PUBLIK[t] || WA.diDasbor) return ambil();
      try { return await batasWaktu(ambil()); } catch (e) { console.warn("Memakai cadangan:", e.message); return cadang(await ambilCadangan(t)); }
    };
    return {
      data: {
        daftar(t, o = {}) {
          return tahan(t, () => {
            let q = sb.from(t).select(t === "tulisan" ? KOLOM_RINGAN : "*");
            for (const [k, v] of Object.entries(o.saring || {})) q = q.eq(k, v);
            if (o.urut) q = q.order(o.urut, { ascending: !o.turun, nullsFirst: false });
            if (o.batas) q = q.limit(o.batas);
            return jalan(q);
          }, r => urutkan(r, o));
        },
        satu(t, saring) {
          return tahan(t, () => {
            let q = sb.from(t).select("*");
            for (const [k, v] of Object.entries(saring)) q = q.eq(k, v);
            return jalan(q.limit(1).maybeSingle());
          }, r => r.find(b => Object.entries(saring).every(([k, v]) => b[k] === v)) || null);
        },
        async simpan(t, b) {
          const { id, ...isi } = b;
          const r = await jalan(id ? sb.from(t).update(isi).eq("id", id).select() : sb.from(t).insert(isi).select());
          if (!r || !r.length) throw new Error("permission denied");
          return r[0];
        },
        async ubahSaring(t, saring, patch) {
          const r = await jalan(sb.from(t).update(patch).match(saring).select());
          if (!r || !r.length) throw new Error("permission denied"); return r[0];
        },
        async hapusSaring(t, saring) {
          const r = await jalan(sb.from(t).delete().match(saring).select());
          if (!r || !r.length) throw new Error("permission denied");
        },
        // Arsip proyek (nota, bukti, scan daftar hadir): tempat privat, dibuka dengan tautan sementara
        async unggahArsip(berkas, proyekId, folder) {
          const eks = (String(berkas.name || "").split(".").pop() || { "image/webp": "webp", "image/jpeg": "jpg", "application/pdf": "pdf" }[berkas.type] || "bin").toLowerCase().replace(/[^a-z0-9]/g, "") || "bin";
          const jalur = `proyek/${proyekId}/${folder}/${Date.now()}-${WA.slug(String(berkas.name || "berkas").replace(/\.[^.]+$/, "")).slice(0, 40) || "berkas"}.${eks}`;
          await jalan(sb.storage.from("arsip").upload(jalur, berkas, { contentType: berkas.type || "application/octet-stream" }));
          return jalur;
        },
        async tautanArsip(jalur) { return (await jalan(sb.storage.from("arsip").createSignedUrl(jalur, 300))).signedUrl; },
        async hapus(t, id) {
          const r = await jalan(sb.from(t).delete().eq("id", id).select("id"));
          if (!r.length) throw new Error("permission denied");
        },
        async kirimPesan(p) { await jalan(sb.from("pesan").insert(p)); },
        async rpc(nama, arg) { return (await jalan(sb.rpc(nama, arg || {}))) || []; },
        // Surat jadi disimpan di tempat privat; unduhannya memakai tautan sementara (5 menit)
        async unggahSurat(berkas, id) {
          const eks = (berkas.name.split(".").pop() || "pdf").toLowerCase().replace(/[^a-z0-9]/g, "");
          const jalur = `${id}/${Date.now()}-${WA.slug(berkas.name.replace(/\.[^.]+$/, "")) || "surat"}.${eks}`;
          await jalan(sb.storage.from("surat").upload(jalur, berkas, { contentType: berkas.type || "application/pdf" }));
          return jalur;
        },
        async unggahFoto(blob) {
          const { data: u } = await sb.auth.getUser();
          const jalur = `profil/${u.user.id}/${Date.now()}.${blob.type === "image/webp" ? "webp" : "jpg"}`;
          await jalan(sb.storage.from("foto").upload(jalur, blob, { contentType: blob.type, cacheControl: "31536000" }));
          return sb.storage.from("foto").getPublicUrl(jalur).data.publicUrl;
        },
        // Email "akun sudah diverifikasi", dikirim lewat Edge Function kirim-verifikasi
        async kirimVerifikasi(id) {
          const { data, error } = await sb.functions.invoke("kirim-verifikasi", { body: { id } });
          if (error) {
            const st = error.context && error.context.status;
            let m = "";
            try { m = (await error.context.json()).pesan || ""; } catch (e) {}
            if (!m && st === 404) m = "Fungsi kirim-verifikasi belum ada di Supabase. Pasang dulu lewat Edge Functions (PANDUAN.md bagian 6), pastikan namanya persis kirim-verifikasi.";
            if (!m && st === 401) m = "Supabase menolak pemanggilan fungsi (401). Buka Edge Functions > kirim-verifikasi > Details, matikan Verify JWT, lalu simpan.";
            if (!m && /Failed to send a request/i.test(error.message)) m = "Fungsi kirim-verifikasi tidak bisa dihubungi. Biasanya karena belum di-deploy atau namanya berbeda. Lihat PANDUAN.md bagian 6.";
            if (!m) m = `Fungsi kirim-verifikasi gagal${st ? " (kode " + st + ")" : ""}. Buka Edge Functions > kirim-verifikasi > Logs untuk melihat sebabnya.`;
            const g = new Error(m); g.dariFungsi = true; throw g;
          }
          return data;
        },
        async tautanSurat(jalur, nama) { return (await jalan(sb.storage.from("surat").createSignedUrl(jalur, 300, { download: nama || true }))).signedUrl; },
        async unggah(blob, nama) {
          const eks = { "image/webp": "webp", "image/jpeg": "jpg", "image/png": "png", "application/pdf": "pdf" }[blob.type] || "bin";
          const dasar = (nama || "berkas").toLowerCase().replace(/\.[^.]+$/, "").replace(/[^a-z0-9]+/g, "-").slice(0, 40);
          const jalur = `${new Date().getFullYear()}/${Date.now()}-${dasar}.${eks}`;
          await jalan(sb.storage.from("media").upload(jalur, blob, { contentType: blob.type, cacheControl: "31536000" }));
          return sb.storage.from("media").getPublicUrl(jalur).data.publicUrl;
        }
      },
      akun: {
        async saya() {
          const { data } = await sb.auth.getSession();
          if (!data.session) return null;
          return await jalan(sb.from("profil").select("*").eq("id", data.session.user.id).maybeSingle());
        },
        // Masuk dengan email atau username. Username dicari dulu email pemiliknya.
        async masuk(identitas, sandi) {
          let email = identitas.trim();
          if (!email.includes("@")) {
            email = await jalan(sb.rpc("email_untuk_masuk", { nama_pengguna: email }));
            if (!email) { const g = new Error(`Username "${identitas.trim()}" tidak ditemukan. Periksa ejaannya (username memakai huruf kecil), atau masuk memakai email.`); g.dariFungsi = true; throw g; }
          }
          const { error } = await sb.auth.signInWithPassword({ email, password: sandi });
          if (!error) return;
          if (/Invalid login/i.test(error.message)) {
            let h = ""; try { h = await jalan(sb.rpc("cek_masuk", { nama_pengguna: identitas })); } catch (e) {}
            const PESAN = {
              tidak_ada: "Username atau email itu tidak ditemukan. Periksa ejaannya (username memakai huruf kecil), atau daftar dulu.",
              tanpa_sandi: "Akun ini dibuat lewat Google dan belum punya kata sandi. Klik Lanjutkan dengan Google. Kalau ingin bisa masuk pakai username, buat kata sandi di dashboard: klik kotak namamu di kiri bawah, lalu Ganti kata sandi.",
              belum_konfirmasi: "Email akun ini belum dikonfirmasi. Buka email konfirmasi dari kami dan klik tautannya. Kalau emailnya tidak datang, minta admin mengonfirmasi akunmu.",
              ada: "Kata sandi salah. Perhatikan huruf besar dan kecil, pakai ikon mata untuk mengecek ketikanmu, atau klik Lupa kata sandi."
            };
            if (PESAN[h]) { const g = new Error(PESAN[h]); g.dariFungsi = true; throw g; }
          }
          throw error;
        },
        // Data diri ikut dikirim saat daftar, lalu database menyalinnya ke profil
        async daftar(isi) {
          const { email, sandi, ...meta } = isi;
          if (!(await jalan(sb.rpc("username_tersedia", { nama_pengguna: meta.username })))) throw new Error("username");
          const d = await jalan(sb.auth.signUp({ email, password: sandi, options: { data: meta, emailRedirectTo: halaman("masuk") } }));
          if (d.user && d.user.identities && !d.user.identities.length) throw new Error("User already registered");
          return !!d.session;
        },
        async unggahFotoDaftar(blob) {
          const jalur = `daftar/${crypto.randomUUID()}.${blob.type === "image/webp" ? "webp" : "jpg"}`;
          await jalan(sb.storage.from("foto").upload(jalur, blob, { contentType: blob.type, cacheControl: "31536000" }));
          return sb.storage.from("foto").getPublicUrl(jalur).data.publicUrl;
        },
        async gantiEmail(email) { await jalan(sb.auth.updateUser({ email }, { emailRedirectTo: halaman("dashboard") })); },
        async google() { await jalan(sb.auth.signInWithOAuth({ provider: "google", options: { redirectTo: halaman("masuk") } })); },
        async lupa(email) { await jalan(sb.auth.resetPasswordForEmail(email.trim(), { redirectTo: halaman("masuk") })); },
        async usernameTersedia(u) { return await jalan(sb.rpc("username_tersedia", { nama_pengguna: u })); },
        async metode() { const { data } = await sb.auth.getUser(); return (data.user?.identities || []).map(i => i.provider); },
        saatPemulihan(f) { sb.auth.onAuthStateChange(e => e === "PASSWORD_RECOVERY" && f()); },
        async keluar() { await sb.auth.signOut(); },
        async gantiSandi(sandi) { await jalan(sb.auth.updateUser({ password: sandi })); }
      }
    };
  }
  Object.assign(WA, WA.contoh ? buatContoh() : buatSupabase());

  /* ---------- Alat bantu ---------- */
  WA.esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // Laporan proyek di mode contoh (meniru fungsi laporan_proyek di database)
  function laporanLokal(d, pid) {
    const p = (d.proyek || []).find(x => x.id === pid && x.publik !== false); if (!p) return null;
    const r = t => (d[t] || []).filter(x => x.proyek_id === pid), jml = (a, k) => a.reduce((s, x) => s + (+x[k] || 0), 0);
    const tanam = r("lap_tanam"), keg = r("lap_kegiatan").sort((a, b) => String(b.tanggal).localeCompare(a.tanggal));
    const ditanam = m => jml(tanam.filter(t => t.tanggal <= m.tanggal && (!m.blok || t.blok === m.blok)), "jumlah");
    const pantau = r("lap_pantau").map(m => ({ ...m, ditanam: ditanam(m), persen: ditanam(m) ? Math.round((1000 * m.hidup) / ditanam(m)) / 10 : null })).sort((a, b) => String(a.tanggal).localeCompare(b.tanggal));
    const akhir = Object.values(pantau.reduce((o, m) => ((o[m.blok] = m), o), {})), dt = jml(akhir, "ditanam");
    return {
      proyek: p,
      ringkasan: { ditanam: jml(tanam, "jumlah"), luas_tanam: jml(tanam, "luas"), blok: new Set(tanam.map(t => t.blok).filter(Boolean)).size, hidup: akhir.length ? jml(akhir, "hidup") : null,
        persen_hidup: dt ? Math.round((1000 * jml(akhir, "hidup")) / dt) / 10 : null, kegiatan: keg.length, peserta_l: jml(keg, "peserta_l"), peserta_p: jml(keg, "peserta_p") },
      kegiatan: keg.map(({ daftar_hadir, berkas_hadir, pembuat, ...x }) => x), tanam, pantau,
      tapak: r("lap_tapak").sort((a, b) => String(b.tanggal).localeCompare(a.tanggal)), dokumen: r("lap_dokumen").sort((a, b) => String(b.tanggal).localeCompare(a.tanggal))
    };
  }
  // Ikon resmi SDGs (aset/sdg/sdg-01.webp ... sdg-17.webp)
  WA.sdgIkon = n => `aset/sdg/sdg-${String(n).padStart(2, "0")}.webp`;
  WA.url = u => { u = String(u || "").trim(); return /^(https?:\/\/|aset\/|data:image\/(webp|png|jpeg);|data:application\/pdf;)/i.test(u) ? WA.esc(u) : ""; };
  WA.tgl = (t, pendek) => {
    if (!t) return "";
    const d = new Date(String(t).length === 10 ? t + "T00:00:00" : t);
    return isNaN(d) ? "" : d.toLocaleDateString(WA.lokal || "id-ID", { day: "numeric", month: pendek ? "short" : "long", year: "numeric" });
  };
  WA.markdown = t => window.DOMPurify.sanitize(window.marked.parse(String(t || ""), { gfm: true, breaks: false }), { FORBID_TAGS: ["style", "form", "input", "button"], FORBID_ATTR: ["style"] });
  WA.slug = s => String(s).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80);
})();

/* Tombol mata untuk melihat atau menyembunyikan kata sandi, di semua isian kata sandi */
(function () {
  const MATA = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
  const TUTUP = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.6 5.1A10.4 10.4 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-2.6 3.5M6.6 6.6C3.7 8.5 2 12 2 12s3.6 7 10 7a9.6 9.6 0 0 0 5.4-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/><path d="M3 3l18 18"/></svg>';
  const pasang = i => {
    if (i.dataset.mata) return; i.dataset.mata = "1";
    const w = document.createElement("span"); w.className = "isian-sandi";
    i.parentNode.insertBefore(w, i); w.append(i);
    const b = document.createElement("button"); b.type = "button"; b.className = "mata";
    const set = lihat => { i.type = lihat ? "text" : "password"; b.innerHTML = lihat ? TUTUP : MATA; b.setAttribute("aria-label", lihat ? "Sembunyikan kata sandi" : "Lihat kata sandi"); b.setAttribute("aria-pressed", lihat); };
    b.onclick = () => { const pos = i.selectionStart; set(i.type === "password"); i.focus(); try { i.setSelectionRange(pos, pos); } catch (e) {} };
    set(false); w.append(b);
  };
  const cari = akar => akar.querySelectorAll && akar.querySelectorAll('input[type="password"]:not([data-mata])').forEach(pasang);
  const mulai = () => { cari(document); new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(cari))).observe(document.body, { childList: true, subtree: true }); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mulai); else mulai();
})();
