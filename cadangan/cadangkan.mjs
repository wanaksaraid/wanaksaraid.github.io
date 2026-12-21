// Menyalin konten publik (tulisan terbit, kegiatan, tim) dari Supabase ke cadangan/data.json.
// Dijalankan otomatis setiap hari oleh .github/workflows/cadangan.yml
import fs from "node:fs";
import vm from "node:vm";
const ruang = { window: {} };
vm.runInNewContext(fs.readFileSync("js/config.js", "utf8"), ruang);
const { supabaseUrl: url, supabaseKey: kunci } = ruang.window.WA_CONFIG;
if (!url || !kunci) { console.log("Database belum disambungkan. Tidak ada yang dicadangkan."); process.exit(0); }
const ambil = async q => {
  const r = await fetch(`${url.replace(/\/$/, "")}/rest/v1/${q}`, { headers: { apikey: kunci } });
  if (!r.ok) throw new Error(`${q}: ${r.status} ${await r.text()}`);
  return r.json();
};
const data = {
  tulisan: await ambil("tulisan?select=*&status=eq.terbit&order=tanggal.desc,id"),
  kegiatan: await ambil("kegiatan?select=*&terbit=eq.true&order=urutan,id"),
  tim: await ambil("tim?select=*&order=urutan,id")
};
// Penanda mingguan menjaga repositori tetap aktif supaya GitHub tidak mematikan jadwal ini.
const minggu = Math.floor(Date.now() / 6048e5);
fs.writeFileSync("cadangan/data.json", JSON.stringify({ minggu, ...data }, null, 1) + "\n");
console.log(`Tersimpan: ${data.tulisan.length} tulisan, ${data.kegiatan.length} kegiatan, ${data.tim.length} anggota tim.`);
