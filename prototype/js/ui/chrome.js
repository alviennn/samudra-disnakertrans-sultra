/* Shared Chrome: Navbar, Stepper, Modals, Prototype Dock & Footer */
(function () {
  const { SCREENS, JOB_FAIRS } = window.SamudraData;
  const { state, getCompany, getJob, getExternalPlatformMeta } = window.SamudraStore;
  const icon = window.SamudraIcon;

  function renderNavbar() {
    const sc = state.screen;
    const isOnboarding = ['01a', '01b', '02a', '02b', '03'].includes(sc);
    const isAuthPublicNav = ['01c', '01d'].includes(sc);
    const step = sc.startsWith('01') ? 1 : (sc.startsWith('02') ? 2 : 3);
    const brand = `
      <a href="#s00" class="brand-lockup" data-nav="s00">
        <img class="brand-crest" src="assets/logo-sultra.png" alt="Lambang Provinsi Sulawesi Tenggara" width="34" height="33" />
        <span class="brand-wordmark">SAMUDRA<span class="brand-wordmark__dot">.</span></span>
        <span class="brand-divider"></span>
        <span class="brand-agency">Disnakertrans Sultra</span>
      </a>`;

    if (sc === 'ad01a') {
      return `
        <header class="site-navbar">
          <div class="sultra-stripe"><span class="sultra-stripe__teal"></span><span class="sultra-stripe__gold"></span></div>
          <div class="navbar-inner">
            ${brand}
            <div class="row emp-navbar-context" style="gap:10px">
              <span class="status-text status-text-brand">${icon('shield-check', 'icon-sm')}<span>Portal Internal Admin Disnakertrans</span></span>
            </div>
            <div class="nav-right">
              <a href="#s00" class="btn btn-sm btn-secondary" data-nav="s00">Kembali ke Beranda</a>
            </div>
          </div>
        </header>`;
    }

    if (sc.startsWith('ad0')) {
      const ad = state.admin;
      return `
        <header class="site-navbar">
          <div class="sultra-stripe"><span class="sultra-stripe__teal"></span><span class="sultra-stripe__gold"></span></div>
          <div class="navbar-inner">
            ${brand}
            <div class="row emp-navbar-context" style="gap:10px">
              <span class="status-text status-text-brand">${icon('shield-check', 'icon-sm')}<span>Admin Disnakertrans Sultra</span></span>
              <span class="muted" style="font-size:13px">·</span>
              <span style="font-size:13.5px;font-weight:600;color:var(--text-primary)">${ad.officer.name}</span>
            </div>
            <div class="nav-right">
              <a href="#ad05" class="btn btn-sm btn-secondary emp-navbar-sec-btn" data-nav="ad05">Laporan Skill Gap</a>
              <button type="button" class="btn btn-sm btn-ghost btn-nav-logout" data-admin-logout aria-label="Keluar sesi admin">${icon('log-out', 'icon-sm')}<span>Keluar</span></button>
            </div>
          </div>
        </header>`;
    }

    if (sc.startsWith('p0')) {
      const co = getCompany(state.employer.companyId);
      return `
        <header class="site-navbar">
          <div class="sultra-stripe"><span class="sultra-stripe__teal"></span><span class="sultra-stripe__gold"></span></div>
          <div class="navbar-inner">
            ${brand}
            <div class="row emp-navbar-context" style="gap:10px">
              <span class="status-text status-text-brand">${icon('building', 'icon-sm')}<span>Portal Perusahaan</span></span>
              <span class="muted" style="font-size:13px">·</span>
              <span style="font-size:13.5px;font-weight:600;color:var(--text-primary)">${co.name}</span>
            </div>
            <div class="nav-right">
              <a href="#04a" class="btn btn-sm btn-secondary emp-navbar-sec-btn" data-nav="04a">Portal Pencari Kerja</a>
              <button type="button" class="btn btn-sm btn-ghost btn-nav-logout" data-logout aria-label="Keluar dari akun">${icon('log-out', 'icon-sm')}<span>Keluar</span></button>
            </div>
          </div>
        </header>`;
    }

    if (isAuthPublicNav) {
      const rightAuth = sc === '01c'
        ? `<span class="nav-hint-text">Baru di SAMUDRA?</span><a href="#01a" class="btn btn-sm btn-primary" data-nav="01a">Daftar Gratis</a>`
        : `<span class="nav-hint-text">Ingat kata sandi?</span><a href="#01c" class="btn btn-sm btn-primary" data-nav="01c">Masuk</a>`;
      return `
        <header class="site-navbar">
          <div class="sultra-stripe"><span class="sultra-stripe__teal"></span><span class="sultra-stripe__gold"></span></div>
          <div class="navbar-inner">
            ${brand}
            <nav class="nav-links" aria-label="Navigasi utama">
              <a href="#04a" class="nav-link" data-nav="04a">Cari Lowongan</a>
              <a href="#07a" class="nav-link" data-nav="07a">Daftar Perusahaan</a>
              <a href="#event-jobfair" class="nav-link" data-scroll-jobfair>Event Job Fair</a>
            </nav>
            <div class="nav-right">${rightAuth}</div>
          </div>
        </header>`;
    }

    if (isOnboarding) {
      const rightMap = {
        '01a': `<span class="nav-hint-text">Sudah punya akun?</span><a href="#01c" class="btn btn-sm btn-primary" data-nav="01c">Masuk</a>`,
        '01b': `<a href="#01a" class="btn btn-sm btn-primary" data-nav="01a">Ubah Email</a>`,
        '02a': `<span class="nav-hint-text mono" style="font-size:12px">${state.user.email}</span><a href="#04a" class="btn btn-sm btn-secondary" data-nav="04a">Jelajahi Dulu</a>`,
        '02b': `<span class="nav-hint-text mono" style="font-size:12px">rina.p@email.id</span><a href="#04a" class="btn btn-sm btn-secondary" data-nav="04a">Jelajahi Dulu</a>`,
        '03':  `<span class="nav-verified-text">${icon('shield-check', 'icon-sm')}<span>KTP Terverifikasi</span></span><a href="#08b" class="nav-user-pill" data-nav="08b"><span>${state.user.name}</span>${icon('settings', 'icon-sm')}</a>`
      };
      const stepBtn = (num, target, text) => {
        const cls = step === num ? 'is-current' : (step > num ? 'is-done' : '');
        return `<button type="button" class="step-pill ${cls}" data-nav="${target}" ${step === num ? 'aria-current="step"' : ''}>${step > num ? icon('check', 'icon-sm') : ''}<span>${text}</span></button>`;
      };
      return `
        <header class="site-navbar">
          <div class="sultra-stripe"><span class="sultra-stripe__teal"></span><span class="sultra-stripe__gold"></span></div>
          <div class="navbar-inner">
            ${brand}
            <nav class="nav-stepper" aria-label="Tahapan pendaftaran">
              ${stepBtn(1, '01a', '1. Akun &amp; OTP')}
              ${stepBtn(2, '02a', '2. Verifikasi KTP')}
              ${stepBtn(3, '03', '3. Lengkapi Profil')}
            </nav>
            <div class="nav-right">${rightMap[sc]}</div>
          </div>
        </header>`;
    }

    const activeHome = sc === 's00';
    const activeJobs = ['04a', '04b', '05a', '05b', '06a', '06b'].includes(sc);
    const activeCo = ['07a', '07b'].includes(sc);
    const topStrip = activeHome
      ? `<div class="masthead-strip">
           <div class="masthead-strip__inner">
             <span>Portal Resmi Dinas Tenaga Kerja dan Transmigrasi Provinsi Sulawesi Tenggara</span>
             <span class="masthead-strip__right">100% Gratis · Layanan Publik Resmi</span>
           </div>
         </div>`
      : `<div class="sultra-stripe"><span class="sultra-stripe__teal"></span><span class="sultra-stripe__gold"></span></div>`;

    const centerNav = state.isLoggedIn
      ? `<a href="#04a" class="nav-link ${activeJobs ? 'is-active' : ''}" data-nav="04a">Cari Lowongan</a>
         <a href="#07a" class="nav-link ${activeCo ? 'is-active' : ''}" data-nav="07a">Daftar Perusahaan</a>
         <a href="#event-jobfair" class="nav-link" data-scroll-jobfair>Event Job Fair</a>
         <a href="#08a" class="nav-link ${sc === '08a' ? 'is-active' : ''}" data-nav="08a">Tersimpan</a>
         <a href="#08c" class="nav-link ${sc === '08c' ? 'is-active' : ''}" data-nav="08c">Profil Saya</a>`
      : `<a href="#04a" class="nav-link ${activeJobs ? 'is-active' : ''}" data-nav="04a">Cari Lowongan</a>
         <a href="#07a" class="nav-link ${activeCo ? 'is-active' : ''}" data-nav="07a">Daftar Perusahaan</a>
         <a href="#event-jobfair" class="nav-link" data-scroll-jobfair>Event Job Fair</a>
         <a href="https://disnakersulawesitenggara.id/" class="nav-link" target="_blank" rel="noopener noreferrer"><span>Portal Disnakertrans</span>${icon('external-link', 'icon-xs')}</a>`;

    const mainRight = state.isLoggedIn
      ? `<a href="#08b" class="nav-user-pill ${sc === '08b' ? 'is-active' : ''}" data-nav="08b" title="Pengaturan Akun &amp; Privasi"><span>${state.user.name}</span>${icon('settings', 'icon-sm')}</a>
         <button type="button" class="btn btn-sm btn-ghost btn-nav-logout" data-logout aria-label="Keluar dari akun">${icon('log-out', 'icon-sm')}<span>Keluar</span></button>`
      : `<a href="#01c" class="btn btn-sm btn-ghost" data-nav="01c">Masuk</a>
         <a href="#01a" class="btn btn-sm btn-primary" data-nav="01a">Daftar</a>`;

    return `
      <header class="site-navbar">
        ${topStrip}
        <div class="navbar-inner">
          ${brand}
          <nav class="nav-links" aria-label="${state.isLoggedIn ? 'Navigasi pencari kerja' : 'Navigasi utama'}">
            ${centerNav}
          </nav>
          <div class="nav-right">${mainRight}</div>
        </div>
      </header>`;
  }

  function renderRedirectModal(job, standalone) {
    const co = getCompany(job.companyId);
    const pm = getExternalPlatformMeta(job);
    const missing = job.missingSkills && job.missingSkills.length ? job.missingSkills : ['Sertifikat K3 Tambang', 'Diagnosa Hidrolik Lanjut'];
    return `
      <div class="modal-card">
        <div class="between" style="align-items:flex-start">
          <div>
            <span class="status-text ${pm.statusClass}" style="margin-bottom:8px">${icon('external-link', 'icon-xs')}<span>ACT-JS08 · ${pm.label} &amp; SUP-02</span></span>
            <h2 style="font-size:21px">Anda akan diarahkan ke ${pm.name}</h2>
          </div>
          ${standalone ? '' : `<button type="button" class="icon-btn icon-btn-sm" data-close-modal aria-label="Tutup dialog">${icon('x')}</button>`}
        </div>
        <p class="sec" style="font-size:14px">Pendaftaran untuk <strong>${job.title}</strong> (${co.name}) diproses melalui <strong>${pm.name}</strong>. SAMUDRA mendukung redirect resmi ke LinkedIn, Glints, SIAPkerja, dan situs karir perusahaan serta mencatat klik redirect untuk laporan Disnakertrans.</p>
        <div class="field">
          <label class="field-label">Tautan Tujuan Terverifikasi (${pm.name})</label>
          <input class="input mono is-readonly" value="${job.externalUrl || 'https://www.linkedin.com/jobs/view/teknisi-mekanik-sultra'}" readonly />
        </div>
        <div class="row-wrap" style="gap:6px">
          <span class="muted" style="font-size:12px">Platform didukung:</span>
          <span class="status-text status-text-linkedin">LinkedIn</span>
          <span class="status-text status-text-glints">Glints</span>
          <span class="status-text status-text-siapkerja">SIAPkerja</span>
          <span class="status-text status-text-info">Situs Perusahaan</span>
        </div>
        <div class="notice notice-warning">
          ${icon('alert-triangle')}
          <span><strong>Pre-Redirect Profile Gap (SUP-02):</strong> Profil cocok <strong>${job.matchScore}%</strong>. Kualifikasi belum tercantum: <strong>${missing.join(', ')}</strong>.</span>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-md btn-secondary" ${standalone ? 'data-nav="04a"' : 'data-close-modal'}>Batal</button>
          <button type="button" class="btn btn-md btn-primary" data-confirm-redirect="${job.id}"><span>${pm.cta}</span>${icon('external-link')}</button>
        </div>
      </div>`;
  }

  function renderReportModal(job, standalone) {
    const reasons = [
      'Meminta pungutan biaya / transfer uang pendaftaran',
      'Indikasi lowongan fiktif atau identitas perusahaan palsu',
      'Tautan eksternal rusak / mengarah ke situs mencurigakan',
      'Informasi gaji, lokasi, atau syarat menyesatkan'
    ];
    return `
      <div class="modal-card">
        <div class="between" style="align-items:flex-start">
          <div>
            <span class="status-text status-text-danger" style="margin-bottom:8px">${icon('flag', 'icon-xs')}<span>ACT-JS09 · Moderasi Disnakertrans</span></span>
            <h2 style="font-size:21px">Laporkan Lowongan Bermasalah</h2>
          </div>
          ${standalone ? '' : `<button type="button" class="icon-btn icon-btn-sm" data-close-modal aria-label="Tutup dialog">${icon('x')}</button>`}
        </div>
        <p class="sec" style="font-size:14px">Identitas pelapor dirahasiakan dari perusahaan dan langsung masuk ke antrean moderasi Admin Disnakertrans Sultra.</p>
        <div class="stack-sm">
          ${reasons.map(r => `<button type="button" class="report-opt ${state.reportReason === r ? 'is-selected' : ''}" data-report-reason="${r}"><span class="radio-dot" style="margin-top:0"></span><span>${r}</span></button>`).join('')}
        </div>
        <div class="field">
          <label class="field-label" for="report-notes">Kronologi Singkat</label>
          <textarea class="textarea" id="report-notes">Kontak yang tertera meminta biaya administrasi sebesar Rp 250.000 sebelum jadwal wawancara.</textarea>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-md btn-secondary" ${standalone ? 'data-nav="05a"' : 'data-close-modal'}>Batal</button>
          <button type="button" class="btn btn-md btn-danger" data-confirm-report="${job.id}">Kirim Laporan ke Disnakertrans</button>
        </div>
      </div>`;
  }

  function renderJobFairModal() {
    const ev = JOB_FAIRS.find(x => x.id === state.modalEventId) || JOB_FAIRS[0];
    const joined = state.rsvpEventIds.includes(ev.id);
    return `
      <div class="modal-card">
        <div class="between" style="align-items:flex-start">
          <div>
            <span class="status-text ${ev.statusTone === 'success' ? 'status-text-success' : 'status-text-warning'}" style="margin-bottom:8px">${icon('calendar', 'icon-xs')}<span>${ev.status} · ${ev.tag}</span></span>
            <h2 style="font-size:21px">${ev.title}</h2>
          </div>
          <button type="button" class="icon-btn icon-btn-sm" data-close-modal aria-label="Tutup dialog">${icon('x')}</button>
        </div>
        ${ev.image ? `<div class="jobfair-modal-media"><img src="${ev.image}" alt="${ev.imageAlt || ev.title}" /></div>` : ''}
        <div class="stack-sm" style="gap:6px">
          <div class="job-meta-item">${icon('calendar', 'icon-sm')}<span>${ev.date}</span></div>
          <div class="job-meta-item">${icon('map-pin', 'icon-sm')}<span>${ev.location}</span></div>
        </div>
        <p class="sec" style="font-size:14px">${ev.desc}</p>
        <div class="notice notice-info">${icon('info')}<span>Seluruh bursa kerja resmi Disnakertrans Sultra <strong>100% gratis</strong>. Lengkapi Profil CV SAMUDRA sebelum hadir agar QR / ID profil Anda langsung terbaca di stan perusahaan.</span></div>
        <div class="modal-footer">
          <button type="button" class="btn btn-md btn-secondary" data-close-modal>Tutup</button>
          ${joined
            ? `<button type="button" class="btn btn-md btn-soft" disabled>${icon('check-circle')}<span>Terdaftar Hadir</span></button>`
            : `<button type="button" class="btn btn-md btn-primary" data-rsvp-event="${ev.id}"><span>Konfirmasi Kehadiran Gratis</span>${icon('arrow-right')}</button>`}
        </div>
      </div>`;
  }

  function renderModalHost() {
    if (!state.activeModal) return '<div class="modal-backdrop" id="modal-backdrop" hidden></div>';
    if (state.activeModal === 'jobfair') {
      return `<div class="modal-backdrop" id="modal-backdrop" role="dialog" aria-modal="true">${renderJobFairModal()}</div>`;
    }
    const job = getJob(state.modalJobId);
    const card = state.activeModal === 'redirect' ? renderRedirectModal(job, false) : renderReportModal(job, false);
    return `<div class="modal-backdrop" id="modal-backdrop" role="dialog" aria-modal="true">${card}</div>`;
  }

  function renderProtoDock() {
    const idx = SCREENS.findIndex(s => s.id === state.screen);
    return `
      <aside class="proto-dock ${state.dockCollapsed ? 'is-collapsed' : ''}" aria-label="Navigator layar prototipe">
        <span class="proto-dock__tag">Prototipe (${idx + 1}/${SCREENS.length})</span>
        <div class="proto-dock__controls">
          <button type="button" class="proto-dock__btn" data-proto-step="-1" aria-label="Layar sebelumnya">${icon('chevron-left', 'icon-sm')}</button>
          <select class="proto-dock__select" id="proto-select" aria-label="Pilih layar">
            ${SCREENS.map(s => `<option value="${s.id}" ${s.id === state.screen ? 'selected' : ''}>${s.label}</option>`).join('')}
          </select>
          <button type="button" class="proto-dock__btn" data-proto-step="1" aria-label="Layar berikutnya">${icon('chevron-right', 'icon-sm')}</button>
          ${state.screen === '06a' ? `<button type="button" class="proto-dock__btn" data-toggle-net-err>${state.applyNetError ? 'Mode Normal' : 'Uji Error Jaringan'}</button>` : ''}
        </div>
        <button type="button" class="proto-dock__btn" data-proto-toggle>${state.dockCollapsed ? 'Buka' : 'Tutup'}</button>
      </aside>`;
  }

  function renderFooter(seamless) {
    return `
      <footer class="site-footer ${seamless ? 'site-footer--seamless' : ''}">
        <div class="footer-inner">
          <div class="footer-grid">
            <div><div class="footer-brand">SAMUDRA</div><p class="footer-desc">Portal resmi ketenagakerjaan Dinas Tenaga Kerja dan Transmigrasi Provinsi Sulawesi Tenggara.</p></div>
            <div><div class="footer-col-title">Pencari Kerja</div><ul class="footer-links"><li><a href="#04a" data-nav="04a">Cari Lowongan</a></li><li><a href="#07a" data-nav="07a">Direktori Perusahaan</a></li><li><a href="#02a" data-nav="02a">Verifikasi KTP</a></li><li><a href="#08c" data-nav="08c">Profil Saya &amp; CV</a></li></ul></div>
            <div><div class="footer-col-title">Akun &amp; Bantuan</div><ul class="footer-links"><li><a href="#08a" data-nav="08a">Tersimpan &amp; Tanda Terima</a></li><li><a href="#08b" data-nav="08b">Privasi UU PDP</a></li><li><a href="#05b" data-nav="05b">Lapor Lowongan</a></li></ul></div>
            <div><div class="footer-col-title">Kepatuhan Resmi</div><ul class="footer-links"><li><a href="#08b" data-nav="08b">Perlindungan Data Pribadi</a></li><li><a href="#07a" data-nav="07a">Verifikasi NIB OSS</a></li><li><a href="#01c" data-nav="01c">Masuk Akun</a></li></ul></div>
          </div>
          <div class="footer-bottom">
            <span>Dinas Tenaga Kerja dan Transmigrasi Provinsi Sulawesi Tenggara</span>
            <span>Portal Layanan Publik Resmi · Role Pencari Kerja (S-00 s.d. 08B)</span>
          </div>
        </div>
      </footer>`;
  }

  window.SamudraChrome = { renderNavbar, renderFooter, renderRedirectModal, renderReportModal, renderModalHost, renderProtoDock };
})();
