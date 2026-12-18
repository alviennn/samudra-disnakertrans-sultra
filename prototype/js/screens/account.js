/* Screens 08A (Tersimpan & Arsip) & 08B (Pengaturan UU PDP) */
(function () {
  const { state, getCompany, getJob, getExternalPlatformMeta } = window.SamudraStore;
  const icon = window.SamudraIcon;

  window.SamudraScreens = window.SamudraScreens || {};

  window.SamudraScreens['08a'] = function () {
    const savedJobs = state.savedJobIds.map(id => getJob(id));
    return `
      <main id="main-content" class="page-shell">
        <section class="directory-stage">
          <div class="between" style="flex-wrap:wrap">
            <h1 style="font-size:32px">Lowongan Tersimpan &amp; Tanda Terima</h1>
            <div class="view-toggle" role="tablist">
              <button type="button" class="view-toggle__btn ${state.savedTab === 'saved' ? 'is-active' : ''}" data-saved-tab="saved">Tersimpan (${savedJobs.length + state.closedSaved.length})</button>
              <button type="button" class="view-toggle__btn ${state.savedTab === 'receipts' ? 'is-active' : ''}" data-saved-tab="receipts">Arsip Tanda Terima (${state.receipts.length})</button>
            </div>
          </div>

          ${state.savedTab === 'saved' ? `
            <div class="stack-sm">
              ${savedJobs.map(j => {
                const co = getCompany(j.companyId);
                return `
                  <article class="saved-row-card">
                    <div>
                      <div class="row-wrap" style="gap:8px;margin-bottom:4px">
                        <strong style="font-size:16px">${j.title}</strong>
                        ${j.channel === 'external' ? (() => { const pm = getExternalPlatformMeta(j); return `<span class="status-text ${pm.statusClass}">${icon('external-link', 'icon-xs')}<span>${pm.label}</span></span>`; })() : `<span class="status-text status-text-match">Cocok ${j.matchScore}%</span>`}
                      </div>
                      <div class="sec" style="font-size:13px">${co.name} · ${j.location} · <span class="tabular">${j.salary}</span></div>
                    </div>
                    <div class="row">
                      <button type="button" class="icon-btn icon-btn-md" data-toggle-save="${j.id}" aria-label="Hapus dari tersimpan">${icon('trash')}</button>
                      ${j.channel === 'external'
                        ? `<button type="button" class="btn btn-md btn-secondary btn-saved-w" data-trigger-redirect="${j.id}">${getExternalPlatformMeta(j).cta}</button>`
                        : `<button type="button" class="btn btn-md btn-primary btn-saved-w" data-start-apply="${j.id}">Lamar Sekarang</button>`}
                    </div>
                  </article>`;
              }).join('')}
              ${state.closedSaved.map(c => `
                <article class="saved-row-card">
                  <div>
                    <div class="row-wrap" style="gap:8px;margin-bottom:4px"><strong style="font-size:16px">${c.title}</strong><span class="status-text status-text-neutral">Lowongan Ditutup</span></div>
                    <div class="sec" style="font-size:13px">${c.company} · ${c.location} · ${c.savedAt}</div>
                  </div>
                  <div class="row">
                    <button type="button" class="icon-btn icon-btn-md" data-remove-closed="${c.id}" aria-label="Hapus item ditutup">${icon('trash')}</button>
                    <a href="#04a" class="btn btn-md btn-secondary btn-saved-w" data-nav="04a">Cari Serupa</a>
                  </div>
                </article>`).join('')}
            </div>` : ''}

          <div class="stack-sm" style="padding-top:16px;border-top:1px solid var(--border-subtle)">
            <div class="between" style="flex-wrap:wrap">
              <h2 style="font-size:20px">Arsip Tanda Terima Lamaran Terkirim</h2>
              <span class="status-text status-text-info">${icon('info', 'icon-xs')}<span>Tindak Lanjut di Luar Website</span></span>
            </div>
            <div class="notice notice-info">${icon('info')}<span>Catatan: Arsip ini hanya menyimpan bukti kirim (ID Referensi) dan kontak HR perusahaan. SAMUDRA tidak menampilkan status atau progres tahapan seleksi.</span></div>
            ${state.receipts.map(r => `
              <article class="receipt-row-card">
                <div><div style="font-weight:700;font-size:15px">${r.jobTitle} · ${r.companyName}</div><div class="sec" style="font-size:13px">Kontak HR: ${r.hrEmail} · ${r.hrPhone}</div></div>
                <div style="text-align:right;flex-shrink:0"><div class="mono" style="font-weight:700;font-size:14px;color:var(--brand-primary)">${r.refId}</div><div class="muted" style="font-size:12px">Terkirim ${r.sentAt} · ${r.sourceLabel}</div></div>
              </article>`).join('')}
          </div>
        </section>
      </main>`;
  };

  window.SamudraScreens['08b'] = function () {
    const u = state.user;
    return `
      <main id="main-content" class="page-shell">
        <section class="directory-stage">
          <div><h1 style="font-size:32px;margin-bottom:4px">Pengaturan Akun &amp; Privasi UU PDP</h1><p class="sec">Kelola kredensial login, tinjau status verifikasi NIK terenkripsi, dan atur hak data pribadi Anda sesuai UU PDP No. 27/2022.</p></div>
          <div class="settings-grid">
            <div class="stack">
              <div class="surface-card-flat">
                <h2 style="font-size:18px">Keamanan Akun &amp; Login</h2>
                <div class="setting-item-row"><div><div style="font-weight:600">Email Terdaftar</div><div class="sec" style="font-size:13px">${u.email} · Terverifikasi OTP Resend</div></div><button type="button" class="btn btn-sm btn-secondary btn-acct-w" data-toast="Tautan verifikasi ubah email telah dikirim.">Ubah Email</button></div>
                <div class="setting-item-row"><div><div style="font-weight:600">Kata Sandi Akun</div><div class="sec" style="font-size:13px">Terakhir diperbarui 10 Des 2026</div></div><button type="button" class="btn btn-sm btn-secondary btn-acct-w" data-nav="01d">Ubah Kata Sandi</button></div>
                <div class="setting-item-row"><div><div style="font-weight:600">Sesi Perangkat Aktif</div><div class="sec" style="font-size:13px">2 perangkat aktif (Desktop Chrome Kendari, Android)</div></div><button type="button" class="btn btn-sm btn-secondary btn-acct-w" data-toast="Seluruh sesi perangkat lain berhasil dicabut.">Keluar Semua</button></div>
                <div class="setting-item-row"><div><div style="font-weight:600">Keluar dari Akun Ini</div><div class="sec" style="font-size:13px">Akhiri sesi aktif dan kembali ke halaman Beranda publik.</div></div><button type="button" class="btn btn-sm btn-danger-outline btn-acct-w" data-logout>Keluar Akun</button></div>
              </div>
              <div class="surface-card-flat">
                <h2 style="font-size:18px">Hak Subjek Data Pribadi (UU PDP)</h2>
                <p class="sec" style="font-size:14px">Anda berhak mengunduh salinan data profil terstruktur atau mengajukan penghapusan akun beserta CV PDF privat secara permanen.</p>
                <div class="row-wrap">
                  <button type="button" class="btn btn-md btn-secondary btn-pdp-w" data-toast="Salinan data pribadi (JSON/PDF) sedang disiapkan.">Unduh Salinan Data Pribadi</button>
                  <button type="button" class="btn btn-md btn-danger-outline btn-pdp-w" data-toast="Permintaan penghapusan akun memerlukan konfirmasi OTP Email.">Ajukan Penghapusan Akun</button>
                </div>
              </div>
            </div>
            <aside class="surface-card-flat" style="background:var(--bg-subtle)">
              <h2 style="font-size:17px">Jaminan Keamanan Data SAMUDRA</h2>
              <div>
                <div class="kv-row"><span class="kv-row__label">Status NIK KTP</span><span class="kv-row__val mono">${u.nikMasked} (Terenkripsi AES-256)</span></div>
                <div class="kv-row"><span class="kv-row__label">Status Berkas Foto KTP</span><span class="kv-row__val" style="color:var(--status-success)">Sudah Dihapus Permanen Pasca-OCR</span></div>
                <div class="kv-row"><span class="kv-row__label">Akses CV PDF Privat</span><span class="kv-row__val">Signed URL Terbatas ke Perusahaan Dilamar</span></div>
              </div>
            </aside>
          </div>
        </section>
      </main>`;
  };
})();
