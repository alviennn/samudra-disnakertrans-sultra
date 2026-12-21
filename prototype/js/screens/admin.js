/* Screens AD-01A s.d. AD-05 (S-12A s.d. S-14B): Role Admin Disnakertrans
   Reuses exact tokens, shell, drawers, and no-badge / no-chip rules from Pencari Kerja & Perusahaan */
(function () {
  const { SULTRA_REGIONS, ADMIN_SEED } = window.SamudraData;
  const { state, escapeHtml } = window.SamudraStore;
  const icon = window.SamudraIcon;

  window.SamudraScreens = window.SamudraScreens || {};

  function verStatusMeta(st) {
    if (st === 'verified') return { cls: 'status-text-success', label: 'Terverifikasi', ico: 'check-circle' };
    if (st === 'revision') return { cls: 'status-text-info', label: 'Perlu Perbaikan', ico: 'info' };
    if (st === 'rejected') return { cls: 'status-text-danger', label: 'Ditolak', ico: 'x' };
    return { cls: 'status-text-warning', label: 'Menunggu', ico: 'clock' };
  }

  function seekerQualityMeta(q) {
    if (q === 'duplicate') return { cls: 'status-text-danger', label: 'Indikasi Duplikat', ico: 'alert-triangle' };
    if (q === 'incomplete') return { cls: 'status-text-warning', label: 'Profil Belum Lengkap', ico: 'clock' };
    return { cls: 'status-text-success', label: 'Bersih', ico: 'check-circle' };
  }

  function renderAdminShell(activeId, contentHtml) {
    const ad = state.admin;
    const pendingVer = ad.verifications.filter(v => v.status === 'pending').length;
    const openRep = ad.reports.filter(r => r.status === 'open').length;
    const dupCount = ad.seekers.filter(s => s.quality === 'duplicate').length;

    const navItems = [
      { id: 'ad01b', label: 'Dashboard & Antrean', ico: 'layout-dashboard', count: '' },
      { id: 'ad02', label: 'Verifikasi Perusahaan', ico: 'shield-check', count: pendingVer ? String(pendingVer) : '' },
      { id: 'ad03a', label: 'Moderasi & Laporan', ico: 'flag', count: openRep ? String(openRep) : '' },
      { id: 'ad03b', label: 'Data Pencari Kerja', ico: 'users', count: dupCount ? String(dupCount) : '' },
      { id: 'ad04', label: 'Impor AK-1 & Sumber', ico: 'upload', count: '' },
      { id: 'ad05', label: 'Laporan Skill Gap', ico: 'bar-chart', count: '' }
    ];

    return `
      <div class="emp-shell">
        <aside class="emp-sidebar" aria-label="Navigasi admin Disnakertrans">
          <div>
            <div class="emp-sidebar__org">
              <div class="co-avatar co-avatar-sm" style="background:var(--bg-masthead);color:#fff">HN</div>
              <div style="min-width:0">
                <div class="emp-sidebar__org-name">${escapeHtml(ad.officer.name)}</div>
                <span class="status-text status-text-brand">${icon('shield-check', 'icon-xs')}<span>${escapeHtml(ad.officer.role)}</span></span>
              </div>
            </div>
            <nav class="emp-sidebar__nav">
              ${navItems.map(it => `
                <a href="#${it.id}" class="emp-nav-item ${activeId === it.id ? 'is-active' : ''}" data-nav="${it.id}">
                  <span class="emp-nav-item__left">${icon(it.ico, 'icon-sm')}<span>${it.label}</span></span>
                  ${it.count ? `<span class="emp-nav-count">${it.count}</span>` : ''}
                </a>`).join('')}
            </nav>
          </div>
          <div class="emp-sidebar__foot">
            <a href="#04a" class="btn btn-sm btn-secondary btn-full" data-nav="04a">Portal Pencari Kerja</a>
            <a href="#p03" class="btn btn-sm btn-secondary btn-full" data-nav="p03">Portal Perusahaan</a>
            <button type="button" class="btn btn-sm btn-ghost btn-full" data-admin-logout>${icon('log-out', 'icon-sm')}<span>Keluar Sesi Admin</span></button>
          </div>
        </aside>
        <main id="main-content" class="emp-main">
          ${contentHtml}
        </main>
      </div>`;
  }

  /* AD-01A (S-12A): Login Admin Disnakertrans */
  window.SamudraScreens.ad01a = function () {
    const ad = state.admin;
    return `
      <main id="main-content" class="page-shell">
        <section class="auth-stage">
          <div class="auth-header">
            <span class="status-text status-text-brand" style="margin-bottom:6px">${icon('shield-check', 'icon-sm')}<span>AKSES INTERNAL DISNAKERTRANS SULAWESI TENGGARA</span></span>
            <h1>Masuk <em>Admin Disnakertrans</em></h1>
            <p class="sec">Gunakan akun kedinasan terverifikasi RBAC. Seluruh tindakan verifikasi, moderasi, dan ekspor data tercatat otomatis di Audit Log.</p>
          </div>
          <form class="auth-card" data-form="ad01a">
            <div class="field">
              <label class="field-label" for="ad-email">Email Kedinasan (.go.id)</label>
              <input class="input" id="ad-email" type="email" value="${escapeHtml(ad.officer.email)}" required />
            </div>
            <div class="field">
              <label class="field-label" for="ad-pass">Kata Sandi Petugas</label>
              <div class="input-wrap">
                <input class="input has-suffix" id="ad-pass" type="password" value="DisnakerSultra2026!" required />
                <button type="button" class="input-suffix-btn" data-toggle-pass="ad-pass">Tampilkan</button>
              </div>
            </div>
            <div class="notice notice-subtle">
              ${icon('lock')}
              <span>Akses dibatasi per peran (RBAC) dengan pengaman <strong>Anti Self-Approval</strong> pada verifikasi perusahaan.</span>
            </div>
            <button type="submit" class="btn btn-lg btn-primary btn-full"><span>Masuk ke Dashboard Admin</span>${icon('arrow-right')}</button>
            <div class="auth-card-foot">Bukan petugas Disnakertrans? <a href="#01c" data-nav="01c">Masuk sebagai Pencari Kerja / Perusahaan</a></div>
          </form>
        </section>
      </main>`;
  };

  /* AD-01B (S-12A): Dashboard Operasional & Antrean Tindakan */
  window.SamudraScreens.ad01b = function () {
    const ad = state.admin;
    const pendingVer = ad.verifications.filter(v => v.status === 'pending');
    const openRep = ad.reports.filter(r => r.status === 'open');
    const verifiedCount = 217 + ad.verifications.filter(v => v.status === 'verified').length;
    const ak1Total = ad.ak1Batches.reduce((sum, b) => sum + b.ok, 0);

    const priorityRows = [
      ...openRep.map(r => ({
        kind: 'Laporan Loker',
        kindCls: 'status-text-danger',
        kindIco: 'flag',
        subject: `${r.reason} · ${r.company}`,
        sub: `${r.jobTitle} (${r.count} laporan masuk)`,
        region: r.region,
        priority: r.priority,
        btnLabel: 'Moderasi',
        attr: `data-ad-open-rep="${r.id}"`
      })),
      ...pendingVer.map(v => ({
        kind: 'Verifikasi NIB',
        kindCls: 'status-text-warning',
        kindIco: 'shield-check',
        subject: v.name,
        sub: `NIB ${v.nib} · ${v.docs}`,
        region: v.region,
        priority: v.selfRegistered ? 'Perlu Admin Lain' : 'Normal',
        btnLabel: 'Telaah',
        attr: `data-ad-open-ver="${v.id}"`
      }))
    ];

    return renderAdminShell('ad01b', `
      <div class="emp-head">
        <div>
          <div class="emp-head__kicker">S-12A · DASHBOARD OPERASIONAL DISNAKERTRANS</div>
          <h1>Dashboard Operasional Disnakertrans</h1>
          <p>Ringkasan antrean verifikasi legalitas perusahaan, moderasi laporan lowongan, impor AK-1, dan pelaporan 17 Kab/Kota Sulawesi Tenggara. <strong>Data simulasi contoh.</strong></p>
        </div>
        <a href="#ad05" class="btn btn-md btn-primary" data-nav="ad05">${icon('bar-chart', 'icon-sm')}<span>Buka Laporan Skill Gap</span></a>
      </div>

      <section class="emp-kpi-grid" aria-label="Ringkasan antrean operasional">
        <div class="emp-kpi-cell">
          <span class="emp-kpi-label">Antrean Verifikasi NIB</span>
          <span class="emp-kpi-value tabular">${pendingVer.length}</span>
          <span class="emp-kpi-meta">Menunggu telaah Admin (Simulasi)</span>
        </div>
        <div class="emp-kpi-cell">
          <span class="emp-kpi-label">Laporan Loker Terbuka</span>
          <span class="emp-kpi-value tabular">${openRep.length}</span>
          <span class="emp-kpi-meta">Perlu moderasi segera</span>
        </div>
        <div class="emp-kpi-cell">
          <span class="emp-kpi-label">Perusahaan Terverifikasi</span>
          <span class="emp-kpi-value tabular">${verifiedCount}</span>
          <span class="emp-kpi-meta">Aktif lintas 17 Kab/Kota</span>
        </div>
        <div class="emp-kpi-cell">
          <span class="emp-kpi-label">Impor AK-1 Bulan Ini</span>
          <span class="emp-kpi-value tabular">${ak1Total.toLocaleString('id-ID')}</span>
          <span class="emp-kpi-meta">Rekonsiliasi CSV/Excel valid</span>
        </div>
      </section>

      <section class="stack">
        <div class="between" style="flex-wrap:wrap;gap:12px">
          <h2 style="font-size:18px">Antrean Tindakan Prioritas Hari Ini</h2>
          <div class="row" style="gap:10px">
            <a href="#ad02" class="inline-link" data-nav="ad02"><span>Semua Verifikasi</span>${icon('arrow-right', 'icon-sm')}</a>
            <a href="#ad03a" class="inline-link" data-nav="ad03a"><span>Semua Laporan</span>${icon('arrow-right', 'icon-sm')}</a>
          </div>
        </div>
        <div class="emp-table-wrap">
          <table class="emp-table">
            <thead>
              <tr>
                <th>Jenis Antrean</th>
                <th>Entitas / Subjek</th>
                <th>Wilayah</th>
                <th>Prioritas</th>
                <th style="text-align:right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              ${priorityRows.length ? priorityRows.map(row => `
                <tr>
                  <td><span class="status-text ${row.kindCls}">${icon(row.kindIco, 'icon-xs')}<span>${row.kind}</span></span></td>
                  <td>
                    <span class="emp-row-title">${escapeHtml(row.subject)}</span>
                    <span class="emp-row-sub">${escapeHtml(row.sub)}</span>
                  </td>
                  <td>${escapeHtml(row.region)}</td>
                  <td><span class="status-text ${row.priority === 'Tinggi' ? 'status-text-danger' : 'status-text-neutral'}">${escapeHtml(row.priority)}</span></td>
                  <td>
                    <div class="emp-table-actions">
                      <button type="button" class="btn btn-sm btn-primary" ${row.attr}>${row.btnLabel}</button>
                    </div>
                  </td>
                </tr>`).join('') : `
                <tr><td colspan="5" class="muted" style="text-align:center;padding:24px">Seluruh antrean prioritas hari ini sudah selesai ditindaklanjuti.</td></tr>`}
            </tbody>
          </table>
        </div>
      </section>
    `);
  };

  /* AD-02 (S-12B): Verifikasi Legalitas Perusahaan & Drawer Anti Self-Approval */
  window.SamudraScreens.ad02 = function () {
    const ad = state.admin;
    const q = ad.verQuery.trim().toLowerCase();
    const list = ad.verifications.filter(v => {
      if (ad.verFilter !== 'all' && v.status !== ad.verFilter) return false;
      if (q && !`${v.name} ${v.nib} ${v.region} ${v.sector}`.toLowerCase().includes(q)) return false;
      return true;
    });
    const sel = ad.verifications.find(v => v.id === ad.selectedVerId) || ad.verifications[0];

    return renderAdminShell('ad02', `
      <div class="emp-head">
        <div>
          <div class="emp-head__kicker">S-12B · VERIFIKASI LEGALITAS PERUSAHAAN (AC-09)</div>
          <h1>Antrean Verifikasi Perusahaan</h1>
          <p>Periksa keabsahan NIB (OSS), NPWP perusahaan, dan identitas kontak PIC resmi. Pengaman <strong>Anti Self-Approval</strong> melarang petugas menyetujui pengajuan yang dibuat sendiri.</p>
        </div>
      </div>

      <div class="between" style="flex-wrap:wrap;gap:12px">
        <div class="filter-bar-controls">
          <select class="select filter-select" data-ad-ver-filter aria-label="Filter status verifikasi">
            <option value="all" ${ad.verFilter === 'all' ? 'selected' : ''}>Status: Semua (${ad.verifications.length})</option>
            <option value="pending" ${ad.verFilter === 'pending' ? 'selected' : ''}>Menunggu (${ad.verifications.filter(v => v.status === 'pending').length})</option>
            <option value="revision" ${ad.verFilter === 'revision' ? 'selected' : ''}>Perlu Perbaikan (${ad.verifications.filter(v => v.status === 'revision').length})</option>
            <option value="verified" ${ad.verFilter === 'verified' ? 'selected' : ''}>Terverifikasi (${ad.verifications.filter(v => v.status === 'verified').length})</option>
            <option value="rejected" ${ad.verFilter === 'rejected' ? 'selected' : ''}>Ditolak (${ad.verifications.filter(v => v.status === 'rejected').length})</option>
          </select>
          <div class="input-wrap" style="width:300px;max-width:100%">
            <span class="input-prefix-icon">${icon('search')}</span>
            <input class="input has-prefix" id="ad-ver-search" style="height:38px" value="${escapeHtml(ad.verQuery)}" placeholder="Cari nama perusahaan atau NIB..." />
          </div>
        </div>
        <span class="muted" style="font-size:13px">Menampilkan <strong>${list.length}</strong> perusahaan</span>
      </div>

      <div class="emp-table-wrap">
        <table class="emp-table">
          <thead>
            <tr>
              <th>Perusahaan &amp; Dokumen Legalitas</th>
              <th>Wilayah &amp; Sektor</th>
              <th>Status</th>
              <th style="text-align:right">Aksi</th>
            </tr>
          </thead>
          <tbody>
            ${list.map(v => {
              const st = verStatusMeta(v.status);
              return `
                <tr>
                  <td>
                    <span class="emp-row-title">${escapeHtml(v.name)}</span>
                    <span class="emp-row-sub mono">NIB ${escapeHtml(v.nib)} · ${escapeHtml(v.docs)}</span>
                  </td>
                  <td>
                    <span class="emp-row-title" style="font-weight:500">${escapeHtml(v.region)}</span>
                    <span class="emp-row-sub">${escapeHtml(v.sector)} · Diajukan ${escapeHtml(v.submittedAt)}</span>
                  </td>
                  <td>
                    <span class="status-text ${st.cls}">${icon(st.ico, 'icon-xs')}<span>${st.label}</span></span>
                    ${v.selfRegistered ? `<div class="status-text status-text-danger" style="font-size:11.5px;margin-top:2px">${icon('lock', 'icon-xs')}<span>Anti Self-Approval</span></div>` : ''}
                  </td>
                  <td>
                    <div class="emp-table-actions">
                      <button type="button" class="btn btn-sm btn-primary" data-ad-open-ver="${v.id}">Telaah</button>
                    </div>
                  </td>
                </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>

      ${ad.verDrawerOpen && sel ? `
        <div class="drawer-backdrop" id="ad-drawer-backdrop" role="dialog" aria-modal="true" aria-label="Inspeksi dokumen legalitas perusahaan">
          <div class="drawer-panel">
            <div class="drawer-head">
              <div>
                <span class="status-text status-text-brand">${icon('shield-check', 'icon-xs')}<span>Inspeksi Dokumen Legalitas</span></span>
                <h2 style="font-size:20px;margin-top:4px">${escapeHtml(sel.name)}</h2>
                <div class="sec" style="font-size:13px">${escapeHtml(sel.region)} · ${escapeHtml(sel.sector)}</div>
              </div>
              <button type="button" class="icon-btn icon-btn-sm" data-ad-close-drawer aria-label="Tutup panel inspeksi">${icon('x')}</button>
            </div>
            <form class="drawer-body" id="ad-ver-form" data-form="ad-ver-decision">
              <div class="surface-card stack-sm" style="padding:14px 16px;background:var(--bg-subtle)">
                <div class="between"><span class="sec" style="font-size:12.5px">NIB (OSS RBA)</span><strong class="mono" style="font-size:13px">${escapeHtml(sel.nib)}</strong></div>
                <div class="between"><span class="sec" style="font-size:12.5px">NPWP Perusahaan</span><strong class="mono" style="font-size:13px">${escapeHtml(sel.npwp)}</strong></div>
                <div class="between"><span class="sec" style="font-size:12.5px">PIC Resmi</span><strong style="font-size:12.5px">${escapeHtml(sel.pic)}</strong></div>
                <div class="between"><span class="sec" style="font-size:12.5px">Penginput Pengajuan</span><strong style="font-size:12.5px">${escapeHtml(sel.submittedBy)}</strong></div>
              </div>

              ${sel.selfRegistered ? `
                <div class="notice notice-warning">
                  ${icon('lock')}
                  <span><strong>Blokir Anti Self-Approval Aktif:</strong> Pengajuan ini dibantu input oleh akun Anda (<strong>${escapeHtml(ad.officer.name)}</strong>). Persetujuan wajib dilakukan oleh petugas verifikator lain agar tetap independen.</span>
                </div>` : ''}

              <div class="field">
                <span class="field-label">Keputusan Verifikasi</span>
                <div class="stack-sm">
                  <label class="check-item" style="cursor:${sel.selfRegistered ? 'not-allowed' : 'pointer'};opacity:${sel.selfRegistered ? '0.6' : '1'}">
                    <input type="radio" name="ver-decision" value="verified" ${!sel.selfRegistered && (sel.status === 'pending' || sel.status === 'verified') ? 'checked' : ''} ${sel.selfRegistered ? 'disabled' : ''} />
                    <span>Setujui Verifikasi (Aktifkan Lencana NIB &amp; Pasang Lowongan)</span>
                  </label>
                  <label class="check-item" style="cursor:pointer">
                    <input type="radio" name="ver-decision" value="revision" ${sel.selfRegistered || sel.status === 'revision' ? 'checked' : ''} />
                    <span>Minta Perbaikan Dokumen (Kirim catatan ke PIC)</span>
                  </label>
                  <label class="check-item" style="cursor:pointer">
                    <input type="radio" name="ver-decision" value="rejected" ${sel.status === 'rejected' ? 'checked' : ''} />
                    <span>Tolak Pengajuan (Indikasi Legalitas Tidak Valid)</span>
                  </label>
                </div>
              </div>

              <div class="field">
                <label class="field-label" for="ad-ver-note">Catatan Audit Verifikasi (Wajib Tercatat di Audit Log)</label>
                <textarea class="textarea" id="ad-ver-note" required placeholder="Tuliskan dasar verifikasi NIB/NPWP atau dokumen yang perlu diperbaiki...">${escapeHtml(sel.note || 'Dokumen NIB OSS dan NPWP telah diperiksa sesuai data pendaftaran.')}</textarea>
              </div>
            </form>
            <div class="drawer-foot">
              <button type="button" class="btn btn-md btn-secondary" data-ad-close-drawer>Batal</button>
              <button type="submit" form="ad-ver-form" class="btn btn-md btn-primary">Simpan Keputusan</button>
            </div>
          </div>
        </div>` : ''}
    `);
  };

  /* AD-03A (S-13): Moderasi Lowongan & Laporan */
  window.SamudraScreens.ad03a = function () {
    const ad = state.admin;
    const list = ad.reports.filter(r => ad.repFilter === 'all' || r.status === ad.repFilter);
    const sel = ad.reports.find(r => r.id === ad.selectedRepId) || ad.reports[0];

    return renderAdminShell('ad03a', `
      <div class="emp-head">
        <div>
          <div class="emp-head__kicker">S-13 · MODERASI LAPORAN LOWONGAN (AC-15)</div>
          <h1>Moderasi Lowongan &amp; Laporan</h1>
          <p>Tindak lanjuti laporan indikasi pungutan biaya, lowongan fiktif, atau tautan mencurigakan. Identitas pelapor selalu dirahasiakan dari perusahaan.</p>
        </div>
        <select class="select filter-select" data-ad-rep-filter aria-label="Filter status laporan">
          <option value="all" ${ad.repFilter === 'all' ? 'selected' : ''}>Semua Laporan (${ad.reports.length})</option>
          <option value="open" ${ad.repFilter === 'open' ? 'selected' : ''}>Terbuka (${ad.reports.filter(r => r.status === 'open').length})</option>
          <option value="resolved" ${ad.repFilter === 'resolved' ? 'selected' : ''}>Selesai (${ad.reports.filter(r => r.status === 'resolved').length})</option>
        </select>
      </div>

      <div class="emp-table-wrap">
        <table class="emp-table">
          <thead>
            <tr>
              <th>Lowongan &amp; Perusahaan</th>
              <th>Kategori Aduan</th>
              <th>Jumlah Laporan</th>
              <th>Status</th>
              <th style="text-align:right">Aksi</th>
            </tr>
          </thead>
          <tbody>
            ${list.map(r => `
              <tr>
                <td>
                  <span class="emp-row-title">${escapeHtml(r.jobTitle)}</span>
                  <span class="emp-row-sub">${escapeHtml(r.company)} · ${escapeHtml(r.region)}</span>
                </td>
                <td>${escapeHtml(r.reason)}</td>
                <td class="tabular"><strong>${r.count}</strong> laporan</td>
                <td>
                  <span class="status-text ${r.status === 'open' ? 'status-text-danger' : 'status-text-success'}">${icon(r.status === 'open' ? 'alert-triangle' : 'check-circle', 'icon-xs')}<span>${r.status === 'open' ? 'Terbuka' : 'Selesai'}</span></span>
                </td>
                <td>
                  <div class="emp-table-actions">
                    <button type="button" class="btn btn-sm ${r.status === 'open' ? 'btn-primary' : 'btn-soft'}" data-ad-open-rep="${r.id}">${r.status === 'open' ? 'Tindak Lanjuti' : 'Lihat Log'}</button>
                  </div>
                </td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>

      ${ad.repDrawerOpen && sel ? `
        <div class="drawer-backdrop" id="ad-drawer-backdrop" role="dialog" aria-modal="true" aria-label="Tindak lanjut laporan lowongan">
          <div class="drawer-panel">
            <div class="drawer-head">
              <div>
                <span class="status-text status-text-danger">${icon('flag', 'icon-xs')}<span>${sel.count} Pelapor · Prioritas ${escapeHtml(sel.priority)}</span></span>
                <h2 style="font-size:20px;margin-top:4px">${escapeHtml(sel.jobTitle)}</h2>
                <div class="sec" style="font-size:13px">${escapeHtml(sel.company)} · ${escapeHtml(sel.region)}</div>
              </div>
              <button type="button" class="icon-btn icon-btn-sm" data-ad-close-drawer aria-label="Tutup panel moderasi">${icon('x')}</button>
            </div>
            <form class="drawer-body" id="ad-rep-form" data-form="ad-rep-decision">
              <div class="surface-card stack-sm" style="padding:14px 16px;background:var(--bg-subtle)">
                <strong style="font-size:13px">Kronologi Pelapor (Anonim)</strong>
                <p class="sec" style="font-size:13.5px;line-height:1.55">"${escapeHtml(sel.chronology)}"</p>
              </div>
              <div class="field">
                <span class="field-label">Tindakan Moderasi</span>
                <div class="stack-sm">
                  <label class="check-item" style="cursor:pointer">
                    <input type="radio" name="rep-action" value="takedown" checked />
                    <span>Nonaktifkan Lowongan Segera &amp; Kirim Peringatan ke PIC</span>
                  </label>
                  <label class="check-item" style="cursor:pointer">
                    <input type="radio" name="rep-action" value="dismiss" />
                    <span>Tutup Laporan (Tidak Terbukti Melanggar)</span>
                  </label>
                </div>
              </div>
              <div class="field">
                <label class="field-label" for="ad-rep-reason">Alasan Penindakan (Wajib Tercatat di Audit Log)</label>
                <textarea class="textarea" id="ad-rep-reason" required>${escapeHtml(sel.resolution || 'Melanggar ketentuan layanan 100% gratis tanpa pungutan biaya. Lowongan dinonaktifkan segera dan peringatan dikirim ke PIC perusahaan.')}</textarea>
              </div>
            </form>
            <div class="drawer-foot">
              <button type="button" class="btn btn-md btn-secondary" data-ad-close-drawer>Batal</button>
              <button type="submit" form="ad-rep-form" class="btn btn-md btn-danger">Simpan &amp; Tutup Kasus</button>
            </div>
          </div>
        </div>` : ''}
    `);
  };

  /* AD-03B (S-13): Data Pencari Kerja & Audit Kualitas Data (UU PDP) */
  window.SamudraScreens.ad03b = function () {
    const ad = state.admin;
    const q = ad.seekerQuery.trim().toLowerCase();
    const list = ad.seekers.filter(s => {
      if (ad.seekerFilter !== 'all' && s.quality !== ad.seekerFilter) return false;
      if (q && !`${s.name} ${s.nikMasked} ${s.region} ${s.edu}`.toLowerCase().includes(q)) return false;
      return true;
    });
    const dupCount = ad.seekers.filter(s => s.quality === 'duplicate').length;

    return renderAdminShell('ad03b', `
      <div class="emp-head">
        <div>
          <div class="emp-head__kicker">S-13 · AUDIT KUALITAS DATA PENCARI KERJA (AC-16)</div>
          <h1>Data Pencari Kerja &amp; Audit Kualitas Data</h1>
          <p>Seluruh NIK tampil dalam format ter-masking sesuai UU PDP dan foto KTP tidak disimpan di server. Gunakan audit ini untuk membersihkan indikasi duplikat hash/email.</p>
        </div>
        <span class="status-text status-text-success">${icon('lock', 'icon-sm')}<span>NIK Ter-masking Sesuai UU PDP</span></span>
      </div>

      <section class="emp-kpi-grid emp-kpi-grid--3">
        <div class="emp-kpi-cell">
          <span class="emp-kpi-label">Total Akun Terverifikasi KTP</span>
          <span class="emp-kpi-value tabular">12.480</span>
          <span class="emp-kpi-meta">Data simulasi contoh (17 Kab/Kota)</span>
        </div>
        <div class="emp-kpi-cell">
          <span class="emp-kpi-label">Indikasi Duplikat Hash / Email</span>
          <span class="emp-kpi-value tabular">${dupCount} kasus</span>
          <span class="emp-kpi-meta">Memerlukan rekonsiliasi Admin</span>
        </div>
        <div class="emp-kpi-cell">
          <span class="emp-kpi-label">Profil Belum Lengkap Pasca-KTP</span>
          <span class="emp-kpi-value tabular">412 akun</span>
          <span class="emp-kpi-meta">Disarankan pengingat melengkapi CV</span>
        </div>
      </section>

      <div class="between" style="flex-wrap:wrap;gap:12px">
        <div class="filter-bar-controls">
          <select class="select filter-select" data-ad-seeker-filter aria-label="Filter kualitas data">
            <option value="all" ${ad.seekerFilter === 'all' ? 'selected' : ''}>Kualitas: Semua</option>
            <option value="clean" ${ad.seekerFilter === 'clean' ? 'selected' : ''}>Bersih</option>
            <option value="duplicate" ${ad.seekerFilter === 'duplicate' ? 'selected' : ''}>Indikasi Duplikat</option>
            <option value="incomplete" ${ad.seekerFilter === 'incomplete' ? 'selected' : ''}>Profil Belum Lengkap</option>
          </select>
          <div class="input-wrap" style="width:300px;max-width:100%">
            <span class="input-prefix-icon">${icon('search')}</span>
            <input class="input has-prefix" id="ad-seeker-search" style="height:38px" value="${escapeHtml(ad.seekerQuery)}" placeholder="Cari nama, wilayah, atau NIK masked..." />
          </div>
        </div>
        <span class="muted" style="font-size:13px">Menampilkan <strong>${list.length}</strong> sampel akun</span>
      </div>

      <div class="emp-table-wrap">
        <table class="emp-table">
          <thead>
            <tr>
              <th>Nama &amp; NIK Masked</th>
              <th>Domisili (17 Kab/Kota)</th>
              <th>Pendidikan &amp; Profil</th>
              <th>Sumber Data</th>
              <th>Kualitas Data</th>
              <th style="text-align:right">Aksi</th>
            </tr>
          </thead>
          <tbody>
            ${list.map(s => {
              const qm = seekerQualityMeta(s.quality);
              return `
                <tr>
                  <td>
                    <span class="emp-row-title">${escapeHtml(s.name)}</span>
                    <span class="emp-row-sub mono">${escapeHtml(s.nikMasked)}</span>
                  </td>
                  <td>${escapeHtml(s.region)}</td>
                  <td>${escapeHtml(s.edu)}</td>
                  <td>${escapeHtml(s.source)}</td>
                  <td><span class="status-text ${qm.cls}">${icon(qm.ico, 'icon-xs')}<span>${qm.label}</span></span></td>
                  <td>
                    <div class="emp-table-actions">
                      ${s.quality === 'duplicate'
                        ? `<button type="button" class="btn btn-sm btn-primary" data-ad-resolve-dup="${s.id}">Gabungkan &amp; Bersihkan</button>`
                        : `<span class="muted" style="font-size:12.5px">Terpantau</span>`}
                    </div>
                  </td>
                </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>
    `);
  };

  /* AD-04 (S-14A): Impor Data AK-1 CSV/Excel Asinkron & Monitoring Sumber */
  window.SamudraScreens.ad04 = function () {
    const ad = state.admin;
    return renderAdminShell('ad04', `
      <div class="emp-head">
        <div>
          <div class="emp-head__kicker">S-14A · IMPOR AK-1 ASINKRON &amp; MONITORING SUMBER (AC-17)</div>
          <h1>Impor Data AK-1 / Eksternal &amp; Monitoring Sumber</h1>
          <p>Pemrosesan CSV/Excel berjalan asinkron melalui queue worker Redis dengan validasi NIK 16 digit dan kode wilayah 74.01-74.72.</p>
        </div>
        <button type="button" class="btn btn-md btn-secondary" data-toast="Mengunduh Template_Impor_AK1_Sultra_2026.xlsx...">${icon('download', 'icon-sm')}<span>Unduh Template AK-1 (.xlsx)</span></button>
      </div>

      <div class="emp-split-2">
        <section class="admin-dropzone">
          <div class="dropzone-icon">${icon('upload', 'icon-lg')}</div>
          <strong style="font-size:15px">Unggah file CSV / Excel AK-1 ke antrean asinkron (maks. 10 MB)</strong>
          <p class="sec" style="font-size:13px;max-width:460px">Kolom wajib: <span class="mono">NIK_16, Nama, Kode_Kab_Kota (74.01-74.72), Pendidikan, Status_AK1</span></p>
          <div class="row-wrap" style="justify-content:center;gap:10px;margin-top:4px">
            <label class="btn btn-md btn-primary" style="cursor:pointer">
              ${icon('upload', 'icon-sm')}<span>Pilih Berkas Impor</span>
              <input type="file" accept=".csv,.xlsx,.xls" data-ad-upload-ak1 hidden />
            </label>
            <button type="button" class="btn btn-md btn-secondary" data-ad-sim-import>Simulasi Impor Batch Kab. Muna</button>
          </div>
        </section>

        <section class="surface-card stack-sm" style="padding:18px 20px">
          <div class="between">
            <h2 style="font-size:16px">Status Sumber Data &amp; Antrean Impor</h2>
            <span class="status-text status-text-success">${icon('check-circle', 'icon-xs')}<span>Worker Queue Sehat</span></span>
          </div>
          ${ad.ak1Batches.map(b => `
            <div class="nested-job-row" style="padding:10px 0">
              <div>
                <strong style="font-size:13.5px">${escapeHtml(b.title)}</strong>
                <div class="sec mono" style="font-size:12px;margin-top:2px">${escapeHtml(b.file)} · ${b.ok}/${b.total} valid · ${escapeHtml(b.date)}</div>
              </div>
              <span class="status-text ${b.status === 'success' ? 'status-text-success' : 'status-text-warning'}">${icon(b.status === 'success' ? 'check-circle' : 'alert-triangle', 'icon-xs')}<span>${b.status === 'success' ? 'Berhasil 100%' : 'Selesai Sebagian'}</span></span>
            </div>`).join('')}
        </section>
      </div>

      <section class="stack">
        <div class="between" style="flex-wrap:wrap;gap:12px">
          <div>
            <h2 style="font-size:17px">Rincian Baris Gagal Validasi (Batch_AK1_Kolaka_Des2026.csv)</h2>
            <p class="sec" style="font-size:13px">Baris gagal tidak membatalkan 342 baris lain yang sudah berhasil diimpor.</p>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" data-toast="Mengunduh log kesalahan validasi (CSV)...">${icon('download', 'icon-sm')}<span>Unduh Log CSV (${ad.ak1Errors.length} Baris)</span></button>
        </div>
        <div class="emp-table-wrap">
          <table class="emp-table">
            <thead>
              <tr>
                <th>Baris</th>
                <th>NIK / ID Sumber</th>
                <th>Kesalahan Validasi</th>
                <th>Tindakan Saran</th>
              </tr>
            </thead>
            <tbody>
              ${ad.ak1Errors.map(er => `
                <tr>
                  <td class="mono"><strong>${escapeHtml(er.row)}</strong></td>
                  <td class="mono">${escapeHtml(er.nik)}</td>
                  <td><span class="status-text status-text-danger">${icon('alert-triangle', 'icon-xs')}<span>${escapeHtml(er.error)}</span></span></td>
                  <td class="sec">${escapeHtml(er.action)}</td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </section>
    `);
  };

  /* AD-05 (S-14B): Statistik & Laporan Skill Gap (3 Sumber Terpisah + Chart & Tabel) */
  window.SamudraScreens.ad05 = function () {
    const ad = state.admin;
    const regionFactor = ad.statRegion === '17 Kab/Kota Sultra (Semua)' ? 1 : 0.24;
    const sectorFactor = ad.statSector === 'Semua Sektor Industri' ? 1 : 0.35;
    const scale = regionFactor * sectorFactor;
    const n = (base) => Math.max(1, Math.round(base * scale));

    const internalSent = n(1842);
    const internalCont = n(614);
    const internalRej = n(928);
    const internalWait = Math.max(0, internalSent - internalCont - internalRej);
    const extClicks = n(2410);
    const preGapSnaps = n(1620);
    const extReported = n(786);
    const extCont = n(248);
    const extRej = Math.max(0, extReported - extCont);
    const totalGapCases = internalRej + extRej;

    const gapBars = [
      { label: 'Kompetensi / Skill Teknis Belum Sesuai', pct: 34.0 },
      { label: 'Sertifikasi / Lisensi Wajib Belum Dimiliki (AK3, SIO, BNSP)', pct: 26.5 },
      { label: 'Pengalaman Kerja Lapangan Belum Mencukupi', pct: 18.2 },
      { label: 'Jenjang Pendidikan / Jurusan Belum Sesuai', pct: 10.4 },
      { label: 'Ekspektasi Gaji atau Jadwal Shift', pct: 6.3 },
      { label: 'Kesiapan Lokasi Penempatan', pct: 4.6 }
    ].map(item => ({ ...item, count: Math.max(1, Math.round(totalGapCases * (item.pct / 100))) }));

    return renderAdminShell('ad05', `
      <div class="emp-head">
        <div>
          <div class="emp-head__kicker">S-14B · STATISTIK &amp; LAPORAN SKILL GAP DISNAKERTRANS (AC-18)</div>
          <h1>Statistik Ketenagakerjaan &amp; Telaah Skill Gap</h1>
          <p>Periode: <strong>${escapeHtml(ad.statPeriod)}</strong> · Wilayah: <strong>${escapeHtml(ad.statRegion)}</strong> · <strong>Data simulasi contoh.</strong> Tiga sumber pelaporan dipisah tegas agar klik eksternal tidak diklaim sebagai lamaran final.</p>
        </div>
        <div class="row-wrap" style="gap:10px">
          <button type="button" class="btn btn-md btn-secondary" data-toast="Mengekspor data mentah Skill Gap (${escapeHtml(ad.statPeriod)}) ke Excel (.xlsx)...">${icon('download', 'icon-sm')}<span>Ekspor Excel</span></button>
          <button type="button" class="btn btn-md btn-primary" data-toast="Menyiapkan Laporan Resmi Disnakertrans (${escapeHtml(ad.statPeriod)}) format PDF...">${icon('file-text', 'icon-sm')}<span>Ekspor Laporan PDF</span></button>
        </div>
      </div>

      <div class="filter-bar-controls">
        <select class="select filter-select" data-ad-stat-period aria-label="Filter periode laporan">
          ${['Triwulan IV 2026', 'Triwulan III 2026', 'Tahun 2026 (Penuh)'].map(p => `<option value="${p}" ${ad.statPeriod === p ? 'selected' : ''}>${p}</option>`).join('')}
        </select>
        <select class="select filter-select" data-ad-stat-region aria-label="Filter wilayah Sultra">
          <option value="17 Kab/Kota Sultra (Semua)" ${ad.statRegion === '17 Kab/Kota Sultra (Semua)' ? 'selected' : ''}>17 Kab/Kota Sultra (Semua)</option>
          ${SULTRA_REGIONS.slice(1).map(r => `<option value="${escapeHtml(r)}" ${ad.statRegion === r ? 'selected' : ''}>${escapeHtml(r)}</option>`).join('')}
        </select>
        <select class="select filter-select" data-ad-stat-sector aria-label="Filter sektor industri">
          ${['Semua Sektor Industri', 'Pertambangan & Energi', 'Logistik Maritim', 'Konstruksi', 'Kesehatan', 'Perdagangan & UMKM'].map(s => `<option value="${s}" ${ad.statSector === s ? 'selected' : ''}>${s}</option>`).join('')}
        </select>
      </div>

      <section class="admin-source-grid" aria-label="Tiga sumber data terpisah">
        <article class="admin-source-card">
          <span class="admin-source-card__tag">Sumber 1 · Internal SAMUDRA</span>
          <span class="admin-source-card__val tabular">${internalSent.toLocaleString('id-ID')}</span>
          <span class="admin-source-card__sub">Lamaran internal terkirim</span>
          <span class="admin-source-card__meta">Dilanjutkan: <strong>${internalCont.toLocaleString('id-ID')}</strong> · Tidak Dilanjutkan: <strong>${internalRej.toLocaleString('id-ID')}</strong> · Belum Triase: ${internalWait.toLocaleString('id-ID')}</span>
        </article>
        <article class="admin-source-card">
          <span class="admin-source-card__tag">Sumber 2 · Klik &amp; Pre-Redirect Gap</span>
          <span class="admin-source-card__val tabular">${extClicks.toLocaleString('id-ID')}</span>
          <span class="admin-source-card__sub">Klik redirect eksternal tercatat</span>
          <span class="admin-source-card__meta"><strong>Bukan lamaran final</strong> · ${preGapSnaps.toLocaleString('id-ID')} snapshot gap profil otomatis (SUP-02)</span>
        </article>
        <article class="admin-source-card">
          <span class="admin-source-card__tag">Sumber 3 · Rekap Eksternal HR</span>
          <span class="admin-source-card__val tabular">${extReported.toLocaleString('id-ID')}</span>
          <span class="admin-source-card__sub">Pelamar dilaporkan perusahaan</span>
          <span class="admin-source-card__meta">Dilanjutkan: <strong>${extCont.toLocaleString('id-ID')}</strong> · Tidak Dilanjutkan: <strong>${extRej.toLocaleString('id-ID')}</strong> (dari 19 lowongan eksternal)</span>
        </article>
      </section>

      <div class="emp-split-2">
        <section class="surface-card stack">
          <div>
            <h2 style="font-size:17px">Top Alasan Tidak Dilanjutkan (Unified Gap Taxonomy)</h2>
            <p class="sec" style="font-size:13px;margin-top:4px">Gabungan triase internal (${internalRej.toLocaleString('id-ID')}) + rekap eksternal HR (${extRej.toLocaleString('id-ID')}) = <strong>${totalGapCases.toLocaleString('id-ID')} kasus</strong> (Simulasi).</p>
          </div>
          <div class="gap-bar-list">
            ${gapBars.map(b => `
              <div class="gap-bar-item">
                <div class="gap-bar-head">
                  <span>${escapeHtml(b.label)}</span>
                  <strong class="tabular">${b.count.toLocaleString('id-ID')} kasus (${b.pct.toFixed(1).replace('.', ',')}%)</strong>
                </div>
                <div class="gap-bar-track" aria-hidden="true">
                  <div class="gap-bar-fill" style="width:${Math.min(100, b.pct * 2.5)}%"></div>
                </div>
              </div>`).join('')}
          </div>
        </section>

        <section class="stack">
          <h2 style="font-size:17px">Top Skill &amp; Sertifikasi Paling Kurang (Rekomendasi Pelatihan BLK)</h2>
          <div class="emp-table-wrap">
            <table class="emp-table">
              <thead>
                <tr>
                  <th>Kompetensi / Sertifikasi</th>
                  <th>Sektor Dominan</th>
                  <th style="text-align:right">Kasus</th>
                  <th style="text-align:right">Porsi</th>
                </tr>
              </thead>
              <tbody>
                ${ADMIN_SEED.topMissingSkills.map(sk => `
                  <tr>
                    <td><strong>${escapeHtml(sk.skill)}</strong></td>
                    <td class="sec">${escapeHtml(sk.sector)}</td>
                    <td class="tabular" style="text-align:right"><strong>${n(sk.cases).toLocaleString('id-ID')}</strong></td>
                    <td class="tabular" style="text-align:right">${escapeHtml(sk.share)}</td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    `);
  };
})();
