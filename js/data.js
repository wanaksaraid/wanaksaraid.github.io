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
  const PUBLIK = { tulisan: 1, kegiatan: 1, tim: 1 };
  const KOLOM_RINGAN = "id,jenis,slug,judul,ringkasan,topik,penulis,sampul,tanggal,status,pembuat";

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
    if (/Invalid login/i.test(m)) return "Email/username atau kata sandi tidak cocok.";
    if (/already registered/i.test(m)) return "Email ini sudah terdaftar. Silakan masuk.";
    if (/not confirmed/i.test(m)) return "Email belum dikonfirmasi. Buka email dari kami dan klik tautan konfirmasinya, lalu masuk lagi.";
    if (/saving new user|username/i.test(m)) return "Username itu sudah dipakai atau tidak valid. Pakai 3 sampai 30 huruf kecil, angka, titik, atau garis bawah.";
    if (/provider is not enabled|Unsupported provider/i.test(m)) return "Masuk dengan Google belum diaktifkan admin di Supabase.";
    if (/password/i.test(m) && /(least|short|weak)/i.test(m)) return "Kata sandi terlalu lemah. Pakai minimal 8 karakter, campur huruf dan angka.";
    if (/Failed to fetch|NetworkError|Load failed/i.test(m)) return "Database tidak bisa dihubungi. Periksa internet, atau buka Supabase untuk memastikan proyek tidak dijeda.";
    if (/row-level security|permission denied/i.test(m)) return "Akunmu tidak punya izin untuk tindakan ini.";
    if (/duplicate key.*slug/i.test(m)) return "Alamat tulisan (slug) sudah dipakai. Ubah judul atau slug-nya.";
    if (/rate limit/i.test(m)) return "Terlalu banyak percobaan. Coba lagi beberapa menit lagi.";
    return m;
  };
  WA.pesanGalat = terjemah;

  /* ---------- Mode contoh ---------- */
  function buatContoh() {
    const KUNCI = "wa-contoh-v3", SESI = "wa-contoh-sesi";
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
    return {
      data: {
        async daftar(t, o = {}) { return urutkan(baca()[t] || [], o); },
        async satu(t, saring) { return (baca()[t] || []).find(b => Object.entries(saring).every(([k, v]) => b[k] === v)) || null; },
        async simpan(t, b) {
          const d = baca(), i = d[t].findIndex(x => x.id === b.id);
          if (t === "tulisan" && d[t].some(x => x.slug === b.slug && x.id !== b.id)) throw new Error("duplicate key slug");
          let hasil;
          if (b.id && i >= 0) hasil = d[t][i] = { ...d[t][i], ...b };
          else { hasil = { ...b, id: "x" + Date.now() + Math.random().toString(36).slice(2, 6), dibuat: new Date().toISOString(), pembuat: sesi }; d[t].push(hasil); }
          tulis(); return hasil;
        },
        async hapus(t, id) {
          const d = baca(); d[t] = d[t].filter(x => x.id !== id);
          if (t === "proyek") { d.tugas = d.tugas.filter(x => x.proyek_id !== id); d.catatan = d.catatan.filter(x => x.proyek_id !== id); }
          tulis();
        },
        async kirimPesan(p) { const d = baca(); d.pesan.push({ id: "x" + Date.now(), ...p, dibaca: false, dibuat: new Date().toISOString() }); tulis(); },
        async unggah(blob) { return await new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(blob); }); }
      },
      akun: {
        async saya() { return saya(); },
        // Satu formulir untuk semua: peran akun menentukan isi dashboard
        async masuk(identitas) {
          const k = identitas.trim().toLowerCase(), p = baca().profil.find(x => x.username === k || x.email === k);
          if (!p) throw new Error("Invalid login credentials");
          sesi = p.id; try { localStorage.setItem(SESI, sesi); } catch (e) {}
        },
        async daftar(email, username) {
          const d = baca();
          if (d.profil.some(x => x.username === username)) throw new Error("username");
          if (d.profil.some(x => x.email === email.toLowerCase())) throw new Error("User already registered");
          const p = { id: "u-" + Date.now(), nama: "", username, email: email.toLowerCase(), peran: "menunggu", divisi: null, dibuat: new Date().toISOString() };
          d.profil.push(p); tulis(); sesi = p.id; try { localStorage.setItem(SESI, sesi); } catch (e) {}
          return true;
        },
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
        async hapus(t, id) {
          const r = await jalan(sb.from(t).delete().eq("id", id).select("id"));
          if (!r.length) throw new Error("permission denied");
        },
        async kirimPesan(p) { await jalan(sb.from("pesan").insert(p)); },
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
            if (!email) throw new Error("Invalid login credentials");
          }
          await jalan(sb.auth.signInWithPassword({ email, password: sandi }));
        },
        async daftar(email, username, sandi) {
          if (!(await jalan(sb.rpc("username_tersedia", { nama_pengguna: username })))) throw new Error("username");
          const d = await jalan(sb.auth.signUp({ email, password: sandi, options: { data: { username }, emailRedirectTo: halaman("masuk") } }));
          if (d.user && d.user.identities && !d.user.identities.length) throw new Error("User already registered");
          return !!d.session;
        },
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
  WA.url = u => { u = String(u || "").trim(); return /^(https?:\/\/|aset\/|data:image\/(webp|png|jpeg);)/i.test(u) ? WA.esc(u) : ""; };
  WA.tgl = (t, pendek) => {
    if (!t) return "";
    const d = new Date(String(t).length === 10 ? t + "T00:00:00" : t);
    return isNaN(d) ? "" : d.toLocaleDateString("id-ID", { day: "numeric", month: pendek ? "short" : "long", year: "numeric" });
  };
  WA.markdown = t => window.DOMPurify.sanitize(window.marked.parse(String(t || ""), { gfm: true, breaks: false }), { FORBID_TAGS: ["style", "form", "input", "button"], FORBID_ATTR: ["style"] });
  WA.slug = s => String(s).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80);
})();
