/* Centralized Prototype State, Helpers & Navigation */
(function () {
  const { SULTRA_REGIONS, NATIONAL_LOCATION, COMPANIES, JOBS, SCREENS, EMPLOYER_APPLICANTS, ADMIN_SEED } = window.SamudraData;

  const state = {
    screen: 's00',
    prevScreen: '04a',
    isLoggedIn: false,
    authRole: 'seeker',
    user: {
      name: 'Budi Santoso',
      initials: 'BS',
      photoUrl: '',
      birthPlace: 'Kendari',
      birthDate: '12 Mei 1998',
      gender: 'Laki-laki',
      maritalStatus: 'Belum Menikah',
      headline: 'Operator Excavator & Mekanik Alat Berat',
      summary: 'Operator excavator bersertifikat SIO dengan pengalaman 4 tahun di area pertambangan dan konstruksi Kab. Konawe. Terbiasa inspeksi P2H harian, perawatan hidrolik dasar, serta disiplin prosedur K3.',
      email: 'budi.santoso@email.id',
      phone: '0812-4567-8901',
      nikMasked: '7471 **** **** 0003',
      nikFull: '7471 0412 0598 0003',
      province: 'Sulawesi Tenggara',
      city: 'Kota Kendari (74.71)',
      district: 'Mandonga',
      village: 'Korumba',
      address: 'Jl. Abdullah Silondae No. 42, Kel. Korumba',
      education: 'SMK / Sederajat',
      major: 'Teknik Alat Berat',
      prefArea: 'Kota Kendari & Kab. Konawe',
      workTypes: ['Penuh Waktu', 'Kontrak'],
      expectedSalary: 'Rp 5.500.000 - Rp 7.500.000 / bln',
      workStatus: 'Aktif mencari kerja',
      disabilityNote: '',
      portfolioUrl: '',
      freshGraduate: false,
      experiences: [
        {
          id: 'exp-1',
          role: 'Operator Excavator PC200',
          company: 'PT Mitra Tambang Sultra',
          location: 'Kab. Konawe',
          type: 'Penuh Waktu',
          period: 'Jan 2022 - Des 2025',
          desc: 'Mengoperasikan unit excavator PC200 untuk pemuatan material, menjalankan inspeksi P2H harian, serta mencatat nol insiden K3 selama 4 tahun.'
        },
        {
          id: 'exp-2',
          role: 'Asisten Mekanik Alat Berat',
          company: 'Bengkel Mandiri Teknik',
          location: 'Kota Kendari',
          type: 'Harian / Proyek',
          period: 'Jun 2020 - Des 2021',
          desc: 'Membantu perbaikan sistem hidrolik, penggantian filter oli dan bahan bakar, serta servis berkala unit konstruksi lokal.'
        }
      ],
      educations: [
        {
          id: 'edu-1',
          levelId: 'SMK',
          level: 'SMK / MAK / Sederajat',
          institution: 'SMK Negeri 2 Kendari',
          major: 'Teknik Alat Berat',
          startYear: '2017',
          endYear: '2020',
          isCurrent: false,
          period: '2017 - 2020',
          score: 'Nilai Akhir 86,5 / 100'
        }
      ],
      skills: ['Excavator PC200', 'SIO Alat Berat', 'K3 Umum', 'Perawatan Hidrolik', 'Inspeksi P2H'],
      certifications: [
        {
          id: 'cert-1',
          name: 'SIO Operator Excavator Kelas 2',
          issuer: 'Kemnaker RI',
          year: '2023 - 2028',
          desc: 'Lisensi resmi pengoperasian unit excavator hidrolik kapasitas sedang sesuai standar K3 pertambangan dan konstruksi.',
          imageUrl: '',
          imageName: ''
        },
        {
          id: 'cert-2',
          name: 'Sertifikat K3 Umum',
          issuer: 'Kemnaker RI',
          year: '2024 - 2027',
          desc: 'Pelatihan penerapan keselamatan dan kesehatan kerja lapangan, inspeksi APD, serta pencegahan insiden kerja.',
          imageUrl: '',
          imageName: ''
        },
        {
          id: 'cert-3',
          name: 'SIM B2 Umum',
          issuer: 'Kepolisian RI',
          year: 'Aktif s.d. 2029',
          desc: 'Surat Izin Mengemudi kendaraan berat dan angkutan operasional tambang.',
          imageUrl: '',
          imageName: ''
        }
      ],
      languages: [
        { id: 'lang-1', name: 'Bahasa Indonesia', level: 'Aktif (Bahasa Ibu)' },
        { id: 'lang-2', name: 'Bahasa Inggris', level: 'Dasar (Baca Manual Teknis)' }
      ],
      cvFiles: [{ id: 'cv-1', name: 'CV_Budi_Santoso_Operator_2026.pdf', size: '420 KB', date: '12 Des 2026' }]
    },
    profileTab: 'identitas',
    cvUi: {
      showMoreBio: false,
      showExpForm: false,
      editExpId: null,
      expCurrent: false,
      expDraft: { role: '', co: '', loc: '', type: 'Penuh Waktu', sm: 'Jan', sy: '2024', em: 'Des', ey: '2026', desc: '' },
      showEduForm: false,
      editEduId: null,
      eduLevelId: 'S1',
      eduCurrent: false,
      showEduScore: false,
      eduDraft: { inst: '', major: '', sy: '2020', ey: '2024', score: '' },
      showCertForm: true,
      editCertId: null,
      certLifetime: false,
      certDraft: { name: '', issuer: '', year: '', desc: '', imageUrl: '', imageName: '' },
      showOptionalDocs: false,
      langLevel: 'Menengah (Percakapan Kerja)'
    },
    searchQuery: '',
    searchRegion: NATIONAL_LOCATION,
    sourceFilter: 'Semua Sumber',
    activeFilters: [],
    selectedJobId: 'job-1',
    selectedCompanyId: 'co-sen',
    companyCovers: {},
    dirQuery: '',
    dirSector: 'Semua Sektor',
    savedJobIds: ['job-1', 'job-6'],
    closedSaved: [
      { id: 'closed-1', title: 'Staf Logistik Pelabuhan', company: 'PT Pelabuhan Kendari Mandiri', location: 'Kota Kendari (74.71)', savedAt: 'Disimpan 2 minggu lalu' }
    ],
    savedTab: 'saved',
    applySource: 'profil',
    lastReceipt: {
      refId: 'SMD-2026-08421',
      jobTitle: 'Operator Excavator & Alat Berat',
      companyName: 'PT Sulawesi Energi Nusantara',
      hrEmail: 'hr@sulawesienergi.co.id',
      hrPhone: '0401-319-8820',
      sentAt: '15 Des 2026',
      sourceLabel: 'Profil SAMUDRA'
    },
    receipts: [
      { refId: 'SMD-2026-08421', jobTitle: 'Analis Rekam Medis & Administrasi', companyName: 'RS Umum Daerah Bahteramas', hrEmail: 'rekrutmen@rsudbahteramas.go.id', hrPhone: '0401-319-5611', sentAt: '11 Des 2026', sourceLabel: 'Profil SAMUDRA' },
      { refId: 'SMD-2026-07914', jobTitle: 'Staf Administrasi Keuangan & Pajak', companyName: 'PT Pelabuhan Kendari Mandiri', hrEmail: 'hrd@pelabuhankendari.co.id', hrPhone: '0401-312-4410', sentAt: '04 Des 2026', sourceLabel: 'CV PDF Privat' }
    ],
    reportReason: 'Meminta pungutan biaya / transfer uang pendaftaran',
    activeModal: null,
    modalJobId: 'job-6',
    modalEventId: 'jf-kendari',
    rsvpEventIds: [],
    pendingApply: null,
    applyNetError: false,
    dockCollapsed: false,
    employer: {
      companyId: 'co-sen',
      picName: 'Rendra Wijaya',
      picRole: 'HR Recruitment Lead',
      npwp: '02.419.882.1-811.000',
      address: 'Kawasan Industri Morosi, Jl. Poros Kendari - Unaaha Km 34, Kab. Konawe',
      jobFilterChannel: 'Semua Kanal',
      jobFilterStatus: 'Semua Status',
      triageJobId: 'all',
      triageStatus: 'all',
      applicants: EMPLOYER_APPLICANTS.map(a => ({ ...a, gaps: [...a.gaps] })),
      selectedApplicantId: 'app-1',
      drawerOpen: false,
      newJobChannel: 'internal',
      newJobPlatform: 'LinkedIn',
      recapJobId: 'job-11',
      externalRecaps: {
        'job-11': {
          clicks: 64,
          preRedirectTopGaps: ['Sertifikat K3 Listrik Kemnaker (42%)', 'Perawatan Panel PLC (31%)'],
          totalApplied: 28,
          interviewed: 9,
          hired: 2,
          rejected: 17,
          saved: false,
          updatedAt: 'Belum dikirim',
          gapCounts: { 'gap-skill': 4, 'gap-exp': 3, 'gap-cert': 7, 'gap-edu': 1, 'gap-comp': 1, 'gap-loc': 1 }
        }
      }
    },
    admin: {
      officer: { ...ADMIN_SEED.officer },
      verifications: ADMIN_SEED.verifications.map(v => ({ ...v })),
      verFilter: 'all',
      verQuery: '',
      selectedVerId: 'ver-1',
      verDrawerOpen: false,
      reports: ADMIN_SEED.reports.map(r => ({ ...r })),
      repFilter: 'all',
      selectedRepId: 'rep-1',
      repDrawerOpen: false,
      seekers: ADMIN_SEED.seekers.map(s => ({ ...s })),
      seekerFilter: 'all',
      seekerQuery: '',
      ak1Batches: ADMIN_SEED.ak1Batches.map(b => ({ ...b })),
      ak1Errors: ADMIN_SEED.ak1Errors.map(e => ({ ...e })),
      statPeriod: 'Triwulan IV 2026',
      statRegion: '17 Kab/Kota Sultra (Semua)',
      statSector: 'Semua Sektor Industri'
    }
  };

  function getCompany(id) {
    return COMPANIES.find(c => c.id === id) || COMPANIES[0];
  }

  function getJob(id) {
    return JOBS.find(j => j.id === id) || JOBS[0];
  }

  function normalizeLocation(value) {
    return String(value || '').normalize('NFKC').toLowerCase().trim()
      .replace(/\([^)]*\)/g, '').replace(/^(provinsi|kota|kabupaten|kab\.)\s+/i, '')
      .replace(/\s+/g, ' ').trim();
  }

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, ch => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }

  function getFilteredJobs() {
    const q = state.searchQuery.trim().toLowerCase();
    const region = normalizeLocation(state.searchRegion);
    const nationwide = !region || region === normalizeLocation(NATIONAL_LOCATION);
    return JOBS.filter(j => {
      const co = getCompany(j.companyId);
      if (q && !`${j.title} ${co.name} ${j.location} ${j.skills.join(' ')} ${co.sector}`.toLowerCase().includes(q)) return false;
      if (!nationwide && ![j.location, j.province].some(value => normalizeLocation(value).includes(region))) return false;
      if (state.activeFilters.includes('Tanpa Wajib CV') && !j.noCvRequired) return false;
      if (state.activeFilters.includes('Ramah Disabilitas') && !j.disabilityFriendly) return false;
      if (state.sourceFilter === 'Internal SAMUDRA' && j.channel !== 'internal') return false;
      if (state.sourceFilter === 'LinkedIn' && j.externalPlatform !== 'LinkedIn') return false;
      if (state.sourceFilter === 'Glints' && j.externalPlatform !== 'Glints') return false;
      if (state.sourceFilter === 'SIAPkerja' && j.externalPlatform !== 'SIAPkerja') return false;
      return true;
    }).sort((a, b) => Number(b.province === 'Sulawesi Tenggara') - Number(a.province === 'Sulawesi Tenggara'));
  }

  function getExternalPlatformMeta(job) {
    const plat = (job && job.externalPlatform) || 'Situs Perusahaan';
    if (plat === 'LinkedIn') return { name: 'LinkedIn', statusClass: 'status-text-linkedin', label: 'Via LinkedIn', cta: 'Lamar di LinkedIn' };
    if (plat === 'Glints') return { name: 'Glints', statusClass: 'status-text-glints', label: 'Via Glints', cta: 'Lamar di Glints' };
    if (plat === 'SIAPkerja') return { name: 'SIAPkerja', statusClass: 'status-text-siapkerja', label: 'Via SIAPkerja', cta: 'Lamar di SIAPkerja' };
    return { name: 'Situs Perusahaan', statusClass: 'status-text-info', label: 'Via Situs Perusahaan', cta: 'Lamar di Situs Perusahaan' };
  }

  function showToast(msg) {
    const host = document.getElementById('toast-host');
    if (!host) return;
    while (host.children.length >= 2) host.firstElementChild.remove();
    const el = document.createElement('div');
    el.className = 'toast';
    el.setAttribute('role', 'status');
    el.innerHTML = `${window.SamudraIcon('check-circle')}<span>${msg}</span>`;
    host.appendChild(el);
    setTimeout(() => el.remove(), 3200);
  }

  const AUTH_ONLY_SCREENS = ['06a', '06b', '08a', '08b', '08c'];

  function scrollToSection(id) {
    const target = document.getElementById(id);
    if (!target) return false;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    return true;
  }

  function navigate(screenId, opts) {
    const next = SCREENS.some(s => s.id === screenId) ? screenId : 's00';
    if (next !== state.screen && state.screen !== '05a') state.prevScreen = state.screen;
    state.screen = next;
    if (AUTH_ONLY_SCREENS.includes(next)) state.isLoggedIn = true;
    if (opts && opts.jobId) state.selectedJobId = opts.jobId;
    if (opts && opts.companyId) state.selectedCompanyId = opts.companyId;
    state.activeModal = null;
    if (window.location.hash !== '#' + state.screen) history.replaceState(null, '', '#' + state.screen);
    window.SamudraRender();
    if (opts?.scrollTo && scrollToSection(opts.scrollTo)) return;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function requireLoginForApply(type, jobId) {
    if (state.isLoggedIn) return false;
    state.pendingApply = { type, jobId };
    state.selectedJobId = jobId;
    state.authRole = 'seeker';
    showToast('Masuk atau buat akun terlebih dahulu untuk melamar lowongan ini.');
    navigate('01c');
    return true;
  }

  function resumePendingApply(defaultScreen) {
    const pending = state.pendingApply;
    state.pendingApply = null;
    if (!pending) return navigate(defaultScreen || '04a');
    if (pending.type === 'external') {
      navigate('05a', { jobId: pending.jobId });
      state.modalJobId = pending.jobId;
      state.activeModal = 'redirect';
      window.SamudraRender();
      return;
    }
    navigate('06a', { jobId: pending.jobId });
  }

  function logout() {
    state.isLoggedIn = false;
    state.pendingApply = null;
    state.activeModal = null;
    showToast('Anda telah keluar dari akun SAMUDRA.');
    navigate('s00');
  }

  function getProfileCompleteness() {
    const u = state.user;
    const checks = [
      { key: 'identitas', label: 'Data Diri & Target', done: Boolean(u.headline && u.summary && u.phone && u.prefArea) },
      { key: 'pendidikan', label: 'Pendidikan', done: Boolean(u.educations.length) },
      { key: 'pengalaman', label: 'Pengalaman Kerja', done: Boolean(u.freshGraduate || u.experiences.length) },
      { key: 'keahlian', label: 'Keahlian & Bahasa', done: Boolean(u.skills.length && u.languages.length) }
    ];
    const done = checks.filter(c => c.done).length;
    return { checks, done, total: checks.length, pct: Math.round((done / checks.length) * 100) };
  }

  window.SamudraStore = { state, AUTH_ONLY_SCREENS, getCompany, getJob, getFilteredJobs, escapeHtml, getExternalPlatformMeta, getProfileCompleteness, showToast, scrollToSection, navigate, requireLoginForApply, resumePendingApply, logout };
})();
