# Rancangan fitur sebelum implementasi

Mahasiswa mengetik “Mau ayam di PGA maksimal 25 ribu”. Target draf adalah
`{"menu":"ayam","lokasi":"PGA","budget":25000}`. Nilai budget dalam rupiah termasuk ongkir. Pengguna dapat memperbaiki ketiganya. Harga berasal dari katalog, bukan AI.

```mermaid
sequenceDiagram
    participant F as Frontend React
    participant B as Backend Express
    participant G as Groq
    participant D as SQLite
    F->>B: POST /api/ai/draf (batas kepercayaan 1)
    B->>B: Periksa sesi dan validasi input
    B->>G: Kirim teks dan skema (batas kepercayaan 2)
    G-->>B: Jawaban yang belum dipercaya
    B->>B: Parse JSON dan normalisasi tiap kolom
    B-->>F: Draf untuk diperiksa
    F->>B: POST /api/simpan setelah konfirmasi
    B->>D: Validasi ulang dan simpan
    B-->>F: Terapkan filter pada katalog
```

Batas pertama memisahkan browser dari server. Batas kedua memisahkan server dari layanan eksternal. Kunci GROQ_API_KEY berada di backend/.env. Hanya backend yang menggunakannya saat endpoint AI memanggil Groq. Jika hasil tidak valid, gunakan semua menu, PGA dan Rp20.000 untuk kolom yang bermasalah dan beri peringatan. Jika layanan tidak tersedia, tampilkan pesan dan biarkan pencarian manual tetap berfungsi.
