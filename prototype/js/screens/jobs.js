/* Screens 04A (Split-Pane), 04B (Per Perusahaan), 05A (Detail) & 05B (Modals) */
(function () {
  const { NATIONAL_LOCATION, SULTRA_REGIONS, JOB_LOCATIONS, COMPANIES } = window.SamudraData;
  const { state, getCompany, getJob, getFilteredJobs, escapeHtml, getExternalPlatformMeta } = window.SamudraStore;
  const { renderFooter, renderRedirectModal, renderReportModal } = window.SamudraChrome;
  const icon = window.SamudraIcon;

  window.SamudraScreens = window.SamudraScreens || {};

  function renderLocationOptions(queryText) {
    const q = String(queryText || '').trim().toLowerCase();
    const primary = [NATIONAL_LOCATION, 'Sulawesi Tenggara'];
    const sultra = SULTRA_REGIONS.slice(1);
    const others = JOB_LOCATIONS.filter(loc => !primary.includes(loc) && !sultra.includes(loc));
    const groups = [
      { label: 'Cakupan Utama', items: primary },
      { label: 'Sulawesi Tenggara (17 Kab/Kota)', items: sultra },
      { label: 'Kota & Provinsi Lain di Indonesia', items: others }
    ].map(g => ({
      label: g.label,
      items: q && q !== NATIONAL_LOCATION.toLowerCase()
        ? g.items.filter(it => it.toLowerCase().includes(q))
        : g.items
    })).filter(g => g.items.length);

    if (!groups.length) {
      return '<div class="loc-menu__empty">Tekan Enter atau Cari untuk memakai lokasi tersebut.</div>';
    }
    return groups.map(g => `
      <div class="loc-menu__group">${g.label}</div>
      ${g.items.map(loc => {
        const active = state.searchRegion === loc;
        return `<button type="button" class="loc-menu__opt ${active ? 'is-selected' : ''}" role="option" aria-selected="${active ? 'true' : 'false'}" data-pick-loc="${escapeHtml(loc)}"><span>${escapeHtml(loc)}</span>${active ? icon('check', 'icon-sm') : ''}</button>`;
      }).join('')}
    `).join('');
  }

  function renderSearchHeader(mode) {
    const sources = ['Semua Sumber', 'Internal SAMUDRA', 'LinkedIn', 'Glints', 'SIAPkerja'];
    const hasFilter = state.sourceFilter !== 'Semua Sumber' || state.activeFilters.length > 0 || state.searchQuery.trim() !== '' || state.searchRegion !== NATIONAL_LOCATION;
    return `
      <section class="jobs-search-band ${mode === 'list' ? 'jobs-search-band--hero' : ''}">
        <div class="jobs-search-inner">
          ${mode === 'list' ? `
            <div class="jobs-hero-copy">
              <div class="jobs-hero-kicker">SELURUH INDONESIA, PRIORITAS SULAWESI TENGGARA · 100% GRATIS</div>
              <h1 class="jobs-hero-title">Temukan peluang <em>berikutnya:</em></h1>
            </div>` : ''}
          <form class="search-dock" data-form="jobs-search">
            <div class="search-dock__part">
              ${icon('search', 'icon-md')}
              <input class="search-dock__input" id="jobs-q" type="text" value="${escapeHtml(state.searchQuery)}" placeholder="Cari posisi, keahlian, atau nama perusahaan..." aria-label="Kata kunci lowongan" />
            </div>
            <span class="search-dock__divider"></span>
            <div class="search-dock__part loc-combobox" id="loc-combobox" style="flex:0.85 1 0">
              ${icon('map-pin', 'icon-md')}
              <input class="search-dock__input" id="jobs-region" type="text" value="${escapeHtml(state.searchRegion)}" placeholder="Kota atau provinsi di Indonesia" aria-label="Lokasi lowongan: kota atau provinsi di Indonesia" aria-expanded="false" aria-controls="loc-menu" autocomplete="off" />
              <button type="button" class="loc-toggle-btn" id="loc-toggle-btn" aria-label="Tampilkan daftar lokasi">${icon('chevron-down', 'icon-sm')}</button>
              <div class="loc-menu" id="loc-menu" role="listbox" hidden>
                ${renderLocationOptions(state.searchRegion)}
              </div>
            </div>
            <button type="submit" class="btn btn-primary btn-search-dock">Cari</button>
          </form>

          <div class="filter-view-row">
            <div class="filter-bar-controls">
              <select class="select filter-select" id="filter-source" data-filter-source aria-label="Filter sumber lowongan">
                ${sources.map(s => `<option value="${s}" ${state.sourceFilter === s ? 'selected' : ''}>Sumber: ${s}</option>`).join('')}
              </select>
              <label class="filter-check">
                <input type="checkbox" data-filter-check="Tanpa Wajib CV" ${state.activeFilters.includes('Tanpa Wajib CV') ? 'checked' : ''} />
                <span>Tanpa Wajib CV</span>
              </label>
              <label class="filter-check">
                <input type="checkbox" data-filter-check="Ramah Disabilitas" ${state.activeFilters.includes('Ramah Disabilitas') ? 'checked' : ''} />
                <span>Ramah Disabilitas</span>
              </label>
              ${hasFilter ? `<button type="button" class="btn btn-sm btn-ghost" data-clear-filters style="padding:0 10px;font-size:12px">Reset Filter</button>` : ''}
            </div>
            <div class="view-toggle" role="tablist" aria-label="Mode tampilan lowongan">
              <button type="button" class="view-toggle__btn ${mode === 'list' ? 'is-active' : ''}" data-nav="04a">Daftar Lowongan</button>
              <button type="button" class="view-toggle__btn ${mode === 'company' ? 'is-active' : ''}" data-nav="04b">Per Perusahaan</button>
            </div>
          </div>
        </div>
      </section>`;
  }

  window.SamudraScreens['04a'] = function () {
    const list = getFilteredJobs();
    const sel = list.find(j => j.id === state.selectedJobId) || list[0] || null;
    const selCo = sel ? getCompany(sel.companyId) : null;
    const saved = sel && state.savedJobIds.includes(sel.id);

    return `
      <main id="main-content" class="page-shell">
        ${renderSearchHeader('list')}
        ${!list.length ? `
          <div class="container-mid" style="margin-top:32px">
            <div class="recovery-card" style="max-width:560px;margin:0 auto;text-align:center;align-items:center">
              <div class="recovery-icon-box" style="background:var(--brand-soft);color:var(--brand-primary)">${icon('search', 'icon-lg')}</div>
              <h2 style="font-size:22px">Belum ada lowongan di ${escapeHtml(state.searchRegion || NATIONAL_LOCATION)} untuk filter tersebut</h2>
              <p class="sec">Input pencarian Anda tetap tersimpan untuk diubah kapan saja, atau kembalikan ke seluruh Indonesia.</p>
              <div class="row-wrap" style="justify-content:center">
                <button type="button" class="btn btn-md btn-primary" data-clear-filters>Reset Semua Filter</button>
                <button type="button" class="btn btn-md btn-secondary" data-clear-filters>Lihat Seluruh Indonesia</button>
              </div>
            </div>
          </div>
        ` : `
          <div class="split-pane">
            <div class="stack-sm">
              <div class="muted" style="font-size:13px;padding:0 4px">Menampilkan <strong>${list.length}</strong> lowongan terverifikasi NIB</div>
              ${list.map(j => {
                const co = getCompany(j.companyId);
                return `
                  <button type="button" class="job-feed-card ${sel.id === j.id ? 'is-selected' : ''}" data-select-job="${j.id}">
                    <div class="between" style="width:100%"><span class="sec" style="font-size:13px;font-weight:600">${co.name}</span><span class="status-text status-text-success">${icon('shield-check', 'icon-xs')}<span>Terverifikasi</span></span></div>
                    <div style="font-family:var(--font-display);font-size:16px;font-weight:700">${j.title}</div>
                    <div class="job-meta-row">
                      <span class="job-meta-item">${icon('map-pin', 'icon-sm')}<span>${j.location}</span></span>
                      <span class="job-meta-item">${icon('briefcase', 'icon-sm')}<span>${j.type}</span></span>
                      <span class="job-meta-item">${icon('clock', 'icon-sm')}<span>${j.posted}</span></span>
                    </div>
                    <div class="row-wrap" style="gap:6px">
                      <span class="status-text status-text-neutral tabular">${j.salary}</span>
                      <span class="status-text status-text-match">${icon('check-circle', 'icon-xs')}<span>Cocok ${j.matchScore}%</span></span>
                      ${j.channel === 'external' ? (() => { const pm = getExternalPlatformMeta(j); return `<span class="status-text ${pm.statusClass}">${icon('external-link', 'icon-xs')}<span>${pm.label}</span></span>`; })() : ''}
                      ${j.noCvRequired ? `<span class="status-text status-text-neutral">Tanpa Wajib CV</span>` : ''}
                      ${j.status === 'applied' ? `<span class="status-text status-text-success">Sudah Dilamar</span>` : ''}
                    </div>
                  </button>`;
              }).join('')}
            </div>

            <aside class="detail-pane">
              <div class="between" style="align-items:flex-start">
                <div class="row" style="gap:14px">
                  <div class="co-avatar co-avatar-md">${selCo.initials}</div>
                  <div>
                    <a href="#07b" data-open-company="${selCo.id}" style="font-size:14px;font-weight:600">${selCo.name}</a>
                    <h2 style="font-size:22px;line-height:1.25;margin-top:2px">${sel.title}</h2>
                  </div>
                </div>
                <a href="#05a" class="btn btn-sm btn-soft" data-open-job="${sel.id}"><span>Buka Penuh</span>${icon('arrow-right', 'icon-sm')}</a>
              </div>

              <div class="job-meta-row">
                <span class="job-meta-item">${icon('map-pin', 'icon-sm')}<span>${sel.location}</span></span>
                <span class="job-meta-item">${icon('briefcase', 'icon-sm')}<span>${sel.type}</span></span>
                <span class="job-meta-item tabular">${icon('banknote', 'icon-sm')}<span>${sel.salary}</span></span>
                <span class="status-text status-text-match">${icon('check-circle', 'icon-xs')}<span>Cocok ${sel.matchScore}%</span></span>
              </div>

              <div class="row-wrap">
                ${sel.status === 'applied'
                  ? `<button type="button" class="btn btn-md btn-soft" disabled>${icon('check-circle')}<span>Sudah Dilamar (11 Des 2026)</span></button>`
                  : (sel.channel === 'external'
                    ? (() => { const pm = getExternalPlatformMeta(sel); return `<button type="button" class="btn btn-md btn-primary" data-trigger-redirect="${sel.id}"><span>${pm.cta}</span>${icon('external-link')}</button>`; })()
                    : `<button type="button" class="btn btn-md btn-primary" data-start-apply="${sel.id}"><span>Lamar dengan Profil SAMUDRA</span>${icon('arrow-right')}</button>`)}
                <button type="button" class="btn btn-md btn-secondary" data-toggle-save="${sel.id}">${icon(saved ? 'bookmark-filled' : 'bookmark')}<span>${saved ? 'Tersimpan' : 'Simpan'}</span></button>
                <button type="button" class="btn btn-md btn-ghost" data-trigger-report="${sel.id}">${icon('flag')}<span>Laporkan</span></button>
              </div>

              <div class="notice notice-info">${icon('info')}<span>Proses seleksi lanjutan dilakukan langsung oleh <strong>${selCo.name}</strong> di luar website SAMUDRA.</span></div>
              <div><h3 style="font-size:15px;margin-bottom:6px">Ringkasan Pekerjaan</h3><p class="sec" style="font-size:14px">${sel.description}</p></div>
              <div><h3 style="font-size:15px;margin-bottom:6px">Kualifikasi Utama</h3><ul class="sec" style="margin:0;padding-left:18px;font-size:14px;display:flex;flex-direction:column;gap:5px">${sel.requirements.map(r => `<li>${r}</li>`).join('')}</ul></div>
              <div><h3 style="font-size:15px;margin-bottom:8px">Keahlian Diminta</h3><div class="tag-cloud">${sel.skills.map(sk => `<span class="status-text status-text-brand">${sk}</span>`).join('')}</div></div>
            </aside>
          </div>
        `}
      </main>`;
  };

  window.SamudraScreens['04b'] = function () {
    const filtered = getFilteredJobs();
    const groups = COMPANIES.map(co => ({ co, jobs: filtered.filter(j => j.companyId === co.id) })).filter(g => g.jobs.length);
    return `
      <main id="main-content" class="page-shell">
        ${renderSearchHeader('company')}
        ${!groups.length ? `
          <div class="container-mid" style="margin-top:32px">
            <div class="recovery-card" style="max-width:560px;margin:0 auto;text-align:center;align-items:center">
              <div class="recovery-icon-box" style="background:var(--brand-soft);color:var(--brand-primary)">${icon('search', 'icon-lg')}</div>
              <h2 style="font-size:22px">Belum ada perusahaan dengan lowongan aktif di ${escapeHtml(state.searchRegion || NATIONAL_LOCATION)}</h2>
              <p class="sec">Filter Anda tetap terjaga. Reset filter untuk menampilkan kembali seluruh lowongan terverifikasi di Indonesia.</p>
              <button type="button" class="btn btn-md btn-primary" data-clear-filters>Reset Semua Filter</button>
            </div>
          </div>
        ` : `
        <div class="company-group-stack">
          ${groups.map(g => `
            <article class="company-group-card">
              <div class="company-group-head">
                <div class="row" style="gap:14px">
                  <div class="co-avatar co-avatar-md">${g.co.initials}</div>
                  <div>
                    <div class="row-wrap" style="gap:8px">
                      <h2 style="font-size:18px">${g.co.name}</h2>
                      <span class="status-text status-text-success">${icon('shield-check', 'icon-xs')}<span>Terverifikasi NIB</span></span>
                      ${g.co.disabilityFriendly ? `<span class="status-text status-text-info">${icon('accessibility', 'icon-xs')}<span>Ramah Disabilitas</span></span>` : ''}
                      ${g.co.externalPortal ? `<span class="status-text status-text-info">${icon('external-link', 'icon-xs')}<span>Portal Eksternal</span></span>` : `<span class="status-text status-text-brand">${icon('check-circle', 'icon-xs')}<span>Aktif Merekrut</span></span>`}
                    </div>
                    <div class="sec" style="font-size:13px;margin-top:3px">${g.co.sector} · ${g.co.size} · ${g.co.location}</div>
                  </div>
                </div>
                <a href="#07b" class="inline-link" data-open-company="${g.co.id}"><span>Lihat profil perusahaan</span>${icon('arrow-right', 'icon-sm')}</a>
              </div>
              <div>
                ${g.jobs.map(j => {
                  const saved = state.savedJobIds.includes(j.id);
                  return `
                    <div class="nested-job-row">
                      <div>
                        <a href="#05a" data-open-job="${j.id}" style="font-weight:700;font-size:15px;color:var(--text-primary)">${j.title}</a>
                        <div class="sec" style="font-size:13px;margin-top:2px">${j.location} · ${j.type} · <span class="tabular">${j.salary}</span></div>
                      </div>
                      <div class="row">
                        ${j.channel === 'external' ? (() => { const pm = getExternalPlatformMeta(j); return `<span class="status-text ${pm.statusClass}">${icon('external-link', 'icon-xs')}<span>${pm.label}</span></span>`; })() : `<span class="status-text status-text-match">Cocok ${j.matchScore}%</span>`}
                        <button type="button" class="icon-btn icon-btn-sm ${saved ? 'is-saved' : ''}" data-toggle-save="${j.id}" aria-label="Simpan ${j.title}">${icon(saved ? 'bookmark-filled' : 'bookmark')}</button>
                        ${j.channel === 'external'
                          ? `<button type="button" class="btn btn-sm btn-secondary btn-row-w" data-trigger-redirect="${j.id}"><span>Lamar</span>${icon('external-link', 'icon-xs')}</button>`
                          : `<button type="button" class="btn btn-sm btn-primary btn-row-w" data-start-apply="${j.id}">Lamar</button>`}
                      </div>
                    </div>`;
                }).join('')}
              </div>
            </article>`).join('')}
        </div>`}
      </main>`;
  };

  window.SamudraScreens['05a'] = function () {
    const job = getJob(state.selectedJobId);
    const co = getCompany(job.companyId);
    const saved = state.savedJobIds.includes(job.id);
    const backTarget = ['04a', '04b', '07b', '08a', 's00'].includes(state.prevScreen) ? state.prevScreen : '04a';
    return `
      <main id="main-content" class="page-shell page-shell--footer">
        <section class="editorial-top-band">
          <div class="editorial-top-band__inner">
            <div class="row-wrap" style="gap:14px">
              <a href="#${backTarget}" class="btn btn-sm btn-soft" style="background:#fff" data-nav="${backTarget}">${icon('arrow-left', 'icon-sm')}<span>Kembali</span></a>
              <span class="brand-divider" style="height:16px"></span>
              <nav class="breadcrumb" aria-label="Breadcrumb"><a href="#s00" data-nav="s00">Beranda</a><span>/</span><a href="#04a" data-nav="04a">Cari Lowongan</a><span>/</span><strong style="color:var(--text-primary)">${job.title}</strong></nav>
            </div>
            <div class="row" style="gap:16px">
              <div class="co-avatar co-avatar-lg">${co.initials}</div>
              <div>
                <h1 style="font-size:32px;line-height:1.18">${job.title}</h1>
                <div class="row-wrap" style="gap:8px;margin-top:6px">
                  <a href="#07b" data-open-company="${co.id}" style="font-weight:700;font-size:15px">${co.name}</a>
                  <span class="status-text status-text-success">${icon('shield-check', 'icon-xs')}<span>Terverifikasi Disnakertrans</span></span>
                  <span class="status-text status-text-match">${icon('check-circle', 'icon-xs')}<span>Cocok ${job.matchScore}% Profil</span></span>
                  ${job.channel === 'external' ? (() => { const pm = getExternalPlatformMeta(job); return `<span class="status-text ${pm.statusClass}">${icon('external-link', 'icon-xs')}<span>${pm.label}</span></span>`; })() : ''}
                </div>
              </div>
            </div>
            <div class="job-meta-row">
              <span class="job-meta-item">${icon('map-pin', 'icon-sm')}<span>${job.location}</span></span>
              <span class="job-meta-item">${icon('briefcase', 'icon-sm')}<span>${job.type}</span></span>
              <span class="job-meta-item tabular">${icon('banknote', 'icon-sm')}<span>${job.salary}</span></span>
              <span class="job-meta-item">${icon('clock', 'icon-sm')}<span>Tayang ${job.posted}</span></span>
            </div>
          </div>
        </section>

        <section class="editorial-detail-grid">
          <article class="stack-lg">
            <div><h2 style="font-size:19px;margin-bottom:8px">Deskripsi Peran</h2><p class="sec">${job.description}</p></div>
            <div><h2 style="font-size:19px;margin-bottom:8px">Persyaratan &amp; Kualifikasi</h2><ul class="sec" style="margin:0;padding-left:20px;display:flex;flex-direction:column;gap:8px">${job.requirements.map(r => `<li>${r}</li>`).join('')}</ul></div>
            <div><h2 style="font-size:19px;margin-bottom:8px">Keahlian &amp; Sertifikasi</h2><div class="tag-cloud">${job.skills.map(sk => `<span class="status-text status-text-brand">${sk}</span>`).join('')}</div></div>
            <div class="notice notice-info">${icon('info')}<span><strong>Tindak Lanjut di Luar Website SAMUDRA:</strong> Undangan wawancara dilakukan langsung oleh ${co.name} melalui ${co.hrEmail}.</span></div>
          </article>
          <aside class="sticky-rail">
            <h2 style="font-size:18px">Kirim Lamaran Anda</h2>
            ${job.status === 'applied' ? `
              <div class="notice notice-success">${icon('check-circle')}<span><strong>Anda sudah melamar lowongan ini (11 Des 2026).</strong> ID Referensi <span class="mono">SMD-2026-08421</span>. Pengiriman ganda dicegah otomatis.</span></div>
              <button type="button" class="btn btn-lg btn-soft btn-full" disabled>${icon('check-circle')}<span>Sudah Dilamar</span></button>
              <a href="#08a" class="btn btn-md btn-secondary btn-full" data-nav="08a" data-open-saved-tab="receipts">Lihat Arsip Tanda Terima</a>
            ` : (job.channel === 'external'
              ? (() => { const pm = getExternalPlatformMeta(job); return `<button type="button" class="btn btn-lg btn-primary btn-full" data-trigger-redirect="${job.id}"><span>${pm.cta}</span>${icon('external-link')}</button>`; })()
              : `<button type="button" class="btn btn-lg btn-primary btn-full" data-start-apply="${job.id}"><span>Lamar dengan Profil SAMUDRA</span>${icon('arrow-right')}</button>`)}
            <button type="button" class="btn btn-md btn-secondary btn-full" data-toggle-save="${job.id}">${icon(saved ? 'bookmark-filled' : 'bookmark')}<span>${saved ? 'Lowongan Tersimpan' : 'Simpan Lowongan'}</span></button>
            <div>
              <div class="kv-row"><span class="kv-row__label">Jalur Lamaran</span><span class="kv-row__val">${job.channel === 'external' ? `Redirect ${getExternalPlatformMeta(job).name}` : 'Internal SAMUDRA'}</span></div>
              <div class="kv-row"><span class="kv-row__label">Dokumen Berkas</span><span class="kv-row__val">${job.noCvRequired ? 'Profil SAMUDRA (Tanpa Wajib CV)' : 'Profil SAMUDRA atau CV PDF'}</span></div>
              <div class="kv-row"><span class="kv-row__label">Kontak Resmi HR</span><span class="kv-row__val">${co.hrEmail}</span></div>
            </div>
            <button type="button" class="btn btn-sm btn-ghost btn-full" data-trigger-report="${job.id}" style="color:var(--status-danger)">${icon('flag')}<span>Laporkan Lowongan Bermasalah</span></button>
          </aside>
        </section>
        ${renderFooter(false)}
      </main>`;
  };

  window.SamudraScreens['05b'] = function () {
    return `
      <main id="main-content" class="page-shell">
        <div class="container-mid" style="padding-top:32px">
          <h1 style="font-size:28px;margin-bottom:4px">Overlay Redirect Eksternal &amp; Lapor Lowongan</h1>
          <p class="sec">Kedua dialog ini juga aktif langsung saat tombol diklik dari 04A, 04B, dan 05A.</p>
        </div>
        <section class="dual-modal-stage">
          ${renderRedirectModal(getJob('job-6'), true)}
          ${renderReportModal(getJob(state.selectedJobId), true)}
        </section>
      </main>`;
  };
  window.SamudraRenderLocationOptions = renderLocationOptions;
})();
