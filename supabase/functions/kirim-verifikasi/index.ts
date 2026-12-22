// Edge Function: kirim-verifikasi
// Mengirim email "akun sudah diverifikasi" lewat Gmail komunitas.
// Hanya admin yang bisa memanggilnya (dicek lewat sesi pemanggil).
//
// Pasang lewat Supabase > Edge Functions > Deploy a new function > Via Editor,
// beri nama kirim-verifikasi, tempel seluruh isi berkas ini, lalu Deploy.
// Rahasia yang wajib diisi di Edge Functions > Secrets:
//   GMAIL_USER          alamat Gmail pengirim, misalnya wanaksara.id@gmail.com
//   GMAIL_APP_PASSWORD  Sandi Aplikasi 16 huruf dari akun Google itu
//   SITUS_URL           (boleh dikosongkan) https://wanaksaraid.github.io

import { createClient } from "npm:@supabase/supabase-js@2";
import nodemailer from "npm:nodemailer@6.9.16";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const balas = (status: number, isi: unknown) =>
  new Response(JSON.stringify(isi), { status, headers: { ...CORS, "Content-Type": "application/json" } });
const esc = (s: unknown) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));

const HAK: Record<string, string[]> = {
  anggota: [
    "Membaca informasi semua proyek komunitas, lengkap dengan peta lokasi dan poin SDGs",
    "Mendaftar proyek yang sedang membuka pendaftaran",
    "Menulis artikel dan mengajukannya ke admin untuk diterbitkan di situs",
    "Mengatur profil, foto, dan kata sandimu sendiri",
  ],
  pengurus: [
    "Membaca informasi semua proyek, peta lokasi, dan poin SDGs, serta mendaftar proyek",
    "Memberi tugas kepada pengurus lain dan mengumpulkan tugas untukmu",
    "Menulis artikel, kajian, dan policy brief untuk diverifikasi admin",
    "Mengajukan COPM Surat dan COPM Design",
    "Melihat kalender kegiatan komunitas",
  ],
  admin: ["Mengelola seluruh isi situs, proyek, kalender, dan akun anggota"],
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return balas(200, { ok: true });
  if (req.method !== "POST") return balas(405, { pesan: "Gunakan POST." });
  try {
    const url = Deno.env.get("SUPABASE_URL")!, kunci = Deno.env.get("SUPABASE_ANON_KEY")!;
    const auth = req.headers.get("Authorization") ?? "";
    // Klien dengan sesi pemanggil: aturan database tetap berlaku
    const sb = createClient(url, kunci, { global: { headers: { Authorization: auth } }, auth: { persistSession: false } });
    const { data: peran } = await sb.rpc("peran_saya");
    if (peran !== "admin") return balas(403, { pesan: "Hanya admin yang bisa mengirim email verifikasi." });

    const { id } = await req.json().catch(() => ({}));
    if (!id) return balas(400, { pesan: "ID akun tidak ada." });
    const { data: p, error } = await sb.from("profil").select("nama,panggilan,username,email,peran,divisi").eq("id", id).maybeSingle();
    if (error || !p) return balas(404, { pesan: "Akun tidak ditemukan." });
    if (!["anggota", "pengurus", "admin"].includes(p.peran)) return balas(400, { pesan: "Akun ini belum disetujui." });

    const pengirim = Deno.env.get("GMAIL_USER"), sandi = Deno.env.get("GMAIL_APP_PASSWORD");
    if (!pengirim || !sandi) return balas(500, { pesan: "GMAIL_USER dan GMAIL_APP_PASSWORD belum diisi di Edge Functions > Secrets." });
    const situs = (Deno.env.get("SITUS_URL") || "https://wanaksaraid.github.io").replace(/\/$/, "");
    const sapa = p.panggilan || (p.nama || "").split(" ")[0] || p.username;
    const sebagai = p.peran === "pengurus" ? `pengurus${p.divisi ? ` di ${p.divisi}` : ""}` : p.peran;
    const hak = HAK[p.peran] ?? HAK.anggota;

    const html = `<div style="font-family:Arial,Helvetica,sans-serif;max-width:560px;margin:auto;color:#43271C;line-height:1.6">
  <div style="background:#0F3D2E;color:#fff;padding:20px 24px;border-radius:12px 12px 0 0"><b style="font-size:18px">Wana Aksara Indonesia</b></div>
  <div style="border:1px solid #E6DCD6;border-top:0;padding:24px;border-radius:0 0 12px 12px">
  <p style="font-size:18px"><b>Hai, ${esc(sapa)}!</b></p>
  <p>Pendaftaranmu sudah berhasil diverifikasi. Akunmu sekarang aktif sebagai <b>${esc(sebagai)}</b>. Selamat bergabung di Wana Aksara Indonesia!</p>
  <h3 style="margin-bottom:6px">Detail masuk</h3>
  <table style="border-collapse:collapse">
    <tr><td style="padding:3px 16px 3px 0;color:#75594D">Username</td><td><b>${esc(p.username)}</b></td></tr>
    <tr><td style="padding:3px 16px 3px 0;color:#75594D">Email</td><td><b>${esc(p.email)}</b></td></tr>
    <tr><td style="padding:3px 16px 3px 0;color:#75594D">Kata sandi</td><td>yang kamu buat saat mendaftar</td></tr>
  </table>
  <h3 style="margin-bottom:6px">Cara masuk</h3>
  <ol style="padding-left:20px">
    <li>Buka <a href="${situs}/masuk" style="color:#0F3D2E">${situs.replace("https://", "")}/masuk</a></li>
    <li>Pilih salah satu cara:
      <ul><li><b>Lanjutkan dengan Google</b>, pakai akun Google dengan email <b>${esc(p.email)}</b></li>
      <li>Atau isi <b>username</b> (atau email) dan <b>kata sandi</b>, lalu klik <b>Masuk</b></li></ul></li>
    <li>Kamu akan langsung diarahkan ke dashboard.</li>
  </ol>
  <p style="color:#75594D;font-size:14px">Lupa kata sandi? Di halaman Masuk, tulis emailmu lalu klik <b>Lupa kata sandi?</b>. Kami tidak pernah mengirim kata sandimu lewat email.</p>
  <h3 style="margin-bottom:6px">Yang bisa kamu lakukan</h3>
  <ul style="padding-left:20px">${hak.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>
  <p style="margin-top:24px"><a href="${situs}/masuk" style="background:#0F3D2E;color:#fff;text-decoration:none;padding:12px 22px;border-radius:999px;font-weight:bold;display:inline-block">Masuk ke dashboard</a></p>
  <p style="margin-top:24px">Salam lestari,<br>Tim Wana Aksara Indonesia</p></div></div>`;
    const teks = `Hai, ${sapa}!\n\nPendaftaranmu sudah berhasil diverifikasi. Akunmu aktif sebagai ${sebagai}. Selamat bergabung di Wana Aksara Indonesia!\n\n` +
      `Detail masuk\nUsername: ${p.username}\nEmail: ${p.email}\nKata sandi: yang kamu buat saat mendaftar\n\n` +
      `Cara masuk\n1. Buka ${situs}/masuk\n2. Klik "Lanjutkan dengan Google" dengan akun Google ${p.email}, atau isi username/email dan kata sandi lalu klik Masuk\n3. Kamu akan diarahkan ke dashboard\n\n` +
      `Yang bisa kamu lakukan\n${hak.map((h) => "- " + h).join("\n")}\n\nSalam lestari,\nTim Wana Aksara Indonesia`;

    const kirim = nodemailer.createTransport({ host: "smtp.gmail.com", port: 465, secure: true, auth: { user: pengirim, pass: sandi } });
    await kirim.sendMail({ from: `"Wana Aksara Indonesia" <${pengirim}>`, to: p.email, subject: "Akunmu sudah aktif, selamat bergabung di Wana Aksara Indonesia", text: teks, html });
    return balas(200, { ok: true, ke: p.email });
  } catch (e) {
    console.error(e);
    return balas(500, { pesan: "Email gagal dikirim: " + (e instanceof Error ? e.message : String(e)) });
  }
});
