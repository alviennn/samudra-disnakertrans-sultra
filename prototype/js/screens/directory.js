/* Screens 07A (Direktori Perusahaan) & 07B (Profil Perusahaan) */
(function () {
  const { COMPANIES, JOBS } = window.SamudraData;
  const { state, getCompany, getExternalPlatformMeta } = window.SamudraStore;
  const icon = window.SamudraIcon;

  window.SamudraScreens = window.SamudraScreens || {};

  window.SamudraScreens['07a'] = function () {
    const sectors = ['Semua Sektor', 'Pertambangan & Energi', 'Logistik Maritim', 'Konstruksi', 'Kesehatan', 'Perdagangan & UMKM', 'Ramah Disabilitas'];
    const q = state.dirQuery.trim().toLowerCase();
    const list = COMPANIES.filter(c => {
      if (q && !`${c.name} ${c.sector} ${c.location}`.toLowerCase().includes(q)) return false;
      if (state.dirSector === 'Ramah Disabilitas') return c.disabilityFriendly;
      if (state.dirSector !== 'Semua Sektor') return c.sector === state.dirSector;
      return true;
    });

    return `
      <main id="main-content" class="page-shell">
        <section class="directory-stage">
          <div class="directory-head">
            <div>
              <h1>Perusahaan terverifikasi di <em>Indonesia</em></h1>
              <p class="sec">Seluruh perusahaan telah melewati verifikasi NIB OSS &amp; NPWP oleh Admin Disnakertrans.</p>
            </div>
            <div class="input-wrap" style="width:380px;max-width:100%">
              <span class="input-prefix-icon">${icon('search')}</span>
              <input class="input has-prefix" id="dir-search" style="border-radius:9999px;background:var(--bg-subtle)" value="${state.dirQuery}" placeholder="Cari nama perusahaan, sektor, atau kota/provinsi..." />
            </div>
          </div>

          <div class="between" style="flex-wrap:wrap">
            <span class="muted" style="font-size:13px">Menampilkan <strong>${list.length}</strong> perusahaan terverifikasi NIB</span>
            <div class="row" style="gap:10px">
              <label for="dir-sector-select" class="muted" style="font-size:13px;font-weight:600">Filter Sektor:</label>
              <select class="select filter-select" id="dir-sector-select" data-dir-sector-select>
                ${sectors.map(s => `<option value="${s}" ${state.dirSector === s ? 'selected' : ''}>${s}</option>`).join('')}
              </select>
            </div>
          </div>

          <div class="company-grid-3">
            ${list.map(co => {
              const cnt = JOBS.filter(j => j.companyId === co.id && j.status === 'open').length;
              return `
                <article class="company-dir-card">
                  <div class="stack-sm">
                    <div class="between"><div class="co-avatar co-avatar-sm">${co.initials}</div><span class="status-text status-text-success">${icon('shield-check', 'icon-xs')}<span>Terverifikasi NIB</span></span></div>
                    <div><h2 style="font-size:17px">${co.name}</h2><div class="muted" style="font-size:12px">${co.sector} · ${co.size}</div></div>
                    <p class="sec" style="font-size:13px">${co.summary}</p>
                    <div class="job-meta-item" style="font-size:13px">${icon('map-pin', 'icon-sm')}<span>${co.location}</span></div>
                  </div>
                  <div class="company-dir-foot">
                    <span style="color:var(--brand-primary)">${cnt} lowongan aktif</span>
                    <a href="#07b" class="inline-link" style="color:var(--text-primary)" data-open-company="${co.id}"><span>Lihat Profil</span>${icon('arrow-right', 'icon-sm')}</a>
                  </div>
                </article>`;
            }).join('')}
          </div>
        </section>
      </main>`;
  };

  window.SamudraScreens['07b'] = function () {
    const co = getCompany(state.selectedCompanyId);
    const coJobs = JOBS.filter(j => j.companyId === co.id);
    const coverImg = state.companyCovers[co.id] || co.coverImage || 'assets/company-cover-sen.jpg';
    return `
      <main id="main-content" class="page-shell">
        <section class="company-cover-hero ${coverImg ? 'has-cover' : ''}">
          ${coverImg ? `<img class="company-cover-hero__img" src="${coverImg}" alt="Foto sampul resmi ${co.name}" width="1440" height="320" />` : ''}
          <div class="company-cover-hero__fg">
            <div class="between" style="flex-wrap:wrap">
              <a href="#07a" class="cover-meta" data-nav="07a">${icon('arrow-left', 'icon-sm')}<span>Direktori Perusahaan / ${co.name}</span></a>per
            </div>

            <div class="between" style="align-items:flex-end;flex-wrap:wrap">
              <div class="row" style="gap:18px">
                <div class="co-avatar co-avatar-lg hero-co-avatar">${co.initials}</div>
                <div class="stack-sm" style="gap:6px">
                  <div class="row-wrap" style="gap:12px">
                    <h1 class="hero-co-title">${co.name}</h1>
                    <span class="status-text status-text-success">${icon('shield-check', 'icon-xs')}<span>Terverifikasi Disnakertrans</span></span>
                  </div>
                  <div class="hero-co-meta">${co.sector} · ${co.size} · ${co.location}</div>
                </div>
              </div>
              <span class="cover-meta hero-co-count">${coJobs.length} Lowongan Aktif</span>
            </div>
          </div>
        </section>

        <section class="editorial-detail-grid">
          <div class="stack-lg">
            <div class="stack-sm">
              <h2 style="font-size:18px">Tentang Perusahaan</h2>
              <p class="sec" style="font-size:14px;line-height:1.65">${co.about}</p>
            </div>
            <div class="stack-sm" style="padding-top:18px;border-top:1px solid var(--border-subtle)">
              <h2 style="font-size:18px">Lowongan Aktif Saat Ini (${coJobs.length})</h2>
              ${coJobs.map(j => `
                <div class="co-job-card">
                  <div>
                    <div style="font-weight:700;font-size:15px">${j.title}</div>
                    <div class="sec" style="font-size:13px;margin-top:2px">${j.location} · ${j.type} · <span class="tabular">${j.salary}</span></div>
                  </div>
                  <div class="row">
                    ${j.channel === 'external'
                      ? (() => { const pm = getExternalPlatformMeta(j); return `<span class="status-text ${pm.statusClass}">${icon('external-link', 'icon-xs')}<span>${pm.label}</span></span>`; })()
                      : (j.noCvRequired ? `<span class="status-text status-text-match">Cocok ${j.matchScore}%</span>` : `<span class="status-text status-text-info">Internal SAMUDRA</span>`)}
                    <button type="button" class="btn btn-sm btn-primary btn-row-w" data-open-job="${j.id}">Lihat Detail</button>
                  </div>
                </div>`).join('')}
            </div>
          </div>

          <aside class="surface-card-flat" style="background:var(--bg-subtle)">
            <h2 style="font-size:17px">Status Verifikasi Legalitas</h2>
            <div>
              <div class="kv-row"><span class="kv-row__label">Legalitas Usaha</span><span class="kv-row__val">NIB OSS &amp; NPWP Terverifikasi Disnakertrans</span></div>
              <div class="kv-row"><span class="kv-row__label">Tanggal Verifikasi</span><span class="kv-row__val">${co.verifiedDate} (Status Aktif)</span></div>
              <div class="kv-row"><span class="kv-row__label">Wilayah Operasional</span><span class="kv-row__val">${co.location}</span></div>
              <div class="kv-row"><span class="kv-row__label">Kontak Resmi Rekrutmen</span><span class="kv-row__val">${co.hrEmail} · ${co.hrPhone}</span></div>
            </div>
            <button type="button" class="inline-link" style="background:none;border:none;padding:4px 0;color:var(--status-danger)" data-trigger-report="${coJobs[0] ? coJobs[0].id : 'job-1'}">${icon('alert-triangle', 'icon-sm')}<span>Laporkan jika ada pungutan biaya rekrutmen</span></button>
          </aside>
        </section>
      </main>`;
  };
})();
