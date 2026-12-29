/* Lencana apresiasi untuk penulis Wana Aksara.
   Dihitung otomatis dari data yang sudah ada (tulisan terbit, materi Learning Hub, pendaftaran proyek),
   jadi tidak bisa diklaim sendiri dan langsung berubah begitu admin menerbitkan tulisan. */
(function () {
  const WA = (window.WA = window.WA || {});
  const T = (id, en) => (WA.bahasa === "en" ? en : id);

  // Ikon di tengah medali (viewBox 0 0 48 48, garis putih)
  const IKON = {
    semai: '<path d="M24 38V26"/><path d="M24 27c-1-6-6-9-11-8 0 6 5 9 11 8z"/><path d="M24 30c1-5 5-8 10-7 0 5-4 8-10 7z"/><path d="M14 38h20"/>',
    pancang: '<path d="M24 40V18"/><path d="M24 24c-6-1-9-6-8-11 6 0 9 5 8 11zM24 20c5-1 8-5 7-10-5 0-8 4-7 10zM24 31c5 0 8-3 9-8-5-1-8 3-9 8z"/><path d="M15 40h18"/>',
    tiang: '<path d="M24 41V22"/><path d="M24 26l-6-5M24 31l7-6"/><circle cx="24" cy="15" r="8"/><path d="M16 41h16"/>',
    pohon: '<path d="M24 42V28"/><path d="M24 33l-5-4M24 31l5-4"/><path d="M24 28c-9 0-14-5-12-11 1-5 6-8 12-8s11 3 12 8c2 6-3 11-12 11z"/><path d="M14 42h20"/>',
    pohon_induk: '<path d="M24 38V26"/><path d="M24 26c-11 0-16-5-14-12 1-6 7-9 14-9s13 3 14 9c2 7-3 12-14 12z"/><path d="M24 38c-3 2-7 3-11 3M24 38c3 2 7 3 11 3M24 38v4"/><path d="M24 12l1.5 3 3.3.5-2.4 2.3.6 3.3-3-1.6-3 1.6.6-3.3-2.4-2.3 3.3-.5z"/>',
    pena: '<path d="M30 9l9 9-17 17-10 2 2-10z"/><path d="M27 12l9 9"/><path d="M12 37l6-6"/>',
    kajian: '<path d="M13 7h15l7 7v15"/><path d="M28 7v7h7"/><circle cx="22" cy="30" r="7"/><path d="M27 35l7 7"/><path d="M13 7v32h6"/>',
    dwibahasa: '<circle cx="24" cy="24" r="15"/><path d="M9 24h30M24 9c5 5 5 25 0 30M24 9c-5 5-5 25 0 30"/>',
    penjelajah: '<circle cx="24" cy="24" r="15"/><path d="M30 18l-4 8-8 4 4-8z"/><path d="M24 9v3M24 36v3M9 24h3M36 24h3"/>',
    konsisten: '<rect x="9" y="12" width="30" height="27" rx="4"/><path d="M9 20h30M17 8v8M31 8v8"/><path d="M17 30l4 4 9-9"/>',
    pembelajar: '<path d="M6 19l18-9 18 9-18 9z"/><path d="M13 23v9c6 5 16 5 22 0v-9"/><path d="M42 19v10"/>',
    relawan: '<path d="M10 33c4-1 8 2 12 2h6c2 0 2-3 0-3h-5"/><path d="M10 30v10l14 0 13-7c2-1 1-4-1-3l-8 3"/><path d="M27 21c-1-6 2-11 9-12 1 7-3 11-9 12z"/><path d="M27 21c3-3 5-6 7-9"/>'
  };
  // Tingkat penulis memakai tahap pertumbuhan pohon dalam inventarisasi hutan
  const TINGKAT = [
    { id: "semai", n: 5, nama: T("Semai", "Seedling"), warna: ["#7BB662", "#4E8A3A"], syarat: T("5 tulisan terbit", "5 published pieces") },
    { id: "pancang", n: 10, nama: T("Pancang", "Sapling"), warna: ["#3FA37A", "#1F7A4D"], syarat: T("10 tulisan terbit", "10 published pieces") },
    { id: "tiang", n: 15, nama: T("Tiang", "Pole"), warna: ["#2E86AB", "#1D5F80"], syarat: T("15 tulisan terbit", "15 published pieces") },
    { id: "pohon", n: 20, nama: T("Pohon", "Tree"), warna: ["#7B4FB0", "#55327F"], syarat: T("20 tulisan terbit", "20 published pieces") },
    { id: "pohon_induk", n: 25, nama: T("Pohon Induk", "Mother Tree"), warna: ["#E0A92E", "#A87412"], syarat: T("25 tulisan terbit", "25 published pieces") }
  ];
  const KHUSUS = [
    { id: "pena", nama: T("Pena Pertama", "First Pen"), warna: ["#F07A4A", "#C2552A"], syarat: T("Mengirim tulisan pertama ke admin", "Submit your first piece"), cek: s => s.diajukan >= 1 },
    { id: "kajian", nama: T("Pengkaji", "Analyst"), warna: ["#0F3D2E", "#0A2A20"], syarat: T("Kajian atau policy brief pertama terbit", "First policy study published"), cek: s => s.kajian >= 1 },
    { id: "dwibahasa", nama: T("Dwibahasa", "Bilingual"), warna: ["#2563EB", "#1E40AF"], syarat: T("Tulisan terbit dengan versi bahasa Inggris", "A published piece with an English version"), cek: s => s.dwibahasa >= 1 },
    { id: "penjelajah", nama: T("Penjelajah Topik", "Topic Explorer"), warna: ["#0E9F9A", "#0A706D"], syarat: T("Tulisan terbit di 3 topik berbeda", "Published in 3 different topics"), cek: s => s.topik >= 3 },
    { id: "konsisten", nama: T("Konsisten", "Steady Writer"), warna: ["#DB2777", "#9D174D"], syarat: T("Tulisan terbit di 3 bulan berbeda", "Published in 3 different months"), cek: s => s.bulan >= 3 },
    { id: "pembelajar", nama: T("Pembelajar", "Learner"), warna: ["#8B5E34", "#6B4423"], syarat: T("Menyelesaikan 5 materi Learning Hub", "Complete 5 Learning Hub lessons"), cek: s => s.belajar >= 5 },
    { id: "relawan", nama: T("Relawan Lapangan", "Field Volunteer"), warna: ["#65A30D", "#3F6212"], syarat: T("Diterima di satu proyek lapangan", "Accepted into a field project"), cek: s => s.relawan >= 1 }
  ];

  // isi: 0..1, bagian medali yang sudah berwarna (dari bawah) untuk lencana yang sedang dikejar
  const medali = (b, dapat = true, ukuran = 64, isi = 0) => {
    const [a, c] = b.warna, uid = "m" + Math.random().toString(36).slice(2, 7);
    const BENTUK = "M32 2l7 5 8-1 4 7 7 4-1 8 5 7-5 7 1 8-7 4-4 7-8-1-7 5-7-5-8 1-4-7-7-4 1-8-5-7 5-7-1-8 7-4 4-7 8 1z";
    if (!dapat && isi > 0) {
      const h = Math.round(64 * Math.min(1, isi) * 10) / 10;
      return `<svg class="medali sebagian" width="${ukuran}" height="${ukuran}" viewBox="0 0 64 64" role="img" aria-label="${b.nama}, ${Math.round(isi * 100)}%">
      <defs><linearGradient id="${uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${c}"/></linearGradient><clipPath id="${uid}k"><rect x="0" y="${64 - h}" width="64" height="${h}"/></clipPath></defs>
      <path d="${BENTUK}" fill="#D9D1CC"/><path d="${BENTUK}" fill="url(#${uid})" clip-path="url(#${uid}k)"/>
      <circle cx="32" cy="32" r="21" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="1.5"/>
      <g transform="translate(8 8)" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${IKON[b.id]}</g></svg>`;
    }
    return `<svg class="medali${dapat ? "" : " terkunci"}" width="${ukuran}" height="${ukuran}" viewBox="0 0 64 64" role="img" aria-label="${b.nama}">
      <defs><linearGradient id="${uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${c}"/></linearGradient></defs>
      <path d="M32 2l7 5 8-1 4 7 7 4-1 8 5 7-5 7 1 8-7 4-4 7-8-1-7 5-7-5-8 1-4-7-7-4 1-8-5-7 5-7-1-8 7-4 4-7 8 1z" fill="url(#${uid})"/>
      <circle cx="32" cy="32" r="21" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="1.5"/>
      <g transform="translate(8 8)" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${IKON[b.id]}</g>
      ${dapat ? "" : '<g transform="translate(42 42)"><circle r="9" fill="#fff"/><rect x="-4.5" y="-1.5" width="9" height="7" rx="1.5" fill="#6B5A52"/><path d="M-2.8-1.5v-2.2a2.8 2.8 0 0 1 5.6 0v2.2" fill="none" stroke="#6B5A52" stroke-width="1.6"/></g>'}
    </svg>`;
  };

  // Angka-angka seseorang dari datanya
  const stat = ({ tulisan = [], selesai = 0, diterima = 0 }) => {
    const terbit = tulisan.filter(t => t.status === "terbit").sort((a, b) => String(a.tanggal || "").localeCompare(String(b.tanggal || "")));
    return {
      terbit: terbit.length, tanggalTerbit: terbit.map(t => t.tanggal),
      diajukan: tulisan.filter(t => ["diajukan", "terbit", "ditolak"].includes(t.status)).length,
      kajian: terbit.filter(t => t.jenis === "kajian").length,
      dwibahasa: terbit.filter(t => String(t.judul_en || "").trim()).length,
      topik: new Set(terbit.map(t => String(t.topik || "").trim().toLowerCase()).filter(Boolean)).size,
      bulan: new Set(terbit.map(t => String(t.tanggal || "").slice(0, 7)).filter(Boolean)).size,
      belajar: selesai, relawan: diterima
    };
  };
  const hitung = s => {
    const tingkat = TINGKAT.map(b => ({ ...b, dapat: s.terbit >= b.n, sejak: s.tanggalTerbit[b.n - 1] || null }));
    const kini = tingkat.filter(b => b.dapat).pop() || null, berikut = tingkat.find(b => !b.dapat) || null;
    if (berikut) berikut.isi = (s.terbit - (kini ? kini.n : 0)) / (berikut.n - (kini ? kini.n : 0));
    const khusus = KHUSUS.map(b => ({ ...b, dapat: !!b.cek(s) }));
    return {
      tingkat, khusus, kini, berikut,
      kurang: berikut ? berikut.n - s.terbit : 0,
      terbit: s.terbit,
      persen: berikut ? Math.round((100 * (s.terbit - (kini ? kini.n : 0))) / (berikut.n - (kini ? kini.n : 0))) : 100,
      dapat: [...tingkat, ...khusus].filter(b => b.dapat).map(b => b.id)
    };
  };
  // Tingkat penulis dari jumlah tulisan terbit saja (dipakai di halaman publik)
  const tingkatDari = n => TINGKAT.filter(b => n >= b.n).pop() || null;

  WA.Lencana = { TINGKAT, KHUSUS, medali, stat, hitung, tingkatDari, semua: id => [...TINGKAT, ...KHUSUS].find(b => b.id === id) };
})();
