/* Halaman Tentang Kami: struktur divisi dan tim */
(async function () {
  const WA = window.WA, T = WA.t, $ = s => document.querySelector(s);

  // Struktur: sembilan divisi dikelompokkan menurut perannya
  const D = window.WA_DIVISI || [];
  const GRUP = [
    ["ttg.g_koordinasi", D.filter(d => /Coordinator/.test(d))],
    ["ttg.g_operasional", D.filter(d => /Operations/.test(d))],
    ["ttg.g_strategis", D.filter(d => /^Strategic/.test(d))],
    ["ttg.g_hub", D.filter(d => /Hub$/.test(d))]
  ].filter(([, d]) => d.length);
  $("#struktur").innerHTML = GRUP.map(([k, d]) => `<div class="struktur-kolom" data-kartu><h3>${T(k)}</h3><ul>${d.map(x => `<li>${WA.esc(x)}</li>`).join("")}</ul></div>`).join("");
  WA.kartu($("#struktur"));

  // Tim
  const el = $("#daftar-tim");
  try {
    const r = await WA.data.daftar("tim", { urut: "urutan" });
    el.innerHTML = r.length ? r.map(o => `<div class="orang" data-kartu><div class="bingkai">${WA.gambar(o.foto, T("umum.foto", { n: o.nama })) || WA.logo}</div><h3>${WA.esc(o.nama)}</h3>${o.jabatan ? `<p>${WA.esc(o.jabatan)}</p>` : ""}${WA.url(o.linkedin) ? `<a class="linkedin" href="${WA.url(o.linkedin)}" target="_blank" rel="noopener" aria-label="${WA.esc(T("umum.linkedin", { n: o.nama }))}">LinkedIn</a>` : ""}</div>`).join("") : WA.kosong(T("tim.kosong"));
  } catch (e) { el.innerHTML = WA.gagal(e); }
  WA.kartu(el);

  // Stabilo pada pernyataan pembuka
  const p = $(".pernyataan");
  if (WA.bisaGerak && p) p.querySelectorAll("mark").forEach((m, i) => gsap.fromTo(m, { "--sapu": "0%" }, { "--sapu": "100%", duration: 0.8, delay: 0.5 + i * 0.25, ease: "power1.inOut" }));

  // Buka langsung ke #tim atau #mitra setelah isi dimuat
  if (location.hash.length > 1) setTimeout(() => { const t = document.getElementById(location.hash.slice(1)); if (t) WA.lenis ? WA.lenis.scrollTo(t, { immediate: true, offset: -84 }) : t.scrollIntoView(); }, 600);
})();
