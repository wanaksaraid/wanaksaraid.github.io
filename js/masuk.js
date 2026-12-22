(async function () {
  const WA = window.WA, $ = s => document.querySelector(s), kabar = $("#kabar");
  $(".merek").insertAdjacentHTML("afterbegin", `<img src="aset/logo.svg" width="48" height="32" alt="">`);
  const bilang = (t, salah) => { kabar.hidden = false; kabar.className = "kabar" + (salah ? " salah" : ""); kabar.textContent = t; };
  const lanjut = () => (location.href = "dashboard");
  const google = !!WA.cfg.loginGoogle;
  const tampil = nama => {
    ["masuk", "daftar", "sandi"].forEach(n => ($("#form-" + n).hidden = n !== nama));
    $(".tab").hidden = nama === "sandi";
    $("#google").hidden = $(".atau").hidden = nama === "sandi" || !google;
    $("h1").textContent = { masuk: "Masuk ke dashboard", daftar: "Daftar akun baru", sandi: "Atur ulang kata sandi" }[nama];
    document.querySelectorAll(".tab button").forEach(x => x.setAttribute("aria-selected", x.dataset.tab === nama));
    $("#google span").textContent = nama === "daftar" ? "Daftar dengan Google" : "Lanjutkan dengan Google";
  };

  // Kembali dari tautan lupa kata sandi
  let pulih = /type=recovery/.test(location.hash);
  WA.akun.saatPemulihan(() => { pulih = true; tampil("sandi"); });
  const galat = new URLSearchParams(location.search + "&" + location.hash.slice(1)).get("error_description");
  if (galat) bilang(WA.pesanGalat(galat), true);
  try { if (!pulih && (await WA.akun.saya())) return lanjut(); } catch (e) { bilang(WA.pesanGalat(e), true); }
  if (pulih) tampil("sandi");

  if (WA.contoh) {
    $(".contoh").hidden = false;
  }
  document.querySelectorAll(".tab button").forEach(b => b.addEventListener("click", () => { kabar.hidden = true; tampil(b.dataset.tab); }));
  if (!pulih) tampil(location.hash === "#daftar" ? "daftar" : "masuk");

  const kirim = (f, aksi) => f.addEventListener("submit", async e => {
    e.preventDefault(); const b = f.querySelector("button:not([type=button])"); b.disabled = true; kabar.hidden = true;
    try { await aksi(Object.fromEntries(new FormData(f))); } catch (x) { bilang(WA.pesanGalat(x), true); }
    b.disabled = false;
  });
  kirim($("#form-masuk"), async d => { await WA.akun.masuk(d.identitas, d.sandi); lanjut(); });
  // Formulir pendaftaran lengkap
  const fd = $("#form-daftar");
  $("#isian-daftar").innerHTML = WA.isianDiri({}, { email: true, akun: true });
  WA.pasangDiri(fd);
  fd.addEventListener("submit", async e => {
    e.preventDefault(); kabar.hidden = true;
    const salah = [...fd.querySelectorAll("input,select,textarea")].find(x => !x.checkValidity());
    if (salah) { salah.reportValidity(); salah.focus(); return; }
    const b = fd.querySelector(":scope > .tombol"); b.disabled = true; b.textContent = "Mengirim…";
    try {
      const d = WA.ambilDiri(fd, { fotoWajib: true });
      if (!(await WA.akun.usernameTersedia(d.username))) throw new Error("username");
      d.foto = await WA.akun.unggahFotoDaftar(fd._foto);
      await WA.akun.daftar(d);
      const t = $("#terkirim");
      t.innerHTML = `<h2>Pendaftaran terkirim</h2><p>Terima kasih, ${WA.esc(d.panggilan)}. Data pendaftaranmu sudah kami terima dan akan diverifikasi oleh admin Wana Aksara Indonesia.</p>
        <p>Begitu akunmu aktif, kami akan memberi tahu lewat email ke <b>${WA.esc(d.email)}</b>.</p>
        ${WA.contoh ? "" : "<p>Kami juga mengirim email konfirmasi alamat. Buka email itu dan klik tautannya supaya akunmu bisa dipakai masuk.</p>"}
        <p><a class="taut" href="./">Kembali ke beranda</a></p>`;
      t.hidden = false; fd.hidden = true; $(".tab").hidden = $("#google").hidden = $(".atau").hidden = true; $("h1").textContent = "Terima kasih sudah mendaftar";
      t.focus(); window.scrollTo(0, 0);
    } catch (x) { bilang(WA.pesanGalat(x), true); kabar.scrollIntoView({ block: "center" }); }
    b.disabled = false; b.textContent = "Kirim pendaftaran";
  });
  kirim($("#form-sandi"), async d => { await WA.akun.gantiSandi(d.sandi); bilang("Kata sandi baru tersimpan."); setTimeout(lanjut, 900); });
  $("#form-daftar [name=username]").addEventListener("input", e => (e.target.value = e.target.value.toLowerCase().replace(/\s/g, "")));
  $("#google").addEventListener("click", async e => { e.target.disabled = true; try { await WA.akun.google(); } catch (x) { bilang(WA.pesanGalat(x), true); e.target.disabled = false; } });
  $("#lupa").addEventListener("click", async () => {
    const isi = $("#form-masuk [name=identitas]").value.trim();
    if (!isi.includes("@")) { bilang("Tulis alamat email akunmu di kolom pertama, lalu tekan Lupa kata sandi lagi.", true); $("#form-masuk [name=identitas]").focus(); return; }
    try { await WA.akun.lupa(isi); bilang("Kalau email itu terdaftar, tautan untuk membuat kata sandi baru sudah kami kirim."); } catch (x) { bilang(WA.pesanGalat(x), true); }
  });
})();
