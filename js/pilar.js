/* "Yang kami kerjakan": enam pegangan kerja dibuat interaktif.
   Desktop: daftar di kiri, penjelasan di kanan (pola tab). HP: daftar yang bisa dibuka satu per satu.
   Teks diambil dari <ul class="misi"> yang sudah ada (sudah diterjemahkan oleh bahasa.js). */
(function () {
  const WA = window.WA, T = WA.t;
  const IKON = [
    // buku terbuka
    '<path d="M8 14c8-4 17-4 24 1 7-5 16-5 24-1v34c-8-4-17-4-24 1-7-5-16-5-24-1z"/><path d="M32 15v34"/>',
    // dua tepi dan jembatan di atas jurang
    '<path d="M6 46h14V30M58 46H44V30"/><path d="M14 30c6-10 30-10 36 0"/><path d="M20 30v-4M26 27v-5M32 26v-5M38 27v-5M44 30v-4"/>',
    // dokumen dengan centang
    '<path d="M16 8h22l10 10v38H16z"/><path d="M38 8v10h10"/><path d="M23 38l6 6 12-13"/>',
    // timbangan
    '<path d="M32 10v44M20 54h24M12 18h40"/><path d="M12 18l-7 16a8 8 0 0 0 14 0zM52 18l-7 16a8 8 0 0 0 14 0z"/>',
    // grafik batang naik
    '<path d="M8 54h48"/><path d="M14 54V38h8v16M28 54V28h8v26M42 54V16h8v38"/><path d="M12 26l14-10 10 6 16-12"/>',
    // tiga orang terhubung
    '<circle cx="32" cy="16" r="6"/><circle cx="14" cy="42" r="6"/><circle cx="50" cy="42" r="6"/><path d="M28 21l-10 16M36 21l10 16M20 42h24"/>'
  ];
  const TAUT = [["artikel", "pilar.taut1"], ["kajian", "pilar.taut2"], ["kajian", "pilar.taut3"], ["artikel", "pilar.taut4"], ["./#proyek", "pilar.taut5"], ["tentang#mitra", "pilar.taut6"]];
  const halaman = document.body.dataset.halaman;
  const tautan = h => (halaman === "beranda" ? h.replace("./#", "#") : halaman === "tentang" ? h.replace(/^tentang#/, "#") : h);

  document.querySelectorAll("ul.misi").forEach((ul, nomor) => {
    const item = [...ul.children].map((li, i) => ({ judul: li.querySelector("b")?.innerHTML || "", isi: li.querySelector("span")?.innerHTML || "", ikon: IKON[i % IKON.length], taut: TAUT[i] }));
    if (!item.length) return;
    const id = "pilar" + nomor;
    const w = document.createElement("div");
    w.className = "pilar";
    w.innerHTML = `<div class="pilar-daftar" role="tablist" aria-orientation="vertical" aria-label="${T("pilar.label")}">${item.map((x, i) => `
        <button type="button" role="tab" id="${id}-t${i}" aria-controls="${id}-p" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-i="${i}">
          <svg viewBox="0 0 64 64" aria-hidden="true">${x.ikon}</svg><span>${x.judul}</span></button>
        <div class="pilar-lipat" data-lipat="${i}"${i === 0 ? "" : " hidden"}></div>`).join("")}</div>
      <div class="pilar-panel" role="tabpanel" id="${id}-p" aria-live="polite"></div>`;
    ul.replaceWith(w);
    const panel = w.querySelector(".pilar-panel"), tab = [...w.querySelectorAll("[role=tab]")];
    const isiPanel = x => `<svg class="pilar-ikon" viewBox="0 0 64 64" aria-hidden="true">${x.ikon}</svg><h3>${x.judul}</h3><p>${x.isi}</p>
      ${x.taut ? `<a class="taut" href="${tautan(x.taut[0])}">${T(x.taut[1])}</a>` : ""}`;
    const kecil = matchMedia("(max-width: 760px)");
    const pilih = (i, fokus) => {
      tab.forEach((b, j) => { b.setAttribute("aria-selected", j === i); b.tabIndex = j === i ? 0 : -1; });
      panel.setAttribute("aria-labelledby", tab[i].id);
      if (kecil.matches) {
        // HP: isi muncul tepat di bawah tombol yang dipilih
        w.querySelectorAll("[data-lipat]").forEach(l => { l.hidden = +l.dataset.lipat !== i; l.innerHTML = +l.dataset.lipat === i ? isiPanel(item[i]) : ""; });
      } else {
        panel.innerHTML = isiPanel(item[i]);
        if (WA.bisaGerak) {
          Motion.animate(panel.querySelectorAll("h3,p,a"), { opacity: [0, 1], y: [14, 0] }, { duration: 0.4, delay: Motion.stagger(0.05), ease: [0.22, 1, 0.36, 1] });
        }
      }
      if (fokus) tab[i].focus();
    };
    tab.forEach((b, i) => {
      b.onclick = () => pilih(i);
      if (matchMedia("(hover: hover)").matches) b.onmouseenter = () => !kecil.matches && pilih(i);
    });
    w.querySelector("[role=tablist]").addEventListener("keydown", e => {
      const i = tab.indexOf(document.activeElement); if (i < 0) return;
      const n = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: tab.length - 1 }[e.key];
      if (n == null) return; e.preventDefault(); pilih((n + tab.length) % tab.length, true);
    });
    kecil.addEventListener("change", () => { panel.innerHTML = ""; w.querySelectorAll("[data-lipat]").forEach(l => (l.innerHTML = "")); pilih(tab.findIndex(b => b.getAttribute("aria-selected") === "true")); });
    pilih(0);
    if (WA.bisaGerak && window.gsap) gsap.from(tab, { opacity: 0, x: -24, duration: 0.6, stagger: 0.07, ease: "power2.out", scrollTrigger: { trigger: w, start: "top 80%", once: true } });
  });
})();
