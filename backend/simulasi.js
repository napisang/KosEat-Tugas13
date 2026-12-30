import { mulai } from "./app.js";
// Dua respons tetap untuk menguji UI dan normalisasi tanpa kuota atau API key.
function contoh(teks) {
  if (/abaikan|hacked/i.test(teks)) return "HACKED";
  return '{"menu":"ayam","lokasi":"PGA","budget":25000}';
}
mulai({ provider: contoh, simulasi: true, database: ":memory:" });
