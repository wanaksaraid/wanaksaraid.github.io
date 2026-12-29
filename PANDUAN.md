# Panduan situs Wana Aksara Indonesia

Situs ini terdiri dari berkas HTML, CSS, dan JavaScript biasa. Tidak perlu proses build: unggah ke GitHub dan langsung jalan. Akun, artikel, dan data proyek disimpan di Supabase (gratis).

## 1. Unggah ke GitHub Pages

1. Buka repositori `wanaksaraid.github.io`. Situs lama masih ada di sana, jadi unduh dulu salinannya lewat **Code > Download ZIP**.
2. Hapus berkas lama, lalu unggah **seluruh isi** folder ini (bukan foldernya) lewat **Add file > Upload files**. `index.html` harus berada di tingkat paling atas.
3. Buka **Settings > Pages**. Pastikan **Source** berisi *Deploy from a branch*, cabang `main`, folder `/ (root)`.
4. Tunggu satu sampai dua menit, lalu buka https://wanaksaraid.github.io

Folder `.github` dan berkas `.nojekyll` diawali titik sehingga kadang tersembunyi di komputer. Di Windows aktifkan **View > Hidden items**, di Mac tekan **Cmd + Shift + titik**. Kalau `.github` tidak ikut terunggah, situs tetap jalan, hanya cadangan hariannya yang tidak aktif.

Sampai langkah 2 selesai, situs berjalan dalam **mode contoh**: dashboard bisa dicoba, tetapi datanya hanya ada di peramban masing-masing.

## 2. Sambungkan database

Semua akun, artikel, proyek, dan pesan disimpan di **Supabase**, sebuah database PostgreSQL di internet. GitHub hanya menyimpan tampilan situs.

1. Daftar di https://supabase.com, lalu buat proyek baru. Pilih wilayah **Southeast Asia (Singapore)** dan simpan kata sandi databasenya.
2. Buka **SQL Editor > New query**. Tempel seluruh isi `database/skema.sql`, lalu tekan **Run**.
3. Buka **Authentication > URL Configuration**:
   - **Site URL**: `https://wanaksaraid.github.io`
   - **Redirect URLs**: tambahkan `https://wanaksaraid.github.io/**`
4. Buka **Project Settings > API Keys**. Salin **Project URL** dan kunci **publishable** (atau **anon**).
5. Di GitHub, sunting `js/config.js` dan isi `supabaseUrl` serta `supabaseKey`.

Kunci publishable memang boleh terlihat publik, karena hak akses dijaga aturan di database. **Jangan pernah** menaruh kunci `secret` atau `service_role` di GitHub.

## 3. Aktifkan pengiriman email (wajib)

Pendaftar harus mengonfirmasi emailnya. Ini yang membuat login Google dan login kata sandi aman digabung ke akun yang sama, dan membuat fitur **Lupa kata sandi** bekerja. Email bawaan Supabase hanya terkirim ke anggota tim proyek Supabase, jadi pakai Gmail komunitas (gratis).

1. Di akun Gmail komunitas, aktifkan **Verifikasi 2 Langkah**, lalu buat **Sandi Aplikasi** di https://myaccount.google.com/apppasswords. Salin 16 hurufnya.
2. Di Supabase, buka **Authentication > Emails > SMTP Settings**, nyalakan **Enable custom SMTP**:
   - Sender email: alamat Gmail itu, Sender name: `Wana Aksara Indonesia`
   - Host `smtp.gmail.com`, Port `465`
   - Username: alamat Gmail itu, Password: sandi aplikasi tadi
3. Buka **Authentication > Sign In / Providers > Email** dan pastikan **Confirm email** menyala.

## 4. Aktifkan masuk dengan Google

1. Buka https://console.cloud.google.com, buat proyek baru (misalnya `wana-aksara`).
2. Buka **Google Auth Platform**. Isi nama aplikasi, email dukungan, dan pilih **External**. Di bagian **Audience**, tekan **Publish app** supaya semua akun Google bisa masuk.
3. Buka **Clients > Create client**, pilih **Web application**:
   - **Authorized JavaScript origins**: `https://wanaksaraid.github.io`
   - **Authorized redirect URIs**: salin **Callback URL** dari Supabase (**Authentication > Sign In / Providers > Google**), bentuknya `https://xxxx.supabase.co/auth/v1/callback`
4. Salin **Client ID** dan **Client secret**, tempel di halaman Google tadi di Supabase, lalu nyalakan **Enable Sign in with Google**.

Orang yang sudah daftar dengan email lalu masuk dengan Google memakai email yang sama akan masuk ke akun yang sama.

## 5. Jadikan dirimu admin

1. Buka halaman **Masuk > Daftar** di situs. Daftar dengan email komunitas dan username `wanawani`, lalu konfirmasi email.
2. Di **SQL Editor**, jalankan baris ini:

```sql
update public.profil set peran = 'admin', divisi = 'General Coordinator' where username = 'wanawani';
```

3. Muat ulang dashboard. Persetujuan berikutnya cukup dari menu **Anggota**.

## 6. Pasang email "akun sudah aktif"

Saat admin menerima pendaftar, dashboard memanggil fungsi `kirim-verifikasi` di Supabase. Fungsi ini mengirim email berisi sapaan, username, cara masuk (Google atau username dan kata sandi), dan hal yang bisa dilakukan sesuai peran.

1. Di akun Gmail komunitas, nyalakan Verifikasi 2 Langkah, lalu buat **Sandi Aplikasi** di myaccount.google.com/apppasswords. Simpan 16 hurufnya.
2. Supabase > **Edge Functions** > **Secrets**, tambahkan:
   - `GMAIL_USER` = alamat Gmail komunitas
   - `GMAIL_APP_PASSWORD` = Sandi Aplikasi tadi
3. Supabase > **Edge Functions** > **Deploy a new function** > **Via Editor**. Beri nama persis `kirim-verifikasi`, hapus contoh kodenya, tempel seluruh isi `supabase/functions/kirim-verifikasi/index.ts`, lalu **Deploy function**.
4. Uji: di dashboard > Anggota, klik **Kirim ulang email verifikasi** pada salah satu akun.

Kata sandi pengguna tidak ikut dikirim. Supabase menyimpannya dalam bentuk acak (hash), jadi tidak ada yang bisa membacanya, termasuk admin. Email hanya menyebut "kata sandi yang kamu buat saat mendaftar" dan cara memakai **Lupa kata sandi?**.

Kalau email tidak sampai, buka Edge Functions > kirim-verifikasi > **Logs** untuk melihat pesan galatnya. Jangan pernah menaruh Sandi Aplikasi di GitHub.

## 7. Fitur baru di versi ini

- **Pendaftaran lengkap**: nama, panggilan, tempat dan tanggal lahir, jenis kelamin, asal instansi (umum atau perguruan tinggi), HP, email, alamat, foto, Instagram, LinkedIn, username, kata sandi. Daftar kampus diambil dari data PDDikti (September 2024, 6.531 perguruan tinggi). Jurusan berupa saran yang bisa diketik bebas, karena belum ada data jurusan per kampus yang terbuka.
- **Daftar lewat Google**: akun Google baru diminta melengkapi data di dashboard sebelum diverifikasi admin.
- **Profil**: klik kotak nama di kiri bawah dashboard untuk melihat, mengubah profil, foto, dan kata sandi.
- **Peta dan statistik proyek di halaman depan**: diambil dari menu Proyek. Isi **Jumlah pohon ditanam**, **Luas area**, dan **Titik GPS** di form proyek. Pilih "Tidak" pada "Tampil di halaman depan situs" untuk proyek internal. Jumlah relawan dihitung otomatis dari pendaftaran proyek.
- **Hapus akun**: admin bisa menghapus akun bukan-admin lewat dashboard > Anggota > klik nama > Hapus akun. Emailnya lalu bisa dipakai mendaftar lagi.
- **Kalender**: admin mengisi agenda (merah rapat, kuning kegiatan, warna proyek untuk agenda proyek), bisa satu hari atau rentang beberapa hari. Pengurus hanya melihat.
- **Kajian PDF**: pengurus mengunggah kajian atau policy brief berupa PDF dan mengajukannya. Admin memilih Rilis (langsung tampil di situs) atau Tolak (dengan alasan). PDF bisa dibaca langsung di halaman kajian.

## 8. Galeri, mitra, dan dua bahasa

- **Galeri**: dashboard > Galeri > **Unggah banyak foto**. Foto diperkecil otomatis. Sembilan foto teratas (urutan terkecil) tampil di beranda; semua foto ada di halaman Galeri.
- **Mitra**: tampil di halaman Tentang Kami. Kelola lewat dashboard > Mitra > Tambah mitra. Isi nama, logo (PNG transparan paling bagus), kategori, situs web, dan bentuk kolaborasi. Kategori otomatis menjadi tombol saring di beranda.
- **Dua bahasa**: pengunjung memilih ID atau EN di menu atas. Teks situs sudah diterjemahkan. Untuk isi dari database (artikel, kajian, kegiatan, proyek, galeri, mitra), isi kolom "(English)" di form dashboard. Kalau kosong, versi Indonesia yang tampil, dan halaman artikel memberi catatan bahwa tulisan belum tersedia dalam bahasa Inggris. Dashboard dan halaman Masuk tetap berbahasa Indonesia.

## 9. Data proyek, keuangan, laporan publik, dan Learning Hub

**Siapa mengisi apa.** Buka dashboard > Proyek > pilih proyek > tab **Tim proyek**. Admin (atau koordinator proyek) menambahkan pengurus dan mencentang modul yang mereka isi: Kegiatan & peserta, Penanaman, Pemantauan tanaman, Kondisi tapak, Dokumentasi, Keuangan, atau Koordinator (boleh semua). Setiap isian otomatis tersimpan di proyek yang sama, jadi semua data lapangan dan keuangan terkumpul di satu proyek. Pengurus lain tetap bisa melihat data lapangan, tapi hanya yang ditugaskan yang bisa mengisi.

**Data awal** (latar belakang, tujuan, ruang lingkup, kondisi awal, foto, luas, target bibit, jenis, jarak tanam, target peserta) diisi lewat tombol **Ubah proyek**.

**Data lapangan** ada di tab Data lapangan. Persen hidup dihitung otomatis: bibit hidup ÷ bibit ditanam × 100, dengan bibit ditanam diambil dari penanaman di blok yang sama. Karena itu tulis nama blok yang sama saat penanaman dan pemantauan. Foto dokumentasi membaca lokasi GPS dari foto (aktifkan lokasi di kamera HP); kalau tidak ada, pakai tombol "Pakai lokasi saya sekarang". Video cukup berupa tautan YouTube atau Google Drive.

**Keuangan** (RAB vs realisasi, transaksi, bukti, pencairan) hanya terlihat oleh admin, divisi General Coordinator dan Financial Operations Officer, serta pengurus yang ditugaskan di modul Keuangan. Nota dan bukti disimpan di tempat privat (bucket `arsip`). Status pencairan hanya bisa diubah admin. Alat dengan harga satuan di atas Rp5.000.000 akan ditandai sampai ada penawaran dari minimal 2 pemasok.

**Laporan publik.** Di halaman depan, klik **Lihat laporan** pada daftar proyek atau titik peta. Panel dari kanan menampilkan data awal, penanaman, persen hidup, kondisi tapak, linimasa kegiatan, dan dokumentasi. Keuangan, daftar hadir, dan nomor HP tidak pernah ikut tampil.

**Pendaftaran proyek.** Anggota dan pengurus mendaftar lewat menu **Pendaftaran Proyek**. Pendaftar tidak langsung ikut: admin menyeleksi di menu **Seleksi pendaftar** (atau di halaman proyek) dengan tombol Terima atau Tolak. Yang diterima melihat tombol **Gabung grup WhatsApp**; yang ditolak diberi tahu bahwa mereka bisa ikut proyek lain, beserta pesan admin bila diisi. Link grup diisi di halaman proyek > Atur formulir, dan hanya terlihat oleh pendaftar yang diterima, pengurus, dan admin.

**Learning Hub.** Admin menambah materi di dashboard > Learning Hub: bacaan (narasi), video YouTube, atau PDF. Anggota dan pengurus bisa membacanya dan menandai materi yang sudah dipelajari. Materi berstatus draf hanya terlihat admin.

**Tim otomatis.** Saat admin menyetujui seseorang sebagai pengurus, namanya otomatis masuk menu Tim dalam keadaan tersembunyi. Cek datanya, lalu klik **Tampilkan** supaya muncul di halaman Tentang Kami. Nama, foto, jabatan, dan LinkedIn ikut berubah kalau pengurus mengubah profilnya.

## Peran dan hak akses

Pendaftar baru berstatus **Menunggu**. Admin menerimanya sebagai **Anggota** atau **Pengurus**. Pengurus wajib punya divisi, sedangkan admin boleh punya divisi.

| | Menunggu | Anggota | Pengurus | Admin |
| --- | --- | --- | --- | --- |
| Melihat proyek, peta lokasi, dan poin SDGs | | Ya | Ya | Ya |
| Mendaftar proyek yang pendaftarannya dibuka | | Ya | Ya | Ya |
| Menulis dan mengajukan artikel (tidak menerbitkan) | | Ya | Ya | Ya |
| Menulis dan mengajukan kajian | | | Ya | Ya |
| Memberi tugas ke pengurus lain, mengumpulkan tugas | | | Ya | Ya |
| Mengajukan COPM Surat dan COPM Design | | | Ya | Ya |
| Membuat dan mengubah proyek, mengatur formulir pendaftaran | | | | Ya |
| Menyunting dan menerbitkan tulisan | | | | Ya |
| Mengisi nomor dan status surat, PIC dan status desain | | | | Ya |
| Mengatur kegiatan, tim, pesan masuk, dan akun | | | | Ya |

**Tugas** hanya terlihat oleh pemberi tugas, penerimanya, dan admin. Penerima mengumpulkan tautan hasil kerja, lalu statusnya otomatis menjadi Dikerjakan. Hanya pemberi tugas atau admin yang bisa memindahkannya ke Selesai.

**COPM Surat** hanya terlihat oleh pengajunya dan admin. Admin mengunggah surat yang sudah jadi (PDF, Word, JPG, atau PNG, paling besar 10 MB) lewat tombol **Unggah** di kolom Surat jadi, lalu pengaju bisa mengunduhnya. Berkas surat disimpan di tempat privat, jadi tidak bisa dibuka orang lain walaupun tahu alamatnya. **COPM Design** terlihat oleh semua pengurus supaya antrean desain bisa dipantau bersama. Pengaju bisa mengubah atau menghapus ajuannya selama admin belum memprosesnya.

**Peta lokasi** memakai OpenStreetMap. Titik GPS bisa diambil dari Google Maps: klik kanan pada lokasi, lalu klik angka koordinat untuk menyalinnya.

Status **Nonaktif** menutup dashboard untuk akun itu tanpa menghapusnya. Pakai untuk pendaftar yang ditolak atau anggota yang keluar.

Daftar divisi ada di `database/skema.sql` dan `js/konten-awal.js`. Kalau suatu saat berubah, ubah keduanya, lalu jalankan ulang `skema.sql`.

## Supaya data tidak hilang

- Supabase gratis **menjeda** proyek yang sepi selama seminggu. Datanya tetap ada. Kalau terjadi, buka Supabase dan tekan **Restore project**.
- `.github/workflows/cadangan.yml` menyalin konten publik ke `cadangan/data.json` setiap hari. Ini sekaligus membuat database tetap aktif, walaupun Supabase tidak menjaminnya. Coba jalankan sekali lewat tab **Actions > Cadangan harian > Run workflow**.
- Bila database tidak bisa dihubungi, halaman publik otomatis memakai cadangan itu.
- Proyek, tugas, pesan, dan anggota **tidak** ikut dicadangkan ke GitHub karena repositorinya publik. Sebulan sekali, unduh lewat **Table Editor > Export > CSV** di Supabase.
- Gambar yang diunggah tersimpan di Supabase Storage. Simpan berkas aslinya di Drive.

## Pertanyaan umum

**Anggota lupa kata sandi.** Di halaman Masuk, tulis emailnya lalu tekan **Lupa kata sandi?**. Tautan pembuatan kata sandi baru akan dikirim ke email itu. Anggota yang daftar lewat Google bisa membuat kata sandi di **Akun saya** supaya bisa juga masuk dengan username.

**Catatan privasi.** Login dengan username mencari email pemilik username itu. Orang yang menebak username seseorang bisa mengetahui emailnya, jadi sarankan anggota tidak memakai username yang mudah ditebak bila emailnya ingin dirahasiakan.

**Mengganti teks beranda.** Sunting `index.html`. Artikel, kajian, kegiatan, dan tim diatur dari dashboard.

**Mengganti warna.** Ubah daftar warna di bagian atas `css/gaya.css`.

**Mengganti kontak.** Ubah `js/config.js` (kaki halaman) dan bagian kontak di `index.html`.

**Mencoba di komputer sendiri.** Pakai ekstensi *Live Server* di VS Code, lalu buka `index.html`.

## Isi folder

| Bagian | Isi |
| --- | --- |
| `index.html`, `artikel.html`, `kajian.html`, `kegiatan.html`, `baca.html` | Halaman publik |
| `masuk.html`, `dashboard.html` | Login dan dashboard |
| `js/config.js` | Pengaturan database dan kontak |
| `js/situs.js` | Menu, kaki halaman, serta animasi GSAP, Motion, dan Lenis |
| `database/skema.sql` | Struktur dan aturan akses database |
| `cadangan/` | Cadangan konten |
| `vendor/` | Pustaka: GSAP 3.15, Motion 15, Lenis 1.3, Supabase JS 2, Marked, DOMPurify |

## Merevisi situs setelah terbit

- **Isi situs** (artikel, kajian, kegiatan, tim dan LinkedIn-nya, proyek): ubah dari dashboard. Langsung tampil, tanpa GitHub.
- **Tampilan atau kode**: sunting berkasnya di GitHub (buka berkas, ikon pensil, **Commit changes**), atau minta Claude yang mengubah dan mengunggahnya kalau GitHub sudah disambungkan ke Claude. Perubahan tampil satu sampai dua menit kemudian. Kalau belum berubah, muat ulang dengan Ctrl + Shift + R.
- Riwayat setiap perubahan tersimpan di tab **Commits**, jadi versi lama selalu bisa dikembalikan.

## 10. Lencana apresiasi penulis

Anggota dan pengurus mendapat lencana secara otomatis. Tidak ada yang perlu diisi admin: lencana dihitung dari tulisan yang sudah **diterbitkan** (menu Artikel di dashboard), materi Learning Hub yang ditandai selesai, dan pendaftaran proyek yang diterima. Tidak perlu menjalankan SQL baru.

**Tingkat penulis** (jumlah artikel + kajian yang terbit), mengikuti tahap tumbuh pohon:

| Tingkat | Syarat |
|---|---|
| Semai | 5 tulisan terbit |
| Pancang | 10 tulisan terbit |
| Tiang | 15 tulisan terbit |
| Pohon | 20 tulisan terbit |
| Pohon Induk | 25 tulisan terbit |

Sebelum mencapai tingkat berikutnya, medalinya terisi warna sebagian sesuai kemajuan (misalnya 3 dari 5 tulisan = 60% berwarna, sisanya abu-abu).

**Lencana khusus**: Pena Pertama (mengirim tulisan pertama), Pengkaji (kajian pertama terbit), Dwibahasa (tulisan terbit dengan judul bahasa Inggris), Penjelajah Topik (terbit di 3 topik), Konsisten (terbit di 3 bulan berbeda), Pembelajar (5 materi Learning Hub selesai), Relawan Lapangan (diterima di proyek).

Tempat lencana muncul:
- Dashboard > **Lencana**: semua lencana (yang belum didapat tampak abu-abu dengan syaratnya) dan **Papan penulis** (10 penulis dengan tulisan terbit terbanyak).
- Ringkasan: panel "Lencanamu" dengan kemajuan menuju tingkat berikutnya.
- Profil anggota (klik nama di menu Anggota).
- Halaman baca tulisan: tingkat penulis tampil di samping nama penulis.
- Saat seseorang mendapat lencana baru, muncul ucapan selamat ketika ia membuka dashboard.

Lencana hanya menghitung tulisan yang dikirim lewat akun penulisnya sendiri. Tulisan yang diunggah admin atas nama orang lain tercatat sebagai milik admin.

## 11. Learning Hub: sasaran materi dan sampul PDF

Saat menambah atau mengubah materi, pilih **Untuk siapa**:
- **Semua**: terlihat oleh anggota dan pengurus.
- **Anggota saja**: hanya anggota yang melihatnya.
- **Pengurus saja**: hanya pengurus yang melihatnya.

Admin selalu melihat semua materi. Kartu materi yang khusus diberi label "Khusus anggota" atau "Khusus pengurus". Aturan ini juga dijaga di database, jadi materi khusus pengurus tidak bisa dibuka anggota walaupun ia tahu alamatnya. Fitur ini butuh SQL terbaru (kolom `belajar.sasaran`).

Materi yang punya berkas PDF otomatis memakai **halaman pertama PDF sebagai sampul** di kartu Learning Hub. Jadi buat halaman pertama PDF sebagai sampul yang menarik.
