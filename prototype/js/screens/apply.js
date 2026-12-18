/* Screens 06A (Pilih Berkas) & 06B (Konfirmasi Akhir Tanpa ACT-JS07) */
(function () {
  const { state, getCompany, getJob } = window.SamudraStore;
  const { renderFooter } = window.SamudraChrome;
  const icon = window.SamudraIcon;

  window.SamudraScreens = window.SamudraScreens || {};

  window.SamudraScreens['06a'] = function () {
    const job = getJob(state.selectedJobId);
    const co = getCompany(job.companyId);
    const cv = state.user.cvFiles[0];
    return `
      <main id="main-content" class="page-shell page-shell--footer">
        <section class="job-context-strip">
          <div class="job-context-strip__inner">
            <div class="row" style="gap:12px">
              <a href="#05a" class="btn btn-sm btn-soft" style="background:#fff" data-open-job="${job.id}">${icon('arrow-left', 'icon-sm')}<span>Kembali</span></a>
              <span class="brand-divider" style="height:16px"></span>
              <div style="font-size:14px"><span class="muted">Melamar posisi:</span> <strong>${job.title}</strong> <span class="sec">· ${co.name} · ${job.location}</span></div>
            </div>
            <span class="status-text status-text-match">${icon('check-circle', 'icon-xs')}<span>Cocok ${job.matchScore}%</span></span>
          </div>
        </section>

        <section class="apply-stage">
          <div class="stack-sm">
            <h1 style="font-size:26px">Pilih Dokumen untuk Lamaran Ini</h1>
            <button type="button" class="option-card ${state.applySource === 'profil' ? 'is-selected' : ''}" data-apply-source="profil">
              <span class="radio-dot"></span>
              <div>
                <div class="row-wrap" style="gap:8px;margin-bottom:4px"><strong>Gunakan Profil SAMUDRA (Direkomendasikan)</strong><span class="status-text status-text-success">Terverifikasi NIK</span></div>
                <p class="sec" style="font-size:13px">Mengirim ringkasan profil terverifikasi KTP (${state.user.education}, ${state.user.skills.slice(0, 3).join(', ')}) tanpa perlu melampirkan file PDF.</p>
              </div>
            </button>
            <button type="button" class="option-card ${state.applySource === 'cv' ? 'is-selected' : ''}" data-apply-source="cv">
              <span class="radio-dot"></span>
              <div>
                <div class="row-wrap" style="gap:8px;margin-bottom:4px"><strong>Lampirkan ${cv ? cv.name : 'CV PDF Privat'}</strong><span class="status-text status-text-neutral">${cv ? cv.size : 'Belum ada file'}</span></div>
                <p class="sec" style="font-size:13px">${cv ? `Diunggah ${cv.date} · Storage privat, hanya diakses ${co.name} selama rekrutmen.` : 'Unggah CV PDF di Profil jika ingin melampirkan PDF.'}</p>
              </div>
            </button>
          </div>

          ${state.applyNetError ? `
            <div class="notice notice-warning">
              ${icon('alert-triangle')}
              <span><strong>Koneksi sempat terputus saat mengirim lamaran.</strong> Pilihan berkas Anda tidak hilang. Klik <strong>Coba Kirim Lagi</strong> dengan aman memakai kunci idempotensi tanpa risiko lamaran ganda.</span>
            </div>
          ` : ''}

          <div class="notice notice-info">${icon('info')}<span>Setelah lamaran terkirim, tindak lanjut wawancara dilakukan langsung oleh HR <strong>${co.name}</strong> di luar website SAMUDRA.</span></div>
          <div class="form-actions">
            <a href="#05a" class="btn btn-md btn-secondary" data-open-job="${job.id}">Batal</a>
            <button type="button" class="btn btn-lg btn-primary" data-submit-apply><span>${state.applyNetError ? 'Coba Kirim Lagi' : 'Kirim Lamaran Sekarang'}</span>${icon('arrow-right')}</button>
          </div>
        </section>
        ${renderFooter(false)}
      </main>`;
  };

  window.SamudraScreens['06b'] = function () {
    const r = state.lastReceipt;
    return `
      <main id="main-content" class="page-shell page-shell--footer">
        <section class="apply-stage">
          <div class="confirm-hero-card">
            <div class="ok-emblem">${icon('check-circle', 'icon-xl')}</div>
            <h1 style="font-size:30px">Lamaran Berhasil Dikirim</h1>
            <p class="sec" style="max-width:520px">Berkas lamaran Anda (${r.sourceLabel}) untuk posisi <strong>${r.jobTitle}</strong> telah diterima oleh <strong>${r.companyName}</strong> pada ${r.sentAt}.</p>
            <div class="reference-text">
              <span class="muted">ID Referensi:</span>
              <strong class="mono" style="color:var(--brand-primary)">${r.refId}</strong>
              <button type="button" class="btn btn-sm btn-ghost" data-copy-ref style="height:28px;padding:0 8px">${icon('copy', 'icon-sm')}<span>Salin</span></button>
            </div>
            <div class="notice notice-info" style="text-align:left;width:100%">
              ${icon('info')}
              <span><strong>Tindak Lanjut Seleksi di Luar Website SAMUDRA:</strong> Tim HR <strong>${r.companyName}</strong> akan menghubungi kandidat terpilih secara langsung melalui kontak resmi <strong>${r.hrEmail}</strong> · <strong>${r.hrPhone}</strong>. Tidak ada menu pemantauan progres seleksi di dalam website.</span>
            </div>
            <div class="row-wrap" style="justify-content:center;margin-top:6px">
              <a href="#04a" class="btn btn-lg btn-primary" data-nav="04a">Kembali Cari Lowongan</a>
              <a href="#08a" class="btn btn-lg btn-secondary" data-nav="08a" data-open-saved-tab="receipts">Lihat Arsip Tanda Terima</a>
            </div>
          </div>
        </section>
        ${renderFooter(false)}
      </main>`;
  };
})();
