/* SAMUDRA Prototype Orchestrator & Clean Delegated Event Bus (~145 lines) */
(function () {
  const { NATIONAL_LOCATION, SCREENS, CV_CATALOG, JOBS, GAP_TAXONOMY } = window.SamudraData;
  const { state, AUTH_ONLY_SCREENS, getCompany, getJob, showToast, scrollToSection, navigate, requireLoginForApply, resumePendingApply, logout } = window.SamudraStore;
  const { renderNavbar, renderModalHost, renderProtoDock } = window.SamudraChrome;

  function snapshotCvDrafts() {
    const ui = state.cvUi;
    const g = (id) => document.getElementById(id);
    if (g('exp-role')) {
      ui.expDraft = {
        role: g('exp-role').value, co: g('exp-co')?.value || '', loc: g('exp-loc')?.value || '',
        type: g('exp-type')?.value || 'Penuh Waktu', sm: g('exp-start-m')?.value || 'Jan',
        sy: g('exp-start-y')?.value || '2024', em: g('exp-end-m')?.value || 'Des',
        ey: g('exp-end-y')?.value || '2026', desc: g('exp-desc')?.value || ''
      };
    }
    if (g('edu-inst')) {
      ui.eduDraft = {
        inst: g('edu-inst').value, major: g('edu-major')?.value || ui.eduDraft.major || '',
        sy: g('edu-start-y')?.value || '2020', ey: g('edu-end-y')?.value || '2024',
        score: g('edu-score')?.value ?? ui.eduDraft.score ?? ''
      };
    }
    if (g('cert-name')) {
      ui.certDraft = {
        ...ui.certDraft,
        name: g('cert-name').value,
        issuer: g('cert-issuer')?.value || '',
        year: g('cert-year')?.value || '',
        desc: g('cert-desc')?.value || ''
      };
    }
  }

  // A render replaces the entire screen, even for a single filter or radio change.
  let renderedScreen, renderedModal;
  function render() {
    const app = document.getElementById('app');
    if (!app) return;
    const screenFn = window.SamudraScreens[state.screen] || window.SamudraScreens.s00;
    app.innerHTML = renderNavbar() + screenFn() + renderModalHost() + renderProtoDock();
    if (renderedScreen !== state.screen) {
      app.querySelector('main')?.classList.add('is-entering');
    }
    if (state.activeModal && renderedModal !== state.activeModal) {
      app.querySelector('#modal-backdrop')?.classList.add('is-entering');
    }
    renderedScreen = state.screen;
    renderedModal = state.activeModal;
  }
  window.SamudraRender = render;

  const appEl = document.getElementById('app');

  /* Single delegated click listener */
  appEl.addEventListener('click', e => {
    if (e.target.id === 'modal-backdrop') { state.activeModal = null; render(); return; }
    if (e.target.id === 'emp-drawer-backdrop') { state.employer.drawerOpen = false; render(); return; }
    if (e.target.id === 'ad-drawer-backdrop') { state.admin.verDrawerOpen = false; state.admin.repDrawerOpen = false; render(); return; }
    const locMenu = document.getElementById('loc-menu');
    const locBox = document.getElementById('loc-combobox');
    if (locMenu && locBox) {
      const pick = e.target.closest('[data-pick-loc]');
      if (pick) {
        state.searchQuery = (document.getElementById('jobs-q')?.value ?? state.searchQuery);
        state.searchRegion = pick.dataset.pickLoc;
        render();
        return;
      }
      if (e.target.closest('#loc-toggle-btn')) {
        const nextOpen = locMenu.hidden;
        if (nextOpen && typeof window.SamudraRenderLocationOptions === 'function') {
          locMenu.innerHTML = window.SamudraRenderLocationOptions('');
        }
        locMenu.hidden = !nextOpen;
        locBox.classList.toggle('is-open', nextOpen);
        const inp = document.getElementById('jobs-region');
        if (inp) inp.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
        return;
      }
      if (e.target.id === 'jobs-region') {
        if (typeof window.SamudraRenderLocationOptions === 'function') {
          locMenu.innerHTML = window.SamudraRenderLocationOptions(e.target.value);
        }
        locMenu.hidden = false;
        locBox.classList.add('is-open');
        e.target.setAttribute('aria-expanded', 'true');
        return;
      }
      if (!e.target.closest('#loc-combobox')) {
        locMenu.hidden = true;
        locBox.classList.remove('is-open');
        const inp = document.getElementById('jobs-region');
        if (inp) inp.setAttribute('aria-expanded', 'false');
      }
    }
    const el = e.target.closest('[data-nav],[data-logout],[data-scroll-jobfair],[data-open-event],[data-rsvp-event],[data-open-job],[data-start-apply],[data-open-company],[data-select-job],[data-toggle-save],[data-remove-closed],[data-trigger-redirect],[data-trigger-report],[data-close-modal],[data-confirm-redirect],[data-report-reason],[data-confirm-report],[data-auth-role],[data-toggle-pass],[data-toast],[data-prof-tab],[data-toggle-more-bio],[data-toggle-opt-docs],[data-remove-photo],[data-toggle-exp-form],[data-edit-exp],[data-add-exp],[data-del-exp],[data-toggle-edu-form],[data-edit-edu],[data-toggle-edu-score],[data-add-edu],[data-del-edu],[data-toggle-cert-form],[data-edit-cert],[data-remove-cert-img],[data-add-cert],[data-del-cert],[data-add-lang],[data-del-lang],[data-print-cv],[data-del-skill],[data-add-skill],[data-del-cv],[data-sim-upload-cv],[data-clear-filters],[data-apply-source],[data-submit-apply],[data-copy-ref],[data-saved-tab],[data-proto-step],[data-proto-toggle],[data-rescan-ocr],[data-toggle-net-err],[data-emp-open-drawer],[data-emp-close-drawer],[data-emp-toggle-job],[data-emp-filter-triage],[data-emp-open-recap],[data-emp-reset-cover],[data-admin-logout],[data-ad-open-ver],[data-ad-open-rep],[data-ad-close-drawer],[data-ad-resolve-dup],[data-ad-sim-import]');
    if (!el) return;
    if (el.tagName === 'A') e.preventDefault();

    const d = el.dataset;
    if (d.clearFilters !== undefined) {
      state.activeFilters = []; state.sourceFilter = 'Semua Sumber'; state.searchQuery = ''; state.searchRegion = NATIONAL_LOCATION;
      if (!d.nav) { render(); return; }
    }
    if (d.nav) {
      if (d.setRole) state.authRole = d.setRole;
      if (d.openSavedTab) state.savedTab = d.openSavedTab;
      return navigate(d.nav);
    }
    if (d.logout !== undefined) return logout();
    if (d.scrollJobfair !== undefined) {
      if (state.screen === 's00') return scrollToSection('event-jobfair');
      return navigate('s00', { scrollTo: 'event-jobfair' });
    }
    if (d.openEvent) { state.modalEventId = d.openEvent; state.activeModal = 'jobfair'; return render(); }
    if (d.rsvpEvent) {
      if (!state.rsvpEventIds.includes(d.rsvpEvent)) state.rsvpEventIds.push(d.rsvpEvent);
      state.activeModal = null;
      showToast('Kehadiran Event Job Fair tercatat! Siapkan Profil CV SAMUDRA saat hadir.');
      return render();
    }
    if (d.openJob) return navigate('05a', { jobId: d.openJob });
    if (d.startApply) {
      if (requireLoginForApply('internal', d.startApply)) return;
      return navigate('06a', { jobId: d.startApply });
    }
    if (d.openCompany) return navigate('07b', { companyId: d.openCompany });
    if (d.selectJob) {
      if (el.classList.contains('is-selected')) return;
      state.selectedJobId = d.selectJob;
      render();
      appEl.querySelector('.detail-pane')?.classList.add('is-entering');
      return;
    }
    if (d.toggleSave) {
      const i = state.savedJobIds.indexOf(d.toggleSave);
      if (i >= 0) { state.savedJobIds.splice(i, 1); showToast('Lowongan dihapus dari daftar tersimpan.'); }
      else { state.savedJobIds.unshift(d.toggleSave); showToast('Lowongan disimpan ke daftar Tersimpan.'); }
      return render();
    }
    if (d.removeClosed) { state.closedSaved = state.closedSaved.filter(c => c.id !== d.removeClosed); showToast('Lowongan ditutup dihapus.'); return render(); }
    if (d.triggerRedirect) {
      if (requireLoginForApply('external', d.triggerRedirect)) return;
      state.modalJobId = d.triggerRedirect;
      state.activeModal = 'redirect';
      return render();
    }
    if (d.triggerReport) { state.modalJobId = d.triggerReport; state.activeModal = 'report'; return render(); }
    if (d.closeModal !== undefined) { state.activeModal = null; return render(); }
    if (d.confirmRedirect) { state.activeModal = null; showToast('Klik Redirect Eksternal & Pre-Redirect Gap tercatat. Membuka situs resmi perusahaan...'); return render(); }
    if (d.reportReason) { state.reportReason = d.reportReason; return render(); }
    if (d.confirmReport) { state.activeModal = null; showToast('Laporan berhasil dikirim ke antrean moderasi Admin Disnakertrans Sultra.'); return render(); }
    if (d.authRole) { state.authRole = d.authRole; return render(); }
    if (d.togglePass) {
      const inp = document.getElementById(d.togglePass);
      if (inp) { const pw = inp.type === 'password'; inp.type = pw ? 'text' : 'password'; el.textContent = pw ? 'Sembunyikan' : 'Tampilkan'; }
      return;
    }
    if (d.toast) return showToast(d.toast);
    if (d.profTab) { state.profileTab = d.profTab; return render(); }
    if (d.toggleMoreBio !== undefined) { state.cvUi.showMoreBio = !state.cvUi.showMoreBio; return render(); }
    if (d.toggleOptDocs !== undefined) { state.cvUi.showOptionalDocs = !state.cvUi.showOptionalDocs; return render(); }
    if (d.removePhoto !== undefined) { state.user.photoUrl = ''; showToast('Pas foto profil dihapus.'); return render(); }
    if (d.toggleExpForm !== undefined) {
      state.cvUi.showExpForm = !state.cvUi.showExpForm;
      if (!state.cvUi.showExpForm) {
        state.cvUi.editExpId = null;
        state.cvUi.expDraft = { role: '', co: '', loc: '', type: 'Penuh Waktu', sm: 'Jan', sy: '2024', em: 'Des', ey: '2026', desc: '' };
      }
      return render();
    }
    if (d.editExp) {
      const ex = state.user.experiences.find(x => x.id === d.editExp);
      if (ex) {
        state.cvUi.editExpId = ex.id;
        state.cvUi.showExpForm = true;
        state.cvUi.expCurrent = ex.period.includes('Sekarang');
        state.cvUi.expDraft = { role: ex.role, co: ex.company, loc: ex.location, type: ex.type, sm: 'Jan', sy: '2022', em: 'Des', ey: '2025', desc: ex.desc };
        return render();
      }
    }
    if (d.addExp !== undefined) {
      const role = (document.getElementById('exp-role')?.value || '').trim();
      const company = (document.getElementById('exp-co')?.value || '').trim();
      if (!role || !company) return showToast('Lengkapi Jabatan dan Perusahaan/Proyek terlebih dahulu.');
      const sm = document.getElementById('exp-start-m')?.value || 'Jan';
      const sy = document.getElementById('exp-start-y')?.value || '2024';
      const em = document.getElementById('exp-end-m')?.value || 'Des';
      const ey = document.getElementById('exp-end-y')?.value || '2026';
      const period = state.cvUi.expCurrent ? `${sm} ${sy} - Sekarang` : `${sm} ${sy} - ${em} ${ey}`;
      const entry = {
        id: state.cvUi.editExpId || ('exp-' + Date.now()), role, company,
        location: (document.getElementById('exp-loc')?.value || 'Sulawesi Tenggara').trim(),
        type: document.getElementById('exp-type')?.value || 'Penuh Waktu',
        period,
        desc: (document.getElementById('exp-desc')?.value || 'Menjalankan tugas operasional dan keselamatan kerja sesuai standar.').trim()
      };
      if (state.cvUi.editExpId) {
        const idx = state.user.experiences.findIndex(x => x.id === state.cvUi.editExpId);
        if (idx >= 0) state.user.experiences[idx] = entry;
      } else {
        state.user.experiences.unshift(entry);
      }
      state.user.freshGraduate = false;
      state.cvUi.showExpForm = false;
      state.cvUi.editExpId = null;
      state.cvUi.expCurrent = false;
      state.cvUi.expDraft = { role: '', co: '', loc: '', type: 'Penuh Waktu', sm: 'Jan', sy: '2024', em: 'Des', ey: '2026', desc: '' };
      showToast('Pengalaman kerja disimpan ke CV SAMUDRA.');
      return render();
    }
    if (d.delExp) { state.user.experiences = state.user.experiences.filter(x => x.id !== d.delExp); return render(); }
    if (d.toggleEduForm !== undefined) {
      snapshotCvDrafts();
      state.cvUi.showEduForm = !state.cvUi.showEduForm;
      if (!state.cvUi.showEduForm) {
        state.cvUi.editEduId = null;
        state.cvUi.eduDraft = { inst: '', major: '', sy: '2020', ey: '2024', score: '' };
      }
      return render();
    }
    if (d.editEdu) {
      const ed = state.user.educations.find(x => x.id === d.editEdu);
      if (ed) {
        state.cvUi.editEduId = ed.id;
        state.cvUi.showEduForm = true;
        state.cvUi.eduLevelId = ed.levelId || 'SMK';
        state.cvUi.eduCurrent = ed.period.includes('Sekarang');
        state.cvUi.showEduScore = Boolean(ed.score);
        state.cvUi.eduDraft = { inst: ed.institution, major: ed.major || '', sy: ed.startYear || '2017', ey: ed.endYear || '2020', score: ed.score || '' };
        return render();
      }
    }
    if (d.toggleEduScore !== undefined) { snapshotCvDrafts(); state.cvUi.showEduScore = !state.cvUi.showEduScore; return render(); }
    if (d.addEdu !== undefined) {
      const cfg = CV_CATALOG.eduLevels.find(l => l.id === state.cvUi.eduLevelId) || CV_CATALOG.eduLevels[5];
      const institution = (document.getElementById('edu-inst')?.value || '').trim();
      if (!institution) return showToast(`Isi ${cfg.instLabel} terlebih dahulu.`);
      const sy = document.getElementById('edu-start-y')?.value || '2020';
      const ey = document.getElementById('edu-end-y')?.value || '2024';
      const period = state.cvUi.eduCurrent ? `${sy} - Sekarang` : `${sy} - ${ey}`;
      const entry = {
        id: state.cvUi.editEduId || ('edu-' + Date.now()),
        levelId: cfg.id,
        level: cfg.label,
        institution,
        major: cfg.needMajor ? (document.getElementById('edu-major')?.value || '').trim() : '',
        startYear: sy, endYear: ey,
        period,
        score: (document.getElementById('edu-score')?.value || '').trim()
      };
      if (state.cvUi.editEduId) {
        const idx = state.user.educations.findIndex(x => x.id === state.cvUi.editEduId);
        if (idx >= 0) state.user.educations[idx] = entry;
      } else {
        state.user.educations.unshift(entry);
      }
      state.cvUi.showEduForm = false;
      state.cvUi.editEduId = null;
      state.cvUi.eduCurrent = false;
      state.cvUi.eduDraft = { inst: '', major: '', sy: '2020', ey: '2024', score: '' };
      showToast('Riwayat pendidikan disimpan ke CV SAMUDRA.');
      return render();
    }
    if (d.delEdu) { state.user.educations = state.user.educations.filter(x => x.id !== d.delEdu); return render(); }
    if (d.toggleCertForm !== undefined) {
      snapshotCvDrafts();
      state.cvUi.showCertForm = !state.cvUi.showCertForm;
      if (!state.cvUi.showCertForm) {
        state.cvUi.editCertId = null;
        state.cvUi.certLifetime = false;
        state.cvUi.certDraft = { name: '', issuer: '', year: '', desc: '', imageUrl: '', imageName: '' };
      }
      return render();
    }
    if (d.editCert) {
      const ct = state.user.certifications.find(c => c.id === d.editCert);
      if (ct) {
        state.cvUi.editCertId = ct.id;
        state.cvUi.showCertForm = true;
        state.cvUi.certLifetime = ct.year.includes('Seumur Hidup');
        state.cvUi.certDraft = { name: ct.name, issuer: ct.issuer || '', year: ct.year || '', desc: ct.desc || '', imageUrl: ct.imageUrl || '', imageName: ct.imageName || '' };
        return render();
      }
    }
    if (d.removeCertImg !== undefined) {
      snapshotCvDrafts();
      state.cvUi.certDraft.imageUrl = '';
      state.cvUi.certDraft.imageName = '';
      return render();
    }
    if (d.addCert !== undefined) {
      const name = (document.getElementById('cert-name')?.value || '').trim();
      if (!name) return showToast('Isi nama Sertifikasi / Lisensi terlebih dahulu.');
      const entry = {
        id: state.cvUi.editCertId || ('cert-' + Date.now()),
        name,
        issuer: (document.getElementById('cert-issuer')?.value || 'Lembaga Penerbit').trim(),
        year: state.cvUi.certLifetime ? 'Berlaku Seumur Hidup' : ((document.getElementById('cert-year')?.value || 'Aktif').trim()),
        desc: (document.getElementById('cert-desc')?.value || '').trim(),
        imageUrl: state.cvUi.certDraft.imageUrl || '',
        imageName: state.cvUi.certDraft.imageName || ''
      };
      if (state.cvUi.editCertId) {
        const idx = state.user.certifications.findIndex(c => c.id === state.cvUi.editCertId);
        if (idx >= 0) state.user.certifications[idx] = entry;
      } else {
        state.user.certifications.unshift(entry);
      }
      state.cvUi.showCertForm = false;
      state.cvUi.editCertId = null;
      state.cvUi.certLifetime = false;
      state.cvUi.certDraft = { name: '', issuer: '', year: '', desc: '', imageUrl: '', imageName: '' };
      showToast('Sertifikasi disimpan ke CV SAMUDRA.');
      return render();
    }
    if (d.delCert) { state.user.certifications = state.user.certifications.filter(x => x.id !== d.delCert); return render(); }
    if (d.addLang !== undefined) {
      const name = (document.getElementById('lang-name-input')?.value || '').trim();
      if (!name) return showToast('Ketik nama bahasa terlebih dahulu.');
      const level = state.cvUi.langLevel;
      const existing = state.user.languages.find(l => l.name.toLowerCase() === name.toLowerCase());
      if (existing) existing.level = level;
      else state.user.languages.push({ id: 'lang-' + Date.now(), name, level });
      showToast(`${name} ditambahkan ke CV SAMUDRA.`);
      return render();
    }
    if (d.delLang) { state.user.languages = state.user.languages.filter(x => x.id !== d.delLang); return render(); }
    if (d.printCv !== undefined) {
      showToast('Menyiapkan tampilan cetak / simpan PDF CV SAMUDRA...');
      setTimeout(() => { if (typeof window.print === 'function') window.print(); }, 150);
      return;
    }
    if (d.delSkill !== undefined) { state.user.skills.splice(Number(d.delSkill), 1); return render(); }
    if (d.addSkill !== undefined) {
      const inp = document.getElementById('new-skill-input');
      if (inp && inp.value.trim()) { state.user.skills.push(inp.value.trim()); render(); }
      return;
    }
    if (d.delCv) { state.user.cvFiles = state.user.cvFiles.filter(f => f.id !== d.delCv); showToast('Berkas CV PDF dihapus.'); return render(); }
    if (d.simUploadCv !== undefined) {
      if (state.user.cvFiles.length >= 3) return showToast('Batas maksimal 3 file CV PDF tercapai.');
      state.user.cvFiles.push({ id: 'cv-' + Date.now(), name: `Sertifikat_K3_Budi_${state.user.cvFiles.length + 1}.pdf`, size: '510 KB', date: '15 Des 2026' });
      showToast('CV PDF berhasil diunggah ke storage privat.');
      return render();
    }
    if (d.filterChip) {
      const i = state.activeFilters.indexOf(d.filterChip);
      if (i >= 0) state.activeFilters.splice(i, 1); else state.activeFilters.push(d.filterChip);
      return render();
    }
    if (d.applySource) { state.applySource = d.applySource; return render(); }
    if (d.submitApply !== undefined) {
      if (state.applyNetError) {
        state.applyNetError = false;
        showToast('Koneksi pulih. Mengirim ulang dengan kunci idempotensi tanpa duplikasi...');
      }
      const job = getJob(state.selectedJobId), co = getCompany(job.companyId);
      const rec = { refId: `SMD-2026-${Math.floor(10000 + Math.random() * 89999)}`, jobTitle: job.title, companyName: co.name, hrEmail: co.hrEmail, hrPhone: co.hrPhone, sentAt: '15 Des 2026', sourceLabel: state.applySource === 'profil' ? 'Profil SAMUDRA' : 'CV PDF Privat' };
      state.lastReceipt = rec; state.receipts.unshift(rec);
      showToast(`Lamaran terkirim! ID Referensi ${rec.refId}.`);
      return navigate('06b');
    }
    if (d.copyRef !== undefined) {
      if (navigator.clipboard) navigator.clipboard.writeText(state.lastReceipt.refId).catch(() => {});
      return showToast(`ID Referensi ${state.lastReceipt.refId} disalin.`);
    }
    if (d.dirSector) { state.dirSector = d.dirSector; return render(); }
    if (d.savedTab) { state.savedTab = d.savedTab; return render(); }
    if (d.protoStep) {
      const i = SCREENS.findIndex(s => s.id === state.screen);
      return navigate(SCREENS[(i + Number(d.protoStep) + SCREENS.length) % SCREENS.length].id);
    }
    if (d.protoToggle !== undefined) { state.dockCollapsed = !state.dockCollapsed; return render(); }
    if (d.rescanOcr !== undefined) {
      showToast('Pindai OCR lokal selesai: NIK 16 digit & alamat KTP diperbarui otomatis (read-only).');
      return render();
    }
    if (d.toggleNetErr !== undefined) {
      state.applyNetError = !state.applyNetError;
      return render();
    }
    if (d.empOpenDrawer) {
      state.employer.selectedApplicantId = d.empOpenDrawer;
      state.employer.drawerOpen = true;
      if (state.screen !== 'p05') return navigate('p05');
      return render();
    }
    if (d.empCloseDrawer !== undefined) { state.employer.drawerOpen = false; return render(); }
    if (d.empToggleJob) {
      const job = getJob(d.empToggleJob);
      job.status = job.status === 'closed' ? 'open' : 'closed';
      if (job.status === 'closed' && job.channel === 'external') {
        showToast('Lowongan eksternal ditutup. Jangan lupa lengkapi Rekap Agregat untuk Disnakertrans.');
      } else {
        showToast(job.status === 'closed' ? 'Lowongan berhasil ditutup.' : 'Lowongan dibuka kembali.');
      }
      return render();
    }
    if (d.empFilterTriage) { state.employer.triageJobId = d.empFilterTriage; state.employer.drawerOpen = false; return navigate('p05'); }
    if (d.empOpenRecap) { state.employer.recapJobId = d.empOpenRecap; return navigate('p06'); }
    if (d.empResetCover !== undefined) {
      delete state.companyCovers[state.employer.companyId];
      showToast('Foto sampul dikembalikan ke default (tersinkron ke halaman publik 07B).');
      return render();
    }
    if (d.adminLogout !== undefined) {
      state.admin.verDrawerOpen = false;
      state.admin.repDrawerOpen = false;
      showToast('Sesi Admin Disnakertrans berakhir.');
      return navigate('ad01a');
    }
    if (d.adOpenVer) {
      state.admin.selectedVerId = d.adOpenVer;
      state.admin.verDrawerOpen = true;
      state.admin.repDrawerOpen = false;
      if (state.screen !== 'ad02') return navigate('ad02');
      return render();
    }
    if (d.adOpenRep) {
      state.admin.selectedRepId = d.adOpenRep;
      state.admin.repDrawerOpen = true;
      state.admin.verDrawerOpen = false;
      if (state.screen !== 'ad03a') return navigate('ad03a');
      return render();
    }
    if (d.adCloseDrawer !== undefined) {
      state.admin.verDrawerOpen = false;
      state.admin.repDrawerOpen = false;
      return render();
    }
    if (d.adResolveDup) {
      const sk = state.admin.seekers.find(s => s.id === d.adResolveDup);
      if (sk) {
        sk.quality = 'clean';
        showToast(`Audit duplikat untuk ${sk.name} selesai & dicatat di Audit Log.`);
        return render();
      }
    }
    if (d.adSimImport !== undefined) {
      state.admin.ak1Batches.unshift({
        id: 'imp-' + Date.now(),
        title: 'Impor AK-1 Disnaker Kab. Muna',
        file: 'Batch_AK1_Muna_Des2026.csv',
        ok: 215,
        total: 215,
        status: 'success',
        date: '21 Des 2026'
      });
      showToast('Batch AK-1 Kab. Muna (215/215 valid) selesai diproses oleh queue worker.');
      return render();
    }
  });

  /* Delegated submit, input & change listeners */
  appEl.addEventListener('submit', e => {
    const form = e.target.closest('form[data-form]');
    if (!form) return;
    e.preventDefault();
    const id = form.dataset.form;
    if (id === '01a') {
      if (state.authRole === 'employer') {
        state.isLoggedIn = true;
        showToast('Akun Perusahaan dibuat. Lanjutkan verifikasi NIB, NPWP, dan profil.');
        return navigate('p02');
      }
      state.user.email = document.getElementById('reg-email').value || state.user.email; showToast('Kode OTP 6 digit dikirim via Resend.'); navigate('01b');
    }
    else if (id === '01b') { showToast('Email terverifikasi. Lanjutkan verifikasi KTP.'); navigate('02a'); }
    else if (id === '01c') {
      state.isLoggedIn = true;
      if (state.authRole === 'employer') {
        showToast('Berhasil masuk ke Portal Perusahaan.');
        return navigate('p03');
      }
      showToast(state.pendingApply ? 'Berhasil masuk. Lanjutkan pengiriman lamaran Anda.' : 'Berhasil masuk sebagai Pencari Kerja.');
      resumePendingApply('04a');
    }
    else if (id === '01d') { showToast('Kode OTP reset kata sandi dikirim ke email.'); navigate('01b'); }
    else if (id === '02a') { state.isLoggedIn = true; state.user.name = document.getElementById('ktp-name').value || state.user.name; state.user.city = document.getElementById('ktp-city').value || state.user.city; showToast('Identitas terverifikasi & foto KTP dihapus demi privasi.'); navigate('03'); }
    else if (id === '02b') { state.isLoggedIn = true; showToast('Verifikasi manual NIK & domisili Sultra berhasil.'); navigate('03'); }
    else if (id === '03') {
      state.isLoggedIn = true;
      showToast(state.pendingApply ? 'Akun & Profil SAMUDRA siap! Lanjutkan pengiriman lamaran Anda.' : 'Onboarding selesai! Profil SAMUDRA tersimpan dan siap dipakai melamar.');
      resumePendingApply('04a');
    }
    else if (id === '08c') { showToast('Perubahan pada Profil Saya & CV SAMUDRA berhasil disimpan.'); render(); }
    else if (id === 'jobs-search') { state.searchQuery = document.getElementById('jobs-q').value; state.searchRegion = document.getElementById('jobs-region').value.trim() || NATIONAL_LOCATION; render(); }
    else if (id === 'emp-profile') {
      const co = getCompany(state.employer.companyId);
      co.name = document.getElementById('emp-name').value.trim() || co.name;
      co.sector = document.getElementById('emp-sector').value || co.sector;
      co.hrEmail = document.getElementById('emp-email').value.trim() || co.hrEmail;
      co.hrPhone = document.getElementById('emp-phone').value.trim() || co.hrPhone;
      co.location = document.getElementById('emp-loc').value.trim() || co.location;
      co.about = document.getElementById('emp-about').value.trim() || co.about;
      state.employer.picName = document.getElementById('emp-pic').value.trim() || state.employer.picName;
      showToast('Profil perusahaan & kontak PIC resmi berhasil diperbarui.');
      render();
    }
    else if (id === 'emp-new-job') {
      const title = document.getElementById('nj-title').value.trim();
      const loc = document.getElementById('nj-location').value.trim() || 'Kota Kendari (74.71)';
      const isExt = state.employer.newJobChannel === 'external';
      const platform = isExt ? (document.getElementById('nj-platform')?.value || 'LinkedIn') : undefined;
      const newId = 'job-emp-' + Date.now();
      const isSultra = /sulawesi tenggara|kendari|baubau|konawe|kolaka|muna|buton|bombana|wakatobi|74\./i.test(loc);
      JOBS.unshift({
        id: newId,
        companyId: state.employer.companyId,
        title,
        province: isSultra ? 'Sulawesi Tenggara' : loc,
        location: loc,
        type: document.getElementById('nj-type').value || 'Penuh Waktu',
        salary: document.getElementById('nj-salary').value.trim() || 'Kompetitif',
        posted: 'Baru tayang',
        channel: isExt ? 'external' : 'internal',
        externalPlatform: platform,
        externalUrl: isExt ? (document.getElementById('nj-url')?.value.trim() || 'https://www.linkedin.com/jobs') : undefined,
        noCvRequired: Boolean(document.getElementById('nj-nocv')?.checked),
        disabilityFriendly: Boolean(document.getElementById('nj-disab')?.checked),
        matchScore: 86,
        status: 'open',
        skills: (document.getElementById('nj-skills').value || 'K3 Umum').split(',').map(s => s.trim()).filter(Boolean),
        missingSkills: [],
        description: document.getElementById('nj-desc').value.trim(),
        requirements: ['Sesuai kualifikasi yang dicantumkan perusahaan.', 'Proses rekrutmen 100% gratis tanpa pungutan.']
      });
      if (isExt) {
        state.employer.externalRecaps[newId] = {
          clicks: 0, preRedirectTopGaps: ['Belum ada klik redirect'], totalApplied: 0, interviewed: 0, hired: 0, rejected: 0, saved: false, updatedAt: 'Belum dikirim',
          gapCounts: { 'gap-skill': 0, 'gap-exp': 0, 'gap-cert': 0, 'gap-edu': 0, 'gap-comp': 0, 'gap-loc': 0 }
        };
      }
      showToast(`Lowongan "${title}" dipublikasikan ke portal SAMUDRA.`);
      navigate('p04a');
    }
    else if (id === 'emp-triage') {
      const app = state.employer.applicants.find(a => a.id === state.employer.selectedApplicantId);
      if (app) {
        const chosen = form.querySelector('input[name="triage-status"]:checked')?.value || 'continued';
        app.status = chosen;
        app.gaps = chosen === 'rejected' ? [...form.querySelectorAll('input[name="triage-gap"]:checked')].map(el => el.value) : [];
        app.note = (document.getElementById('triage-note')?.value || '').trim();
        state.employer.drawerOpen = false;
        showToast(`Keputusan triase "${chosen === 'continued' ? 'Dilanjutkan' : 'Tidak Dilanjutkan'}" tersimpan (tanpa notifikasi ke pelamar).`);
        render();
      }
    }
    else if (id === 'emp-recap') {
      const jobId = state.employer.recapJobId;
      const cur = state.employer.externalRecaps[jobId] || { clicks: 0, preRedirectTopGaps: [], gapCounts: {} };
      cur.totalApplied = Number(document.getElementById('rc-total')?.value || 0);
      cur.interviewed = Number(document.getElementById('rc-int')?.value || 0);
      cur.hired = Number(document.getElementById('rc-hired')?.value || 0);
      cur.rejected = Number(document.getElementById('rc-rej')?.value || 0);
      cur.gapCounts = {};
      GAP_TAXONOMY.forEach(g => { cur.gapCounts[g.id] = Number(document.getElementById('rc-' + g.id)?.value || 0); });
      cur.saved = true;
      cur.updatedAt = 'Terkirim 18 Des 2026';
      state.employer.externalRecaps[jobId] = cur;
      showToast('Rekap Agregat & Unified Gap Taxonomy terkirim ke laporan Disnakertrans.');
      render();
    }
    else if (id === 'ad01a') {
      showToast('Berhasil masuk sebagai Admin Disnakertrans Sultra.');
      navigate('ad01b');
    }
    else if (id === 'ad-ver-decision') {
      const v = state.admin.verifications.find(x => x.id === state.admin.selectedVerId);
      if (v) {
        const chosen = form.querySelector('input[name="ver-decision"]:checked')?.value || 'revision';
        if (v.selfRegistered && chosen === 'verified') {
          showToast('Blokir Anti Self-Approval: persetujuan wajib dilakukan petugas lain.');
          return;
        }
        v.status = chosen;
        v.note = (document.getElementById('ad-ver-note')?.value || '').trim();
        state.admin.verDrawerOpen = false;
        showToast(`Keputusan verifikasi untuk ${v.name} disimpan & dicatat di Audit Log.`);
        render();
      }
    }
    else if (id === 'ad-rep-decision') {
      const r = state.admin.reports.find(x => x.id === state.admin.selectedRepId);
      if (r) {
        const act = form.querySelector('input[name="rep-action"]:checked')?.value || 'takedown';
        r.status = 'resolved';
        r.resolution = (document.getElementById('ad-rep-reason')?.value || '').trim();
        state.admin.repDrawerOpen = false;
        showToast(act === 'takedown' ? `Lowongan "${r.jobTitle}" dinonaktifkan & tercatat di Audit Log.` : `Laporan "${r.jobTitle}" ditutup dan dicatat di Audit Log.`);
        render();
      }
    }
  });

  appEl.addEventListener('input', e => {
    const t = e.target;
    if (t.classList.contains('otp-box')) {
      t.value = t.value.replace(/\D/g, '').slice(0, 1);
      t.classList.toggle('is-filled', Boolean(t.value));
      const next = t.nextElementSibling;
      if (t.value && next && next.classList.contains('otp-box')) next.focus();
    } else if (t.id === 'jobs-region') {
      const locMenu = document.getElementById('loc-menu');
      const locBox = document.getElementById('loc-combobox');
      if (locMenu && locBox && typeof window.SamudraRenderLocationOptions === 'function') {
        locMenu.innerHTML = window.SamudraRenderLocationOptions(t.value);
        locMenu.hidden = false;
        locBox.classList.add('is-open');
        t.setAttribute('aria-expanded', 'true');
      }
    } else if (t.id === 'dir-search') {
      state.dirQuery = t.value; render();
      const el = document.getElementById('dir-search');
      if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
    } else if (t.id === 'ad-ver-search') {
      state.admin.verQuery = t.value; render();
      const el = document.getElementById('ad-ver-search');
      if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
    } else if (t.id === 'ad-seeker-search') {
      state.admin.seekerQuery = t.value; render();
      const el = document.getElementById('ad-seeker-search');
      if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
    }
  });

  appEl.addEventListener('change', e => {
    const t = e.target;
    if (t.id === 'proto-select') navigate(t.value);
    else if (t.dataset.uploadPhoto !== undefined && t.files && t.files[0]) {
      const reader = new FileReader();
      reader.onload = () => { state.user.photoUrl = reader.result; showToast('Pas foto profil dipasang pada CV SAMUDRA.'); render(); };
      reader.readAsDataURL(t.files[0]);
    }
    else if (t.dataset.uploadCertImg !== undefined && t.files && t.files[0]) {
      snapshotCvDrafts();
      const file = t.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        state.cvUi.certDraft.imageUrl = reader.result;
        state.cvUi.certDraft.imageName = file.name;
        showToast(`Gambar sertifikat "${file.name}" siap dilampirkan.`);
        render();
      };
      reader.readAsDataURL(file);
    }
    else if (t.dataset.filterSource !== undefined) { state.sourceFilter = t.value; render(); }
    else if (t.dataset.filterCheck) {
      const i = state.activeFilters.indexOf(t.dataset.filterCheck);
      if (t.checked && i < 0) state.activeFilters.push(t.dataset.filterCheck);
      if (!t.checked && i >= 0) state.activeFilters.splice(i, 1);
      render();
    }
    else if (t.dataset.dirSectorSelect !== undefined) { state.dirSector = t.value; render(); }
    else if (t.dataset.toggleWorkType) {
      const i = state.user.workTypes.indexOf(t.dataset.toggleWorkType);
      if (t.checked && i < 0) state.user.workTypes.push(t.dataset.toggleWorkType);
      if (!t.checked && i >= 0) state.user.workTypes.splice(i, 1);
      render();
    }
    else if (t.dataset.eduLevelSelect !== undefined) { snapshotCvDrafts(); state.cvUi.eduLevelId = t.value; state.cvUi.showEduScore = false; render(); }
    else if (t.dataset.toggleFresh !== undefined) { state.user.freshGraduate = t.checked; render(); }
    else if (t.dataset.toggleExpCurrent !== undefined) { snapshotCvDrafts(); state.cvUi.expCurrent = t.checked; render(); }
    else if (t.dataset.toggleEduCurrent !== undefined) { snapshotCvDrafts(); state.cvUi.eduCurrent = t.checked; render(); }
    else if (t.dataset.toggleCertLife !== undefined) { snapshotCvDrafts(); state.cvUi.certLifetime = t.checked; render(); }
    else if (t.dataset.langLevel !== undefined) { state.cvUi.langLevel = t.value; render(); }
    else if (t.dataset.profField) { state.user[t.dataset.profField] = t.value; render(); }
    else if (t.dataset.empJobChannel !== undefined) { state.employer.jobFilterChannel = t.value; render(); }
    else if (t.dataset.empJobStatus !== undefined) { state.employer.jobFilterStatus = t.value; render(); }
    else if (t.dataset.empTriageJob !== undefined) { state.employer.triageJobId = t.value; render(); }
    else if (t.dataset.empTriageStatus !== undefined) { state.employer.triageStatus = t.value; render(); }
    else if (t.dataset.empNjChannel) {
      state.employer.newJobChannel = t.dataset.empNjChannel;
      const extBox = document.getElementById('nj-ext-fields');
      const urlInp = document.getElementById('nj-url');
      const isExt = state.employer.newJobChannel === 'external';
      if (extBox) extBox.hidden = !isExt;
      if (urlInp) urlInp.required = isExt;
    }
    else if (t.dataset.empRecapJob !== undefined) { state.employer.recapJobId = t.value; render(); }
    else if (t.dataset.empTriageChoice) {
      const box = document.getElementById('triage-gap-box');
      if (box) box.hidden = t.dataset.empTriageChoice !== 'rejected';
    }
    else if (t.dataset.empUploadCover !== undefined && t.files && t.files[0]) {
      const reader = new FileReader();
      reader.onload = () => {
        state.companyCovers[state.employer.companyId] = reader.result;
        showToast('Foto sampul baru tersimpan & otomatis tersinkron ke halaman publik 07B.');
        render();
      };
      reader.readAsDataURL(t.files[0]);
    }
    else if (t.dataset.adVerFilter !== undefined) { state.admin.verFilter = t.value; render(); }
    else if (t.dataset.adRepFilter !== undefined) { state.admin.repFilter = t.value; render(); }
    else if (t.dataset.adSeekerFilter !== undefined) { state.admin.seekerFilter = t.value; render(); }
    else if (t.dataset.adStatPeriod !== undefined) { state.admin.statPeriod = t.value; render(); }
    else if (t.dataset.adStatRegion !== undefined) { state.admin.statRegion = t.value; render(); }
    else if (t.dataset.adStatSector !== undefined) { state.admin.statSector = t.value; render(); }
    else if (t.dataset.adUploadAk1 !== undefined && t.files && t.files[0]) {
      const f = t.files[0];
      state.admin.ak1Batches.unshift({
        id: 'imp-' + Date.now(),
        title: 'Impor AK-1 Unggahan Admin',
        file: f.name,
        ok: 184,
        total: 184,
        status: 'success',
        date: '21 Des 2026'
      });
      showToast(`Berkas "${f.name}" selesai divalidasi (184/184 valid) melalui queue worker.`);
      render();
    }
  });

  appEl.addEventListener('keydown', e => {
    if (e.target.id === 's00-quick-search' && e.key === 'Enter') {
      state.searchQuery = e.target.value; navigate('04a');
    }
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      const locMenu = document.getElementById('loc-menu');
      const locBox = document.getElementById('loc-combobox');
      if (locMenu && !locMenu.hidden) {
        locMenu.hidden = true;
        if (locBox) locBox.classList.remove('is-open');
        const inp = document.getElementById('jobs-region');
        if (inp) inp.setAttribute('aria-expanded', 'false');
      }
      if (state.activeModal) { state.activeModal = null; render(); }
      if (state.employer.drawerOpen) { state.employer.drawerOpen = false; render(); }
      if (state.admin.verDrawerOpen || state.admin.repDrawerOpen) { state.admin.verDrawerOpen = false; state.admin.repDrawerOpen = false; render(); }
    }
    if (e.altKey && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      const i = SCREENS.findIndex(s => s.id === state.screen);
      navigate(SCREENS[(i + (e.key === 'ArrowRight' ? 1 : -1) + SCREENS.length) % SCREENS.length].id);
    }
  });

  window.addEventListener('hashchange', () => {
    const h = window.location.hash.replace('#', '');
    if (h && h !== state.screen && SCREENS.some(s => s.id === h)) {
      state.activeModal = null;
      state.screen = h;
      if (AUTH_ONLY_SCREENS.includes(h)) state.isLoggedIn = true;
      render();
    }
  });

  const init = window.location.hash.replace('#', '');
  if (init && SCREENS.some(s => s.id === init)) {
    state.screen = init;
    if (AUTH_ONLY_SCREENS.includes(init)) state.isLoggedIn = true;
  }
  render();
})();
