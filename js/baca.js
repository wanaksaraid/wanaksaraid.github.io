(async function () {
  const WA = window.WA, { esc } = WA, T = WA.t, el = document.getElementById("tulisan"), lain = document.getElementById("lainnya");
  const slug = new URLSearchParams(location.search).get("t") || "";
  let t;
  try { t = slug && await WA.data.satu("tulisan", { slug }); } catch (e) { el.innerHTML = `<div class="baca-kepala">${WA.gagal(e)}</div>`; return; }
  if (!t) { document.title = T("baca.hilang"); el.innerHTML = `<div class="baca-kepala"><h1>${T("baca.hilang")}</h1><p class="ringkas">${T("baca.hilang_teks")}</p><p style="margin-top:28px"><a class="tombol" href="artikel">${T("baca.semua")}</a></p></div>`; return; }
  const judul = WA.tx(t, "judul"), ringkasan = WA.tx(t, "ringkasan"), enIsi = WA.bahasa === "en" && String(t.isi_en || "").trim(), isi = enIsi ? t.isi_en : t.isi || "";
  document.title = judul + " | Wana Aksara Indonesia";
  document.querySelector('meta[name="description"]').content = ringkasan;
  const kajian = t.jenis === "kajian", pdf = WA.url(t.berkas) && /\.pdf($|\?)|^data:application\/pdf/i.test(t.berkas) ? WA.url(t.berkas) : "";
  const kata = isi.trim() ? isi.split(/\s+/).length : 0, menit = Math.max(1, Math.round(kata / 200));
  el.innerHTML = `<header class="baca-kepala">${t.topik ? `<span class="label">${esc(t.topik)}</span>` : ""}
    <h1 data-kata>${esc(judul)}</h1><p class="ringkas">${esc(ringkasan)}</p>
    <div class="info"><b>${esc(t.penulis)}</b><span>${WA.tgl(t.tanggal)}</span>${kata ? `<span>${T("baca.menit", { n: menit })}</span>` : ""}${pdf ? "<span>PDF</span>" : ""}${t.status !== "terbit" ? `<span class="label merah">${{ draf: "Draf", diajukan: "Diajukan", ditolak: "Ditolak" }[t.status] || "Belum terbit"}, ${T("baca.belum_terbit")}</span>` : ""}</div></header>
    ${WA.url(t.sampul) && !(pdf && !kata) ? `<div class="bingkai baca-sampul"><img src="${WA.url(t.sampul)}" alt=""></div>` : ""}
    ${pdf ? `<section class="pdf-baca" aria-label="${T("baca.pdf_label")}"><div class="pdf-alat"><span id="pdf-info">${T("baca.memuat")}</span><span class="aksi"><a class="tombol polos kecil" href="${pdf}" target="_blank" rel="noopener">${T("baca.tab")}</a><a class="tombol kecil" href="${pdf}" download>${T("baca.unduh")}</a></span></div><div class="pdf-halaman" id="pdf-halaman"></div></section>` : ""}
    ${WA.bahasa === "en" && !enIsi && kata ? `<p class="hanya-id">${T("baca.hanya_id")}</p>` : ""}<div class="prosa"${WA.bahasa === "en" && !enIsi ? ' lang="id"' : ""}>${WA.markdown(isi)}</div>
    <footer class="baca-kaki">
    ${t.sumber ? `<p class="samar"><b>${T("baca.sumber")}</b> ${esc(t.sumber)}</p>` : ""}<button class="tombol" type="button" id="bagikan">${T("baca.bagikan")}</button></footer>`;
  el.querySelectorAll(".prosa a[href^=http]").forEach(a => { a.target = "_blank"; a.rel = "noopener"; });
  WA.judul(el);
  // Lencana tingkat penulis di samping nama
  if (WA.Lencana && t.pembuat && t.status === "terbit") WA.data.daftar("tulisan", { saring: { pembuat: t.pembuat, status: "terbit" } }).then(r => {
    const tk = WA.Lencana.tingkatDari(r.length), b = el.querySelector(".info > b"); if (!tk || !b) return;
    b.insertAdjacentHTML("afterend", `<span class="lencana-penulis" title="${esc(T("lencana.judul", { n: r.length }))}">${WA.Lencana.medali(tk, true, 22)}${esc(T("lencana.tingkat", { t: tk.nama }))}</span>`);
  }).catch(() => {});
  if (!kata) el.querySelector(".prosa").remove();
  if (pdf) tampilPdf(pdf);
  const b = document.getElementById("bagikan");
  b.addEventListener("click", async () => {
    if (navigator.share) { try { await navigator.share({ title: judul, url: location.href }); } catch (e) {} return; }
    try { await navigator.clipboard.writeText(location.href); b.textContent = T("baca.disalin"); } catch (e) { prompt(T("baca.salin"), location.href); }
    setTimeout(() => (b.textContent = T("baca.bagikan")), 2200);
  });
  const bar = document.querySelector(".kemajuan"), prosa = el.querySelector(".prosa") || el.querySelector(".pdf-baca") || el;
  const maju = () => { const r = prosa.getBoundingClientRect(); bar.style.transform = `scaleX(${Math.min(1, Math.max(0, (innerHeight * 0.6 - r.top) / r.height))})`; };
  addEventListener("scroll", maju, { passive: true }); maju();
  try {
    const r = (await WA.data.daftar("tulisan", { saring: { jenis: t.jenis, status: "terbit" }, urut: "tanggal", turun: true, batas: 4 })).filter(x => x.slug !== t.slug).slice(0, 3);
    if (r.length) { lain.hidden = false; lain.querySelector("h2").textContent = kajian ? T("baca.kajian_lain") : T("baca.juga"); lain.querySelector(".artikel-grid").innerHTML = r.map(x => WA.kartuArtikel(x)).join(""); WA.judul(lain); WA.kartu(lain); }
  } catch (e) {}

  // Menampilkan setiap halaman PDF sebagai gambar, supaya bisa dibaca juga di HP
  async function tampilPdf(alamat) {
    const info = document.getElementById("pdf-info"), wadah = document.getElementById("pdf-halaman");
    try {
      const pdfjs = await import("../vendor/pdf.min.mjs");
      pdfjs.GlobalWorkerOptions.workerSrc = new URL("../vendor/pdf.worker.min.mjs", import.meta.url).href;
      const dok = await pdfjs.getDocument({ url: alamat }).promise;
      info.textContent = T("baca.halaman", { n: dok.numPages });
      const amati = new IntersectionObserver(es => es.forEach(async e => {
        if (!e.isIntersecting || e.target.dataset.siap) return;
        e.target.dataset.siap = "1"; amati.unobserve(e.target);
        const hal = await dok.getPage(+e.target.dataset.n), lebar = e.target.clientWidth, v1 = hal.getViewport({ scale: 1 });
        const skala = (lebar / v1.width) * Math.min(2, devicePixelRatio || 1), v = hal.getViewport({ scale: skala });
        const c = document.createElement("canvas"); c.width = v.width; c.height = v.height; c.setAttribute("aria-label", `Halaman ${e.target.dataset.n}`);
        await hal.render({ canvasContext: c.getContext("2d"), viewport: v }).promise;
        e.target.replaceChildren(c);
      }), { rootMargin: "800px 0px" });
      for (let n = 1; n <= dok.numPages; n++) {
        const v = (await dok.getPage(n)).getViewport({ scale: 1 }), h = document.createElement("div");
        h.className = "pdf-lembar"; h.dataset.n = n; h.style.aspectRatio = `${v.width} / ${v.height}`; wadah.append(h); amati.observe(h);
      }
    } catch (e) {
      console.warn(e);
      info.textContent = T("baca.pdf_gagal");
    }
  }
})();
