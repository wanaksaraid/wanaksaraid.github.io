-- ============================================================
-- DATABASE WANA AKSARA INDONESIA (Supabase / PostgreSQL)
-- Cara pakai: Supabase > SQL Editor > New query > tempel semua > Run.
-- Aman dijalankan ulang: tidak menghapus data yang sudah ada.
-- ============================================================

-- ---------- Tabel ----------
create table if not exists public.profil (
  id uuid primary key references auth.users(id) on delete cascade,
  nama text not null default '' check (char_length(nama) <= 120),
  email text,
  peran text not null default 'menunggu',
  dibuat timestamptz not null default now()
);
-- Kolom tambahan (aman untuk database lama)
alter table public.profil add column if not exists username text;
alter table public.profil add column if not exists divisi text;
alter table public.profil drop constraint if exists profil_peran_check;
alter table public.profil add constraint profil_peran_check
  check (peran in ('menunggu','anggota','pengurus','admin','nonaktif'));
alter table public.profil drop constraint if exists profil_username_check;
alter table public.profil add constraint profil_username_check
  check (username ~ '^[a-z0-9_.]{3,30}$');
alter table public.profil drop constraint if exists profil_divisi_check;
alter table public.profil add constraint profil_divisi_check check (divisi is null or divisi in (
  'General Coordinator',
  'Administrative & Digital Operations',
  'Financial Operations Officer',
  'Strategic Program Officer',
  'Strategic Research Officer',
  'Forestry & Conservation Hub',
  'Ecology & Climate Hub',
  'Environmental Law & Policy Hub',
  'Sustainable Agriculture Hub'));
create unique index if not exists profil_username_unik on public.profil (username);

create table if not exists public.tulisan (
  id uuid primary key default gen_random_uuid(),
  jenis text not null check (jenis in ('artikel','kajian')),
  slug text not null unique,
  judul text not null,
  ringkasan text not null default '',
  isi text not null default '',
  topik text not null default '',
  penulis text not null default '',
  sumber text not null default '',
  sampul text not null default '',
  berkas text not null default '',
  tanggal date not null default current_date,
  status text not null default 'draf',
  pembuat uuid default auth.uid() references public.profil(id) on delete set null,
  dibuat timestamptz not null default now(),
  diubah timestamptz not null default now()
);
alter table public.tulisan drop constraint if exists tulisan_status_check;
alter table public.tulisan add constraint tulisan_status_check check (status in ('draf','diajukan','terbit'));

create table if not exists public.kegiatan (
  id uuid primary key default gen_random_uuid(),
  judul text not null,
  deskripsi text not null default '',
  lokasi text not null default '',
  mulai date, selesai date,
  status text not null default 'rencana' check (status in ('rencana','berjalan','selesai')),
  sampul text not null default '',
  terbit boolean not null default true,
  urutan int not null default 0,
  dibuat timestamptz not null default now()
);

create table if not exists public.tim (
  id uuid primary key default gen_random_uuid(),
  nama text not null,
  jabatan text not null default '',
  foto text not null default '',
  linkedin text not null default '',
  urutan int not null default 0,
  dibuat timestamptz not null default now()
);
alter table public.tim add column if not exists linkedin text not null default '';

create table if not exists public.proyek (
  id uuid primary key default gen_random_uuid(),
  nama text not null,
  deskripsi text not null default '',
  status text not null default 'rencana' check (status in ('rencana','berjalan','tertunda','selesai')),
  penanggung text not null default '',
  mulai date, tenggat date,
  dibuat timestamptz not null default now()
);

create table if not exists public.tugas (
  id uuid primary key default gen_random_uuid(),
  proyek_id uuid not null references public.proyek(id) on delete cascade,
  judul text not null,
  petugas text not null default '',
  tenggat date,
  status text not null default 'belum' check (status in ('belum','dikerjakan','selesai')),
  dibuat timestamptz not null default now()
);

create table if not exists public.catatan (
  id uuid primary key default gen_random_uuid(),
  proyek_id uuid not null references public.proyek(id) on delete cascade,
  isi text not null,
  penulis text not null default '',
  pembuat uuid default auth.uid() references public.profil(id) on delete set null,
  dibuat timestamptz not null default now()
);

create table if not exists public.pesan (
  id uuid primary key default gen_random_uuid(),
  nama text not null check (char_length(nama) between 1 and 120),
  email text not null check (char_length(email) between 5 and 200),
  isi text not null check (char_length(isi) between 1 and 4000),
  dibaca boolean not null default false,
  dibuat timestamptz not null default now()
);

-- ---------- Tambahan: data diri anggota ----------
alter table public.profil add column if not exists panggilan text not null default '';
alter table public.profil add column if not exists tempat_lahir text not null default '';
alter table public.profil add column if not exists tanggal_lahir date;
alter table public.profil add column if not exists kelamin text not null default '';
alter table public.profil add column if not exists instansi_jenis text not null default '';
alter table public.profil add column if not exists instansi text not null default '';
alter table public.profil add column if not exists kampus text not null default '';
alter table public.profil add column if not exists jurusan text not null default '';
alter table public.profil add column if not exists hp text not null default '';
alter table public.profil add column if not exists alamat text not null default '';
alter table public.profil add column if not exists foto text not null default '';
alter table public.profil add column if not exists instagram text not null default '';
alter table public.profil add column if not exists linkedin text not null default '';
alter table public.profil add column if not exists email_terkonfirmasi boolean not null default false;
alter table public.profil drop constraint if exists profil_data_check;
alter table public.profil add constraint profil_data_check check (
  kelamin in ('','Laki-laki','Perempuan') and instansi_jenis in ('','umum','pt')
  and char_length(panggilan) <= 40 and char_length(tempat_lahir) <= 80 and char_length(alamat) <= 500
  and char_length(instansi) <= 200 and char_length(kampus) <= 200 and char_length(jurusan) <= 200
  and hp ~ '^[0-9+ -]{0,20}$' and instagram ~ '^[A-Za-z0-9._]{0,30}$' and linkedin ~ '^[A-Za-z0-9_-]{0,100}$'
  and (foto = '' or foto like 'https://%' or foto like 'data:image/%'));

-- ---------- Tambahan: detail proyek, tugas per orang, pendaftaran, COPM ----------
alter table public.proyek add column if not exists lokasi text not null default '';
alter table public.proyek add column if not exists lat double precision;
alter table public.proyek add column if not exists lng double precision;
alter table public.proyek add column if not exists sdgs int[] not null default '{}';
alter table public.proyek add column if not exists program text not null default '';
alter table public.proyek add column if not exists pendaftaran_buka boolean not null default false;
alter table public.proyek add column if not exists formulir jsonb not null default '[]'::jsonb;
alter table public.proyek drop constraint if exists proyek_detail_check;
alter table public.proyek add constraint proyek_detail_check check (
  (lat is null or lat between -90 and 90) and (lng is null or lng between -180 and 180)
  and sdgs <@ '{1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17}'::int[] and jsonb_typeof(formulir) = 'array');

alter table public.tugas add column if not exists deskripsi text not null default '';
alter table public.tugas add column if not exists petugas_id uuid references public.profil(id) on delete set null;
alter table public.tugas add column if not exists pembuat uuid default auth.uid() references public.profil(id) on delete set null;
alter table public.tugas add column if not exists prioritas text not null default 'sedang';
alter table public.tugas add column if not exists tautan text not null default '';
alter table public.tugas add column if not exists dikumpulkan timestamptz;
alter table public.tugas drop constraint if exists tugas_detail_check;
alter table public.tugas add constraint tugas_detail_check check (
  prioritas in ('tinggi','sedang','rendah') and (tautan = '' or tautan ~* '^https?://'));
create index if not exists tugas_petugas on public.tugas (petugas_id);

create table if not exists public.pendaftaran (
  id uuid primary key default gen_random_uuid(),
  proyek_id uuid not null references public.proyek(id) on delete cascade,
  pembuat uuid not null default auth.uid() references public.profil(id) on delete cascade,
  nama text not null default '',
  jawaban jsonb not null default '{}'::jsonb check (jsonb_typeof(jawaban) = 'object'),
  dibuat timestamptz not null default now(),
  unique (proyek_id, pembuat)
);

create table if not exists public.surat (
  id uuid primary key default gen_random_uuid(),
  nomor text not null default '',
  perihal text not null check (char_length(perihal) between 1 and 300),
  tanggal_isi date not null default current_date,
  tujuan text not null check (char_length(tujuan) between 1 and 300),
  lampiran boolean not null default false,
  tanggal_surat date,
  catatan text not null default '',
  status text not null default 'diajukan' check (status in ('diajukan','diproses','selesai','ditolak')),
  pembuat uuid default auth.uid() references public.profil(id) on delete set null,
  pengaju text not null default '',
  dibuat timestamptz not null default now()
);

alter table public.surat add column if not exists berkas text not null default '';
alter table public.surat add column if not exists nama_berkas text not null default '';

create table if not exists public.desain (
  id uuid primary key default gen_random_uuid(),
  tenggat date not null,
  divisi text not null,
  nama text not null default '',
  jenis text not null check (jenis in ('Carousel','Infografis','Artikel','Story','Reels','Single post')),
  prioritas text not null default 'Medium' check (prioritas in ('High','Medium','Low')),
  judul text not null check (char_length(judul) between 1 and 300),
  isi text not null default '',
  pic_id uuid references public.profil(id) on delete set null,
  pic text not null default '',
  status text not null default 'To Do' check (status in ('To Do','In Progress','In Review','Done')),
  unggah text not null default 'Queue' check (unggah in ('Done','Queue')),
  pembuat uuid default auth.uid() references public.profil(id) on delete set null,
  dibuat timestamptz not null default now()
);

alter table public.tulisan add column if not exists catatan_admin text not null default '';
alter table public.tulisan drop constraint if exists tulisan_status_check;
alter table public.tulisan add constraint tulisan_status_check check (status in ('draf','diajukan','ditolak','terbit'));

alter table public.proyek add column if not exists warna text not null default '';
-- Capaian yang ditampilkan di halaman depan
alter table public.proyek add column if not exists pohon int not null default 0;
alter table public.proyek add column if not exists luas numeric(12,2);
alter table public.proyek add column if not exists publik boolean not null default true;
do $c$ begin
  if not exists (select 1 from pg_constraint where conname = 'proyek_capaian_check') then
    alter table public.proyek add constraint proyek_capaian_check check (pohon >= 0 and (luas is null or luas >= 0));
  end if;
end $c$;

create table if not exists public.agenda (
  id uuid primary key default gen_random_uuid(),
  tanggal date not null,
  mulai time,
  selesai time,
  judul text not null check (char_length(judul) between 1 and 200),
  jenis text not null default 'rapat' check (jenis in ('rapat','kegiatan','proyek')),
  proyek_id uuid references public.proyek(id) on delete set null,
  warna text not null default '' check (warna = '' or warna ~ '^#[0-9A-Fa-f]{6}$'),
  lokasi text not null default '',
  catatan text not null default '',
  pembuat uuid default auth.uid() references public.profil(id) on delete set null,
  dibuat timestamptz not null default now()
);
create index if not exists agenda_tanggal on public.agenda (tanggal);
-- Agenda bisa berlangsung beberapa hari: tanggal = mulai, sampai = hari terakhir (kosong jika satu hari)
alter table public.agenda add column if not exists sampai date;
do $c$ begin
  if not exists (select 1 from pg_constraint where conname = 'agenda_sampai_check') then
    alter table public.agenda add constraint agenda_sampai_check check (sampai is null or sampai >= tanggal);
  end if;
end $c$;

create index if not exists tulisan_terbit on public.tulisan (jenis, status, tanggal desc);

-- ---------- Versi bahasa Inggris (opsional; kalau kosong, situs memakai versi Indonesia) ----------
alter table public.tulisan add column if not exists judul_en text not null default '';
alter table public.tulisan add column if not exists ringkasan_en text not null default '';
alter table public.tulisan add column if not exists isi_en text not null default '';
alter table public.kegiatan add column if not exists judul_en text not null default '';
alter table public.kegiatan add column if not exists deskripsi_en text not null default '';
alter table public.proyek add column if not exists nama_en text not null default '';
alter table public.proyek add column if not exists deskripsi_en text not null default '';

-- ---------- Mitra kolaborasi ----------
create table if not exists public.mitra (
  id uuid primary key default gen_random_uuid(),
  nama text not null check (char_length(nama) between 1 and 150),
  logo text not null default '',
  tautan text not null default '' check (tautan = '' or tautan ~* '^https?://'),
  kategori text not null default '',
  deskripsi text not null default '',
  deskripsi_en text not null default '',
  urutan int not null default 0,
  tampil boolean not null default true,
  dibuat timestamptz not null default now()
);

-- ---------- Galeri ----------
create table if not exists public.galeri (
  id uuid primary key default gen_random_uuid(),
  gambar text not null check (gambar ~* '^(https?://|aset/)'),
  judul text not null default '',
  judul_en text not null default '',
  kategori text not null default '',
  tanggal date,
  urutan int not null default 0,
  dibuat timestamptz not null default now()
);
create index if not exists galeri_urut on public.galeri (urutan, tanggal desc);

-- ---------- Instagram: diisi otomatis oleh Edge Function sinkron-instagram ----------
create table if not exists public.instagram (
  id text primary key,
  jenis text not null default 'IMAGE',
  keterangan text not null default '',
  gambar text not null default '',
  tautan text not null default '',
  waktu timestamptz,
  disimpan timestamptz not null default now()
);
create index if not exists instagram_waktu on public.instagram (waktu desc);
-- Token Instagram disimpan di sini, hanya bisa dibaca fungsi server (service role)
create table if not exists public.rahasia (
  kunci text primary key,
  nilai text not null default '',
  diubah timestamptz not null default now()
);
create index if not exists tugas_proyek on public.tugas (proyek_id);
create index if not exists catatan_proyek on public.catatan (proyek_id);

-- ---------- Fungsi ----------
create or replace function public.peran_saya() returns text
language sql stable security definer set search_path = '' as
$$ select peran from public.profil where id = auth.uid() $$;

-- Username unik dari permintaan pendaftar, atau dari email untuk akun Google.
create or replace function public.buat_username(saran text, email text) returns text
language plpgsql security definer set search_path = '' as $$
declare dasar text; hasil text; n int := 0;
begin
  dasar := lower(coalesce(nullif(trim(saran), ''), split_part(email, '@', 1), 'anggota'));
  dasar := left(regexp_replace(dasar, '[^a-z0-9_.]', '', 'g'), 24);
  if char_length(dasar) < 3 then dasar := dasar || 'anggota'; end if;
  hasil := dasar;
  while exists (select 1 from public.profil where username = hasil) loop
    n := n + 1; hasil := dasar || n;
  end loop;
  return hasil;
end $$;

-- Setiap pendaftar baru (email atau Google) otomatis punya profil berstatus "menunggu".
create or replace function public.teks_meta(m jsonb, k text, n int) returns text
language sql immutable set search_path = '' as
$$ select left(trim(coalesce(m->>k, '')), n) $$;

create or replace function public.buat_profil() returns trigger
language plpgsql security definer set search_path = '' as $$
declare m jsonb := coalesce(new.raw_user_meta_data, '{}'::jsonb); tl date; ft text;
begin
  begin tl := nullif(m->>'tanggal_lahir', '')::date; exception when others then tl := null; end;
  ft := public.teks_meta(m, 'foto', 500);
  if ft not like '%/storage/v1/object/public/foto/daftar/%' then ft := ''; end if;
  insert into public.profil (id, nama, email, username, panggilan, tempat_lahir, tanggal_lahir, kelamin,
    instansi_jenis, instansi, kampus, jurusan, hp, alamat, foto, instagram, linkedin, email_terkonfirmasi)
  values (new.id,
    left(coalesce(nullif(m->>'nama', ''), m->>'full_name', m->>'name', ''), 120),
    new.email,
    public.buat_username(m->>'username', new.email),
    public.teks_meta(m, 'panggilan', 40), public.teks_meta(m, 'tempat_lahir', 80), tl,
    case when m->>'kelamin' in ('Laki-laki','Perempuan') then m->>'kelamin' else '' end,
    case when m->>'instansi_jenis' in ('umum','pt') then m->>'instansi_jenis' else '' end,
    public.teks_meta(m, 'instansi', 200), public.teks_meta(m, 'kampus', 200), public.teks_meta(m, 'jurusan', 200),
    case when m->>'hp' ~ '^[0-9+ -]{6,20}$' then m->>'hp' else '' end,
    public.teks_meta(m, 'alamat', 500), ft,
    case when m->>'instagram' ~ '^[A-Za-z0-9._]{1,30}$' then m->>'instagram' else '' end,
    case when m->>'linkedin' ~ '^[A-Za-z0-9_-]{1,100}$' then m->>'linkedin' else '' end,
    new.email_confirmed_at is not null)
  on conflict (id) do nothing;
  return new;
end $$;
drop trigger if exists saat_pengguna_baru on auth.users;
create trigger saat_pengguna_baru after insert on auth.users
for each row execute function public.buat_profil();

-- Email dan status konfirmasinya ikut diperbarui di profil
create or replace function public.sinkron_email() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  update public.profil set email = new.email, email_terkonfirmasi = new.email_confirmed_at is not null
  where id = new.id and (email is distinct from new.email or email_terkonfirmasi <> (new.email_confirmed_at is not null));
  return new;
end $$;
drop trigger if exists saat_email_berubah on auth.users;
create trigger saat_email_berubah after update of email, email_confirmed_at on auth.users
for each row execute function public.sinkron_email();
update public.profil p set email_terkonfirmasi = u.email_confirmed_at is not null from auth.users u where u.id = p.id;

-- Akun login yang belum punya profil (misalnya profilnya pernah terhapus) dibuatkan lagi
-- supaya muncul di dashboard sebagai "menunggu"
do $b$ declare u record; begin
  for u in select * from auth.users a where not exists (select 1 from public.profil p where p.id = a.id) loop
    insert into public.profil (id, nama, email, username, email_terkonfirmasi)
    values (u.id, left(coalesce(nullif(u.raw_user_meta_data->>'nama', ''), u.raw_user_meta_data->>'full_name', u.raw_user_meta_data->>'name', ''), 120),
      u.email, public.buat_username(u.raw_user_meta_data->>'username', u.email), u.email_confirmed_at is not null)
    on conflict (id) do nothing;
  end loop;
end $b$;

-- Profil lama tanpa username diberi username otomatis
update public.profil set username = public.buat_username(null, email) where username is null;
alter table public.profil alter column username set not null;

-- Hanya admin yang boleh mengubah peran dan divisi. Admin terakhir tidak bisa diturunkan.
create or replace function public.jaga_profil() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  new.username := lower(trim(new.username));
  if auth.uid() is not null and coalesce(public.peran_saya(), '') <> 'admin'
     and (new.peran, new.divisi, new.email, new.id, new.dibuat, new.email_terkonfirmasi)
         is distinct from (old.peran, old.divisi, old.email, old.id, old.dibuat, old.email_terkonfirmasi) then
    raise exception 'Hanya admin yang boleh mengubah peran dan divisi.';
  end if;
  if new.peran not in ('pengurus','admin') then new.divisi := null; end if;
  if old.peran = 'admin' and new.peran <> 'admin'
     and not exists (select 1 from public.profil where peran = 'admin' and id <> old.id) then
    raise exception 'Harus ada minimal satu admin.';
  end if;
  return new;
end $$;
drop trigger if exists jaga_profil on public.profil;
create trigger jaga_profil before update on public.profil
for each row execute function public.jaga_profil();

-- Masuk dengan username: cari email pemilik username itu.
create or replace function public.email_untuk_masuk(nama_pengguna text) returns text
language sql stable security definer set search_path = '' as
$$ select email from public.profil where username = lower(trim(nama_pengguna)) limit 1 $$;

-- Proyek untuk halaman depan: hanya kolom yang aman dilihat publik, plus jumlah relawan yang mendaftar
drop function if exists public.proyek_publik();
create or replace function public.proyek_publik() returns table (
  id uuid, nama text, deskripsi text, status text, lokasi text, lat double precision, lng double precision,
  sdgs int[], mulai date, tenggat date, warna text, pohon int, luas numeric, relawan int, nama_en text, deskripsi_en text)
language sql stable security definer set search_path = '' as $$
  select p.id, p.nama, left(p.deskripsi, 400), p.status, p.lokasi, p.lat, p.lng, p.sdgs, p.mulai, p.tenggat, p.warna,
    p.pohon, p.luas, (select count(*) from public.pendaftaran d where d.proyek_id = p.id)::int, p.nama_en, left(p.deskripsi_en, 400)
  from public.proyek p where p.publik
  order by case p.status when 'berjalan' then 0 when 'rencana' then 1 when 'tertunda' then 2 else 3 end, p.mulai desc nulls last
$$;

-- Saat masuk gagal: beri tahu sebabnya (akun tidak ada, belum konfirmasi email, atau akun Google tanpa kata sandi)
create or replace function public.cek_masuk(nama_pengguna text) returns text
language sql stable security definer set search_path = '' as $$
  select case when u.id is null then 'tidak_ada'
    when coalesce(u.encrypted_password, '') = '' then 'tanpa_sandi'
    when u.email_confirmed_at is null then 'belum_konfirmasi'
    else 'ada' end
  from (select 1) x
  left join auth.users u on u.id = (select p.id from public.profil p where p.username = lower(trim(nama_pengguna)) limit 1)
    or lower(u.email) = lower(trim(nama_pengguna))
  limit 1
$$;

-- Admin bisa mengonfirmasi email pengguna secara manual (kalau email konfirmasi tidak sampai)
create or replace function public.konfirmasi_email(target uuid) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if coalesce(public.peran_saya(), '') <> 'admin' then raise exception 'Hanya admin yang boleh mengonfirmasi email.'; end if;
  update auth.users set email_confirmed_at = coalesce(email_confirmed_at, now()) where id = target;
end $$;

-- Admin menghapus akun sepenuhnya (akun login + profil), supaya emailnya bisa dipakai daftar lagi.
-- Akun admin dan akun sendiri tidak bisa dihapus.
create or replace function public.hapus_akun(target uuid) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if coalesce(public.peran_saya(), '') <> 'admin' then raise exception 'Hanya admin yang boleh menghapus akun.'; end if;
  if target = auth.uid() then raise exception 'Kamu tidak bisa menghapus akunmu sendiri.'; end if;
  if exists (select 1 from public.profil where id = target and peran = 'admin') then
    raise exception 'Akun admin tidak bisa dihapus. Turunkan dulu perannya.';
  end if;
  delete from auth.users where id = target;
end $$;

create or replace function public.username_tersedia(nama_pengguna text) returns boolean
language sql stable security definer set search_path = '' as
$$ select lower(trim(nama_pengguna)) ~ '^[a-z0-9_.]{3,30}$'
     and not exists (select 1 from public.profil where username = lower(trim(nama_pengguna))) $$;

create or replace function public.catat_ubah() returns trigger
language plpgsql set search_path = '' as $$ begin new.diubah = now(); return new; end $$;
drop trigger if exists tulisan_diubah on public.tulisan;
create trigger tulisan_diubah before update on public.tulisan
for each row execute function public.catat_ubah();

-- Penahan spam formulir kontak: paling banyak 60 pesan per jam.
create or replace function public.batasi_pesan() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if (select count(*) from public.pesan where dibuat > now() - interval '1 hour') >= 60 then
    raise exception 'Terlalu banyak pesan masuk. Coba lagi nanti.';
  end if;
  new.dibaca = false; new.dibuat = now();
  return new;
end $$;
drop trigger if exists batasi_pesan on public.pesan;
create trigger batasi_pesan before insert on public.pesan
for each row execute function public.batasi_pesan();

-- Nama tampilan seseorang (nama lengkap, atau @username)
create or replace function public.nama_profil(u uuid) returns text
language sql stable security definer set search_path = '' as
$$ select coalesce(nullif(nama, ''), '@' || username) from public.profil where id = u $$;

-- Daftar pengurus untuk pilihan "tugas untuk siapa" dan PIC desain
create or replace function public.daftar_pengurus()
returns table (id uuid, nama text, username text, divisi text)
language sql stable security definer set search_path = '' as $$
  select p.id, coalesce(nullif(p.nama, ''), '@' || p.username), p.username, p.divisi
  from public.profil p
  where p.peran in ('pengurus','admin') and public.peran_saya() in ('pengurus','admin')
  order by 2 $$;

-- Kemajuan tiap proyek tanpa membuka isi tugasnya
create or replace function public.ringkasan_tugas()
returns table (proyek_id uuid, total int, selesai int)
language sql stable security definer set search_path = '' as $$
  select t.proyek_id, count(*)::int, count(*) filter (where t.status = 'selesai')::int
  from public.tugas t
  where public.peran_saya() in ('anggota','pengurus','admin')
  group by t.proyek_id $$;

-- Tugas: penerima hanya bisa mengumpulkan tautan. Pemberi tugas dan admin yang menandai selesai.
create or replace function public.jaga_tugas() returns trigger
language plpgsql security definer set search_path = '' as $$
declare r text := coalesce(public.peran_saya(), '');
begin
  if tg_op = 'INSERT' then
    if auth.uid() is not null then new.pembuat := auth.uid(); end if;
    new.tautan := ''; new.dikumpulkan := null; new.status := 'belum';
  else
    if auth.uid() is not null and r <> 'admin' and auth.uid() is distinct from old.pembuat then
      if (new.proyek_id, new.judul, new.deskripsi, new.petugas_id, new.tenggat, new.prioritas, new.pembuat)
         is distinct from (old.proyek_id, old.judul, old.deskripsi, old.petugas_id, old.tenggat, old.prioritas, old.pembuat) then
        raise exception 'Kamu hanya bisa mengumpulkan tugas ini.';
      end if;
      if new.status is distinct from old.status and new.status <> 'dikerjakan' then
        raise exception 'Hanya pemberi tugas yang bisa memindahkan status ini.';
      end if;
    end if;
    if new.tautan is distinct from old.tautan then
      new.dikumpulkan := case when new.tautan = '' then null else now() end;
      if new.tautan <> '' and new.status = 'belum' then new.status := 'dikerjakan'; end if;
    end if;
  end if;
  if new.petugas_id is not null then
    if not exists (select 1 from public.profil where id = new.petugas_id and peran in ('pengurus','admin')) then
      raise exception 'Tugas hanya bisa diberikan kepada pengurus.';
    end if;
    new.petugas := public.nama_profil(new.petugas_id);
  end if;
  return new;
end $$;
drop trigger if exists jaga_tugas on public.tugas;
create trigger jaga_tugas before insert or update on public.tugas
for each row execute function public.jaga_tugas();

-- Pendaftaran proyek: nama diambil dari profil
create or replace function public.jaga_pendaftaran() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is not null and coalesce(public.peran_saya(), '') <> 'admin' then
    if tg_op = 'INSERT' then new.pembuat := auth.uid(); new.dibuat := now();
    elsif (new.pembuat, new.proyek_id) is distinct from (old.pembuat, old.proyek_id) then
      raise exception 'Pendaftaran tidak bisa dipindahkan.';
    end if;
  end if;
  new.nama := coalesce(public.nama_profil(new.pembuat), new.nama);
  return new;
end $$;
drop trigger if exists jaga_pendaftaran on public.pendaftaran;
create trigger jaga_pendaftaran before insert or update on public.pendaftaran
for each row execute function public.jaga_pendaftaran();

-- COPM Surat: nomor dan status diisi admin
create or replace function public.jaga_surat() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is not null and coalesce(public.peran_saya(), '') <> 'admin' then
    if tg_op = 'INSERT' then
      new.nomor := ''; new.status := 'diajukan'; new.pembuat := auth.uid(); new.tanggal_isi := current_date;
      new.berkas := ''; new.nama_berkas := '';
    elsif (new.nomor, new.status, new.pembuat, new.tanggal_isi, new.berkas, new.nama_berkas)
          is distinct from (old.nomor, old.status, old.pembuat, old.tanggal_isi, old.berkas, old.nama_berkas) then
      raise exception 'Nomor, status, dan berkas surat diisi oleh admin.';
    end if;
  end if;
  if tg_op = 'INSERT' then new.pengaju := coalesce(public.nama_profil(new.pembuat), new.pengaju); end if;
  return new;
end $$;
drop trigger if exists jaga_surat on public.surat;
create trigger jaga_surat before insert or update on public.surat
for each row execute function public.jaga_surat();

-- COPM Design: PIC, status, dan unggahan diisi admin
create or replace function public.jaga_desain() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is not null and coalesce(public.peran_saya(), '') <> 'admin' then
    if tg_op = 'INSERT' then
      new.pic_id := null; new.status := 'To Do'; new.unggah := 'Queue'; new.pembuat := auth.uid();
    elsif (new.pic_id, new.status, new.unggah, new.pembuat) is distinct from (old.pic_id, old.status, old.unggah, old.pembuat) then
      raise exception 'PIC, status, dan unggahan diisi oleh admin.';
    end if;
  end if;
  new.pic := coalesce(public.nama_profil(new.pic_id), '');
  return new;
end $$;
drop trigger if exists jaga_desain on public.desain;
create trigger jaga_desain before insert or update on public.desain
for each row execute function public.jaga_desain();

-- Tulisan: catatan penolakan hanya diisi admin
create or replace function public.jaga_tulisan() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is not null and coalesce(public.peran_saya(), '') <> 'admin' then
    if tg_op = 'INSERT' then new.catatan_admin := ''; new.pembuat := auth.uid();
    else new.catatan_admin := old.catatan_admin; new.pembuat := old.pembuat; end if;
  end if;
  return new;
end $$;
drop trigger if exists jaga_tulisan on public.tulisan;
create trigger jaga_tulisan before insert or update on public.tulisan
for each row execute function public.jaga_tulisan();

-- ---------- Izin akses API ----------
-- Sejak 2026 Supabase tidak lagi membuka tabel baru secara otomatis,
-- jadi izinnya harus ditulis. Aturan RLS di bawah tetap membatasi barisnya.
grant usage on schema public to anon, authenticated;
revoke all on public.profil, public.tulisan, public.kegiatan, public.tim,
  public.proyek, public.tugas, public.catatan, public.pesan from anon, authenticated;
revoke all on public.pendaftaran, public.surat, public.desain, public.agenda from anon, authenticated;
revoke all on public.mitra, public.galeri, public.instagram, public.rahasia from anon, authenticated;
grant select on public.mitra, public.galeri, public.instagram to anon, authenticated;
grant insert, update, delete on public.mitra, public.galeri to authenticated;
grant delete on public.instagram to authenticated;
-- Fungsi server (Edge Function) menulis Instagram dan token memakai service role
grant select, insert, update, delete on public.instagram, public.rahasia to service_role;
grant select on public.tulisan, public.kegiatan, public.tim to anon, authenticated;
grant insert (nama, email, isi) on public.pesan to anon, authenticated;
grant insert, update, delete on public.tulisan, public.kegiatan, public.tim to authenticated;
grant select, insert, update, delete on public.proyek, public.tugas, public.catatan to authenticated;
grant select, delete on public.pesan to authenticated;
grant update (dibaca) on public.pesan to authenticated;
grant select, insert, update, delete on public.pendaftaran, public.surat, public.desain, public.agenda to authenticated;
revoke all on public.pendaftaran, public.surat, public.desain, public.agenda from anon;
grant select on public.profil to authenticated;
grant update (nama, username, peran, divisi, panggilan, tempat_lahir, tanggal_lahir, kelamin, instansi_jenis,
  instansi, kampus, jurusan, hp, alamat, foto, instagram, linkedin) on public.profil to authenticated;
revoke execute on function public.peran_saya(), public.buat_username(text, text), public.buat_profil(),
  public.jaga_profil(), public.batasi_pesan(), public.email_untuk_masuk(text), public.username_tersedia(text), public.hapus_akun(uuid), public.cek_masuk(text), public.konfirmasi_email(uuid) from public, anon;
grant execute on function public.hapus_akun(uuid), public.konfirmasi_email(uuid) to authenticated;
grant execute on function public.cek_masuk(text) to anon, authenticated;
revoke execute on function public.proyek_publik() from public;
grant execute on function public.proyek_publik() to anon, authenticated;
grant execute on function public.peran_saya() to anon, authenticated;
grant execute on function public.email_untuk_masuk(text), public.username_tersedia(text) to anon, authenticated;
revoke execute on function public.nama_profil(uuid), public.daftar_pengurus(), public.ringkasan_tugas(),
  public.jaga_tugas(), public.jaga_pendaftaran(), public.jaga_surat(), public.jaga_desain(),
  public.jaga_tulisan(), public.sinkron_email(), public.teks_meta(jsonb, text, int) from public, anon;
grant execute on function public.daftar_pengurus(), public.ringkasan_tugas() to authenticated;

-- ---------- Row Level Security ----------
alter table public.profil enable row level security;
alter table public.tulisan enable row level security;
alter table public.kegiatan enable row level security;
alter table public.tim enable row level security;
alter table public.proyek enable row level security;
alter table public.tugas enable row level security;
alter table public.catatan enable row level security;
alter table public.pesan enable row level security;
alter table public.pendaftaran enable row level security;
alter table public.surat enable row level security;
alter table public.desain enable row level security;
alter table public.agenda enable row level security;
alter table public.mitra enable row level security;
alter table public.galeri enable row level security;
alter table public.instagram enable row level security;
alter table public.rahasia enable row level security;

do $$ declare p record; begin
  for p in select policyname, tablename from pg_policies
    where schemaname = 'public' and policyname like 'wa\_%'
  loop execute format('drop policy %I on public.%I', p.policyname, p.tablename); end loop;
end $$;

-- Profil: setiap orang melihat dan mengubah miliknya, admin semuanya
create policy wa_profil_lihat on public.profil for select to authenticated
  using (id = (select auth.uid()) or (select public.peran_saya()) = 'admin');
create policy wa_profil_ubah on public.profil for update to authenticated
  using (id = (select auth.uid()) or (select public.peran_saya()) = 'admin')
  with check (id = (select auth.uid()) or (select public.peran_saya()) = 'admin');

-- Tulisan: publik melihat yang terbit. Anggota menulis artikel, pengurus artikel dan kajian,
-- lalu mengajukannya. Hanya admin yang menerbitkan.
create policy wa_tulisan_lihat on public.tulisan for select to anon, authenticated
  using (status = 'terbit' or (select public.peran_saya()) = 'admin'
         or (pembuat = (select auth.uid()) and (select public.peran_saya()) in ('anggota','pengurus')));
create policy wa_tulisan_tambah on public.tulisan for insert to authenticated
  with check ((select public.peran_saya()) = 'admin'
    or (pembuat = (select auth.uid()) and status in ('draf','diajukan')
        and ((select public.peran_saya()) = 'pengurus'
             or ((select public.peran_saya()) = 'anggota' and jenis = 'artikel'))));
create policy wa_tulisan_ubah on public.tulisan for update to authenticated
  using ((select public.peran_saya()) = 'admin'
    or (pembuat = (select auth.uid()) and status <> 'terbit' and (select public.peran_saya()) in ('anggota','pengurus')))
  with check ((select public.peran_saya()) = 'admin'
    or (pembuat = (select auth.uid()) and status in ('draf','diajukan')
        and ((select public.peran_saya()) = 'pengurus'
             or ((select public.peran_saya()) = 'anggota' and jenis = 'artikel'))));
create policy wa_tulisan_hapus on public.tulisan for delete to authenticated
  using ((select public.peran_saya()) = 'admin'
    or (pembuat = (select auth.uid()) and status <> 'terbit' and (select public.peran_saya()) in ('anggota','pengurus')));

-- Kegiatan dan tim: publik melihat, admin mengelola
create policy wa_kegiatan_lihat on public.kegiatan for select to anon, authenticated
  using (terbit or (select public.peran_saya()) = 'admin');
create policy wa_kegiatan_kelola on public.kegiatan for all to authenticated
  using ((select public.peran_saya()) = 'admin') with check ((select public.peran_saya()) = 'admin');
create policy wa_tim_lihat on public.tim for select to anon, authenticated using (true);
create policy wa_mitra_lihat on public.mitra for select to anon, authenticated
  using (tampil or (select public.peran_saya()) = 'admin');
create policy wa_mitra_kelola on public.mitra for all to authenticated
  using ((select public.peran_saya()) = 'admin') with check ((select public.peran_saya()) = 'admin');
create policy wa_galeri_lihat on public.galeri for select to anon, authenticated using (true);
create policy wa_galeri_kelola on public.galeri for all to authenticated
  using ((select public.peran_saya()) = 'admin') with check ((select public.peran_saya()) = 'admin');
create policy wa_instagram_lihat on public.instagram for select to anon, authenticated using (true);
create policy wa_instagram_hapus on public.instagram for delete to authenticated using ((select public.peran_saya()) = 'admin');
create policy wa_tim_kelola on public.tim for all to authenticated
  using ((select public.peran_saya()) = 'admin') with check ((select public.peran_saya()) = 'admin');

-- Proyek: semua anggota melihat, hanya admin yang membuat dan mengubah
create policy wa_proyek_lihat on public.proyek for select to authenticated
  using ((select public.peran_saya()) in ('anggota','pengurus','admin'));
create policy wa_proyek_kelola on public.proyek for all to authenticated
  using ((select public.peran_saya()) = 'admin') with check ((select public.peran_saya()) = 'admin');

-- Tugas: hanya pemberi, penerima, dan admin yang melihat
create policy wa_tugas_lihat on public.tugas for select to authenticated
  using ((select public.peran_saya()) = 'admin'
    or ((select public.peran_saya()) = 'pengurus' and (pembuat = (select auth.uid()) or petugas_id = (select auth.uid()))));
create policy wa_tugas_tambah on public.tugas for insert to authenticated
  with check ((select public.peran_saya()) in ('pengurus','admin') and pembuat = (select auth.uid()));
create policy wa_tugas_ubah on public.tugas for update to authenticated
  using ((select public.peran_saya()) = 'admin'
    or ((select public.peran_saya()) = 'pengurus' and (pembuat = (select auth.uid()) or petugas_id = (select auth.uid()))))
  with check ((select public.peran_saya()) = 'admin'
    or ((select public.peran_saya()) = 'pengurus' and (pembuat = (select auth.uid()) or petugas_id = (select auth.uid()))));
create policy wa_tugas_hapus on public.tugas for delete to authenticated
  using ((select public.peran_saya()) = 'admin'
    or ((select public.peran_saya()) = 'pengurus' and pembuat = (select auth.uid())));

-- Pendaftaran proyek: saat dibuka admin, anggota dan pengurus bisa mendaftar
create policy wa_daftar_lihat on public.pendaftaran for select to authenticated
  using ((select public.peran_saya()) = 'admin' or pembuat = (select auth.uid()));
create policy wa_daftar_tambah on public.pendaftaran for insert to authenticated
  with check ((select public.peran_saya()) in ('anggota','pengurus','admin') and pembuat = (select auth.uid())
    and exists (select 1 from public.proyek p where p.id = proyek_id and p.pendaftaran_buka));
create policy wa_daftar_ubah on public.pendaftaran for update to authenticated
  using ((select public.peran_saya()) = 'admin'
    or (pembuat = (select auth.uid()) and exists (select 1 from public.proyek p where p.id = proyek_id and p.pendaftaran_buka)))
  with check ((select public.peran_saya()) = 'admin'
    or (pembuat = (select auth.uid()) and exists (select 1 from public.proyek p where p.id = proyek_id and p.pendaftaran_buka)));
create policy wa_daftar_hapus on public.pendaftaran for delete to authenticated
  using ((select public.peran_saya()) = 'admin' or pembuat = (select auth.uid()));

-- COPM Surat: pengurus melihat ajuannya sendiri, admin semuanya
create policy wa_surat_lihat on public.surat for select to authenticated
  using ((select public.peran_saya()) = 'admin'
    or ((select public.peran_saya()) = 'pengurus' and pembuat = (select auth.uid())));
create policy wa_surat_tambah on public.surat for insert to authenticated
  with check ((select public.peran_saya()) in ('pengurus','admin'));
create policy wa_surat_ubah on public.surat for update to authenticated
  using ((select public.peran_saya()) = 'admin'
    or ((select public.peran_saya()) = 'pengurus' and pembuat = (select auth.uid()) and status = 'diajukan'))
  with check ((select public.peran_saya()) = 'admin'
    or ((select public.peran_saya()) = 'pengurus' and pembuat = (select auth.uid()) and status = 'diajukan'));
create policy wa_surat_hapus on public.surat for delete to authenticated
  using ((select public.peran_saya()) = 'admin'
    or ((select public.peran_saya()) = 'pengurus' and pembuat = (select auth.uid()) and status = 'diajukan'));

-- COPM Design: semua pengurus melihat antrean, pengaju mengubah selama masih To Do
create policy wa_desain_lihat on public.desain for select to authenticated
  using ((select public.peran_saya()) in ('pengurus','admin'));
create policy wa_desain_tambah on public.desain for insert to authenticated
  with check ((select public.peran_saya()) in ('pengurus','admin'));
create policy wa_desain_ubah on public.desain for update to authenticated
  using ((select public.peran_saya()) = 'admin'
    or ((select public.peran_saya()) = 'pengurus' and pembuat = (select auth.uid()) and status = 'To Do'))
  with check ((select public.peran_saya()) = 'admin'
    or ((select public.peran_saya()) = 'pengurus' and pembuat = (select auth.uid()) and status = 'To Do'));
create policy wa_desain_hapus on public.desain for delete to authenticated
  using ((select public.peran_saya()) = 'admin'
    or ((select public.peran_saya()) = 'pengurus' and pembuat = (select auth.uid()) and status = 'To Do'));

-- Catatan perkembangan proyek
create policy wa_catatan_lihat on public.catatan for select to authenticated
  using ((select public.peran_saya()) in ('anggota','pengurus','admin'));
create policy wa_catatan_tambah on public.catatan for insert to authenticated
  with check ((select public.peran_saya()) in ('pengurus','admin') and pembuat = (select auth.uid()));
create policy wa_catatan_hapus on public.catatan for delete to authenticated
  using ((select public.peran_saya()) = 'admin'
         or (pembuat = (select auth.uid()) and (select public.peran_saya()) = 'pengurus'));

-- Kalender kegiatan: pengurus melihat, admin mengelola
create policy wa_agenda_lihat on public.agenda for select to authenticated
  using ((select public.peran_saya()) in ('pengurus','admin'));
create policy wa_agenda_kelola on public.agenda for all to authenticated
  using ((select public.peran_saya()) = 'admin') with check ((select public.peran_saya()) = 'admin');

-- Pesan kontak: siapa pun boleh mengirim, hanya admin yang membaca
create policy wa_pesan_kirim on public.pesan for insert to anon, authenticated with check (true);
create policy wa_pesan_lihat on public.pesan for select to authenticated using ((select public.peran_saya()) = 'admin');
create policy wa_pesan_ubah on public.pesan for update to authenticated
  using ((select public.peran_saya()) = 'admin') with check ((select public.peran_saya()) = 'admin');
create policy wa_pesan_hapus on public.pesan for delete to authenticated using ((select public.peran_saya()) = 'admin');

-- ---------- Penyimpanan gambar dan PDF ----------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 10485760, array['image/webp','image/jpeg','image/png','application/pdf'])
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;
drop policy if exists wa_media_unggah on storage.objects;
create policy wa_media_unggah on storage.objects for insert to authenticated
  with check (bucket_id = 'media' and (select public.peran_saya()) in ('anggota','pengurus','admin'));
drop policy if exists wa_media_hapus on storage.objects;
create policy wa_media_hapus on storage.objects for delete to authenticated
  using (bucket_id = 'media' and (select public.peran_saya()) = 'admin');

-- Berkas surat jadi: hanya admin yang mengunggah, hanya pengaju surat dan admin yang bisa mengunduh
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('surat', 'surat', false, 10485760, array['application/pdf','application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document','image/jpeg','image/png'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;
drop policy if exists wa_surat_unggah on storage.objects;
create policy wa_surat_unggah on storage.objects for insert to authenticated
  with check (bucket_id = 'surat' and (select public.peran_saya()) = 'admin');
drop policy if exists wa_surat_unduh on storage.objects;
create policy wa_surat_unduh on storage.objects for select to authenticated
  using (bucket_id = 'surat' and ((select public.peran_saya()) = 'admin'
    or exists (select 1 from public.surat s where s.berkas = objects.name and s.pembuat = (select auth.uid()))));
drop policy if exists wa_surat_berkas_hapus on storage.objects;
create policy wa_surat_berkas_hapus on storage.objects for delete to authenticated
  using (bucket_id = 'surat' and (select public.peran_saya()) = 'admin');

-- Foto profil: pendaftar boleh mengunggah ke folder daftar/, anggota ke foldernya sendiri
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('foto', 'foto', true, 2097152, array['image/webp','image/jpeg','image/png'])
on conflict (id) do update set public = true, file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;
drop policy if exists wa_foto_daftar on storage.objects;
create policy wa_foto_daftar on storage.objects for insert to anon, authenticated
  with check (bucket_id = 'foto' and name like 'daftar/%');
drop policy if exists wa_foto_profil on storage.objects;
create policy wa_foto_profil on storage.objects for insert to authenticated
  with check (bucket_id = 'foto' and name like 'profil/' || (select auth.uid())::text || '/%');
drop policy if exists wa_foto_hapus on storage.objects;
create policy wa_foto_hapus on storage.objects for delete to authenticated
  using (bucket_id = 'foto' and ((select public.peran_saya()) = 'admin'
    or name like 'profil/' || (select auth.uid())::text || '/%'));

-- ---------- Konten awal ----------
-- Diisi hanya kalau tabel tulisan masih kosong, supaya konten yang sudah dihapus tidak muncul lagi
do $isi$ begin if not exists (select 1 from public.tulisan) then
insert into public.tulisan (id, jenis, slug, judul, topik, penulis, tanggal, status, ringkasan, sampul, sumber, berkas, isi) values
('a1000000-0000-4000-8000-000000000001', 'artikel', 'tidak-semua-mangrove-sama', 'Tidak semua mangrove sama', 'Mangrove', 'Tim Wana Aksara', '2026-12-20', 'terbit', 'Bakau, api-api, dan pedada tumbuh di tempat berbeda dan punya akar yang berbeda. Kenalan dengan tiga jenis yang paling sering kita lihat.', 'aset/gambar/jenis-mangrove.webp', '', '', 'Dari jauh, hutan mangrove tampak seragam: hijau, rapat, dan berlumpur. Begitu didekati, bentuk akarnya langsung membedakan satu jenis dengan jenis lain.

## Rhizophora, si bakau

Akar tunjangnya melengkung keluar dari batang, mirip kaki laba-laba. Rhizophora tumbuh di lumpur yang sering tergenang, dan akar itulah yang membuatnya tetap tegak di tanah yang lembek.

## Avicennia, si api-api

Akar napasnya mencuat dari lumpur seperti pensil yang ditancapkan terbalik. Lumpur pesisir miskin oksigen, jadi akar ini mengambil udara langsung dari permukaan. Avicennia sering menjadi pionir di garis depan.

## Sonneratia, si pedada

Buahnya bisa diolah menjadi sirup dan dodol. Bagi warga pesisir, pedada adalah contoh bahwa mangrove yang tetap berdiri juga punya nilai ekonomi.

## Mangrove tumbuh berlapis

Ketiganya tidak tumbuh acak. Pasang surut, salinitas, dan jenis lumpur menentukan siapa tumbuh di mana. Api-api dan pedada cenderung berada di sisi laut, bakau di belakangnya, lalu peralihan ke daratan. Susunan ini disebut **zonasi**.

> Menanam jenis yang salah di zona yang salah adalah cara paling mudah membuat bibit mati.

Karena itu, rehabilitasi mangrove selalu dimulai dari pertanyaan sederhana: jenis apa yang memang cocok tumbuh di sini?'),
('a1000000-0000-4000-8000-000000000002', 'artikel', '5-fakta-mangrove-indonesia', '5 fakta mangrove Indonesia yang jarang orang tahu', 'Mangrove', 'Tim Wana Aksara', '2026-12-20', 'terbit', 'Seperlima mangrove dunia ada di Indonesia, dan sebagian besar karbonnya justru tersimpan di lumpur, bukan di pohonnya.', 'aset/gambar/fakta-mangrove.webp', '', '', 'Mangrove sering dianggap semak di pinggir laut. Lima fakta ini menunjukkan perannya jauh lebih besar.

## Luasnya sekitar 3,3 juta hektar

Angka itu kira-kira seperlima dari seluruh mangrove dunia. Apa yang terjadi pada mangrove Indonesia ikut menentukan nasib mangrove global.

## Simpanan karbonnya bisa 4 kali lipat

Per hektar, mangrove bisa menyimpan karbon hingga sekitar empat kali lebih banyak dari hutan tropis daratan.

## Karbonnya tersimpan di lumpur

Sebagian besar karbon itu ada di bawah permukaan. Kalau mangrove ditebang, karbon di lumpur ikut lepas.

## Akarnya meredam gelombang

Jalinan akar mangrove meredam energi gelombang dan menahan abrasi, sehingga melindungi kampung di belakangnya.

## Ia tempat tumbuh ikan dan udang

Banyak jenis ikan dan udang yang kita makan menghabiskan masa mudanya di sela akar mangrove.

Fakta mana yang paling membuatmu kaget?'),
('a1000000-0000-4000-8000-000000000003', 'artikel', 'norwegia-membayar-indonesia', 'Norwegia membayar Indonesia US$100 juta. Untuk apa?', 'Iklim dan karbon', 'Tim Wana Aksara', '2026-12-20', 'terbit', 'Ini bukan hibah biasa. Uangnya baru cair setelah pengurangan emisi dari sektor hutan terbukti.', 'aset/gambar/dana-norwegia.webp', 'CNN Indonesia, 8 Desember 2026', '', 'Norwegia menyalurkan US$100 juta kepada Indonesia. Banyak yang mengira ini hibah. Sebenarnya ini **pembayaran berbasis hasil**: emisi turun dulu, dibuktikan, lalu uang cair.

## Hitungannya

- 10 juta ton CO₂e emisi yang berhasil dicegah dari sektor hutan
- dikalikan US$10 per ton
- menjadi US$100 juta

## Siapa yang memeriksa?

Hasilnya diverifikasi lewat sistem pengukuran, pelaporan, dan verifikasi (MRV) yang disepakati kedua negara. Adendum ketiga kerja sama ini ditandatangani pada 7 Desember 2026.

## Artinya bagi hutan

Skema ini memberi nilai ekonomi pada hutan yang tetap berdiri. Tantangannya ada di ujung: memastikan dana sampai ke masyarakat yang menjaga hutan di lapangan.

Menurutmu, dana ini sebaiknya dipakai untuk apa?'),
('b1000000-0000-4000-8000-000000000001', 'kajian', 'dari-api-ke-konsesi', 'Dari api ke konsesi: karhutla, konversi lahan, dan RUU Kehutanan', 'Karhutla', 'Tim Wana Aksara', '2026-12-20', 'terbit', 'Benarkah karhutla sebuah bencana, atau kejadian yang terencana? Kajian ini menelusuri pola terbakar, berubah tutupan, lalu muncul klaim atau izin.', 'aset/gambar/karhutla.webp', 'DPR RI, Mongabay Indonesia, Greenpeace Indonesia, Pantau Gambut, KKI Warsi, Walhi Riau, Gakkum KLHK, Koalisi Reset Kehutanan, GoodStats, ANTARA News, UU 41/1999, UU 32/2009, UU 39/2014', '', 'Hutan kita terus terbakar, sementara pergantian rezim belum pernah benar-benar mencegahnya. Kajian ini mengumpulkan bukti empiris untuk memilah mana yang alami dan mana yang menjadi pilihan tata kelola.

## Pola yang berulang

1. Ada pola ruang dan waktu yang berulang: terbakar, berubah tutupan menjadi monokultur, lalu muncul klaim atau izin.
2. Lemahnya penegakan hukum dan pengaturan restorasi membuat pola ini murah secara hukum.
3. Masyarakat lokal menanggung dua beban: dikriminalisasi sebagai pelaku lapangan dan menghirup asapnya.

Sepanjang Januari 2019 sampai Desember 2024, 5,62 juta hektar terbakar. Sebanyak 1,12 juta hektar di antaranya terbakar berulang.

## Setelah api, muncul kebun?

Pada 2019, kebun sawit baru muncul di bekas kebakaran di Bukit Tigapuluh dan Berbak, Jambi, termasuk di hutan lindung dan wilayah restorasi. Pada 2024, lahan gambut bekas terbakar di Kalimantan Tengah dan Riau sudah ditumbuhi tunas sawit.

Di tujuh provinsi sampel (2015 sampai 2020), hanya 3% sampel di kawasan hutan negara dan 1% di konsesi yang kembali menjadi hutan.

## Korporasi pernah kalah, tapi efek jeranya?

| Kasus | Putusan |
| --- | --- |
| PT Kallista Alam | Terbukti membakar 1.183 ha, Rp366 miliar |
| PT Bumi Mekar Hijau | Membakar lebih dari 20 ribu ha, Rp78,5 miliar |
| PT National Sago Prima | Kasasi MA, sekitar Rp1 triliun (ganti rugi dan pemulihan) |

Masalahnya ada di eksekusi. Greenpeace mencatat belum ada satu pun kasus karhutla yang dibayar (data 2012 sampai 2018). Walhi Riau menyebut putusan perdata korporasi sekitar Rp17,7 triliun belum dieksekusi (data 2020).

## Bencana atau terencana?

Dua-duanya bisa benar. Kondisi kering membuat vegetasi mudah terbakar dan api di gambut bertahan lebih lama. Di sisi lain, BNPB menyebut ada bukti kesengajaan. Kemarau membuat lahan rentan, tetapi tata kelola yang membiarkan membuat kebakaran berulang. Istilah "terencana" tetap harus dibuktikan kasus per kasus lewat putusan pengadilan.

## Yang harus dijawab RUU Kehutanan

RUU Perubahan Keempat UU Kehutanan disetujui menjadi usul inisiatif DPR pada 27 Agustus 2026. Ada empat pertanyaan yang perlu dijawab:

- Apakah lahan bekas terbakar dikunci dari alih fungsi dan wajib dipulihkan?
- Apakah sanksi menyasar pemodal, atau hanya pelaku lapangan?
- Bagaimana eksekusi putusan dijamin?
- Apakah hak adat dan ruang kelola masyarakat dijamin sebelum izin usaha?

> Api bisa dipicu alam, tapi pengulangannya adalah soal pilihan tata kelola.'),
('b1000000-0000-4000-8000-000000000002', 'kajian', 'deforestasi-hilangnya-hutan-atau-gagalnya-pembangunan', 'Deforestasi: hilangnya hutan atau gagalnya pembangunan?', 'Deforestasi', 'Tim Wana Aksara', '2026-12-20', 'terbit', 'Pertanyaannya bukan hanya apakah hutan berkurang, tetapi untuk apa hutan dikonversi dan apakah manfaatnya sebanding.', 'aset/gambar/deforestasi.webp', '', '', 'Indonesia masih memiliki sekitar 95 juta hektar tutupan hutan, tetapi kehilangan tutupan hutan primer mencapai 1,1 juta hektar per tahun. Pada saat yang sama, lebih dari 25.000 spesies tumbuhan endemik menghadapi ancaman, sementara nilai jasa ekosistem yang hilang diperkirakan mencapai Rp84 triliun per tahun.

Pertanyaan kritisnya: untuk apa hutan tersebut dikonversi, dan apakah manfaatnya sebanding dengan biaya ekologis yang ditanggung?

## Hutan perlu dilihat secara kontekstual

Perdebatan tentang hutan sering terjebak pada dua kubu: melindungi seluruh hutan, atau membuka hutan demi pembangunan. Padahal setiap kasus memiliki kondisi ekologis, kebutuhan masyarakat, tata kelola, dan dampak jangka panjang yang berbeda.

## Ketika kita terlalu antroposentris

Hutan dinilai dari manfaatnya bagi manusia: sumber kayu dan hasil hutan bukan kayu, lahan produksi, ruang pembangunan, sumber pendapatan. Perspektif ini penting, tetapi menjadi masalah ketika keuntungan ekonomi menjadi satu-satunya ukuran keberhasilan.

## Ketika kita terlalu ekosentris

Hutan juga memiliki nilai intrinsik yang tidak selalu dapat dihitung: jasa ekosistem, habitat, penyerap karbon, pengatur tata air. Namun menjaga hutan tidak berarti menutup seluruh peluang pemanfaatan sumber daya.

## Pengelolaan hutan harus berbasis sains

Keputusan mengenai hutan seharusnya bertumpu pada data dan penelitian, kondisi sosial masyarakat, analisis ekonomi, dan dampak ekologis jangka panjang.

> Hutan bukan museum yang harus dibekukan. Hutan juga bukan komoditas yang bisa dieksploitasi tanpa batas.

Jika hutan dibuka atas nama pembangunan, kesejahteraan masyarakat harus menjadi hasil yang nyata.')
on conflict do nothing;
end if; end $isi$;

-- Diisi hanya kalau tabel kegiatan masih kosong, supaya konten yang sudah dihapus tidak muncul lagi
do $isi$ begin if not exists (select 1 from public.kegiatan) then
insert into public.kegiatan (id, judul, deskripsi, lokasi, mulai, selesai, status, sampul, terbit, urutan) values
('c1000000-0000-4000-8000-000000000001', 'Wana Aksara bersama FOLU Net Sink 2030', 'Kami terpilih sebagai penerima manfaat Layanan Dana Masyarakat FOLU Net Sink 2030 Periode Kelima. Dengan dukungan Kementerian Lingkungan Hidup dan BPDLH, kami mengawal aksi FOLU Biodiversity lewat penghijauan dan reboisasi.', '', null, null, 'berjalan', 'aset/gambar/folu.webp', true, 1),
('c1000000-0000-4000-8000-000000000002', 'Aksi penghijauan pesisir: 1.000 bibit mangrove', 'Rehabilitasi dan penanaman mangrove untuk mencegah abrasi, menyerap karbon, dan memperkuat ekonomi nelayan.', 'Desa Mandrajaya, Kabupaten Sukabumi', null, null, 'rencana', 'aset/gambar/peredam-gelombang.webp', true, 2)
on conflict do nothing;
end if; end $isi$;

-- ============================================================
-- LANGKAH TERAKHIR: jadikan akun wanawani sebagai admin.
-- 1. Buka situs > Masuk > Daftar. Isi email komunitas, username wanawani,
--    dan kata sandinya. Konfirmasi lewat email yang masuk.
-- 2. Buka query baru di SQL Editor, tempel dua baris di bawah ini
--    (tanpa tanda -- di depannya), lalu Run:
-- update public.profil set peran = 'admin', divisi = 'General Coordinator'
-- where username = 'wanawani';
-- ============================================================
