KosEat — Tugas 13
Saya menambahkan fitur Cari dengan AI agar pengguna bisa mencari makanan di sekitar Telkom University dengan satu kalimat. Saat saya mengetik “Mau ayam di PGA maksimal 25 ribu”, KosEat langsung mengisi pilihan menu, lokasi, dan budget.

Karena AI bisa salah memahami permintaan, pengguna bisa mengubah draf sebelum menekan Konfirmasi dan simpan. Setelah itu, KosEat menyimpan data ke SQLite.
Cara menjalankan
1. Gunakan Node.js 24, lalu jalankan npm ci dan npm run setup.
2. Masukkan kunci dari Groq Console ke GROQ_API_KEY di backend/.env.
3. Jalankan npm start, buka KosEat, lalu masuk ke Cari dengan AI menggunakan APP_PASSWORD dari file yang sama.
Hasil pengujian
Saat saya mengosongkan API key, KosEat menampilkan pesan kesalahan dan pencarian manual tetap tersedia. Saat saya mencoba prompt injection, fungsi normalize() mengisi draf dengan nilai bawaan, yaitu semua menu, lokasi PGA, dan budget Rp20.000.

[Rancangan fitur](RANCANGAN.md) · Jalankan npm test untuk mengulang pengujian otomatis.
Dokumentasi pengujian
Tahap	Tangkapan layar
<<<<<<< HEAD
Persiapan	[Struktur folder proyek](docs/struktur%20folder%20proyek.png) · [Konfigurasi keamanan](docs/konfigurasi%20keamanan.png)
Autentikasi	[Login gagal](docs/login%20gagal.png) · [Login berhasil](docs/login%20berhasil.png)
Pembuatan draf	[Hasil AI](docs/hasil%20ai.png)
Pemeriksaan database	[Sebelum konfirmasi](docs/sebelum%20konfirmasi.png) · [Setelah konfirmasi](docs/setelah%20konfirmasi.png)
Penanganan kesalahan	[Error API](docs/error%20api.png) · [Prompt injection](docs/prompt%20injection.png) · [Validasi input](docs/validasi%20input.png)
Pengujian otomatis	[Hasil unit test](docs/unit-test.png)
=======
Persiapan	[Struktur folder proyek](screenshoot/struktur%20folder%20proyek.png) · [Konfigurasi keamanan](screenshoot/konfigurasi%20keamanan.png)
Autentikasi	[Login gagal](screenshoot/login%20gagal.png) · [Login berhasil](screenshoot/login%20berhasil.png)
Pembuatan draf	[Hasil AI](screenshoot/hasil%20ai.png)
Pemeriksaan database	[Sebelum konfirmasi](screenshoot/sebelum%20konfirmasi.png) · [Setelah konfirmasi](screenshoot/setelah%20konfirmasi.png)
Penanganan kesalahan	[Error API](screenshoot/error%20api.png) · [Prompt injection](screenshoot/prompt%20injection.png) · [Validasi input](screenshoot/validasi%20input.png)
Pengujian otomatis	[Hasil unit test](screenshoot/unit-test.png)
>>>>>>> 309e14f (Memperbaiki link screenshot README)
