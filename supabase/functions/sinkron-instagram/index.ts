// Edge Function: sinkron-instagram
// Mengambil unggahan terbaru akun Instagram komunitas, menyimpan gambarnya ke Storage (bucket media),
// lalu menulis datanya ke tabel public.instagram supaya tampil di beranda.
//
// Siapa pun boleh memanggil fungsi ini (beranda memanggilnya bila data sudah lebih dari 1 jam),
// tetapi Instagram hanya benar-benar dihubungi paling sering tiap 30 menit.
// Admin bisa memaksa sinkron dari dashboard > Instagram.
//
// Pasang lewat Supabase > Edge Functions > Deploy a new function > Via Editor, beri nama sinkron-instagram,
// tempel seluruh isi berkas ini, lalu Deploy. Matikan "Verify JWT" untuk fungsi ini.
// Rahasia di Edge Functions > Secrets:
//   IG_TOKEN   token akses Instagram (long-lived) dari Meta for Developers. Diperpanjang otomatis tiap 7 hari.

import { createClient } from "npm:@supabase/supabase-js@2";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const balas = (status: number, isi: unknown) =>
  new Response(JSON.stringify(isi), { status, headers: { ...CORS, "Content-Type": "application/json" } });
const JEDA = 30 * 60 * 1000, SIMPAN = 24, API = "https://graph.instagram.com";

// Kunci proyek: memakai nama lama bila ada, atau kunci baru (publishable/secret) bila proyek sudah beralih
const kunci = (lama: string, baru: string) => {
  const v = Deno.env.get(lama);
  if (v) return v;
  try { const j = JSON.parse(Deno.env.get(baru) || "{}"); return String(Object.values(j)[0] || ""); } catch { return ""; }
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return balas(200, { ok: true });
  try {
    const url = Deno.env.get("SUPABASE_URL")!;
    const layanan = kunci("SUPABASE_SERVICE_ROLE_KEY", "SUPABASE_SECRET_KEYS");
    const publik = kunci("SUPABASE_ANON_KEY", "SUPABASE_PUBLISHABLE_KEYS");
    if (!layanan) return balas(500, { pesan: "Kunci service role tidak tersedia di Edge Function." });
    const db = createClient(url, layanan, { auth: { persistSession: false } });
    const isi = await req.json().catch(() => ({}));

    // Paksa sinkron hanya untuk admin
    let admin = false;
    if (isi.paksa) {
      const auth = req.headers.get("Authorization") ?? "";
      const u = createClient(url, publik, { global: { headers: { Authorization: auth } }, auth: { persistSession: false } });
      const { data } = await u.rpc("peran_saya");
      admin = data === "admin";
      if (!admin) return balas(403, { pesan: "Hanya admin yang bisa memaksa sinkron Instagram." });
    }

    const baca = async (k: string) => (await db.from("rahasia").select("nilai,diubah").eq("kunci", k).maybeSingle()).data;
    const tulis = (k: string, v: string) => db.from("rahasia").upsert({ kunci: k, nilai: v, diubah: new Date().toISOString() });

    const terakhir = await baca("ig_terakhir");
    if (!admin && terakhir && Date.now() - Date.parse(terakhir.nilai) < JEDA) return balas(200, { lewati: true });
    await tulis("ig_terakhir", new Date().toISOString());

    // Token: pakai yang tersimpan (hasil perpanjangan). Bila IG_TOKEN di Secrets diganti, pakai yang baru.
    const dariSecret = Deno.env.get("IG_TOKEN") ?? "";
    const asal = await baca("ig_token_asal"), simpanan = await baca("ig_token");
    let token = simpanan?.nilai ?? "";
    if (dariSecret && asal?.nilai !== dariSecret) { token = dariSecret; await tulis("ig_token", token); await tulis("ig_token_asal", dariSecret); }
    if (!token) return balas(500, { pesan: "IG_TOKEN belum diisi di Edge Functions > Secrets." });

    // Perpanjang token tiap 7 hari (token Instagram berlaku 60 hari)
    const gantiBaru = !!dariSecret && asal?.nilai !== dariSecret;
    const umur = simpanan && !gantiBaru ? Date.now() - Date.parse(simpanan.diubah) : 0;
    if (umur > 7 * 864e5) {
      const r = await fetch(`${API}/refresh_access_token?grant_type=ig_refresh_token&access_token=${encodeURIComponent(token)}`);
      const j = await r.json().catch(() => ({}));
      if (j.access_token) { token = j.access_token; await tulis("ig_token", token); }
      else console.warn("Token tidak bisa diperpanjang:", JSON.stringify(j));
    }

    const r = await fetch(`${API}/me/media?fields=id,caption,media_type,media_url,thumbnail_url,permalink,timestamp&limit=12&access_token=${encodeURIComponent(token)}`);
    const j = await r.json().catch(() => ({}));
    if (!r.ok || j.error) return balas(502, { pesan: "Instagram menolak permintaan: " + (j.error?.message || r.status) + ". Periksa IG_TOKEN (PANDUAN.md bagian Instagram)." });

    const lama = (await db.from("instagram").select("id,gambar")).data ?? [];
    const sudah = new Map(lama.map((x) => [x.id, x.gambar]));
    let baru = 0;
    for (const m of j.data ?? []) {
      const baris: Record<string, unknown> = {
        id: m.id, jenis: m.media_type || "IMAGE", keterangan: String(m.caption || "").slice(0, 2200),
        tautan: m.permalink || "", waktu: m.timestamp || null, disimpan: new Date().toISOString(),
      };
      if (!sudah.has(m.id)) baru++;
      if (!sudah.get(m.id)) {
        // Gambar Instagram punya masa berlaku, jadi disalin ke Storage sendiri
        const src = m.media_type === "VIDEO" ? m.thumbnail_url : m.media_url;
        if (src) {
          try {
            const g = await fetch(src);
            if (g.ok) {
              const tipe = g.headers.get("content-type") || "image/jpeg";
              const jalur = `instagram/${m.id}.${tipe.includes("png") ? "png" : tipe.includes("webp") ? "webp" : "jpg"}`;
              const up = await db.storage.from("media").upload(jalur, await g.arrayBuffer(), { contentType: tipe, upsert: true, cacheControl: "31536000" });
              if (!up.error) baris.gambar = db.storage.from("media").getPublicUrl(jalur).data.publicUrl;
              else console.error(up.error);
            }
          } catch (e) { console.error(e); }
        }
      }
      const { error } = await db.from("instagram").upsert(baris);
      if (error) console.error(error);
    }

    // Simpan hanya unggahan terbaru
    const semua = (await db.from("instagram").select("id,gambar").order("waktu", { ascending: false })).data ?? [];
    for (const x of semua.slice(SIMPAN)) {
      await db.from("instagram").delete().eq("id", x.id);
      const jalur = String(x.gambar || "").split("/storage/v1/object/public/media/")[1];
      if (jalur) await db.storage.from("media").remove([jalur]);
    }
    return balas(200, { ok: true, jumlah: (j.data ?? []).length, baru });
  } catch (e) {
    console.error(e);
    return balas(500, { pesan: "Sinkron gagal: " + (e instanceof Error ? e.message : String(e)) });
  }
});
