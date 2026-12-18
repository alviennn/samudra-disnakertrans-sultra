# SAMUDRA

Portal ketenagakerjaan resmi **Dinas Tenaga Kerja dan Transmigrasi Provinsi Sulawesi Tenggara** untuk menghubungkan pencari kerja dan perusahaan terverifikasi NIB (OSS) & NPWP secara gratis, transparan, dan patuh pada UU Pelindungan Data Pribadi (UU PDP).

## Status Proyek

- **Tahap SDD:** Gate 1 (`PRD.md` & `INTENT.md` v4) disetujui; sedang dalam review Gate 2 (`DESIGN.md` v4.3, katalog Figma 18 bagian, dan prototipe Hi-Fi Role Pencari Kerja 19 layar `S-00` s.d. `08C`).
- **Source Aplikasi:** Belum di-scaffold (implementasi dimulai setelah Gate 2 dan penyusunan `docs/vault/UNITS.md`).
- **Stack Target MVP:** `Next.js + TypeScript + Tailwind CSS` (Frontend), `NestJS + TypeScript` modular monolith (Backend), `PostgreSQL`, `Redis`, `Docker Compose + Nginx`.

## Struktur Repositori

```text
samudera/
|-- apps/
|   |-- web/              # Frontend Next.js + TypeScript + Tailwind CSS (kerangka siap pakai)
|   `-- api/              # Backend NestJS + TypeScript modular monolith (kerangka siap pakai)
|-- packages/
|   `-- shared/           # Tipe, konstanta wilayah, Unified Gap Taxonomy, dan validator bersama
|-- infra/
|   |-- nginx/            # Konfigurasi reverse proxy Nginx (default.conf)
|   `-- scripts/          # Skrip utilitas operasional
|-- .sdd/                 # Skrip deterministik SDD (route_lane.py, validate-vault.py)
|-- docs/
|   `-- vault/            # Living Vault SDD (PRD.md, INTENT.md, changes/*)
|-- prototype/            # Prototipe Hi-Fi HTML/CSS/JS (Role Pencari Kerja, 19 layar)
|   |-- assets/           # Aset gambar resmi (Lambang Sultra, hero, cover, Job Fair)
|   |-- js/               # State, dataset simulasi, chrome, dan layar modular
|   `-- styles/           # Design tokens & stylesheet modular
|-- tests/                # Unit test Node.js (filter lokasi nasional & escaping)
|-- docker-compose.yml    # Layanan lokal PostgreSQL 16, Redis 7, dan profil Nginx
|-- .env.example          # Template variabel lingkungan (tanpa rahasia)
|-- package.json          # Workspace monorepo root
|-- pnpm-workspace.yaml   # Definisi workspace pnpm
|-- AGENTS.md             # Aturan kerja universal lintas agen & catatan keputusan
|-- CLAUDE.md             # Pointer aturan agen untuk Claude Code
`-- DESIGN.md             # Spesifikasi Design System 18 bagian & audit kontras WCAG AA
```

## Menjalankan Secara Lokal

### 1. Membuka Prototipe Hi-Fi
Jalankan server statis lokal dari root repositori (membutuhkan Python 3):

```bash
python -m http.server 8080 -d prototype
```

Lalu buka `http://localhost:8080` di browser.

### 2. Menjalankan Unit Test
Membutuhkan Node.js 18+:

```bash
node --test tests/national-locations.test.cjs
```

### 3. Validasi Living Vault SDD
```bash
python .sdd/validate-vault.py . --change actor-flow-v4
```

## Referensi Desain Kanonis

- **Figma Design System & Layar:** `SAMUDERA-DESIGN` (katalog 18 bagian, 193 variabel, 44 ikon Lucide, layar Desktop `1440px` untuk 4 role).
- **FigJam User Flow & Flowchart:** `SAMUDRA-DISNAKER-SULTRA` (35 flowchart editable; aset diagram tetap dikelola di FigJam).

## Menghubungkan ke Remote Repository

Repositori ini diinisialisasi secara lokal pada branch `main`. Untuk mendorong ke GitHub / GitLab:

```bash
git remote add origin <URL_REMOTE_REPO>
git push -u origin main
```

## Aturan Kontribusi & Kebersihan Kode

- Ikuti konvensi pada `AGENTS.md` dan `DESIGN.md`.
- Gunakan pesan commit berformat Conventional Commits (`chore:`, `docs:`, `feat:`, `fix:`, `test:`) dan pisahkan commit per bagian logis.
- Jangan pernah meng-commit file `.env`, kredensial, `debug.log`, atau cache lokal seperti `.playwright-cache/`.
