# Motion prototipe SAMUDRA

Permintaan 2026-12-16 untuk prototipe HTML Pencari Kerja. Jalur assisted, mengacu pada MOTION 1 di DESIGN.md. Cakupan terbatas pada presentasi dan interaksi lokal.

Baseline di root workspace tanpa Git. render() di app.js mengganti seluruh isi #app setiap kali state berubah. Playwright Chromium mencatat nol animationstart pada beranda, pencarian dan dialog laporan. node --test tests/national-locations.test.cjs lulus 4/4.

- AC-01 Beranda tampil bertahap. Perpindahan layar hanya menganimasikan konten utama. Memilih lowongan lain memberi penekanan singkat pada panel detail. Render ulang biasa tidak mengulang animasi masuk.
- AC-02 Tombol merespons dalam 150 ms, dialog muncul dalam 200 ms, dan notifikasi masuk singkat. Kontrol tetap langsung tersedia.
- AC-03 Dengan pengaturan kurangi gerakan, animasi tambahan dan gulir halus menuju Event Job Fair nonaktif. Navigasi, filter dan penutupan dialog tetap berfungsi.
