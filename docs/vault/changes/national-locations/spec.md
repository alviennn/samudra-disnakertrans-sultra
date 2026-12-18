# Lokasi lowongan nasional

- Otorisasi 2026-12-15: user mengoreksi lokasi yang hanya Sultra, lalu memilih rekomendasi: Seluruh Indonesia sebagai default, lowongan Sultra lebih dahulu.
- Lane assisted; penyesuaian desain/prototipe mengikuti cakupan nasional AC-05 yang sudah ada. Tidak merupakan persetujuan Gate 2 implementasi aplikasi.
- AC-01: Default dan reset menampilkan seluruh lowongan Indonesia; prioritas Sultra mengurutkan, bukan membatasi hasil.
- AC-02: Lokasi menerima nama kota/provinsi Indonesia dengan saran dari data tersedia; hasil kosong mempertahankan pencarian dan menyediakan pemulihan ke Seluruh Indonesia. Input pengguna dirender sebagai teks aman.
- AC-03: Figma, copy beranda/direktori dan DESIGN selaras; fixture simulasi luar Sultra membuktikan filter nasional di browser. Alamat KTP/OCR dan aturan kelayakan tidak berubah.
- Baseline: jobs-region hanya menawarkan SULTRA_REGIONS; filter getFilteredJobs menggunakan perbandingan lokasi exact dan default Sultra; fixture seluruhnya Sultra. Temuan berasal dari source dan audit Figma pada sesi ini.
- Non-goals: katalog administrasi lengkap Indonesia, API lokasi, mengubah verifikasi KTP, menambah role aplikasi atau merilis produksi.
