/* Dua bahasa untuk halaman publik: Indonesia (bawaan) dan Inggris.
   Teks tetap di HTML ditandai data-t="kunci"; teks dari JavaScript memakai WA.t("kunci").
   Isi dari database memakai WA.tx(baris, "kolom"): kolom_en dipakai bila bahasa Inggris dipilih dan tidak kosong. */
(function () {
  const WA = (window.WA = window.WA || {});
  let b = "id";
  try { b = localStorage.getItem("wa-bahasa") || "id"; } catch (e) {}
  const q = new URLSearchParams(location.search).get("lang");
  if (q === "en" || q === "id") { b = q; try { localStorage.setItem("wa-bahasa", b); } catch (e) {} }
  WA.bahasa = b === "en" ? "en" : "id";
  WA.lokal = WA.bahasa === "en" ? "en-GB" : "id-ID";
  document.documentElement.lang = WA.bahasa;

  const K = {
    // Kepala dan kaki
    "lewati": ["Langsung ke isi", "Skip to content"],
    "nav.tentang": ["Tentang Kami", "About Us"],
    "nav.program": ["Program", "Programs"],
    "nav.kegiatan": ["Kegiatan", "Activities"],
    "nav.publikasi": ["Publikasi", "Publications"],
    "nav.artikel": ["Artikel", "Articles"],
    "nav.kajian": ["Kajian & Policy Brief", "Policy Studies"],
    "nav.galeri": ["Galeri", "Gallery"],
    "nav.mitra": ["Mitra Kolaborasi", "Partners"],
    "nav.tim": ["Tim Kami", "Our Team"],
    "nav.profil": ["Profil Wana Aksara", "Who We Are"],
    "nav.kontak": ["Hubungi Kami", "Contact Us"],
    "nav.masuk": ["Masuk", "Sign in"],
    "nav.dasbor": ["Dashboard", "Dashboard"],
    "nav.menu": ["Menu", "Menu"],
    "nav.beranda": ["Wana Aksara Indonesia, beranda", "Wana Aksara Indonesia, home"],
    "bahasa.pilih": ["Pilih bahasa", "Choose language"],
    "kaki.slogan": ["Lestarikan Hutan<br>Lewat Pengetahuan", "Preserve Forests<br>Through Knowledge"],
    "kaki.utama": ["Kaki halaman", "Footer"],

    // Beranda
    "judul.beranda": ["Wanaksara.id | #UntukBumi", "Wanaksara.id | #UntukBumi"],
    "desk.beranda": ["Komunitas literasi dan advokasi yang menjembatani ilmu kehutanan, praktik industri, dan regulasi hukum untuk hutan Indonesia.", "A literacy and advocacy community bridging forest science, industry practice, and legal regulation for Indonesia's forests."],
    "hero.alt": ["Ilustrasi pohon rindang di depan matahari", "Illustration of a leafy tree in front of the sun"],
    "hero.judul": ["Menyelaraskan ilmu, industri, dan hukum untuk hutan Indonesia", "Aligning science, industry, and law for Indonesia's forests"],
    "hero.teks": ["Kami menulis, mengkaji, dan turun ke lapangan supaya keputusan tentang hutan berangkat dari pengetahuan.", "We write, research, and work in the field so that decisions about forests start from knowledge."],
    "hero.baca": ["Baca artikel", "Read our articles"],
    "hero.kenali": ["Kenali kami", "Get to know us"],
    "cincin.1": ["Komunitas literasi dan advokasi yang menjembatani ilmu kehutanan, praktik industri, dan regulasi hukum untuk pengelolaan hutan Indonesia yang berkelanjutan dan berkeadilan. ", "A literacy and advocacy community bridging forest science, industry practice, and legal regulation for sustainable and just management of Indonesia's forests. "],
    "cincin.2": ["Mengembangkan literasi kehutanan dan hukum lingkungan secara terintegrasi. Menerjemahkan hasil kajian ilmiah menjadi rekomendasi kebijakan bagi pengelolaan hutan Indonesia. ", "Building integrated literacy in forestry and environmental law. Turning scientific findings into policy recommendations for managing Indonesia's forests. "],
    "cincin.3": ["Melakukan advokasi berbasis data dan literasi terhadap isu kehutanan strategis. Membangun ruang kolaborasi lintas disiplin antara akademisi, praktisi, dan regulator di Indonesia. ", "Advocating on strategic forestry issues with data and literacy. Building a cross-disciplinary space where academics, practitioners, and regulators in Indonesia work together. "],
    "tentang.pernyataan": ["", "Wana Aksara Indonesia is a literacy and advocacy community that bridges the gap between <mark>forest science</mark>, <mark>industry practice</mark>, and <mark>legal regulation</mark>, for forests that are sustainable and just."],
    "tentang.judul": ["Yang kami kerjakan", "What we do"],
    "tentang.asal": ["Komunitas ini didirikan pada 10 April 2026 oleh mahasiswa Fakultas Kehutanan dan Lingkungan IPB.", "Founded on 10 April 2026 by students of the Faculty of Forestry and Environment, IPB University."],
    "misi.1": ["", "<b>Integrated literacy</b><span>Developing forestry and environmental law literacy together, not in separate silos.</span>"],
    "misi.2": ["", "<b>Gap analysis</b><span>Examining the distance between forestry research, upstream-to-downstream industry practice, and regulation and policy.</span>"],
    "misi.3": ["", "<b>Policy recommendations</b><span>Turning scientific findings into recommendations that policymakers can use.</span>"],
    "misi.4": ["", "<b>Legal understanding</b><span>Helping forestry practitioners and the public understand the laws that govern forests.</span>"],
    "misi.5": ["", "<b>Data-driven advocacy</b><span>Championing strategic forestry issues with data and literacy.</span>"],
    "misi.6": ["", "<b>Space for collaboration</b><span>Bringing together academics, practitioners, and regulators across disciplines.</span>"],

    "jejak.judul": ["Jejak kami di lapangan", "Our footprint in the field"],
    "jejak.teks": ["Setiap titik di peta adalah proyek yang sedang, sudah, atau akan kami kerjakan bersama warga dan relawan.", "Every point on the map is a project we are running, have finished, or are preparing with local communities and volunteers."],
    "jejak.pohon": ["pohon sudah ditanam bersama warga dan relawan", "trees planted with local communities and volunteers"],
    "jejak.proyek": ["proyek", "projects"],
    "jejak.berjalan": ["sedang berjalan", "ongoing"],
    "jejak.selesai": ["sudah selesai", "completed"],
    "jejak.lokasi": ["titik lokasi", "locations"],
    "jejak.relawan": ["relawan mendaftar", "volunteers signed up"],
    "jejak.hektare": ["hektare dipulihkan", "hectares restored"],
    "jejak.sdgs": ["tujuan SDGs", "SDG goals"],
    "jejak.n_proyek": ["{n} proyek", "{n} projects"],
    "jejak.belum_lokasi": ["Lokasi belum ditentukan", "Location to be decided"],
    "jejak.n_pohon": ["{n} pohon", "{n} trees"],
    "jejak.n_relawan": ["{n} relawan", "{n} volunteers"],
    "jejak.sdg_kalimat": ["<b>{n} dari 17 Tujuan Pembangunan Berkelanjutan</b> disentuh proyek kami.", "<b>{n} of the 17 Sustainable Development Goals</b> are addressed by our projects."],
    "jejak.belum_sdg": [" (belum disentuh)", " (not yet addressed)"],
    "jejak.kosong": ["Proyek pertama sedang disiapkan. Nantikan kabarnya di sini.", "Our first project is being prepared. Watch this space."],
    "jejak.peta_gagal": ["Peta belum bisa dimuat. Periksa koneksi internetmu.", "The map couldn't be loaded. Please check your connection."],
    "jejak.peta_label": ["Peta lokasi proyek Wana Aksara", "Map of Wana Aksara project locations"],
    "jejak.pohon_l": ["Pohon", "Trees"], "jejak.luas_l": ["Luas", "Area"], "jejak.relawan_l": ["Relawan", "Volunteers"], "jejak.waktu_l": ["Waktu", "Period"],
    "st.rencana": ["Direncanakan", "Planned"], "st.berjalan": ["Berjalan", "Ongoing"], "st.tertunda": ["Tertunda", "On hold"], "st.selesai": ["Selesai", "Completed"],
    "st.giat_berjalan": ["Sedang berjalan", "Ongoing"],
    "sampai": ["sampai", "to"],

    "giat.judul": ["Kegiatan kami di lapangan", "Our field activities"],
    "giat.semua": ["Semua kegiatan", "All activities"],
    "giat.kosong": ["Belum ada kegiatan yang diumumkan.", "No activities have been announced yet."],
    "giat.lokasi": ["Lokasi", "Location"], "giat.waktu": ["Waktu", "Date"],

    "galeri.judul": ["Cerita dari lapangan, dalam gambar", "Stories from the field, in pictures"],
    "galeri.teks": ["Dokumentasi kegiatan, penanaman, diskusi, dan orang-orang yang membuatnya terjadi.", "Moments from our activities, plantings, discussions, and the people who make them happen."],
    "galeri.semua": ["Lihat semua foto", "See all photos"],
    "galeri.kosong": ["Foto kegiatan akan tampil di sini.", "Photos from our activities will appear here."],
    "galeri.halaman": ["Galeri", "Gallery"],
    "galeri.halaman_teks": ["Dokumentasi kegiatan dan aksi lapangan Wana Aksara Indonesia.", "Photos from Wana Aksara Indonesia's activities and field work."],
    "galeri.tutup": ["Tutup", "Close"], "galeri.sebelum": ["Foto sebelumnya", "Previous photo"], "galeri.sesudah": ["Foto berikutnya", "Next photo"],
    "galeri.buka": ["Buka foto", "Open photo"],

    "artikel.judul": ["Artikel terbaru", "Latest articles"],
    "artikel.semua": ["Semua artikel", "All articles"],
    "artikel.kosong": ["Artikel pertama sedang disiapkan.", "Our first article is on its way."],
    "kajian.judul": ["Kajian dan policy brief", "Policy studies and briefs"],
    "kajian.teks": ["Telaah lebih panjang, lengkap dengan sumber, untuk isu yang tidak selesai dibahas dalam satu unggahan.", "Longer, fully sourced analyses of issues that can't be covered in a single post."],
    "kajian.semua": ["Semua kajian", "All studies"],
    "kajian.kosong": ["Kajian pertama sedang disiapkan.", "Our first study is on its way."],

    "ig.judul": ["Dari Instagram kami", "From our Instagram"],
    "ig.teks": ["Unggahan terbaru dari @wanaksara.id, tampil di sini secara otomatis.", "The latest posts from @wanaksara.id, updated here automatically."],
    "ig.ikuti": ["Ikuti @wanaksara.id", "Follow @wanaksara.id"],
    "ig.kosong": ["Unggahan Instagram akan tampil di sini.", "Instagram posts will appear here."],
    "ig.video": ["Video", "Video"], "ig.album": ["Beberapa foto", "Multiple photos"],
    "ig.lihat": ["Lihat di Instagram", "View on Instagram"],

    "mitra.judul": ["Mitra kolaborasi", "Collaboration partners"],
    "mitra.teks": ["Kami bekerja bersama kampus, lembaga, dan komunitas yang sama-sama peduli pada hutan.", "We work alongside universities, institutions, and communities who care about forests as much as we do."],
    "mitra.semua": ["Semua", "All"],
    "mitra.kunjungi": ["Kunjungi situs", "Visit website"],
    "mitra.kosong": ["Daftar mitra sedang disusun.", "Our partner list is being prepared."],
    "mitra.detail": ["Lihat detail {n}", "View details for {n}"],

    "tim.judul": ["Orang-orang di balik Wana Aksara", "The people behind Wana Aksara"],
    "tim.kosong": ["Daftar tim sedang disusun.", "Our team list is being prepared."],
    "ajakan.judul": ["Tulis dan bergerak bersama kami", "Write and act with us"],
    "ajakan.teks": ["Daftar dengan email atau akun Google. Setelah disetujui admin, kamu bisa mengirim artikel dan mengikuti informasi proyek komunitas.", "Sign up with your email or Google account. Once approved, you can submit articles and follow the community's projects."],
    "ajakan.tombol": ["Daftar jadi anggota", "Become a member"],
    "ajakan.alt": ["Ilustrasi tiga perempuan penjaga hutan: pemetik buah, polisi hutan, dan pembibit", "Illustration of three women forest guardians: a fruit picker, a forest ranger, and a seedling grower"],
    "kontak.judul": ["Hubungi kami", "Contact us"],
    "kontak.alamat": ["Alamat", "Address"],
    "kontak.nama": ["Nama", "Name"], "kontak.email": ["Email", "Email"], "kontak.pesan": ["Pesan", "Message"],
    "kontak.kirim": ["Kirim pesan", "Send message"],
    "kontak.terkirim": ["Pesan terkirim. Kami akan membalas lewat email.", "Message sent. We'll reply by email."],
    "kontak.gagal": ["Pesan belum terkirim. {e} Kamu juga bisa menghubungi kami lewat WhatsApp.", "Your message wasn't sent. {e} You can also reach us on WhatsApp."],

    // Halaman daftar
    "judul.artikel": ["Artikel | Wana Aksara Indonesia", "Articles | Wana Aksara Indonesia"],
    "judul.kajian": ["Kajian | Wana Aksara Indonesia", "Policy Studies | Wana Aksara Indonesia"],
    "judul.kegiatan": ["Kegiatan | Wana Aksara Indonesia", "Activities | Wana Aksara Indonesia"],
    "judul.galeri": ["Galeri | Wana Aksara Indonesia", "Gallery | Wana Aksara Indonesia"],
    "hal.artikel": ["Artikel", "Articles"],
    "hal.artikel_teks": ["Bacaan ringkas tentang hutan, mangrove, iklim, dan orang-orang yang menjaganya.", "Short reads on forests, mangroves, climate, and the people who look after them."],
    "hal.kajian": ["Kajian", "Policy studies"],
    "hal.kajian_teks": ["Telaah panjang dan policy brief tentang kebijakan, industri, dan kondisi hutan Indonesia.", "In-depth analyses and policy briefs on the policies, industry, and state of Indonesia's forests."],
    "hal.kegiatan": ["Kegiatan", "Activities"],
    "hal.kegiatan_teks": ["Program yang sedang berjalan, yang direncanakan, dan yang sudah selesai.", "Programmes that are ongoing, planned, or completed."],
    "saring.semua": ["Semua", "All"],
    "saring.cari": ["Cari judul atau topik", "Search titles or topics"],
    "saring.label": ["Cari", "Search"],
    "saring.tidak_cocok": ["Tidak ada yang cocok. Coba kata lain atau pilih Semua.", "Nothing matches. Try another word or choose All."],
    "saring.kosong": ["Belum ada isi di halaman ini.", "Nothing here yet."],

    // Baca
    "baca.menit": ["{n} menit baca", "{n} min read"],
    "baca.tab": ["Buka di tab baru", "Open in new tab"],
    "baca.unduh": ["Unduh PDF", "Download PDF"],
    "baca.memuat": ["Memuat PDF…", "Loading PDF…"],
    "baca.halaman": ["{n} halaman", "{n} pages"],
    "baca.pdf_gagal": ["PDF tidak bisa ditampilkan di sini. Pakai tombol Buka di tab baru atau Unduh PDF.", "The PDF can't be shown here. Use Open in new tab or Download PDF."],
    "baca.pdf_label": ["Dokumen PDF", "PDF document"],
    "baca.sumber": ["Sumber:", "Source:"],
    "baca.bagikan": ["Bagikan tulisan", "Share"],
    "lencana.tingkat": ["Penulis {t}", "{t} writer"],
    "lencana.judul": ["{n} tulisan terbit di Wana Aksara", "{n} pieces published on Wana Aksara"],
    "baca.disalin": ["Tautan disalin", "Link copied"],
    "baca.salin": ["Salin tautan ini:", "Copy this link:"],
    "baca.juga": ["Baca juga", "Read next"],
    "baca.kajian_lain": ["Kajian lainnya", "More studies"],
    "baca.hilang": ["Tulisan ini tidak ditemukan", "This piece couldn't be found"],
    "baca.hilang_teks": ["Tautannya mungkin berubah, atau tulisannya sudah ditarik.", "The link may have changed, or the piece has been taken down."],
    "baca.semua": ["Lihat semua artikel", "See all articles"],
    "baca.hanya_id": ["Tulisan ini belum tersedia dalam bahasa Inggris. Berikut versi aslinya dalam bahasa Indonesia.", "This piece isn't available in English yet. Below is the original Indonesian version."],
    "baca.belum_terbit": ["belum tampil di situs", "not published yet"],

    // Umum
    "umum.gagal": ["Isi belum bisa dimuat.", "Content couldn't be loaded."],
    "umum.linkedin": ["Profil LinkedIn {n}", "{n}'s LinkedIn profile"],
    "umum.foto": ["Foto {n}", "Photo of {n}"],
    "sdg.1": ["", "No Poverty"],
    "sdg.2": ["", "Zero Hunger"],
    "sdg.3": ["", "Good Health and Well-being"],
    "sdg.4": ["", "Quality Education"],
    "sdg.5": ["", "Gender Equality"],
    "sdg.6": ["", "Clean Water and Sanitation"],
    "sdg.7": ["", "Affordable and Clean Energy"],
    "sdg.8": ["", "Decent Work and Economic Growth"],
    "sdg.9": ["", "Industry, Innovation and Infrastructure"],
    "sdg.10": ["", "Reduced Inequalities"],
    "sdg.11": ["", "Sustainable Cities and Communities"],
    "sdg.12": ["", "Responsible Consumption and Production"],
    "sdg.13": ["", "Climate Action"],
    "sdg.14": ["", "Life Below Water"],
    "sdg.15": ["", "Life on Land"],
    "sdg.16": ["", "Peace, Justice and Strong Institutions"],
    "sdg.17": ["", "Partnerships for the Goals"],
    "tentang.selengkapnya": ["Kenali kami lebih jauh", "Learn more about us"],
    "judul.tentang": ["Tentang Kami | Wana Aksara Indonesia", "About Us | Wana Aksara Indonesia"],
    "ttg.judul": ["Tentang Wana Aksara", "About Wana Aksara"],
    "ttg.nama_judul": ["Hutan yang dibaca, dituliskan, dan diperjuangkan", "Forests that are read, written about, and stood up for"],
    "ttg.nama_1": ["", "<b>Wana</b> means forest. <b>Aksara</b> means letters, writing, and knowledge. Together the name sums up how we work: understanding forests through science, writing about them in language anyone can follow, and using that knowledge to push for better decisions."],
    "ttg.nama_2": ["", "We were founded on 10 April 2026 in the classrooms of the Faculty of Forestry and Environment, IPB University. We started from a concern that forestry research, industry practice, and the law too often move separately, so we built a space to bring the three together."],
    "ttg.visi": ["Visi", "Vision"], "ttg.misi": ["Misi", "Mission"],
    "ttg.visi_isi": ["", "To be a literacy and advocacy community that bridges forest science, industry practice, and legal regulation for the sustainable and just management of Indonesia's forests."],
    "ttg.misi_1": ["", "Develop integrated literacy in forestry and environmental law."],
    "ttg.misi_2": ["", "Translate scientific findings into policy recommendations for managing Indonesia's forests."],
    "ttg.misi_3": ["", "Advocate on strategic forestry issues with data and literacy."],
    "ttg.misi_4": ["", "Build a cross-disciplinary space for collaboration between academics, practitioners, and regulators in Indonesia."],
    "ttg.kerja_teks": ["", "Six principles behind every article, study, and activity we do."],
    "ttg.struktur": ["Cara kami berorganisasi", "How we are organised"],
    "ttg.struktur_teks": ["", "Nine divisions work together: one coordinator, two operations divisions, two strategy divisions, and four issue hubs where our research takes shape."],
    "ttg.g_koordinasi": ["Koordinasi", "Coordination"], "ttg.g_operasional": ["Operasional", "Operations"],
    "ttg.g_strategis": ["Strategi", "Strategy"], "ttg.g_hub": ["Hub isu", "Issue hubs"],
    "lap.lihat": ["Lihat laporan", "View report"],
    "lap.judul": ["Laporan proyek", "Project report"],
    "lap.tutup": ["Tutup laporan", "Close report"],
    "lap.memuat": ["Memuat laporan…", "Loading report…"],
    "lap.kosong": ["Laporan belum tersedia untuk proyek ini.", "No report is available for this project yet."],
    "lap.ditanam": ["bibit ditanam", "seedlings planted"],
    "lap.target": ["target {n}", "target {n}"],
    "lap.hidup": ["persen hidup", "survival rate"],
    "lap.peserta": ["peserta ({l} L, {p} P)", "participants ({l} M, {p} F)"],
    "lap.kegiatan": ["kegiatan lapangan", "field activities"],
    "lap.rumus": ["Persen hidup = bibit hidup ÷ bibit ditanam × 100, dari pemantauan terbaru tiap blok.", "Survival rate = living seedlings ÷ seedlings planted × 100, from the latest monitoring of each block."],
    "lap.awal": ["Data awal", "Baseline"],
    "lap.latar": ["Latar belakang", "Background"], "lap.tujuan": ["Tujuan", "Objectives"], "lap.lingkup": ["Ruang lingkup", "Scope"], "lap.kondisi": ["Kondisi awal", "Initial conditions"],
    "lap.luas": ["Luas", "Area"], "lap.bibit": ["Target bibit", "Seedling target"], "lap.jenis": ["Jenis tanaman", "Species"], "lap.jarak": ["Jarak tanam", "Planting distance"], "lap.peserta_t": ["Target peserta", "Participant target"],
    "lap.tanam": ["Penanaman", "Planting"], "lap.blok": ["Blok", "Block"], "lap.batang": ["batang", "seedlings"],
    "lap.pantau": ["Pemantauan tanaman", "Plant monitoring"], "lap.tinggi": ["tinggi", "height"], "lap.hama": ["hama", "pests"],
    "lap.tapak": ["Kondisi tapak terbaru", "Latest site conditions"], "lap.pasang": ["Pasang surut", "Tide"], "lap.substrat": ["Substrat", "Substrate"], "lap.salinitas": ["Salinitas", "Salinity"], "lap.sampah": ["Sampah", "Waste"], "lap.abrasi": ["Abrasi", "Erosion"],
    "lap.linimasa": ["Linimasa kegiatan", "Activity timeline"], "lap.kendala": ["Kendala", "Challenges"], "lap.tl": ["Tindak lanjut", "Follow-up"],
    "lap.dok": ["Dokumentasi", "Documentation"], "lap.sebelum": ["Sebelum", "Before"], "lap.saat": ["Saat kegiatan", "During"], "lap.sesudah": ["Sesudah", "After"], "lap.video": ["Tonton video", "Watch video"],
    "keg.pembersihan": ["Pembersihan", "Clean-up"], "keg.penanaman": ["Penanaman", "Planting"], "keg.pemeliharaan": ["Pemeliharaan", "Maintenance"], "keg.pelatihan": ["Pelatihan", "Training"], "keg.lainnya": ["Kegiatan lain", "Other activity"],
    "pilar.label": ["Yang kami kerjakan", "What we do"],
    "pilar.taut1": ["Baca artikel kami", "Read our articles"], "pilar.taut2": ["Lihat kajian kami", "See our studies"], "pilar.taut3": ["Baca policy brief", "Read our policy briefs"],
    "pilar.taut4": ["Baca tulisan tentang hukum kehutanan", "Read about forest law"], "pilar.taut5": ["Lihat program di lapangan", "See our field programmes"], "pilar.taut6": ["Kenali mitra kolaborasi", "Meet our partners"],
    "404.judul": ["Halaman tidak ditemukan", "Page not found"]
  };
  const i = WA.bahasa === "en" ? 1 : 0;
  WA.t = (k, isi) => {
    let s = K[k] ? K[k][i] || K[k][0] : k;
    if (isi) for (const [a, v] of Object.entries(isi)) s = s.split("{" + a + "}").join(v);
    return s;
  };
  WA.tx = (o, f) => (!o ? "" : WA.bahasa === "en" && String(o[f + "_en"] || "").trim() ? o[f + "_en"] : o[f] ?? "");
  WA.gantiBahasa = l => { try { localStorage.setItem("wa-bahasa", l); } catch (e) {} const u = new URL(location.href); u.searchParams.delete("lang"); if (u.href === location.href) location.reload(); else location.replace(u.href); };

  // Terapkan ke teks statis bila bahasa Inggris dipilih (teks Indonesia sudah tertulis di HTML)
  const terap = () => {
    if (!i) return;
    document.querySelectorAll("[data-t]").forEach(el => { const s = WA.t(el.dataset.t); if (s && s !== el.dataset.t) el.innerHTML = s; });
    ["placeholder", "alt", "content", "aria-label"].forEach(a => document.querySelectorAll(`[data-t-${a}]`).forEach(el => el.setAttribute(a, WA.t(el.getAttribute(`data-t-${a}`)))));
  };
  // Skrip dimuat di akhir <body>, jadi teks di atasnya sudah ada: terapkan sekarang, sebelum skrip lain membaca teksnya
  if (document.body) terap(); else document.addEventListener("DOMContentLoaded", terap);
})();
