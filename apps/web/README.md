# `@samudera/web` (Frontend)

Aplikasi web **Next.js (App Router) + TypeScript + Tailwind CSS** untuk portal SAMUDRA Disnakertrans Provinsi Sulawesi Tenggara.

## Struktur Rute (`src/app/`)
- `(public)/`: Beranda (`S-00`), Pencarian Lowongan (`04A`/`04B`), Detail Lowongan (`05A`), Direktori & Profil Perusahaan (`07A`/`07B`).
- `(auth)/`: Daftar (`01A`), Verifikasi OTP Email (`01B`), Masuk (`01C`), Reset Kata Sandi (`01D`).
- `(seeker)/`: Verifikasi KTP OCR (`02A`/`02B`), Lengkapi Profil (`03`), Kirim Lamaran (`06A`/`06B`), Tersimpan (`08A`), Pengaturan (`08B`), Profil Saya (`08C`).
- `(employer)/`: Portal Perusahaan (`P-01` s.d. `P-06`).
- `(admin)/`: Dashboard Admin Disnakertrans (`AD-01` s.d. `AD-05`).
- `(super-admin)/`: Tata Kelola & RBAC Super Admin (`SA-01` s.d. `SA-03`).
