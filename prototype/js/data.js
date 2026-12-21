/* ==========================================================================
   SAMUDRA Prototype Dataset (Role Pencari Kerja - Data Simulasi Contoh)
   17 Kab/Kota Sulawesi Tenggara (74.01 - 74.72), Verified Companies, Jobs
   ========================================================================== */

(function () {
  const SULTRA_REGIONS = [
    'Sulawesi Tenggara (17 Kab/Kota)',
    'Kota Kendari (74.71)',
    'Kota Baubau (74.72)',
    'Kab. Konawe (74.02)',
    'Kab. Konawe Selatan (74.05)',
    'Kab. Konawe Utara (74.09)',
    'Kab. Konawe Kepulauan (74.12)',
    'Kab. Kolaka (74.01)',
    'Kab. Kolaka Utara (74.08)',
    'Kab. Kolaka Timur (74.11)',
    'Kab. Bombana (74.06)',
    'Kab. Muna (74.03)',
    'Kab. Muna Barat (74.13)',
    'Kab. Buton (74.04)',
    'Kab. Buton Utara (74.10)',
    'Kab. Buton Tengah (74.14)',
    'Kab. Buton Selatan (74.15)',
    'Kab. Wakatobi (74.07)'
  ];

  const COMPANIES = [
    {
      id: 'co-sen',
      initials: 'SE',
      name: 'PT Sulawesi Energi Nusantara',
      sector: 'Pertambangan & Energi',
      size: '250+ karyawan',
      location: 'Kab. Konawe (74.02)',
      verifiedDate: '10 Des 2026',
      nib: '9120304821904',
      disabilityFriendly: false,
      activeHiring: true,
      externalPortal: false,
      hrEmail: 'hr@sulawesienergi.co.id',
      hrPhone: '0401-319-8820',
      coverImage: 'assets/company-cover-sen.jpg',
      summary: 'Operasional pertambangan dan pengolahan sumber daya terintegrasi dengan standar K3 di Kab. Konawe.',
      about: 'PT Sulawesi Energi Nusantara beroperasi di kawasan industri Morosi, Kab. Konawe dengan fokus pengolahan mineral bernilai tambah dan penyerapan tenaga kerja lokal Sulawesi Tenggara.'
    },
    {
      id: 'co-pkm',
      initials: 'PK',
      name: 'PT Pelabuhan Kendari Mandiri',
      sector: 'Logistik Maritim',
      size: '120 karyawan',
      location: 'Kota Kendari (74.71)',
      verifiedDate: '06 Des 2026',
      nib: '9120105519201',
      disabilityFriendly: true,
      activeHiring: true,
      externalPortal: false,
      hrEmail: 'hrd@pelabuhankendari.co.id',
      hrPhone: '0401-312-4410',
      summary: 'Layanan kepelabuhanan, bongkar muat kontainer, dan logistik perairan utama di Kota Kendari.',
      about: 'Mendukung konektivitas maritim Sulawesi Tenggara melalui layanan bongkar muat, pergudangan rantai pasok, serta lingkungan kerja inklusif ramah disabilitas.'
    },
    {
      id: 'co-smm',
      initials: 'SM',
      name: 'PT Sultra Mineral Mandiri',
      sector: 'Pertambangan & Energi',
      size: '500+ karyawan',
      location: 'Kab. Konawe Utara (74.09)',
      verifiedDate: '02 Des 2026',
      nib: '9120908843120',
      disabilityFriendly: false,
      activeHiring: true,
      externalPortal: true,
      hrEmail: 'karir@sultramineral.co.id',
      hrPhone: '0401-318-5501',
      summary: 'Fasilitas pengolahan mineral dan bengkel alat berat modern di wilayah Kab. Konawe Utara.',
      about: 'Perusahaan pengolahan nikel terpadu yang membuka peluang teknisi alat berat, insinyur proses, dan staf operasional melalui portal rekrutmen resmi perusahaan.'
    },
    {
      id: 'co-rsud',
      initials: 'RB',
      name: 'RS Umum Daerah Bahteramas',
      sector: 'Kesehatan',
      size: '400+ tenaga medis',
      location: 'Kota Kendari (74.71)',
      verifiedDate: '28 Nov 2026',
      nib: 'Instansi Layanan Umum Daerah',
      disabilityFriendly: true,
      activeHiring: true,
      externalPortal: false,
      hrEmail: 'rekrutmen@rsudbahteramas.go.id',
      hrPhone: '0401-319-5611',
      summary: 'Fasilitas pelayanan kesehatan rujukan Provinsi Sulawesi Tenggara dengan kebutuhan administrasi & klinis.',
      about: 'Rumah sakit rujukan utama Provinsi Sulawesi Tenggara di Kota Kendari yang menyelenggarakan pelayanan kesehatan spesialistik dan administrasi rekam medis modern.'
    },
    {
      id: 'co-skj',
      initials: 'SK',
      name: 'PT Sultra Konstruksi Jaya',
      sector: 'Konstruksi',
      size: '180 karyawan',
      location: 'Kab. Konawe (74.02)',
      verifiedDate: '09 Des 2026',
      nib: '9120403378112',
      disabilityFriendly: false,
      activeHiring: true,
      externalPortal: false,
      hrEmail: 'rekrutmen@sultrakonstruksi.co.id',
      hrPhone: '0401-314-2209',
      summary: 'Pembangunan jalan, jembatan, dan fasilitas publik lintas kabupaten di Sulawesi Tenggara.',
      about: 'Kontraktor infrastruktur sipil dan jembatan daerah yang bermitra pada proyek konektivitas antar-kabupaten di Provinsi Sulawesi Tenggara.'
    },
    {
      id: 'co-mbm',
      initials: 'MB',
      name: 'CV Maritim Baubau Mandiri',
      sector: 'Perdagangan & UMKM',
      size: '85 karyawan',
      location: 'Kota Baubau (74.72)',
      verifiedDate: '12 Des 2026',
      nib: '9120706612409',
      disabilityFriendly: false,
      activeHiring: true,
      externalPortal: false,
      hrEmail: 'admin@maritimbaubau.id',
      hrPhone: '0402-282-1904',
      summary: 'Pengolahan hasil perikanan dan distribusi rantai dingin maritim berbasis di Kota Baubau.',
      about: 'Pelaku usaha perikanan tangkap dan pengolahan rantai dingin wilayah kepulauan Buton-Baubau yang menyerap tenaga produksi dan logistik lokal.'
    }
  ];

  const JOBS = [
    {
      id: 'job-1',
      companyId: 'co-sen',
      title: 'Operator Excavator & Alat Berat',
      province: 'Sulawesi Tenggara',
      location: 'Kab. Konawe (74.02)',
      type: 'Penuh Waktu',
      salary: 'Rp 5,5 - 7,2 jt/bln',
      posted: '2 hari lalu',
      channel: 'internal',
      noCvRequired: true,
      disabilityFriendly: false,
      matchScore: 92,
      status: 'open',
      skills: ['Excavator PC200', 'SIO Alat Berat', 'K3 Umum', 'Perawatan Hidrolik'],
      missingSkills: [],
      description: 'Mengoperasikan unit excavator PC200 pada area operasional pengolahan dan pemuatan material tambang dengan kepatuhan penuh pada prosedur keselamatan kerja (K3).',
      requirements: [
        'Pendidikan minimal SMK/SMA sederajat atau memiliki pengalaman operasional alat berat minimal 1 tahun.',
        'Memiliki SIO Alat Berat aktif dan memahami dasar pemeriksaan harian (P2H) unit.',
        'Bersedia ditempatkan di kawasan industri Kab. Konawe (sistem shift teratur).',
        'Dapat melamar langsung memakai Profil SAMUDRA tanpa wajib melampirkan CV PDF.'
      ]
    },
    {
      id: 'job-2',
      companyId: 'co-sen',
      title: 'Pengawas K3 Lapangan (HSE Officer)',
      province: 'Sulawesi Tenggara',
      location: 'Kab. Konawe (74.02)',
      type: 'Penuh Waktu',
      salary: 'Rp 6,8 - 8,5 jt/bln',
      posted: '3 hari lalu',
      channel: 'internal',
      noCvRequired: false,
      disabilityFriendly: false,
      matchScore: 81,
      status: 'open',
      skills: ['K3 Umum', 'Inspeksi Keselamatan', 'Pelaporan Insiden'],
      missingSkills: ['Sertifikat AK3 Umum Kemnaker'],
      description: 'Melakukan pengawasan penerapan standar keselamatan dan kesehatan kerja harian, safety briefing, serta audit kepatuhan APD di area lapangan.',
      requirements: [
        'Minimal D3/S1 Teknik, Kesehatan Masyarakat, atau bidang relevan.',
        'Memiliki sertifikat AK3 Umum yang masih berlaku.',
        'Mampu menyusun laporan evaluasi keselamatan secara berkala.'
      ]
    },
    {
      id: 'job-3',
      companyId: 'co-sen',
      title: 'Staf Logistik & Gudang Suku Cadang',
      province: 'Sulawesi Tenggara',
      location: 'Kota Kendari (74.71)',
      type: 'Kontrak',
      salary: 'Rp 4,2 - 5,0 jt/bln',
      posted: '4 hari lalu',
      channel: 'internal',
      noCvRequired: true,
      disabilityFriendly: false,
      matchScore: 78,
      status: 'open',
      skills: ['Manajemen Stok', 'Administrasi Gudang', 'K3 Umum'],
      missingSkills: ['Pengoperasian ERP Gudang'],
      description: 'Mencatat penerimaan dan pengeluaran suku cadang alat berat, melakukan stok opname mingguan, serta berkoordinasi dengan tim mekanik lapangan.',
      requirements: [
        'Minimal SMA/SMK sederajat; terbuka bagi lulusan baru yang teliti.',
        'Menguasai pencatatan stok dasar dan spreadsheet.',
        'Domisili Kota Kendari atau sekitarnya.'
      ]
    },
    {
      id: 'job-4',
      companyId: 'co-pkm',
      title: 'Staf Administrasi Keuangan & Pajak',
      province: 'Sulawesi Tenggara',
      location: 'Kota Kendari (74.71)',
      type: 'Penuh Waktu',
      salary: 'Rp 4,2 - 5,0 jt/bln',
      posted: '1 hari lalu',
      channel: 'internal',
      noCvRequired: false,
      disabilityFriendly: true,
      matchScore: 84,
      status: 'open',
      skills: ['Administrasi Keuangan', 'Rekonsiliasi Kas', 'Spreadsheet'],
      missingSkills: ['Brevet Pajak A/B'],
      description: 'Menyusun pencatatan transaksi operasional kepelabuhanan, verifikasi invoice vendor, serta persiapan pelaporan pajak bulanan perusahaan.',
      requirements: [
        'Minimal D3 Akuntansi, Administrasi Bisnis, atau setara.',
        'Ramah disabilitas fisik/daksa untuk posisi perkantoran aksesibel.',
        'Teliti dan terbiasa menggunakan aplikasi perkantoran.'
      ]
    },
    {
      id: 'job-5',
      companyId: 'co-pkm',
      title: 'Operator Crane & Bongkar Muat',
      province: 'Sulawesi Tenggara',
      location: 'Kota Kendari (74.71)',
      type: 'Penuh Waktu',
      salary: 'Rp 5,0 - 6,5 jt/bln',
      posted: '5 hari lalu',
      channel: 'internal',
      noCvRequired: true,
      disabilityFriendly: false,
      matchScore: 88,
      status: 'open',
      skills: ['SIO Alat Berat', 'K3 Umum', 'Perawatan Hidrolik'],
      missingSkills: [],
      description: 'Mengoperasikan unit crane dermaga untuk kegiatan bongkar muat peti kemas dan logistik antarpulau di Pelabuhan Kendari.',
      requirements: [
        'Memiliki SIO Operator Crane atau pengalaman pengoperasian alat angkat.',
        'Memahami standar keselamatan dermaga.',
        'Dapat melamar menggunakan Profil SAMUDRA.'
      ]
    },
    {
      id: 'job-6',
      companyId: 'co-smm',
      title: 'Teknisi Mekanik Alat Berat',
      province: 'Sulawesi Tenggara',
      location: 'Kab. Konawe Utara (74.09)',
      type: 'Kontrak',
      salary: 'Rp 6,0 - 8,0 jt/bln',
      posted: '2 hari lalu',
      channel: 'external',
      externalPlatform: 'LinkedIn',
      externalUrl: 'https://www.linkedin.com/jobs/view/teknisi-mekanik-sultra',
      noCvRequired: false,
      disabilityFriendly: false,
      matchScore: 76,
      status: 'open',
      skills: ['Perawatan Hidrolik', 'Diagnosa Mesin Diesel', 'Sertifikat K3 Tambang'],
      missingSkills: ['Sertifikat K3 Tambang', 'Diagnosa Hidrolik Lanjut'],
      description: 'Melakukan pemeliharaan preventif, perbaikan sistem hidrolik, serta diagnosa mesin alat berat di workshop Kab. Konawe Utara. Pendaftaran dilanjutkan di situs karir resmi perusahaan.',
      requirements: [
        'Minimal SMK Teknik Alat Berat / Otomotif dengan pengalaman workshop 2 tahun.',
        'Memiliki pengetahuan diagnosa hidrolik dan sertifikasi K3 Tambang.',
        'Lamaran diproses melalui portal karir resmi PT Sultra Mineral Mandiri.'
      ]
    },
    {
      id: 'job-7',
      companyId: 'co-rsud',
      title: 'Analis Rekam Medis & Administrasi',
      province: 'Sulawesi Tenggara',
      location: 'Kota Kendari (74.71)',
      type: 'Penuh Waktu',
      salary: 'Rp 3,8 - 4,6 jt/bln',
      posted: '6 hari lalu',
      channel: 'internal',
      noCvRequired: false,
      disabilityFriendly: true,
      matchScore: 72,
      status: 'applied',
      skills: ['Administrasi Digital', 'Pengelolaan Arsip'],
      missingSkills: ['D3 Rekam Medis'],
      description: 'Mengelola dokumentasi rekam medis elektronik pasien dan pelaporan administrasi layanan rawat jalan.',
      requirements: [
        'Minimal D3 Rekam Medis atau Administrasi Kesehatan.',
        'Terbuka untuk penyandang disabilitas sesuai standar aksesibilitas.'
      ]
    },
    {
      id: 'job-8',
      companyId: 'co-skj',
      title: 'Mandor Lapangan Proyek Infrastruktur',
      province: 'Sulawesi Tenggara',
      location: 'Kab. Konawe (74.02)',
      type: 'Kontrak',
      salary: 'Rp 5,2 - 6,4 jt/bln',
      posted: '1 minggu lalu',
      channel: 'internal',
      noCvRequired: true,
      disabilityFriendly: false,
      matchScore: 80,
      status: 'open',
      skills: ['K3 Umum', 'Pengawasan Lapangan'],
      missingSkills: ['Baca Gambar Teknik Sipil'],
      description: 'Mengoordinasikan tim pekerja lapangan harian, pengawasan mutu pekerjaan jalan, serta pelaporan progres harian ke site engineer.',
      requirements: [
        'Berpengalaman memimpin regu konstruksi sipil/jalan.',
        'Memahami prosedur K3 konstruksi.'
      ]
    },
    {
      id: 'job-9',
      companyId: 'co-mbm',
      title: 'Operator Cold Storage & Distribusi',
      province: 'Sulawesi Tenggara',
      location: 'Kota Baubau (74.72)',
      type: 'Penuh Waktu',
      salary: 'Rp 3,4 - 4,2 jt/bln',
      posted: '5 hari lalu',
      channel: 'internal',
      noCvRequired: true,
      disabilityFriendly: false,
      matchScore: 74,
      status: 'open',
      skills: ['Pengelolaan Gudang', 'K3 Umum'],
      missingSkills: ['Pemeliharaan Mesin Pendingin'],
      description: 'Memantau suhu penyimpanan rantai dingin hasil perikanan dan membantu penjadwalan pengiriman logistik antar-pelabuhan.',
      requirements: [
        'Minimal SMA/SMK sederajat; domisili Kota Baubau dan sekitarnya.',
        'Disiplin dalam pencatatan suhu dan kebersihan ruang penyimpanan.'
      ]
    },
    {
      id: 'job-10',
      companyId: 'co-mbm',
      title: 'Staf Digital Marketing & Administrasi Ekspor',
      province: 'Sulawesi Tenggara',
      location: 'Kota Baubau (74.72)',
      type: 'Penuh Waktu',
      salary: 'Rp 4,5 - 5,8 jt/bln',
      posted: '1 hari lalu',
      channel: 'external',
      externalPlatform: 'Glints',
      externalUrl: 'https://glints.com/id/opportunities/jobs/digital-marketing-baubau',
      noCvRequired: false,
      disabilityFriendly: true,
      matchScore: 79,
      status: 'open',
      skills: ['Pemasaran Digital', 'Administrasi Ekspor', 'Spreadsheet'],
      missingSkills: ['Bahasa Inggris Bisnis'],
      description: 'Mengelola katalog digital produk perikanan daerah, dokumentasi pengiriman antarpulau, serta komunikasi calon pembeli melalui kanal Glints resmi perusahaan.',
      requirements: [
        'Minimal D3/S1 Pemasaran, Manajemen, atau bidang relevan.',
        'Memahami pengelolaan kanal media sosial bisnis dan pelaporan data penjualan.',
        'Lamaran diproses melalui tautan resmi Glints perusahaan.'
      ]
    },
    {
      id: 'job-11',
      companyId: 'co-sen',
      title: 'Teknisi Listrik Industri & Panel Kontrol',
      province: 'Sulawesi Tenggara',
      location: 'Kab. Konawe (74.02)',
      type: 'Penuh Waktu',
      salary: 'Rp 5,8 - 7,5 jt/bln',
      posted: '2 hari lalu',
      channel: 'external',
      externalPlatform: 'SIAPkerja',
      externalUrl: 'https://karirhub.kemnaker.go.id/lowongan-dalam-negeri/lowongan/teknisi-listrik-konawe',
      noCvRequired: true,
      disabilityFriendly: false,
      matchScore: 85,
      status: 'open',
      skills: ['Instalasi Listrik Industri', 'K3 Umum', 'Perawatan Panel PLC'],
      missingSkills: ['Sertifikat K3 Listrik Kemnaker'],
      description: 'Melakukan pemeliharaan panel kontrol dan instalasi listrik area pengolahan mineral di Kab. Konawe. Tautan pendaftaran resmi dikelola pada portal SIAPkerja Kemnaker.',
      requirements: [
        'Minimal SMK Teknik Instalasi Tenaga Listrik atau D3 Teknik Elektro.',
        'Memahami diagram kelistrikan industri dan prosedur keselamatan K3.',
        'Lamaran diteruskan melalui portal SIAPkerja Kemnaker.'
      ]
    },
    {
      id: 'job-national-jakarta', companyId: 'co-sen',
      title: 'Staf Administrasi Proyek (Simulasi)',
      province: 'Jakarta', location: 'Jakarta', type: 'Penuh Waktu',
      salary: 'Rp 5,5 - 7,0 jt/bln', posted: 'Data simulasi', channel: 'internal',
      noCvRequired: true, disabilityFriendly: true, matchScore: 80, status: 'open',
      skills: ['Administrasi', 'Microsoft Excel'], missingSkills: [],
      description: 'Contoh lowongan simulasi untuk menguji pencarian nasional. Penempatan proyek di Jakarta; bukan penawaran kerja nyata.',
      requirements: ['Data simulasi prototipe.', 'Contoh penempatan di Jakarta.']
    },
    {
      id: 'job-national-surabaya', companyId: 'co-pkm',
      title: 'Staf Logistik Cabang (Simulasi)',
      province: 'Jawa Timur', location: 'Kota Surabaya', type: 'Kontrak',
      salary: 'Rp 4,8 - 6,0 jt/bln', posted: 'Data simulasi', channel: 'internal',
      noCvRequired: true, disabilityFriendly: false, matchScore: 78, status: 'open',
      skills: ['Logistik', 'Administrasi Gudang'], missingSkills: [],
      description: 'Contoh lowongan simulasi untuk menguji pencarian nasional. Penempatan cabang di Surabaya; bukan penawaran kerja nyata.',
      requirements: ['Data simulasi prototipe.', 'Contoh penempatan di Surabaya.']
    }
  ];

  const NATIONAL_LOCATION = 'Seluruh Indonesia';
  const NATIONAL_SUGGESTIONS = [
    'Sulawesi Tenggara',
    'Jakarta', 'Kota Bandung', 'Jawa Barat', 'Kota Semarang', 'Jawa Tengah',
    'DI Yogyakarta', 'Kota Surabaya', 'Jawa Timur', 'Kota Tangerang', 'Banten',
    'Kota Makassar', 'Sulawesi Selatan', 'Kota Palu', 'Sulawesi Tengah',
    'Kota Manado', 'Sulawesi Utara', 'Kota Gorontalo',
    'Kota Balikpapan', 'Kota Samarinda', 'Kalimantan Timur', 'Kalimantan Selatan',
    'Kota Medan', 'Sumatera Utara', 'Kota Palembang', 'Sumatera Selatan', 'Kota Batam', 'Kepulauan Riau',
    'Kota Denpasar', 'Bali', 'Kota Mataram', 'Kota Jayapura', 'Papua'
  ];
  const JOB_LOCATIONS = [...new Set([NATIONAL_LOCATION, ...SULTRA_REGIONS.slice(1),
    ...JOBS.flatMap(job => [job.province, job.location]), ...NATIONAL_SUGGESTIONS])];

  const SCREENS = [
    { id: 's00', label: 'S-00 · Halaman Awal / Beranda' },
    { id: '01a', label: '01A · Daftar Akun' },
    { id: '01b', label: '01B · Verifikasi OTP Email (6 Digit)' },
    { id: '01c', label: '01C · Masuk Akun (Email + Password)' },
    { id: '01d', label: '01D · Reset Kata Sandi (OTP Email)' },
    { id: '02a', label: '02A · Verifikasi OCR KTP & Alamat' },
    { id: '02b', label: '02B · Recovery Input Manual NIK Non-74' },
    { id: '03',  label: '03 · Onboarding: Lengkapi Profil (Langkah 3)' },
    { id: '04a', label: '04A · Pencarian Lowongan (Daftar Split-Pane)' },
    { id: '04b', label: '04B · Pencarian Lowongan (Per Perusahaan)' },
    { id: '05a', label: '05A · Detail Lowongan Editorial' },
    { id: '05b', label: '05B · Overlay Redirect Eksternal & Lapor' },
    { id: '06a', label: '06A · Kirim Lamaran (Pilih Berkas)' },
    { id: '06b', label: '06B · Konfirmasi Akhir (Tanpa ACT-JS07)' },
    { id: '07a', label: '07A · Direktori Perusahaan Terverifikasi' },
    { id: '07b', label: '07B · Profil Perusahaan & Lowongan Aktif' },
    { id: '08a', label: '08A · Tersimpan & Arsip Tanda Terima' },
    { id: '08b', label: '08B · Pengaturan Akun & Privasi UU PDP' },
    { id: '08c', label: '08C · Profil Saya & CV SAMUDRA (Menu Utama)' },
    { id: 'p03', label: 'P-03 (S-07) · Dashboard Ringkasan Perusahaan' },
    { id: 'p02', label: 'P-02 (S-08) · Verifikasi Legalitas & Profil Perusahaan' },
    { id: 'p04a', label: 'P-04A (S-09A) · Kelola Lowongan Perusahaan' },
    { id: 'p04b', label: 'P-04B (S-09B) · Buat Lowongan Baru (Nasional)' },
    { id: 'p05', label: 'P-05 (S-10) · Pelamar Internal & Drawer Triase' },
    { id: 'p06', label: 'P-06 (S-11) · Rekap Agregat Lowongan Eksternal' },
    { id: 'ad01a', label: 'AD-01A (S-12A) · Login Admin Disnakertrans' },
    { id: 'ad01b', label: 'AD-01B (S-12A) · Dashboard Operasional Disnakertrans' },
    { id: 'ad02', label: 'AD-02 (S-12B) · Verifikasi Legalitas Perusahaan' },
    { id: 'ad03a', label: 'AD-03A (S-13) · Moderasi Lowongan & Laporan' },
    { id: 'ad03b', label: 'AD-03B (S-13) · Data Pencari Kerja & Audit Kualitas' },
    { id: 'ad04', label: 'AD-04 (S-14A) · Impor AK-1 CSV/Excel & Monitoring' },
    { id: 'ad05', label: 'AD-05 (S-14B) · Statistik & Laporan Skill Gap' }
  ];

  const CV_CATALOG = {
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
    years: Array.from({ length: 37 }, (_, i) => String(2026 - i)),
    eduLevels: [
      { id: 'SD', label: 'SD / Sederajat', needMajor: false, needGpa: false, instLabel: 'Nama Sekolah Dasar', instPlaceholder: 'Mis. SDN 1 Mandonga' },
      { id: 'SMP', label: 'SMP / MTs / Sederajat', needMajor: false, needGpa: false, instLabel: 'Nama SMP / MTs', instPlaceholder: 'Mis. SMP Negeri 1 Kendari' },
      { id: 'SMA', label: 'SMA / MA / Sederajat', needMajor: true, majorType: 'select', needGpa: false, instLabel: 'Nama SMA / MA', instPlaceholder: 'Mis. SMA Negeri 1 Kendari' },
      { id: 'SMK', label: 'SMK / MAK / Sederajat', needMajor: true, majorType: 'combo', needGpa: false, instLabel: 'Nama SMK / MAK', instPlaceholder: 'Mis. SMK Negeri 2 Kendari' },
      { id: 'D3', label: 'Diploma (D1 / D2 / D3)', needMajor: true, majorType: 'combo', needGpa: true, instLabel: 'Nama Perguruan Tinggi / Politeknik', instPlaceholder: 'Mis. Poltekkes Kemenkes Kendari' },
      { id: 'S1', label: 'Sarjana (D4 / S1)', needMajor: true, majorType: 'combo', needGpa: true, instLabel: 'Nama Universitas / Perguruan Tinggi', instPlaceholder: 'Mis. Universitas Halu Oleo (UHO)' },
      { id: 'S2', label: 'Pascasarjana (S2 / S3)', needMajor: true, majorType: 'combo', needGpa: true, instLabel: 'Nama Universitas', instPlaceholder: 'Mis. Universitas Halu Oleo (UHO)' },
      { id: 'BLK', label: 'Pelatihan BLK / Vokasi / LPK', needMajor: true, majorType: 'combo', needGpa: false, instLabel: 'Nama BLK / LPK Penyelenggara', instPlaceholder: 'Mis. BLK Kendari / BBPVP Makassar' }
    ],
    smaMajors: ['IPA / MIPA', 'IPS', 'Bahasa & Budaya', 'Keagamaan', 'Kurikulum Merdeka / Umum'],
    smkMajors: [
      'Teknik Alat Berat', 'Teknik Kendaraan Ringan Otomotif', 'Teknik Instalasi Tenaga Listrik',
      'Teknik Pengelasan', 'Teknik Mesin / Pemesinan', 'Teknik Komputer & Jaringan (TKJ)',
      'Rekayasa Perangkat Lunak (RPL)', 'Akuntansi & Keuangan Lembaga', 'Otomatisasi & Tata Kelola Perkantoran',
      'Bisnis Daring & Pemasaran', 'Perhotelan & Pariwisata', 'Nautika Kapal Niaga / Perikanan',
      'Asisten Keperawatan / Farmasi', 'Agribisnis Pengolahan Hasil Pertanian'
    ],
    uniMajors: [
      'Teknik Pertambangan', 'Teknik Mesin', 'Teknik Elektro', 'Teknik Sipil', 'Teknik Informatika / Ilmu Komputer',
      'Sistem Informasi', 'Akuntansi', 'Manajemen', 'Ilmu Administrasi Bisnis / Publik', 'Ilmu Hukum',
      'Kesehatan Masyarakat (K3)', 'Keperawatan / Kebidanan', 'Farmasi', 'Perikanan & Ilmu Kelautan',
      'Agribisnis / Pertanian', 'Pendidikan / Keguruan', 'Ilmu Komunikasi'
    ],
    blkMajors: [
      'Operator Alat Berat (Excavator / Loader)', 'Las Listrik SMAW / GMAW 3G-6G', 'Listrik Industri & Panel Kontrol',
      'Mekanik Mobil & Diesel', 'Teknisi AC & Pendingin', 'Administrasi Perkantoran & Excel',
      'Menjahit & Garmen', 'Tata Boga & Barista', 'Desain Grafis & Pemasaran Digital'
    ],
    sultraInstitutions: [
      'Universitas Halu Oleo (UHO) Kendari', 'IAIN Kendari', 'Universitas Muhammadiyah Kendari',
      'Universitas Sembilanbelas November (USN) Kolaka', 'Universitas Dayanu Ikhsanuddin (UNIDAYAN) Baubau',
      'Poltekkes Kemenkes Kendari', 'Universitas Sulawesi Tenggara (Unsultra)', 'SMK Negeri 2 Kendari',
      'SMK Negeri 1 Kendari', 'SMA Negeri 1 Kendari', 'BLK Kendari (Kemnaker RI)'
    ],
    languages: [
      'Bahasa Indonesia', 'Bahasa Inggris', 'Bahasa Mandarin', 'Bahasa Jepang',
      'Bahasa Arab', 'Bahasa Korea', 'Bahasa Daerah Sultra (Tolaki / Muna / Wolio / Buton)', 'Lainnya'
    ],
    langLevels: [
      'Bahasa Ibu / Aktif Penuh',
      'Fasih Profesional (Lisan & Tulis)',
      'Menengah (Percakapan Kerja)',
      'Dasar (Baca Manual / Istilah Teknis)',
      'Pemula'
    ],
    skillPresets: [
      'Excavator PC200', 'SIO Alat Berat', 'K3 Umum', 'Perawatan Hidrolik', 'Inspeksi P2H',
      'Las Listrik 3G', 'Listrik Industri', 'Microsoft Excel', 'Administrasi Gudang',
      'Pelayanan Pelanggan', 'Akuntansi Dasar', 'Pengemudi Dump Truck'
    ],
    certPresets: [
      { name: 'SIM B2 Umum', issuer: 'Kepolisian RI', lifetime: false },
      { name: 'SIM A / C', issuer: 'Kepolisian RI', lifetime: false },
      { name: 'SIO Operator Alat Berat', issuer: 'Kemnaker RI', lifetime: false },
      { name: 'Sertifikat AK3 Umum', issuer: 'Kemnaker RI', lifetime: false },
      { name: 'Sertifikat Kompetensi BNSP', issuer: 'BNSP', lifetime: false },
      { name: 'STR / SIP Tenaga Kesehatan', issuer: 'Kemenkes RI', lifetime: true }
    ],
    expDescSnippets: [
      'Menjalankan pemeriksaan harian unit (P2H) dan kepatuhan prosedur K3.',
      'Menyusun laporan operasional harian secara rapi dan tepat waktu.',
      'Melayani pelanggan, pencatatan transaksi, serta pengelolaan stok barang.',
      'Melakukan perawatan preventif dan perbaikan gangguan teknis lapangan.'
    ]
  };

  const JOB_FAIRS = [
    {
      id: 'jf-kendari',
      status: 'Pendaftaran Dibuka',
      statusTone: 'success',
      tag: 'Gratis · 45+ Perusahaan',
      title: 'Job Fair Sulawesi Tenggara 2027 - Kota Kendari',
      date: '22 - 24 Jan 2027 · 08.30 - 16.00 WITA',
      location: 'Pelataran Eks MTQ, Kota Kendari (74.71)',
      desc: 'Bursa kerja utama provinsi menghadirkan perusahaan terverifikasi NIB lintas sektor tambang, logistik, kesehatan, dan UMKM.',
      image: 'assets/jobfair-kendari.jpg',
      imageAlt: 'Suasana bursa kerja resmi Disnakertrans Sulawesi Tenggara di Kota Kendari',
      cta: 'Daftar Hadir & Info',
      primary: true
    },
    {
      id: 'jf-konawe',
      status: 'Segera Hadir',
      statusTone: 'warning',
      tag: 'Vokasi & Industri',
      title: 'Bursa Kerja Vokasi & Industri Nikel Kab. Konawe',
      date: '11 - 12 Feb 2027 · 09.00 - 15.30 WITA',
      location: 'Gedung Olahraga Unaaha, Kab. Konawe (74.02)',
      desc: 'Fokus rekrutmen operator alat berat, mekanik diesel, teknisi listrik industri, pengelas, serta pengawas keselamatan kerja (K3).',
      image: 'assets/jobfair-konawe.jpg',
      imageAlt: 'Sesi wawancara langsung bursa kerja vokasi dan industri di Kab. Konawe',
      cta: 'Lihat Detail Agenda',
      primary: false
    },
    {
      id: 'jf-baubau',
      status: 'Segera Hadir',
      statusTone: 'warning',
      tag: 'Kepulauan Buton',
      title: 'Job Fair Kepulauan Buton - Kota Baubau',
      date: '04 - 05 Mar 2027 · 08.30 - 15.30 WITA',
      location: 'Balai Kota Baubau, Kota Baubau (74.72)',
      desc: 'Terbuka bagi lulusan SMA/SMK, pelatihan BLK, dan D3/S1 pada sektor maritim, perikanan, perhotelan, serta administrasi.',
      image: 'assets/jobfair-baubau.jpg',
      imageAlt: 'Pelamar muda berkonsultasi dengan tim rekrutmen pada Job Fair Kota Baubau',
      cta: 'Lihat Detail Agenda',
      primary: false
    }
  ];

  const GAP_TAXONOMY = [
    { id: 'gap-skill', label: 'Kompetensi teknis belum sesuai syarat posisi' },
    { id: 'gap-exp', label: 'Pengalaman kerja lapangan belum mencukupi' },
    { id: 'gap-cert', label: 'Sertifikasi / lisensi wajib belum dimiliki (SIO, K3, BNSP)' },
    { id: 'gap-edu', label: 'Jenjang pendidikan atau jurusan belum sesuai' },
    { id: 'gap-comp', label: 'Ekspektasi gaji atau jadwal shift belum cocok' },
    { id: 'gap-loc', label: 'Kesiapan lokasi penempatan belum sesuai' }
  ];

  const EMPLOYER_APPLICANTS = [
    {
      id: 'app-1',
      jobId: 'job-1',
      name: 'Budi Santoso',
      initials: 'BS',
      city: 'Kota Kendari (74.71)',
      education: 'SMK Teknik Alat Berat',
      experience: '4 tahun · Operator Excavator PC200',
      source: 'Profil SAMUDRA',
      matchScore: 92,
      appliedAt: '15 Des 2026',
      status: 'pending',
      phone: '0812-4567-8901',
      email: 'budi.santoso@email.id',
      skills: ['Excavator PC200', 'SIO Alat Berat', 'K3 Umum', 'Perawatan Hidrolik', 'Inspeksi P2H'],
      certs: ['SIO Operator Excavator Kelas 2 (Kemnaker RI)', 'Sertifikat K3 Umum'],
      gaps: [],
      note: ''
    },
    {
      id: 'app-2',
      jobId: 'job-1',
      name: 'La Ode Rahmat',
      initials: 'LR',
      city: 'Kab. Konawe (74.02)',
      education: 'SMK Teknik Mesin',
      experience: '2 tahun · Asisten Operator Alat Berat',
      source: 'Profil SAMUDRA',
      matchScore: 84,
      appliedAt: '14 Des 2026',
      status: 'continued',
      phone: '0852-9910-3342',
      email: 'laode.rahmat@email.id',
      skills: ['Excavator PC200', 'Inspeksi P2H', 'K3 Umum'],
      certs: ['Sertifikat K3 Umum'],
      gaps: [],
      note: 'Dijadwalkan tes praktik alat berat di site Morosi.'
    },
    {
      id: 'app-3',
      jobId: 'job-2',
      name: 'Wa Ode Siti Nurhaliza',
      initials: 'WS',
      city: 'Kota Kendari (74.71)',
      education: 'S1 Kesehatan Masyarakat',
      experience: '3 tahun · Staf K3 Proyek',
      source: 'CV PDF Privat',
      matchScore: 88,
      appliedAt: '13 Des 2026',
      status: 'pending',
      phone: '0821-8840-2190',
      email: 'waode.siti@email.id',
      skills: ['K3 Umum', 'Inspeksi Keselamatan', 'Pelaporan Insiden'],
      certs: ['AK3 Umum Kemnaker RI'],
      gaps: [],
      note: ''
    },
    {
      id: 'app-4',
      jobId: 'job-2',
      name: 'Ardiansyah Pratama',
      initials: 'AP',
      city: 'Kab. Konawe Selatan (74.05)',
      education: 'D3 Teknik Lingkungan',
      experience: '1 tahun · Staf Administrasi Lapangan',
      source: 'Profil SAMUDRA',
      matchScore: 67,
      appliedAt: '12 Des 2026',
      status: 'rejected',
      phone: '0813-4119-7702',
      email: 'ardiansyah.p@email.id',
      skills: ['Pelaporan Insiden', 'Administrasi Proyek'],
      certs: [],
      gaps: ['gap-cert', 'gap-exp'],
      note: 'Belum memiliki sertifikat AK3 Umum aktif.'
    },
    {
      id: 'app-5',
      jobId: 'job-3',
      name: 'Nadia Kartika',
      initials: 'NK',
      city: 'Kota Kendari (74.71)',
      education: 'SMA IPA',
      experience: '2 tahun · Admin Gudang Distributor',
      source: 'Profil SAMUDRA',
      matchScore: 81,
      appliedAt: '11 Des 2026',
      status: 'pending',
      phone: '0853-7721-5400',
      email: 'nadia.kartika@email.id',
      skills: ['Manajemen Stok', 'Administrasi Gudang', 'Spreadsheet'],
      certs: [],
      gaps: [],
      note: ''
    }
  ];

  const ADMIN_SEED = {
    officer: { name: 'Hj. Nuraini, S.Sos', role: 'Verifikator & Moderasi', email: 'nuraini.verif@sultraprov.go.id' },
    verifications: [
      { id: 'ver-1', name: 'PT Sultra Konstruksi Jaya', nib: '9120201928374', npwp: '03.118.420.9-811.000', pic: 'Hendra Saputra (0812-3301-8890)', region: 'Kab. Konawe (74.02)', sector: 'Konstruksi', docs: 'NIB OSS + NPWP + Surat Tugas PIC Lengkap', submittedAt: '18 Des 2026', submittedBy: 'Registrasi Mandiri Perusahaan', selfRegistered: false, status: 'pending', note: '' },
      { id: 'ver-2', name: 'CV Maritim Baubau Mandiri', nib: '8120009182736', npwp: '02.774.119.4-816.000', pic: 'La Ode Irwan (0852-4190-2210)', region: 'Kota Baubau (74.72)', sector: 'Perdagangan & UMKM', docs: 'Unggah ulang scan NPWP jelas', submittedAt: '17 Des 2026', submittedBy: 'Registrasi Mandiri Perusahaan', selfRegistered: false, status: 'revision', note: 'Foto NPWP sebelumnya terpotong pada sudut kanan.' },
      { id: 'ver-3', name: 'PT Kendari Niaga Sejahtera', nib: '9120112233445', npwp: '01.992.401.2-811.000', pic: 'Dewi Anggraini (0821-5521-9040)', region: 'Kota Kendari (74.71)', sector: 'Logistik Maritim', docs: 'NIB OSS + NPWP Lengkap (Dibantu input oleh Hj. Nuraini)', submittedAt: '16 Des 2026', submittedBy: 'Hj. Nuraini, S.Sos', selfRegistered: true, status: 'pending', note: '' },
      { id: 'ver-4', name: 'UD Sumber Pangan Kolaka', nib: '9120334455667', npwp: '04.221.810.5-815.000', pic: 'Ahmad Fauzi (0853-8812-0014)', region: 'Kab. Kolaka (74.01)', sector: 'Perdagangan & UMKM', docs: 'NIB OSS + NPWP Lengkap', submittedAt: '15 Des 2026', submittedBy: 'Registrasi Mandiri Perusahaan', selfRegistered: false, status: 'pending', note: '' },
      { id: 'ver-5', name: 'PT Sulawesi Energi Nusantara', nib: '9120304821904', npwp: '02.419.882.1-811.000', pic: 'Rendra Wijaya (0401-319-8820)', region: 'Kab. Konawe (74.02)', sector: 'Pertambangan & Energi', docs: 'NIB OSS + NPWP + PIC Terverifikasi', submittedAt: '10 Des 2026', submittedBy: 'Registrasi Mandiri Perusahaan', selfRegistered: false, status: 'verified', note: 'Dokumen valid sesuai OSS RBA.' }
    ],
    reports: [
      { id: 'rep-1', jobTitle: 'Staf Operasional Gudang', company: 'PT Global Jaya Abadi', region: 'Kota Kendari (74.71)', reason: 'Meminta pungutan biaya / transfer uang pendaftaran', count: 3, priority: 'Tinggi', status: 'open', chronology: 'Kontak yang tertera meminta biaya administrasi sebesar Rp 250.000 sebelum jadwal wawancara melalui pesan pribadi.', resolution: '' },
      { id: 'rep-2', jobTitle: 'Admin Proyek Lapangan', company: 'CV Bintang Timur', region: 'Kab. Konawe (74.02)', reason: 'Tautan eksternal rusak / mengarah ke situs mencurigakan', count: 1, priority: 'Tinggi', status: 'open', chronology: 'Tautan redirect eksternal mengarahkan ke formulir tidak resmi yang meminta foto KTP dan OTP bank.', resolution: '' },
      { id: 'rep-3', jobTitle: 'Kurir Logistik Sultra', company: 'PT Cepat Kirim', region: 'Kota Baubau (74.72)', reason: 'Informasi gaji atau lokasi penempatan menyesatkan', count: 1, priority: 'Sedang', status: 'open', chronology: 'Lowongan tertulis penempatan Kota Baubau namun saat dihubungi diarahkan ke luar provinsi tanpa biaya transport.', resolution: '' },
      { id: 'rep-4', jobTitle: 'Operator Produksi', company: 'PT Sumber Alam', region: 'Kab. Kolaka (74.01)', reason: 'Indikasi pungutan biaya seragam di awal', count: 2, priority: 'Tinggi', status: 'resolved', chronology: 'Sudah diverifikasi dan terbukti memungut biaya di muka.', resolution: 'Lowongan dinonaktifkan oleh Admin dan surat peringatan dikirim ke PIC.' }
    ],
    seekers: [
      { id: 'sk-1', name: 'Budi Santoso', nikMasked: '7471********0003', region: 'Kota Kendari (74.71)', edu: 'SMK Teknik · Profil 85%', source: 'Registrasi Web', quality: 'clean' },
      { id: 'sk-2', name: 'Rina Puspitasari', nikMasked: '7371********0007', region: 'Kab. Konawe (74.02)', edu: 'D3 Akuntansi · Profil 90%', source: 'Domisili Sultra', quality: 'clean' },
      { id: 'sk-3', name: 'La Ode Irfansyah', nikMasked: '7472********0019', region: 'Kota Baubau (74.72)', edu: 'SMA IPS · Profil 35%', source: 'Impor AK-1', quality: 'incomplete' },
      { id: 'sk-4', name: 'Muhammad Fadli', nikMasked: '7401********0042', region: 'Kab. Kolaka (74.01)', edu: 'SMK Otomotif · Profil 75%', source: 'Registrasi Web', quality: 'duplicate' },
      { id: 'sk-5', name: 'Siti Rahmawati', nikMasked: '7405********0011', region: 'Kab. Konawe Selatan (74.05)', edu: 'S1 Kesehatan Masyarakat · Profil 95%', source: 'Registrasi Web', quality: 'clean' },
      { id: 'sk-6', name: 'Yusuf Pratama', nikMasked: '7402********0088', region: 'Kab. Konawe (74.02)', edu: 'SMK Listrik · Profil 40%', source: 'Impor AK-1', quality: 'duplicate' }
    ],
    ak1Batches: [
      { id: 'imp-1', title: 'Impor AK-1 Disnaker Kab. Kolaka', file: 'Batch_AK1_Kolaka_Des2026.csv', ok: 342, total: 348, status: 'partial', date: '18 Des 2026' },
      { id: 'imp-2', title: 'Impor AK-1 Kota Kendari', file: 'Batch_AK1_Kendari_Nov2026.xlsx', ok: 510, total: 510, status: 'success', date: '29 Nov 2026' },
      { id: 'imp-3', title: 'Impor AK-1 Kab. Konawe', file: 'Batch_AK1_Konawe_Nov2026.csv', ok: 388, total: 388, status: 'success', date: '19 Nov 2026' }
    ],
    ak1Errors: [
      { row: '#42', nik: '740108120599001', error: 'NIK hanya 15 digit (wajib 16 digit)', action: 'Lengkapi 1 digit akhir pada file sumber' },
      { row: '#108', nik: '7499041508980002', error: 'Kode wilayah 74.99 di luar daftar 74.01-74.72', action: 'Sesuaikan kode Kab/Kota Sultra Kemendagri' },
      { row: '#177', nik: '7401082001970004', error: 'Kolom Pendidikan kosong', action: 'Isi jenjang pendidikan terakhir (SD-S2/BLK)' },
      { row: '#214', nik: '7401081403950009', error: 'Hash NIK duplikat dengan akun web aktif', action: 'Gabungkan status AK-1 tanpa buat akun ganda' }
    ],
    topMissingSkills: [
      { skill: 'Sertifikat AK3 Umum (Kemnaker RI)', sector: 'Pertambangan & Konstruksi', cases: 214, share: '14,6%' },
      { skill: 'SIO Operator Excavator / Crane', sector: 'Pertambangan & Logistik', cases: 186, share: '12,7%' },
      { skill: 'Perawatan Panel PLC & Listrik Industri', sector: 'Pengolahan Mineral', cases: 142, share: '9,7%' },
      { skill: 'Administrasi Pajak & Brevet A/B', sector: 'Keuangan & Pelabuhan', cases: 98, share: '6,7%' },
      { skill: 'Bahasa Inggris Teknis & Ekspor', sector: 'Maritim & Pariwisata', cases: 74, share: '5,0%' }
    ]
  };

  window.SamudraData = { SULTRA_REGIONS, NATIONAL_LOCATION, JOB_LOCATIONS, COMPANIES, JOBS, SCREENS, CV_CATALOG, JOB_FAIRS, GAP_TAXONOMY, EMPLOYER_APPLICANTS, ADMIN_SEED };
})();
