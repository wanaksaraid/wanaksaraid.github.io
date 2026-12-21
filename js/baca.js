(async function () {
  const WA = window.WA, { esc } = WA, el = document.getElementById("tulisan"), lain = document.getElementById("lainnya");
  const slug = new URLSearchParams(location.search).get("t") || "";
  let t;
  try { t = slug && await WA.data.satu("tulisan", { slug }); } catch (e) { el.innerHTML = `<div class="baca-kepala">${WA.gagal(e)}</div>`; return; }
  if (!t) { document.title = "Tulisan tidak ditemukan"; el.innerHTML = `<div class="baca-kepala"><h1>Tulisan ini tidak ditemukan</h1><p class="ringkas">Tautannya mungkin berubah, atau tulisannya sudah ditarik.</p><p style="margin-top:28px"><a class="tombol" href="artikel.html">Lihat semua artikel</a></p></div>`; return; }
  document.title = t.judul + " | Wana Aksara Indonesia";
  document.querySelector('meta[name="description"]').content = t.ringkasan;
  const menit = Math.max(1, Math.round(t.isi.split(/\s+/).length / 200)), kajian = t.jenis === "kajian";
  el.innerHTML = `<header class="baca-kepala">${t.topik ? `<span class="label">${esc(t.topik)}</span>` : ""}
    <h1 data-kata>${esc(t.judul)}</h1><p class="ringkas">${esc(t.ringkasan)}</p>
    <div class="info"><b>${esc(t.penulis)}</b><span>${WA.tgl(t.tanggal)}</span><span>${menit} menit baca</span>${t.status === "draf" ? '<span class="label merah">Draf, belum terbit</span>' : ""}</div></header>
    ${WA.url(t.sampul) ? `<div class="bingkai baca-sampul"><img src="${WA.url(t.sampul)}" alt=""></div>` : ""}
    <div class="prosa">${WA.markdown(t.isi)}</div>
    <footer class="baca-kaki">${WA.url(t.berkas) ? `<a class="tombol" href="${WA.url(t.berkas)}" target="_blank" rel="noopener">Unduh versi PDF</a>` : ""}
    ${t.sumber ? `<p class="samar"><b>Sumber:</b> ${esc(t.sumber)}</p>` : ""}<button class="tombol" type="button" id="bagikan">Bagikan tulisan</button></footer>`;
  el.querySelectorAll(".prosa a[href^=http]").forEach(a => { a.target = "_blank"; a.rel = "noopener"; });
  WA.judul(el);
  const b = document.getElementById("bagikan");
  b.addEventListener("click", async () => {
    if (navigator.share) { try { await navigator.share({ title: t.judul, url: location.href }); } catch (e) {} return; }
    try { await navigator.clipboard.writeText(location.href); b.textContent = "Tautan disalin"; } catch (e) { prompt("Salin tautan ini:", location.href); }
    setTimeout(() => (b.textContent = "Bagikan tulisan"), 2200);
  });
  const bar = document.querySelector(".kemajuan"), prosa = el.querySelector(".prosa");
  const maju = () => { const r = prosa.getBoundingClientRect(); bar.style.transform = `scaleX(${Math.min(1, Math.max(0, (innerHeight * 0.6 - r.top) / r.height))})`; };
  addEventListener("scroll", maju, { passive: true }); maju();
  try {
    const r = (await WA.data.daftar("tulisan", { saring: { jenis: t.jenis, status: "terbit" }, urut: "tanggal", turun: true, batas: 4 })).filter(x => x.slug !== t.slug).slice(0, 3);
    if (r.length) { lain.hidden = false; lain.querySelector("h2").textContent = kajian ? "Kajian lainnya" : "Baca juga"; lain.querySelector(".artikel-grid").innerHTML = r.map(x => WA.kartuArtikel(x)).join(""); WA.judul(lain); WA.kartu(lain); }
  } catch (e) {}
})();
