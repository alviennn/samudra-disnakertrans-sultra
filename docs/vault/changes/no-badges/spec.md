# Tampilan tanpa badge

- Otorisasi 2026-12-15: user menetapkan larangan badge, meminta audit Figma/web lokal, lalu meminta "ubah". Scope desain/prototipe ini bukan approval Gate 2 implementasi aplikasi.
- Lane: assisted; keputusan tampilan sudah dikonfirmasi melalui aturan AGENTS dan DESIGN.
- AC-01: Status, kondisi, sumber platform, identitas, dan jumlah memakai teks/ikon dengan teks tanpa latar, border, efek, radius pil atau padding badge pada Figma dan prototipe.
- AC-02: Informasi, ikon, alur, tombol dan navigasi tetap tersedia. Teks pada hero perusahaan tetap terbaca dengan scrim.
- AC-03: Komponen sumber dan contoh Figma diselaraskan, prototipe diverifikasi melalui browser bila tersedia; batas pemeriksaan dicatat.
- Baseline: audit Figma menemukan 215 nama terkait badge pada library/empat role (termasuk dokumentasi); localhost:8765 menyajikan CSS badge. Browser CLI sebelumnya terhalang EPERM cache AppData.
- Non-goals: mengubah flow bisnis, integrasi API, menyetujui Gate 2/3, atau membuat ulang desain.
