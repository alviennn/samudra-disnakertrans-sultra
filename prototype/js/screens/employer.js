/* Screens P-02 s.d. P-06 (S-07 s.d. S-11): Role Perusahaan
   Uses identical tokens, controls, and no-badge / no-chip standards as Role Pencari Kerja */
(function () {
  const { JOBS, JOB_LOCATIONS, GAP_TAXONOMY } = window.SamudraData;
  const { state, getCompany, getJob, escapeHtml, getExternalPlatformMeta } = window.SamudraStore;
  const icon = window.SamudraIcon;

  window.SamudraScreens = window.SamudraScreens || {};

  function getEmployerCompany() {
    return getCompany(state.employer.companyId);
  }

  function getEmployerJobs() {
    return JOBS.filter(j => j.companyId === state.employer.companyId);
  }

  function statusMeta(status) {
    if (status === 'continued') return { cls: 'status-text-success', label: 'Dilanjutkan', ico: 'check-circle' };
    if (status === 'rejected') return { cls: 'status-text-danger', label: 'Tidak Dilanjutkan', ico: 'x' };
    return { cls: 'status-text-warning', label: 'Belum Ditinjau', ico: 'clock' };
  }

  function renderEmployerShell(activeId, contentHtml) {
    const co = getEmployerCompany();
    const myJobs = getEmployerJobs();
    const pendingApps = state.employer.applicants.filter(a => a.status === 'pending').length;
    const pendingRecaps = Object.values(state.employer.externalRecaps).filter(r => !r.saved).length;

    const navItems = [
      { id: 'p03', label: 'Ringkasan', ico: 'layout-dashboard', count: '' },
      { id: 'p04a', label: 'Kelola Lowongan', ico: 'briefcase', count: String(myJobs.length) },
      { id: 'p05', label: 'Pelamar Internal', ico: 'users', count: String(pendingApps) },
      { id: 'p06', label: 'Rekap Eksternal', ico: 'bar-chart', count: pendingRecaps ? String(pendingRecaps) : '' },
      { id: 'p02', label: 'Profil & Legalitas', ico: 'building', count: '' }
    ];

    return `
      <div class="emp-shell">
        <aside class="emp-sidebar" aria-label="Navigasi portal perusahaan">
          <div>
            <div class="emp-sidebar__org">
              <div class="co-avatar co-avatar-sm">${co.initials}</div>
              <div style="min-width:0">
                <div class="emp-sidebar__org-name">${escapeHtml(co.name)}</div>
                <span class="status-text status-text-success">${icon('shield-check', 'icon-xs')}<span>Terverifikasi NIB</span></span>
              </div>
            </div>
            <nav class="emp-sidebar__nav">
              ${navItems.map(it => `
                <a href="#${it.id}" class="emp-nav-item ${activeId === it.id || (activeId === 'p04b' && it.id === 'p04a') ? 'is-active' : ''}" data-nav="${it.id}">
                  <span class="emp-nav-item__left">${icon(it.ico, 'icon-sm')}<span>${it.label}</span></span>
                  ${it.count ? `<span class="emp-nav-count">${it.count}</span>` : ''}
                </a>`).join('')}
            </nav>
          </div>
          <div class="emp-sidebar__foot">
            <a href="#p04b" class="btn btn-md btn-primary btn-full" data-nav="p04b">${icon('plus', 'icon-sm')}<span>Pasang Lowongan</span></a>
            <a href="#07b" class="btn btn-sm btn-secondary btn-full" data-open-company="${co.id}">${icon('external-link', 'icon-sm')}<span>Lihat Profil Publik</span></a>
          </div>
        </aside>
        <main id="main-content" class="emp-main">
          ${contentHtml}
        </main>
      </div>`;
  }

  /* P-03 (S-07): Dashboard Ringkasan Perusahaan */
  window.SamudraScreens.p03 = function () {
    const co = getEmployerCompany();
    const myJobs = getEmployerJobs();
    const openJobs = myJobs.filter(j => j.status === 'open');
    const apps = state.employer.applicants;
    const pendingApps = apps.filter(a => a.status === 'pending');
    const recaps = Object.entries(state.employer.externalRecaps);
    const totalClicks = recaps.reduce((acc, [, r]) => acc + r.clicks, 0);
    const pendingRecaps = recaps.filter(([, r]) => !r.saved).length;

    return renderEmployerShell('p03', `
      <div class="emp-head">
        <div>
          <div class="emp-head__kicker">PORTAL PERUSAHAAN · ${escapeHtml(co.name)}</div>
          <h1>Ringkasan Rekrutmen</h1>
          <p>Pantau lowongan aktif, triase pelamar internal terverifikasi KTP, serta kelengkapan rekap lowongan eksternal untuk laporan Disnakertrans Sultra.</p>
        </div>
        <a href="#p04b" class="btn btn-md btn-primary" data-nav="p04b">${icon('plus', 'icon-sm')}<span>Pasang Lowongan Baru</span></a>
      </div>

      ${pendingRecaps > 0 ? `
        <div class="notice notice-warning">
          ${icon('alert-triangle')}
          <div class="between" style="flex:1;flex-wrap:wrap;gap:12px">
            <span>Ada <strong>${pendingRecaps} lowongan eksternal</strong> yang belum dilengkapi Rekap Agregat untuk pemetaan Skill Gap Disnakertrans.</span>
            <a href="#p06" class="inline-link" data-nav="p06" style="color:inherit;font-weight:700"><span>Isi Rekap Sekarang</span>${icon('arrow-right', 'icon-sm')}</a>
          </div>
        </div>` : ''}

      <section class="emp-kpi-grid" aria-label="Ringkasan metrik rekrutmen">
        <div class="emp-kpi-cell">
          <span class="emp-kpi-label">Lowongan Aktif</span>
          <span class="emp-kpi-value tabular">${openJobs.length}</span>
          <span class="emp-kpi-meta">Dari ${myJobs.length} total lowongan terdaftar</span>
        </div>
        <div class="emp-kpi-cell">
          <span class="emp-kpi-label">Pelamar Internal</span>
          <span class="emp-kpi-value tabular">${apps.length}</span>
          <span class="emp-kpi-meta">${pendingApps.length} pelamar menunggu triase</span>
        </div>
        <div class="emp-kpi-cell">
          <span class="emp-kpi-label">Klik Redirect Eksternal</span>
          <span class="emp-kpi-value tabular">${totalClicks}</span>
          <span class="emp-kpi-meta">Tercatat otomatis dengan Pre-Redirect Gap</span>
        </div>
        <div class="emp-kpi-cell">
          <span class="emp-kpi-label">Perlu Rekap Eksternal</span>
          <span class="emp-kpi-value tabular">${pendingRecaps}</span>
          <span class="emp-kpi-meta">${pendingRecaps ? 'Menunggu rekap agregat HR' : 'Seluruh rekap sudah lengkap'}</span>
        </div>
      </section>

      <div class="emp-split-2">
        <section class="stack">
          <div class="between">
            <h2 style="font-size:18px">Pelamar Internal Terbaru</h2>
            <a href="#p05" class="inline-link" data-nav="p05"><span>Lihat semua pelamar</span>${icon('arrow-right', 'icon-sm')}</a>
          </div>
          <div class="emp-table-wrap">
            <table class="emp-table">
              <thead>
                <tr>
                  <th>Pelamar &amp; Posisi</th>
                  <th>Kecocokan</th>
                  <th>Status Triase</th>
                  <th style="text-align:right">Aksi</th>
                </tr>
              </thead>
              <tbody>
                ${apps.slice(0, 4).map(a => {
                  const job = getJob(a.jobId);
                  const st = statusMeta(a.status);
                  return `
                    <tr>
                      <td>
                        <span class="emp-row-title">${escapeHtml(a.name)}</span>
                        <span class="emp-row-sub">${escapeHtml(job.title)} · ${escapeHtml(a.source)}</span>
                      </td>
                      <td><span class="status-text status-text-match tabular">${icon('check-circle', 'icon-xs')}<span>${a.matchScore}%</span></span></td>
                      <td><span class="status-text ${st.cls}">${icon(st.ico, 'icon-xs')}<span>${st.label}</span></span></td>
                      <td>
                        <div class="emp-table-actions">
                          <button type="button" class="btn btn-sm btn-soft" data-emp-open-drawer="${a.id}">Tinjau</button>
                        </div>
                      </td>
                    </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
        </section>

        <section class="stack">
          <div class="between">
            <h2 style="font-size:18px">Lowongan Aktif Anda</h2>
            <a href="#p04a" class="inline-link" data-nav="p04a"><span>Kelola lowongan</span>${icon('arrow-right', 'icon-sm')}</a>
          </div>
          <div class="surface-card stack-sm" style="padding:18px 20px">
            ${openJobs.slice(0, 4).map(j => {
              const isExt = j.channel === 'external';
              const pm = isExt ? getExternalPlatformMeta(j) : null;
              return `
                <div class="nested-job-row" style="padding:12px 0">
                  <div>
                    <strong style="font-size:14px">${escapeHtml(j.title)}</strong>
                    <div class="sec" style="font-size:12.5px;margin-top:2px">${escapeHtml(j.location)} · ${escapeHtml(j.type)}</div>
                  </div>
                  ${isExt
                    ? `<span class="status-text ${pm.statusClass}">${icon('external-link', 'icon-xs')}<span>${pm.label}</span></span>`
                    : `<span class="status-text status-text-brand">Internal</span>`}
                </div>`;
            }).join('')}
          </div>
        </section>
      </div>
    `);
  };

  /* P-02 (S-08): Verifikasi Legalitas (NIB, NPWP, PIC) & Profil + Upload Cover Image */
  window.SamudraScreens.p02 = function () {
    const co = getEmployerCompany();
    const emp = state.employer;
    const coverImg = state.companyCovers[co.id] || co.coverImage || 'assets/company-cover-sen.jpg';

    return renderEmployerShell('p02', `
      <div class="emp-head">
        <div>
          <div class="emp-head__kicker">S-08 · LEGALITAS &amp; IDENTITAS PERUSAHAAN</div>
          <h1>Verifikasi Legalitas &amp; Profil Perusahaan</h1>
          <p>Kelola dokumen resmi NIB (OSS), NPWP, kontak PIC rekrutmen, serta foto sampul publik yang tampil di halaman perusahaan pencari kerja.</p>
        </div>
        <span class="status-text status-text-success" style="font-size:13px">${icon('shield-check', 'icon-sm')}<span>Terverifikasi Disnakertrans (${co.verifiedDate})</span></span>
      </div>

      <div class="emp-split-2">
        <form class="surface-card stack" data-form="emp-profile">
          <h2 style="font-size:17px">1. Identitas Legalitas &amp; Kontak PIC Resmi</h2>
          <div class="grid-2">
            <div class="field">
              <label class="field-label" for="emp-name">Nama Resmi Perusahaan</label>
              <input class="input" id="emp-name" value="${escapeHtml(co.name)}" required />
            </div>
            <div class="field">
              <label class="field-label" for="emp-sector">Sektor Industri</label>
              <select class="select" id="emp-sector">
                ${['Pertambangan & Energi', 'Logistik Maritim', 'Konstruksi', 'Kesehatan', 'Perdagangan & UMKM'].map(s => `<option value="${s}" ${co.sector === s ? 'selected' : ''}>${s}</option>`).join('')}
              </select>
            </div>
          </div>
          <div class="grid-2">
            <div class="field">
              <label class="field-label" for="emp-nib">Nomor Induk Berusaha (NIB OSS)</label>
              <input class="input mono is-readonly" id="emp-nib" value="${escapeHtml(co.nib)}" readonly />
              <span class="field-hint">Terkunci setelah diverifikasi Admin Disnakertrans.</span>
            </div>
            <div class="field">
              <label class="field-label" for="emp-npwp">NPWP Perusahaan</label>
              <input class="input mono is-readonly" id="emp-npwp" value="${escapeHtml(emp.npwp)}" readonly />
            </div>
          </div>
          <div class="grid-2">
            <div class="field">
              <label class="field-label" for="emp-pic">Nama PIC Rekrutmen Resmi</label>
              <input class="input" id="emp-pic" value="${escapeHtml(emp.picName)}" required />
            </div>
            <div class="field">
              <label class="field-label" for="emp-email">Email Rekrutmen (Tampil di Tanda Terima Pelamar)</label>
              <input class="input" id="emp-email" type="email" value="${escapeHtml(co.hrEmail)}" required />
            </div>
          </div>
          <div class="grid-2">
            <div class="field">
              <label class="field-label" for="emp-phone">Nomor Telepon HR</label>
              <input class="input" id="emp-phone" value="${escapeHtml(co.hrPhone)}" required />
            </div>
            <div class="field">
              <label class="field-label" for="emp-loc">Lokasi Kantor Utama</label>
              <input class="input" id="emp-loc" value="${escapeHtml(co.location)}" required />
            </div>
          </div>
          <div class="field">
            <label class="field-label" for="emp-about">Deskripsi Singkat Perusahaan</label>
            <textarea class="textarea" id="emp-about">${escapeHtml(co.about)}</textarea>
          </div>
          <div class="form-actions">
            <a href="#07b" class="btn btn-md btn-secondary" data-open-company="${co.id}">Lihat Tampilan Publik (07B)</a>
            <button type="submit" class="btn btn-md btn-primary">Simpan Perubahan Profil</button>
          </div>
        </form>

        <section class="surface-card stack">
          <div>
            <h2 style="font-size:17px">2. Foto Sampul Perusahaan (Hero 07B)</h2>
            <p class="sec" style="font-size:13px;margin-top:4px">Sistem otomatis menerapkan scrim gradien gelap <code>#10323A</code> agar nama perusahaan tetap terbaca jelas di atas foto apa pun.</p>
          </div>
          <div class="emp-cover-preview">
            ${coverImg ? `<img src="${coverImg}" alt="Pratinjau foto sampul ${escapeHtml(co.name)}" />` : ''}
            <div class="emp-cover-preview__fg">
              <strong>${escapeHtml(co.name)}</strong>
              <span>${escapeHtml(co.sector)} · ${escapeHtml(co.location)}</span>
            </div>
          </div>
          <div class="row-wrap" style="gap:10px">
            <label class="btn btn-md btn-primary" style="cursor:pointer">
              ${icon('upload', 'icon-sm')}<span>Unggah Foto Sampul</span>
              <input type="file" accept="image/*" data-emp-upload-cover hidden />
            </label>
            <button type="button" class="btn btn-md btn-secondary" data-emp-reset-cover>Gunakan Foto Default</button>
          </div>
          <div class="notice notice-info">
            ${icon('info')}
            <span>Rasio disarankan <strong>3:1</strong> (mis. 1440 x 480 px, JPG/PNG maks 3 MB). Perubahan langsung terlihat pada halaman detail perusahaan pencari kerja.</span>
          </div>
        </section>
      </div>
    `);
  };

  /* P-04A (S-09A): Kelola Daftar Lowongan Perusahaan */
  window.SamudraScreens.p04a = function () {
    const emp = state.employer;
    const allMyJobs = getEmployerJobs();
    const filtered = allMyJobs.filter(j => {
      if (emp.jobFilterChannel === 'Internal SAMUDRA' && j.channel !== 'internal') return false;
      if (emp.jobFilterChannel === 'Eksternal' && j.channel !== 'external') return false;
      if (emp.jobFilterStatus === 'Aktif' && j.status !== 'open') return false;
      if (emp.jobFilterStatus === 'Ditutup' && j.status !== 'closed') return false;
      return true;
    });

    return renderEmployerShell('p04a', `
      <div class="emp-head">
        <div>
          <div class="emp-head__kicker">S-09A · MANAJEMEN LOWONGAN</div>
          <h1>Kelola Lowongan Perusahaan</h1>
          <p>Kelola seluruh lowongan internal maupun redirect eksternal (LinkedIn, Glints, SIAPkerja, Situs Perusahaan) untuk penempatan seluruh Indonesia.</p>
        </div>
        <a href="#p04b" class="btn btn-md btn-primary" data-nav="p04b">${icon('plus', 'icon-sm')}<span>Buat Lowongan Baru</span></a>
      </div>

      <div class="between" style="flex-wrap:wrap;gap:12px">
        <div class="filter-bar-controls">
          <select class="select filter-select" data-emp-job-channel aria-label="Filter kanal lowongan">
            ${['Semua Kanal', 'Internal SAMUDRA', 'Eksternal'].map(v => `<option value="${v}" ${emp.jobFilterChannel === v ? 'selected' : ''}>Kanal: ${v}</option>`).join('')}
          </select>
          <select class="select filter-select" data-emp-job-status aria-label="Filter status lowongan">
            ${['Semua Status', 'Aktif', 'Ditutup'].map(v => `<option value="${v}" ${emp.jobFilterStatus === v ? 'selected' : ''}>Status: ${v}</option>`).join('')}
          </select>
        </div>
        <span class="muted" style="font-size:13px">Menampilkan <strong>${filtered.length}</strong> dari ${allMyJobs.length} lowongan</span>
      </div>

      <div class="emp-table-wrap">
        <table class="emp-table">
          <thead>
            <tr>
              <th>Posisi &amp; Lokasi Penempatan</th>
              <th>Kanal &amp; Sumber</th>
              <th>Respon</th>
              <th>Status</th>
              <th style="text-align:right">Aksi</th>
            </tr>
          </thead>
          <tbody>
            ${filtered.map(j => {
              const isExt = j.channel === 'external';
              const pm = isExt ? getExternalPlatformMeta(j) : null;
              const appCount = emp.applicants.filter(a => a.jobId === j.id).length;
              const clicks = (emp.externalRecaps[j.id]?.clicks) || 0;
              const closed = j.status === 'closed';
              return `
                <tr>
                  <td>
                    <span class="emp-row-title">${escapeHtml(j.title)}</span>
                    <span class="emp-row-sub">${escapeHtml(j.location)} · ${escapeHtml(j.type)} · ${escapeHtml(j.salary)}</span>
                  </td>
                  <td>
                    ${isExt
                      ? `<span class="status-text ${pm.statusClass}">${icon('external-link', 'icon-xs')}<span>${pm.label}</span></span>`
                      : `<span class="status-text status-text-brand">Internal SAMUDRA</span>`}
                  </td>
                  <td class="tabular">
                    ${isExt ? `<strong>${clicks}</strong> klik redirect` : `<strong>${appCount}</strong> pelamar`}
                  </td>
                  <td>
                    <span class="status-text ${closed ? 'status-text-neutral' : 'status-text-success'}">${icon(closed ? 'lock' : 'check-circle', 'icon-xs')}<span>${closed ? 'Ditutup' : 'Aktif'}</span></span>
                  </td>
                  <td>
                    <div class="emp-table-actions">
                      ${isExt
                        ? `<button type="button" class="btn btn-sm btn-soft" data-emp-open-recap="${j.id}">Rekap Agregat</button>`
                        : `<button type="button" class="btn btn-sm btn-soft" data-emp-filter-triage="${j.id}">Pelamar</button>`}
                      <button type="button" class="btn btn-sm btn-secondary" data-emp-toggle-job="${j.id}">${closed ? 'Buka Lagi' : 'Tutup'}</button>
                    </div>
                  </td>
                </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>
    `);
  };

  /* P-04B (S-09B): Buat Lowongan Baru (Internal / Eksternal + Lokasi Nasional) */
  window.SamudraScreens.p04b = function () {
    const emp = state.employer;
    const isExt = emp.newJobChannel === 'external';
    return renderEmployerShell('p04b', `
      <div class="emp-head">
        <div>
          <div class="emp-head__kicker">S-09B · PUBLIKASI LOWONGAN BARU</div>
          <h1>Buat Lowongan Baru</h1>
          <p>Pasang lowongan internal (pelamar langsung memakai Profil SAMUDRA) atau lowongan eksternal dengan tautan redirect resmi ke LinkedIn, Glints, SIAPkerja, atau situs karir perusahaan.</p>
        </div>
        <a href="#p04a" class="btn btn-md btn-secondary" data-nav="p04a">${icon('arrow-left', 'icon-sm')}<span>Kembali ke Daftar</span></a>
      </div>

      <form class="surface-card stack" style="max-width:780px" data-form="emp-new-job">
        <div class="field">
          <label class="field-label" for="nj-title">Judul Posisi Lowongan</label>
          <input class="input" id="nj-title" placeholder="Contoh: Mekanik Alat Berat Senior atau Staf Administrasi Proyek" required />
        </div>

        <div class="field">
          <span class="field-label">Kanal Penerimaan Lamaran</span>
          <div class="grid-2">
            <label class="check-item" style="cursor:pointer">
              <input type="radio" name="nj-channel" value="internal" data-emp-nj-channel="internal" ${!isExt ? 'checked' : ''} />
              <span><strong>Internal SAMUDRA</strong> (Triase langsung di portal)</span>
            </label>
            <label class="check-item" style="cursor:pointer">
              <input type="radio" name="nj-channel" value="external" data-emp-nj-channel="external" ${isExt ? 'checked' : ''} />
              <span><strong>Redirect Eksternal</strong> (LinkedIn / Glints / SIAPkerja / Situs)</span>
            </label>
          </div>
        </div>

        <div class="grid-2" id="nj-ext-fields" ${isExt ? '' : 'hidden'}>
          <div class="field">
            <label class="field-label" for="nj-platform">Platform Tujuan Redirect (Tanpa API)</label>
            <select class="select" id="nj-platform">
              ${['LinkedIn', 'Glints', 'SIAPkerja', 'Situs Perusahaan'].map(p => `<option value="${p}" ${emp.newJobPlatform === p ? 'selected' : ''}>${p}</option>`).join('')}
            </select>
          </div>
          <div class="field">
            <label class="field-label" for="nj-url">Tautan URL Lowongan Resmi</label>
            <input class="input mono" id="nj-url" type="url" placeholder="https://www.linkedin.com/jobs/view/..." ${isExt ? 'required' : ''} />
          </div>
        </div>

        <div class="grid-2">
          <div class="field">
            <label class="field-label" for="nj-location">Lokasi Penempatan (Seluruh Indonesia)</label>
            <input class="input" id="nj-location" list="nj-location-list" placeholder="Ketik kota atau provinsi di Indonesia..." value="Kab. Konawe (74.02)" required />
            <datalist id="nj-location-list">
              ${JOB_LOCATIONS.filter(l => l !== 'Seluruh Indonesia').map(l => `<option value="${escapeHtml(l)}"></option>`).join('')}
            </datalist>
            <span class="field-hint">Mendukung penempatan di 17 Kab/Kota Sultra maupun kota/provinsi lain di Indonesia.</span>
          </div>
          <div class="field">
            <label class="field-label" for="nj-type">Tipe Pekerjaan</label>
            <select class="select" id="nj-type">
              <option value="Penuh Waktu">Penuh Waktu</option>
              <option value="Kontrak">Kontrak</option>
              <option value="Paruh Waktu">Paruh Waktu</option>
              <option value="Harian / Proyek">Harian / Proyek</option>
              <option value="Magang">Magang</option>
            </select>
          </div>
        </div>

        <div class="grid-2">
          <div class="field">
            <label class="field-label" for="nj-salary">Rentang Gaji Transparan</label>
            <input class="input" id="nj-salary" placeholder="Contoh: Rp 5,5 - 7,5 jt/bln" value="Rp 5,5 - 7,5 jt/bln" required />
          </div>
          <div class="field">
            <label class="field-label" for="nj-skills">Keahlian Utama (Pisahkan dengan koma)</label>
            <input class="input" id="nj-skills" placeholder="Contoh: K3 Umum, Perawatan Hidrolik, SIO" value="K3 Umum, Inspeksi Unit" required />
          </div>
        </div>

        <div class="grid-2">
          <label class="check-item" style="cursor:pointer">
            <input type="checkbox" id="nj-nocv" checked />
            <span>Terima Profil SAMUDRA tanpa wajib CV PDF</span>
          </label>
          <label class="check-item" style="cursor:pointer">
            <input type="checkbox" id="nj-disab" />
            <span>Lowongan ramah penyandang disabilitas</span>
          </label>
        </div>

        <div class="field">
          <label class="field-label" for="nj-desc">Ringkasan Pekerjaan &amp; Tanggung Jawab</label>
          <textarea class="textarea" id="nj-desc" placeholder="Jelaskan tugas harian, jadwal shift, dan kualifikasi utama secara jujur..." required>Menjalankan tugas operasional lapangan dengan standar keselamatan K3 dan pelaporan harian yang tertib.</textarea>
        </div>

        <div class="form-actions">
          <a href="#p04a" class="btn btn-md btn-secondary" data-nav="p04a">Batal</a>
          <button type="submit" class="btn btn-md btn-primary">Publikasikan Lowongan</button>
        </div>
      </form>
    `);
  };

  /* P-05 (S-10): Daftar Pelamar Internal & Drawer Triase 480px */
  window.SamudraScreens.p05 = function () {
    const emp = state.employer;
    const internalJobs = getEmployerJobs().filter(j => j.channel === 'internal');
    const list = emp.applicants.filter(a => {
      if (emp.triageJobId !== 'all' && a.jobId !== emp.triageJobId) return false;
      if (emp.triageStatus !== 'all' && a.status !== emp.triageStatus) return false;
      return true;
    });
    const sel = emp.applicants.find(a => a.id === emp.selectedApplicantId) || emp.applicants[0];
    const selJob = sel ? getJob(sel.jobId) : null;

    return renderEmployerShell('p05', `
      <div class="emp-head">
        <div>
          <div class="emp-head__kicker">S-10 · TRIASE PELAMAR INTERNAL (AC-12)</div>
          <h1>Daftar Pelamar Internal</h1>
          <p>Tinjau profil pelamar terverifikasi KTP dan tandai status internal <strong>Dilanjutkan</strong> atau <strong>Tidak Dilanjutkan</strong> tanpa mengirim notifikasi ke pelamar.</p>
        </div>
      </div>

      <div class="notice notice-info">
        ${icon('info')}
        <span><strong>Tanpa Notifikasi Status ke Pelamar:</strong> Tindak lanjut wawancara dilakukan langsung oleh HR di luar website. Kategori alasan <em>Tidak Dilanjutkan</em> dipakai anonim untuk laporan pemetaan Skill Gap Disnakertrans.</span>
      </div>

      <div class="between" style="flex-wrap:wrap;gap:12px">
        <div class="filter-bar-controls">
          <select class="select filter-select" data-emp-triage-job aria-label="Filter posisi lowongan">
            <option value="all" ${emp.triageJobId === 'all' ? 'selected' : ''}>Semua Posisi Internal</option>
            ${internalJobs.map(j => `<option value="${j.id}" ${emp.triageJobId === j.id ? 'selected' : ''}>${escapeHtml(j.title)}</option>`).join('')}
          </select>
          <select class="select filter-select" data-emp-triage-status aria-label="Filter status triase">
            <option value="all" ${emp.triageStatus === 'all' ? 'selected' : ''}>Status: Semua</option>
            <option value="pending" ${emp.triageStatus === 'pending' ? 'selected' : ''}>Belum Ditinjau</option>
            <option value="continued" ${emp.triageStatus === 'continued' ? 'selected' : ''}>Dilanjutkan</option>
            <option value="rejected" ${emp.triageStatus === 'rejected' ? 'selected' : ''}>Tidak Dilanjutkan</option>
          </select>
        </div>
        <span class="muted" style="font-size:13px">Menampilkan <strong>${list.length}</strong> pelamar terverifikasi KTP</span>
      </div>

      <div class="emp-table-wrap">
        <table class="emp-table">
          <thead>
            <tr>
              <th>Pelamar &amp; Domisili</th>
              <th>Posisi Dilamar</th>
              <th>Sumber Berkas</th>
              <th>Skor Cocok</th>
              <th>Status Triase</th>
              <th style="text-align:right">Aksi</th>
            </tr>
          </thead>
          <tbody>
            ${list.map(a => {
              const job = getJob(a.jobId);
              const st = statusMeta(a.status);
              return `
                <tr>
                  <td>
                    <span class="emp-row-title">${escapeHtml(a.name)}</span>
                    <span class="emp-row-sub">${escapeHtml(a.education)} · ${escapeHtml(a.city)}</span>
                  </td>
                  <td>
                    <span class="emp-row-title">${escapeHtml(job.title)}</span>
                    <span class="emp-row-sub">Masuk ${escapeHtml(a.appliedAt)}</span>
                  </td>
                  <td>${escapeHtml(a.source)}</td>
                  <td><span class="status-text status-text-match tabular">${icon('check-circle', 'icon-xs')}<span>${a.matchScore}%</span></span></td>
                  <td><span class="status-text ${st.cls}">${icon(st.ico, 'icon-xs')}<span>${st.label}</span></span></td>
                  <td>
                    <div class="emp-table-actions">
                      <button type="button" class="btn btn-sm btn-primary" data-emp-open-drawer="${a.id}">Tinjau &amp; Triase</button>
                    </div>
                  </td>
                </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>

      ${emp.drawerOpen && sel ? `
        <div class="drawer-backdrop" id="emp-drawer-backdrop" role="dialog" aria-modal="true" aria-label="Pratinjau dan triase pelamar">
          <div class="drawer-panel">
            <div class="drawer-head">
              <div>
                <span class="status-text status-text-success">${icon('shield-check', 'icon-xs')}<span>KTP Terverifikasi · ${escapeHtml(sel.source)}</span></span>
                <h2 style="font-size:20px;margin-top:4px">${escapeHtml(sel.name)}</h2>
                <div class="sec" style="font-size:13px">${escapeHtml(selJob.title)}</div>
              </div>
              <button type="button" class="icon-btn icon-btn-sm" data-emp-close-drawer aria-label="Tutup panel triase">${icon('x')}</button>
            </div>
            <form class="drawer-body" id="emp-triage-form" data-form="emp-triage">
              <div class="surface-card stack-sm" style="padding:14px 16px;background:var(--bg-subtle)">
                <div class="between"><span class="sec" style="font-size:12.5px">Pendidikan &amp; Pengalaman</span><span class="status-text status-text-match">Cocok ${sel.matchScore}%</span></div>
                <strong style="font-size:13.5px">${escapeHtml(sel.education)} · ${escapeHtml(sel.experience)}</strong>
                <div class="sec" style="font-size:12.5px">Kontak langsung HR: ${escapeHtml(sel.phone)} · ${escapeHtml(sel.email)}</div>
                <div class="sec" style="font-size:12.5px"><strong>Keahlian:</strong> ${escapeHtml(sel.skills.join(', '))}</div>
                ${sel.certs.length ? `<div class="sec" style="font-size:12.5px"><strong>Sertifikasi:</strong> ${escapeHtml(sel.certs.join(', '))}</div>` : ''}
                <div style="padding-top:4px">
                  <button type="button" class="btn btn-sm btn-secondary" data-toast="Mengunduh salinan ${escapeHtml(sel.source)} milik ${escapeHtml(sel.name)}...">${icon('file-text', 'icon-sm')}<span>Unduh / Lihat Berkas CV</span></button>
                </div>
              </div>

              <div class="field">
                <span class="field-label">Keputusan Triase Internal</span>
                <div class="grid-2">
                  <label class="check-item" style="cursor:pointer">
                    <input type="radio" name="triage-status" value="continued" data-emp-triage-choice="continued" ${sel.status === 'continued' || sel.status === 'pending' ? 'checked' : ''} />
                    <span>Dilanjutkan</span>
                  </label>
                  <label class="check-item" style="cursor:pointer">
                    <input type="radio" name="triage-status" value="rejected" data-emp-triage-choice="rejected" ${sel.status === 'rejected' ? 'checked' : ''} />
                    <span>Tidak Dilanjutkan</span>
                  </label>
                </div>
              </div>

              <div class="field" id="triage-gap-box" ${sel.status === 'rejected' ? '' : 'hidden'}>
                <span class="field-label">Kategori Alasan (Unified Gap Taxonomy - Opsional)</span>
                <div class="stack-sm">
                  ${GAP_TAXONOMY.map(g => `
                    <label class="check-item" style="cursor:pointer">
                      <input type="checkbox" name="triage-gap" value="${g.id}" ${sel.gaps.includes(g.id) ? 'checked' : ''} />
                      <span>${escapeHtml(g.label)}</span>
                    </label>`).join('')}
                </div>
              </div>

              <div class="field">
                <label class="field-label" for="triage-note">Catatan Internal HR (Tidak Dilihat Pelamar)</label>
                <textarea class="textarea" id="triage-note" placeholder="Contoh: Jadwalkan wawancara teknis minggu depan...">${escapeHtml(sel.note)}</textarea>
              </div>
            </form>
            <div class="drawer-foot">
              <button type="button" class="btn btn-md btn-secondary" data-emp-close-drawer>Batal</button>
              <button type="submit" form="emp-triage-form" class="btn btn-md btn-primary">Simpan Keputusan Triase</button>
            </div>
          </div>
        </div>` : ''}
    `);
  };

  /* P-06 (S-11): Rekap Agregat Terstruktur Lowongan Eksternal */
  window.SamudraScreens.p06 = function () {
    const emp = state.employer;
    const extJobs = getEmployerJobs().filter(j => j.channel === 'external');
    const activeJob = extJobs.find(j => j.id === emp.recapJobId) || extJobs[0];
    const recap = (activeJob && emp.externalRecaps[activeJob.id]) || {
      clicks: 0, preRedirectTopGaps: ['Belum ada data klik'], totalApplied: 0, interviewed: 0, hired: 0, rejected: 0, saved: false, updatedAt: 'Belum dikirim',
      gapCounts: { 'gap-skill': 0, 'gap-exp': 0, 'gap-cert': 0, 'gap-edu': 0, 'gap-comp': 0, 'gap-loc': 0 }
    };
    const pm = activeJob ? getExternalPlatformMeta(activeJob) : { label: 'Situs Perusahaan', statusClass: 'status-text-info' };

    return renderEmployerShell('p06', `
      <div class="emp-head">
        <div>
          <div class="emp-head__kicker">S-11 · REKAP AGREGAT LOWONGAN EKSTERNAL (AC-13)</div>
          <h1>Rekap Agregat Lowongan Eksternal</h1>
          <p>Laporkan ringkasan angka agregat dari portal eksternal (tanpa mengunggah data pribadi individu pelamar) agar Disnakertrans dapat menelaah kesenjangan kompetensi daerah.</p>
        </div>
        ${activeJob ? `
          <select class="select filter-select" data-emp-recap-job aria-label="Pilih lowongan eksternal">
            ${extJobs.map(j => `<option value="${j.id}" ${j.id === activeJob.id ? 'selected' : ''}>${escapeHtml(j.title)} (${escapeHtml(j.externalPlatform || 'Situs')})</option>`).join('')}
          </select>` : ''}
      </div>

      ${!activeJob ? `
        <div class="surface-card"><p class="sec">Belum ada lowongan eksternal yang dipasang perusahaan Anda.</p></div>
      ` : `
        <section class="emp-kpi-grid" aria-label="Telemetri otomatis lowongan eksternal">
          <div class="emp-kpi-cell">
            <span class="emp-kpi-label">Platform Redirect</span>
            <span class="status-text ${pm.statusClass}" style="font-size:16px;margin-top:6px">${icon('external-link', 'icon-sm')}<span>${pm.label}</span></span>
            <span class="emp-kpi-meta">${escapeHtml(activeJob.location)}</span>
          </div>
          <div class="emp-kpi-cell">
            <span class="emp-kpi-label">Klik Redirect Eksternal</span>
            <span class="emp-kpi-value tabular">${recap.clicks}</span>
            <span class="emp-kpi-meta">Tercatat otomatis oleh SAMUDRA</span>
          </div>
          <div class="emp-kpi-cell">
            <span class="emp-kpi-label">Pre-Redirect Profile Gap</span>
            <span style="font-size:13px;font-weight:600;color:var(--text-primary);margin-top:4px">${escapeHtml(recap.preRedirectTopGaps[0] || '-')}</span>
            <span class="emp-kpi-meta">${escapeHtml(recap.preRedirectTopGaps[1] || 'Dihitung dari profil pelamar login')}</span>
          </div>
          <div class="emp-kpi-cell">
            <span class="emp-kpi-label">Status Laporan</span>
            <span class="status-text ${recap.saved ? 'status-text-success' : 'status-text-warning'}" style="font-size:14px;margin-top:6px">${icon(recap.saved ? 'check-circle' : 'clock', 'icon-sm')}<span>${recap.saved ? 'Terkirim ke Disnakertrans' : 'Menunggu Rekap HR'}</span></span>
            <span class="emp-kpi-meta">${escapeHtml(recap.updatedAt)}</span>
          </div>
        </section>

        <form class="surface-card stack" data-form="emp-recap">
          <h2 style="font-size:17px">1. Ringkasan Jumlah Pelamar di ${escapeHtml(activeJob.externalPlatform || 'Portal Perusahaan')}</h2>
          <div class="grid-2" style="grid-template-columns:repeat(4, minmax(0, 1fr))">
            <div class="field">
              <label class="field-label" for="rc-total">Total Pelamar Masuk</label>
              <input class="input tabular" id="rc-total" type="number" min="0" value="${recap.totalApplied}" required />
            </div>
            <div class="field">
              <label class="field-label" for="rc-int">Diproses / Wawancara</label>
              <input class="input tabular" id="rc-int" type="number" min="0" value="${recap.interviewed}" required />
            </div>
            <div class="field">
              <label class="field-label" for="rc-hired">Diterima Kerja</label>
              <input class="input tabular" id="rc-hired" type="number" min="0" value="${recap.hired}" required />
            </div>
            <div class="field">
              <label class="field-label" for="rc-rej">Tidak Dilanjutkan</label>
              <input class="input tabular" id="rc-rej" type="number" min="0" value="${recap.rejected}" required />
            </div>
          </div>

          <div style="padding-top:14px;border-top:1px solid var(--border-subtle)" class="stack-sm">
            <h2 style="font-size:17px">2. Rincian Alasan Tidak Dilanjutkan (Unified Gap Taxonomy)</h2>
            <p class="sec" style="font-size:13px">Masukkan jumlah agregat per kategori kesenjangan tanpa mencantumkan nama/NIK individu pelamar.</p>
            <div class="emp-gap-grid">
              ${GAP_TAXONOMY.map(g => `
                <div class="emp-gap-row">
                  <label for="rc-${g.id}">${escapeHtml(g.label)}</label>
                  <input class="input tabular" id="rc-${g.id}" type="number" min="0" value="${recap.gapCounts[g.id] || 0}" />
                </div>`).join('')}
            </div>
          </div>

          <div class="form-actions">
            <a href="#p04a" class="btn btn-md btn-secondary" data-nav="p04a">Kembali ke Lowongan</a>
            <button type="submit" class="btn btn-md btn-primary">Kirim Rekap Agregat ke Disnakertrans</button>
          </div>
        </form>
      `}
    `);
  };
})();
