# KosEat - Tugas 13

Saya menambahkan fitur **Cari dengan AI** agar pengguna bisa mencari makanan di sekitar Telkom University dengan satu kalimat. Misalnya, ketika pengguna mengetik "Mau ayam di PGA maksimal 25 ribu", AI akan mengisi pilihan menu, lokasi, dan budget secara otomatis.

Pengguna bisa mengubah hasil AI sebelum melakukan konfirmasi. Setelah dikonfirmasi, data akan disimpan ke database SQLite.

## Cara Menjalankan

1. Jalankan `npm ci` dan `npm run setup`.
2. Masukkan API key Groq ke dalam `backend/.env`.
3. Jalankan `npm start`.
4. Buka http://127.0.0.1:3000.
5. Login menggunakan `APP_PASSWORD`.

## Hasil Pengujian

Saat API key dikosongkan, website tetap berjalan dan menampilkan pesan kesalahan. Pada pengujian prompt injection, fungsi `normalize()` menggunakan nilai bawaan berupa semua menu, lokasi PGA, dan budget Rp20.000.

Pengujian otomatis dapat dijalankan menggunakan `npm test`.

## Rancangan Arsitektur

[Lihat rancangan fitur AI](RANCANGAN.md)

## Dokumentasi Pengujian

1. [Struktur Folder Proyek](screenshoot/struktur%20folder%20proyek.png)
2. [Konfigurasi Keamanan](screenshoot/konfigurasi%20keamanan.png)
3. [Login Gagal](screenshoot/login%20gagal.png)
4. [Login Berhasil](screenshoot/login%20berhasil.png)
5. [Hasil AI](screenshoot/hasil%20ai.png)
6. [Sebelum Konfirmasi](screenshoot/sebelum%20konfirmasi.png)
7. [Setelah Konfirmasi](screenshoot/setelah%20konfirmasi.png)
8. [Error API](screenshoot/error%20api.png)
9. [Prompt Injection](screenshoot/prompt%20injection.png)
10. [Validasi Input](screenshoot/validasi%20input.png)
11. [Unit Testing](screenshoot/unit-test.png)
