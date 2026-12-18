/* Screens 02A, 02B (OCR KTP + Recovery Manual) & 03 (Profil SAMUDRA + Live CV) */
(function () {
  const { SULTRA_REGIONS, CV_CATALOG } = window.SamudraData;
  const { state, getProfileCompleteness } = window.SamudraStore;
  const icon = window.SamudraIcon;

  window.SamudraScreens = window.SamudraScreens || {};

  function lockedField(id, label, value) {
    return `
      <div class="field">
        <label class="field-label" for="${id}">${label}</label>
        <div class="input-wrap">
          <input class="input is-readonly has-lock" id="${id}" value="${value}" readonly aria-readonly="true" />
          <span class="input-lock-icon" title="Terkunci dari hasil scan OCR KTP">${icon('lock', 'icon-sm')}</span>
        </div>
      </div>`;
  }

  window.SamudraScreens['02a'] = function () {
    const u = state.user;
    return `
      <main id="main-content" class="page-shell">
        <section class="onboarding-stage">
          <div class="stage-head">
            <div>
              <h1>Verifikasi identitas <em>dalam hitungan detik</em></h1>
              <p class="sec">Pindai e-KTP untuk membaca NIK 16 digit, lalu pastikan alamat domisili Anda (read-only hasil OCR). Foto KTP langsung dihapus otomatis setelah selesai.</p>
            </div>
            <a href="#02b" class="btn btn-md btn-secondary" data-nav="02b">Coba Mode Recovery OCR</a>
          </div>
          <div class="ktp-duo">
            <div class="surface-card">
              <div class="between">
                <h2 style="font-size:18px">Pratinjau e-KTP Lokal</h2>
                <span class="status-text status-text-success">${icon('check-circle', 'icon-xs')}<span>NIK terbaca</span></span>
              </div>
              <div class="ktp-preview-frame">
                <div style="font-size:11px;letter-spacing:0.06em;text-transform:uppercase;color:var(--text-on-dark-muted)">Pratinjau Sementara (Akan Dihapus)</div>
                <div style="font-weight:700;font-size:15px">SULAWESI TENGGARA · KOTA KENDARI</div>
                <div class="ktp-nik-highlight"><span>${u.nikFull}</span><span class="status-text status-text-success">Prefix 74</span></div>
                <div style="font-size:12px;color:var(--text-on-dark-muted)">Hanya 16 digit NIK yang dibaca lokal · JPG 840 KB</div>
              </div>
              <div class="grid-2" style="gap:10px">
                <button type="button" class="btn btn-md btn-secondary btn-full" data-rescan-ocr>${icon('camera')}<span>Pindai Ulang</span></button>
                <button type="button" class="btn btn-md btn-danger-outline btn-full" data-nav="02b">${icon('trash')}<span>Hapus Foto</span></button>
              </div>
              <div class="notice notice-info">${icon('lock')}<span>Sesuai UU PDP, foto KTP otomatis dihapus permanen segera setelah NIK 16 digit tersimpan terenkripsi.</span></div>
            </div>

            <form class="surface-card" data-form="02a">
              <div class="between">
                <h2 style="font-size:18px">Konfirmasi NIK &amp; Alamat KTP (Hasil OCR)</h2>
                <span class="status-text status-text-info">${icon('lock', 'icon-xs')}<span>Alamat Terkunci OCR</span></span>
              </div>
              <div class="grid-2">
                <div class="field"><label class="field-label" for="ktp-nik">NIK 16 Digit</label><input class="input mono" id="ktp-nik" value="${u.nikFull}" required /></div>
                <div class="field"><label class="field-label" for="ktp-name">Nama Lengkap Sesuai KTP</label><input class="input" id="ktp-name" value="${u.name}" required /></div>
                ${lockedField('ktp-prov', 'Provinsi (Hasil OCR KTP)', u.province)}
                ${lockedField('ktp-city', 'Kabupaten / Kota (Hasil OCR KTP)', u.city)}
                ${lockedField('ktp-dist', 'Kecamatan (Hasil OCR KTP)', u.district)}
                ${lockedField('ktp-vil', 'Kelurahan / Desa (Hasil OCR KTP)', u.village)}
              </div>
              ${lockedField('ktp-addr', 'Alamat Jalan / RT / RW (Hasil OCR KTP)', u.address)}
              <div class="notice notice-info">${icon('lock')}<span>Kolom alamat domisili KTP terkunci otomatis (read-only) dari hasil scan OCR. Klik <strong>Pindai Ulang</strong> jika hasil pembacaan belum sesuai.</span></div>
              <div class="form-actions">
                <a href="#01b" class="btn btn-md btn-ghost" data-nav="01b">${icon('arrow-left')}<span>Kembali</span></a>
                <button type="submit" class="btn btn-lg btn-primary"><span>Simpan &amp; Lanjut ke Profil</span>${icon('arrow-right')}</button>
              </div>
            </form>
          </div>
        </section>
      </main>`;
  };

  window.SamudraScreens['02b'] = function () {
    return `
      <main id="main-content" class="page-shell">
        <section class="onboarding-stage">
          <div class="stage-head">
            <div>
              <h1>Foto kurang jelas? <em>Pindai ulang atau koreksi NIK</em></h1>
              <p class="sec">Foto sebelumnya sudah dihapus otomatis. Unggah ulang foto e-KTP yang lebih terang agar alamat KTP terisi otomatis (read-only OCR), atau koreksi digit NIK yang buram.</p>
            </div>
            <a href="#02a" class="btn btn-md btn-secondary" data-nav="02a">Kembali ke Hasil OCR</a>
          </div>
          <div class="ktp-duo">
            <div class="surface-card">
              <div class="notice notice-warning">${icon('alert-triangle')}<span><strong>Foto gagal terbaca · telah dihapus.</strong> Coba unggah foto lebih terang dengan pencahayaan merata tanpa pantulan.</span></div>
              <div class="dropzone-box">
                <div class="dropzone-icon">${icon('camera', 'icon-lg')}</div>
                <div style="font-weight:700;font-size:15px">Coba unggah foto lebih terang</div>
                <p class="sec" style="font-size:13px">JPG atau PNG, maks. 5 MB. Pastikan NIK dan alamat tidak silau.</p>
                <button type="button" class="btn btn-md btn-primary" data-nav="02a">${icon('upload')}<span>Pilih foto baru</span></button>
              </div>
            </div>

            <form class="surface-card" data-form="02b">
              <div class="between">
                <h2 style="font-size:18px">Hasil Bacaan Terakhir · Alamat KTP Terkunci OCR</h2>
                <span class="status-text status-text-info">${icon('lock', 'icon-xs')}<span>Read-Only OCR</span></span>
              </div>
              <div class="grid-2">
                <div class="field"><label class="field-label" for="man-nik">NIK 16 Digit (Koreksi Digit Buram)</label><input class="input mono" id="man-nik" value="7371 1018 0996 0007" required /></div>
                <div class="field"><label class="field-label" for="man-name">Nama Lengkap</label><input class="input" id="man-name" value="Rina Puspitasari" required /></div>
                ${lockedField('man-prov', 'Provinsi (Hasil OCR KTP)', 'Sulawesi Tenggara')}
                ${lockedField('man-city', 'Kabupaten / Kota (Hasil OCR KTP)', 'Kab. Konawe (74.02)')}
                ${lockedField('man-dist', 'Kecamatan (Hasil OCR KTP)', 'Morosi')}
                ${lockedField('man-vil', 'Kelurahan / Desa (Hasil OCR KTP)', 'Porara')}
              </div>
              ${lockedField('man-addr', 'Alamat Domisili KTP (Hasil OCR)', 'Poros Kendari - Unaaha Km 28, Morosi')}
              <div class="notice notice-info">${icon('lock')}<span>Kolom alamat domisili KTP terkunci otomatis (read-only) dari hasil scan OCR. Klik <strong>Pilih Foto Baru &amp; Pindai OCR</strong> untuk membaca ulang.</span></div>
              <div class="form-actions">
                <a href="#02a" class="btn btn-md btn-ghost" data-nav="02a">${icon('arrow-left')}<span>Kembali</span></a>
                <button type="submit" class="btn btn-lg btn-primary"><span>Simpan &amp; Lanjut ke Profil</span>${icon('arrow-right')}</button>
              </div>
            </form>
          </div>
        </section>
      </main>`;
  };

  function renderProfileCvWorkspace(isMenuPage) {
    const u = state.user;
    const ui = state.cvUi;
    const comp = getProfileCompleteness();
    const statuses = ['Aktif mencari kerja', 'Terbuka peluang', 'Sudah bekerja'];
    const maritalOpts = ['Tidak dicantumkan', 'Belum Menikah', 'Menikah', 'Cerai'];
    const workTypes = ['Penuh Waktu', 'Kontrak', 'Harian / Proyek', 'Paruh Waktu', 'Magang'];

    const steps = [
      { id: 'identitas', num: 1, title: 'Data Diri', sub: 'Biodata, foto & target', done: comp.checks[0].done },
      { id: 'pendidikan', num: 2, title: 'Pendidikan', sub: `${u.educations.length} riwayat`, done: comp.checks[1].done },
      { id: 'pengalaman', num: 3, title: 'Pengalaman', sub: u.freshGraduate && !u.experiences.length ? 'Fresh Graduate' : `${u.experiences.length} riwayat`, done: comp.checks[2].done },
      { id: 'keahlian', num: 4, title: 'Keahlian & Berkas', sub: `${u.skills.length} skill · ${u.languages.length} bahasa`, done: comp.checks[3].done }
    ];
    const tab = steps.some(s => s.id === state.profileTab) ? state.profileTab : 'identitas';
    const tabIdx = steps.findIndex(s => s.id === tab);
    const prevStep = tabIdx > 0 ? steps[tabIdx - 1] : null;
    const nextStep = tabIdx < steps.length - 1 ? steps[tabIdx + 1] : null;

    const curEduCfg = CV_CATALOG.eduLevels.find(l => l.id === ui.eduLevelId) || CV_CATALOG.eduLevels[5];
    const majorOptions = curEduCfg.id === 'SMA' ? CV_CATALOG.smaMajors
      : curEduCfg.id === 'SMK' ? CV_CATALOG.smkMajors
      : curEduCfg.id === 'BLK' ? CV_CATALOG.blkMajors
      : CV_CATALOG.uniMajors;

    let editorHtml = '';
    if (tab === 'identitas') {
      editorHtml = `
        <div class="stack-sm">
          <h2 style="font-size:19px">Langkah 1: Data Diri &amp; Target Kerja</h2>
          <p class="sec" style="font-size:13.5px">Data identitas dari KTP sudah terisi otomatis sehingga Anda cukup melengkapi kontak, ringkasan singkat, dan target kerja.</p>
        </div>

        <div class="ktp-summary-strip">
          <div class="between" style="margin-bottom:6px">
            <span class="status-text status-text-success">${icon('shield-check', 'icon-xs')}<span>Tersinkron Otomatis dari OCR KTP</span></span>
            <span class="mono muted" style="font-size:12px">NIK ${u.nikMasked}</span>
          </div>
          <div style="font-weight:700;font-size:15px">${u.name} <span class="sec" style="font-weight:400">· ${u.gender} · ${u.birthPlace}, ${u.birthDate}</span></div>
          <div class="sec" style="font-size:13px;margin-top:2px">${u.address}, Kec. ${u.district}, ${u.city}, ${u.province}</div>
        </div>

        <div class="photo-upload-row">
          <div class="photo-thumb">${u.photoUrl ? `<img src="${u.photoUrl}" alt="Pas foto profil ${u.name}" />` : `<span>${u.initials}</span>`}</div>
          <div class="stack-sm" style="gap:4px;flex:1">
            <div style="font-weight:600;font-size:14px">Pas Foto Profil Formal <span class="muted" style="font-weight:400">(Opsional, sesuai standar AK-1 &amp; CV)</span></div>
            <div class="sec" style="font-size:12.5px">Foto setengah badan sopan berlatar polos. Jika belum ada, CV tetap rapi memakai inisial nama Anda.</div>
            <div class="row" style="margin-top:4px">
              <label class="btn btn-sm btn-secondary" for="p-photo-file">${icon('camera', 'icon-sm')}<span>${u.photoUrl ? 'Ganti Foto' : 'Unggah Pas Foto'}</span></label>
              <input type="file" id="p-photo-file" accept="image/png,image/jpeg" style="display:none" data-upload-photo />
              ${u.photoUrl ? `<button type="button" class="btn btn-sm btn-ghost" data-remove-photo>Hapus Foto</button>` : ''}
            </div>
          </div>
        </div>

        <div class="field">
          <label class="field-label" for="p-phone">Nomor HP / WhatsApp Aktif (Wajib untuk dihubungi HR)</label>
          <input class="input mono" id="p-phone" data-prof-field="phone" value="${u.phone}" placeholder="08xx-xxxx-xxxx" />
        </div>

        <div class="field">
          <label class="field-label" for="p-headline">Posisi atau Bidang Kerja yang Diincar</label>
          <input class="input" id="p-headline" data-prof-field="headline" value="${u.headline}" placeholder="Contoh: Operator Excavator / Staf Administrasi / Kasir" />
        </div>

        <div class="field">
          <label class="field-label" for="p-summary"><span>Ringkasan Singkat Tentang Anda</span><span class="muted" style="font-weight:400;font-size:12px">2-3 kalimat saja</span></label>
          <textarea class="textarea" id="p-summary" data-prof-field="summary" placeholder="Ceritakan pengalaman singkat, keahlian utama, dan kesiapan kerja Anda...">${u.summary}</textarea>
        </div>

        <div class="field">
          <label class="field-label" for="p-status">Status Ketersediaan Kerja</label>
          <select class="select" id="p-status" data-prof-field="workStatus">
            ${statuses.map(st => `<option ${u.workStatus === st ? 'selected' : ''}>${st}</option>`).join('')}
          </select>
        </div>

        <div class="field">
          <span class="field-label">Tipe Pekerjaan yang Diminati</span>
          <div class="check-grid">
            ${workTypes.map(wt => `<label class="check-item"><input type="checkbox" data-toggle-work-type="${wt}" ${u.workTypes.includes(wt) ? 'checked' : ''} /><span>${wt}</span></label>`).join('')}
          </div>
        </div>

        <div class="optional-drawer">
          <button type="button" class="optional-drawer__btn" data-toggle-more-bio aria-expanded="${ui.showMoreBio}">
            <span><strong>Detail Tambahan Opsional</strong> (Ekspektasi Gaji, Status Pernikahan &amp; Aksesibilitas)</span>
            ${icon(ui.showMoreBio ? 'x' : 'plus', 'icon-sm')}
          </button>
          ${ui.showMoreBio ? `
            <div class="stack" style="padding-top:14px">
              <div class="field"><label class="field-label" for="p-salary">Ekspektasi Gaji Bulanan (Opsional)</label><input class="input" id="p-salary" data-prof-field="expectedSalary" value="${u.expectedSalary}" placeholder="Contoh: Rp 4.500.000 - Rp 6.000.000 / bln" /></div>
              <div class="field">
                <label class="field-label" for="p-marital">Status Pernikahan (Opsional, standar biodata AK-1)</label>
                <select class="select" id="p-marital" data-prof-field="maritalStatus">
                  ${maritalOpts.map(m => `<option ${u.maritalStatus === m ? 'selected' : ''}>${m}</option>`).join('')}
                </select>
              </div>
              <div class="field"><label class="field-label" for="p-dis">Kebutuhan Aksesibilitas / Disabilitas (Opsional)</label><input class="input" id="p-dis" data-prof-field="disabilityNote" value="${u.disabilityNote}" placeholder="Kosongkan bila tidak ada" /></div>
            </div>` : ''}
        </div>`;
    } else if (tab === 'pendidikan') {
      editorHtml = `
        <div class="between" style="align-items:flex-start">
          <div>
            <h2 style="font-size:19px">Langkah 2: Riwayat Pendidikan &amp; Pelatihan</h2>
            <p class="sec" style="font-size:13.5px;margin-top:4px">Isi pendidikan terakhir sesuai ijazah (SD s.d. S2) atau pelatihan resmi BLK/LPK. Kolom otomatis menyesuaikan jenjang.</p>
          </div>
          <button type="button" class="btn btn-sm ${ui.showEduForm ? 'btn-soft' : 'btn-primary'}" data-toggle-edu-form>${icon(ui.showEduForm ? 'x' : 'plus', 'icon-sm')}<span>${ui.showEduForm ? 'Tutup Form' : 'Tambah Pendidikan'}</span></button>
        </div>

        ${u.educations.length ? u.educations.map(ed => `
          <div class="cv-entry-card">
            <div class="between" style="align-items:flex-start">
              <div>
                <div style="font-weight:700;font-size:15px">${ed.institution}</div>
                <div class="sec" style="font-size:13px">${ed.level}${ed.major ? ` · ${ed.major}` : ''}</div>
                <div class="muted" style="font-size:12px;margin-top:2px">${ed.period}${ed.score ? ` · ${ed.score}` : ''}</div>
              </div>
              <div class="row" style="gap:6px">
                <button type="button" class="btn btn-sm btn-ghost" data-edit-edu="${ed.id}" style="padding:0 10px;height:32px;font-size:12px">Ubah</button>
                <button type="button" class="icon-btn icon-btn-sm" data-del-edu="${ed.id}" aria-label="Hapus ${ed.institution}">${icon('trash')}</button>
              </div>
            </div>
          </div>`).join('') : `<div class="notice notice-warning">${icon('alert-triangle')}<span>Minimal 1 riwayat pendidikan terakhir wajib diisi agar CV dapat digunakan untuk melamar.</span></div>`}

        ${ui.showEduForm ? `
          <div class="cv-add-box">
            <div class="between">
              <span style="font-weight:700;font-size:14.5px">${ui.editEduId ? 'Ubah Riwayat Pendidikan' : 'Tambah Riwayat Pendidikan / BLK'}</span>
              <span class="status-text status-text-brand">${curEduCfg.label}</span>
            </div>
            <div class="field">
              <label class="field-label" for="edu-level-select">Jenjang Pendidikan</label>
              <select class="select" id="edu-level-select" data-edu-level-select>
                ${CV_CATALOG.eduLevels.map(lv => `<option value="${lv.id}" ${ui.eduLevelId === lv.id ? 'selected' : ''}>${lv.label}</option>`).join('')}
              </select>
            </div>
            <div class="field">
              <label class="field-label" for="edu-inst">${curEduCfg.instLabel}</label>
              <input class="input" id="edu-inst" value="${ui.eduDraft.inst}" placeholder="${curEduCfg.instPlaceholder}" />
            </div>
            ${curEduCfg.needMajor ? `
              <div class="field">
                <label class="field-label" for="edu-major">${curEduCfg.id === 'BLK' ? 'Kejuruan / Program Pelatihan' : (curEduCfg.id === 'SMK' ? 'Kompetensi Keahlian (SMK)' : 'Jurusan / Program Studi')}</label>
                ${curEduCfg.majorType === 'select'
                  ? `<select class="select" id="edu-major">${majorOptions.map(m => `<option ${m === ui.eduDraft.major ? 'selected' : ''}>${m}</option>`).join('')}</select>`
                  : `<input class="input" id="edu-major" value="${ui.eduDraft.major}" placeholder="Contoh: ${majorOptions[0] || 'Teknik Mesin'}" />`}
              </div>` : `<div class="notice notice-subtle" style="font-size:12.5px">${icon('info')}<span>Jenjang <strong>${curEduCfg.label}</strong> tidak memerlukan Jurusan atau IPK sehingga formulir lebih ringkas.</span></div>`}
            <div class="date-pair">
              <div class="field">
                <label class="field-label" for="edu-start-y">Tahun Masuk</label>
                <select class="select" id="edu-start-y">${CV_CATALOG.years.map(y => `<option ${y === ui.eduDraft.sy ? 'selected' : ''}>${y}</option>`).join('')}</select>
              </div>
              <div class="field">
                <label class="field-label" for="edu-end-y">Tahun Lulus</label>
                <select class="select" id="edu-end-y" ${ui.eduCurrent ? 'disabled' : ''}>${CV_CATALOG.years.map(y => `<option ${y === ui.eduDraft.ey ? 'selected' : ''}>${y}</option>`).join('')}</select>
              </div>
            </div>
            <label class="checkbox-row">
              <input type="checkbox" data-toggle-edu-current ${ui.eduCurrent ? 'checked' : ''} />
              <span>Masih bersekolah / kuliah / mengikuti pelatihan saat ini</span>
            </label>
            ${curEduCfg.needGpa || curEduCfg.id === 'SMK' || curEduCfg.id === 'SMA' || curEduCfg.id === 'BLK' ? `
              <div>
                <button type="button" class="btn btn-sm btn-ghost" data-toggle-edu-score style="padding:0 8px;color:var(--brand-primary)">${icon(ui.showEduScore ? 'x' : 'plus', 'icon-xs')}<span>${ui.showEduScore ? 'Sembunyikan Nilai / IPK' : (curEduCfg.needGpa ? 'Tambah IPK / Predikat (Opsional)' : 'Tambah Nilai / Status Sertifikat (Opsional)')}</span></button>
                ${ui.showEduScore ? `<div class="field" style="margin-top:8px"><label class="field-label" for="edu-score">${curEduCfg.needGpa ? 'IPK (Skala 4.00) / Predikat' : 'Nilai Akhir / Keterangan Sertifikat'}</label><input class="input" id="edu-score" value="${ui.eduDraft.score}" placeholder="${curEduCfg.needGpa ? 'Mis. IPK 3,52 / 4,00' : 'Mis. Lulus Kompeten BNSP / Rata-rata 86,5'}" /></div>` : ''}
              </div>` : ''}
            <div class="row">
              <button type="button" class="btn btn-md btn-primary" data-add-edu>${icon('check')}<span>${ui.editEduId ? 'Perbarui Pendidikan' : 'Simpan Pendidikan'}</span></button>
              <button type="button" class="btn btn-md btn-ghost" data-toggle-edu-form>Batal</button>
            </div>
          </div>` : ''}`;
    } else if (tab === 'pengalaman') {
      editorHtml = `
        <div class="between" style="align-items:flex-start">
          <div>
            <h2 style="font-size:19px">Langkah 3: Pengalaman Kerja</h2>
            <p class="sec" style="font-size:13.5px;margin-top:4px">Cantumkan pekerjaan perusahaan, bengkel, proyek harian, magang, atau usaha mandiri. Bila lulusan baru, cukup centang opsi di bawah.</p>
          </div>
          <button type="button" class="btn btn-sm ${ui.showExpForm ? 'btn-soft' : 'btn-primary'}" data-toggle-exp-form>${icon(ui.showExpForm ? 'x' : 'plus', 'icon-sm')}<span>${ui.showExpForm ? 'Tutup Form' : 'Tambah Pengalaman'}</span></button>
        </div>

        <label class="checkbox-row" style="padding:12px 14px;background:var(--bg-subtle);border-radius:10px;border:1px solid var(--border-subtle)">
          <input type="checkbox" data-toggle-fresh ${u.freshGraduate ? 'checked' : ''} />
          <span>Saya lulusan baru (Fresh Graduate) / belum memiliki riwayat pengalaman kerja.</span>
        </label>

        ${u.experiences.length ? u.experiences.map(ex => `
          <div class="cv-entry-card">
            <div class="between" style="align-items:flex-start">
              <div>
                <div style="font-weight:700;font-size:15px">${ex.role}</div>
                <div class="sec" style="font-size:13px">${ex.company} · ${ex.location} (${ex.type})</div>
                <div class="muted" style="font-size:12px;margin-top:2px">${ex.period}</div>
              </div>
              <div class="row" style="gap:6px">
                <button type="button" class="btn btn-sm btn-ghost" data-edit-exp="${ex.id}" style="padding:0 10px;height:32px;font-size:12px">Ubah</button>
                <button type="button" class="icon-btn icon-btn-sm" data-del-exp="${ex.id}" aria-label="Hapus ${ex.role}">${icon('trash')}</button>
              </div>
            </div>
            <p class="sec" style="font-size:13px">${ex.desc}</p>
          </div>`).join('') : (!u.freshGraduate ? `<div class="notice notice-subtle">${icon('info')}<span>Belum ada riwayat kerja. Klik <strong>Tambah Pengalaman</strong> di atas atau centang status lulusan baru.</span></div>` : '')}

        ${ui.showExpForm ? `
          <div class="cv-add-box">
            <div style="font-weight:700;font-size:14.5px">${ui.editExpId ? 'Ubah Pengalaman Kerja' : 'Tambah Pengalaman Kerja Baru'}</div>
            <div class="field"><label class="field-label" for="exp-role">Jabatan / Peran</label><input class="input" id="exp-role" value="${ui.expDraft.role}" placeholder="Mis. Operator Alat Berat / Kasir / Mekanik" /></div>
            <div class="field"><label class="field-label" for="exp-co">Nama Perusahaan / Usaha / Proyek</label><input class="input" id="exp-co" value="${ui.expDraft.co}" placeholder="Mis. PT Sultra Jaya / Bengkel Mandiri" /></div>
            <div class="field"><label class="field-label" for="exp-loc">Lokasi Wilayah</label><input class="input" id="exp-loc" value="${ui.expDraft.loc}" placeholder="Mis. Kota Kendari / Kab. Konawe" /></div>
            <div class="field"><label class="field-label" for="exp-type">Jenis Pekerjaan</label><select class="select" id="exp-type">${workTypes.map(t => `<option ${t === ui.expDraft.type ? 'selected' : ''}>${t}</option>`).join('')}</select></div>
            <div class="field">
              <span class="field-label">Mulai Bekerja</span>
              <div class="date-pair">
                <select class="select" id="exp-start-m" aria-label="Bulan mulai">${CV_CATALOG.months.map(m => `<option ${m === ui.expDraft.sm ? 'selected' : ''}>${m}</option>`).join('')}</select>
                <select class="select" id="exp-start-y" aria-label="Tahun mulai">${CV_CATALOG.years.map(y => `<option ${y === ui.expDraft.sy ? 'selected' : ''}>${y}</option>`).join('')}</select>
              </div>
            </div>
            <div class="field">
              <span class="field-label">Selesai Bekerja</span>
              <div class="date-pair">
                <select class="select" id="exp-end-m" aria-label="Bulan selesai" ${ui.expCurrent ? 'disabled' : ''}>${CV_CATALOG.months.map(m => `<option ${m === ui.expDraft.em ? 'selected' : ''}>${m}</option>`).join('')}</select>
                <select class="select" id="exp-end-y" aria-label="Tahun selesai" ${ui.expCurrent ? 'disabled' : ''}>${CV_CATALOG.years.map(y => `<option ${y === ui.expDraft.ey ? 'selected' : ''}>${y}</option>`).join('')}</select>
              </div>
            </div>
            <label class="checkbox-row">
              <input type="checkbox" data-toggle-exp-current ${ui.expCurrent ? 'checked' : ''} />
              <span>Saya masih bekerja di posisi ini (Saat ini)</span>
            </label>
            <div class="field">
              <label class="field-label" for="exp-desc">Ringkasan Tugas &amp; Hasil Kerja</label>
              <textarea class="textarea" id="exp-desc" placeholder="Jelaskan tugas harian, alat yang dikuasai, atau pencapaian kerja...">${ui.expDraft.desc}</textarea>
            </div>
            <div class="row">
              <button type="button" class="btn btn-md btn-primary" data-add-exp>${icon('check')}<span>${ui.editExpId ? 'Perbarui Pengalaman' : 'Simpan Pengalaman'}</span></button>
              <button type="button" class="btn btn-md btn-ghost" data-toggle-exp-form>Batal</button>
            </div>
          </div>` : ''}`;
    } else {
      editorHtml = `
        <div class="stack-sm">
          <h2 style="font-size:19px">Langkah 4: Keahlian, Bahasa &amp; Sertifikasi</h2>
          <p class="sec" style="font-size:13.5px">Tulis keahlian, bahasa, dan sertifikasi Anda sendiri secara bebas agar profil CV mencerminkan kompetensi asli Anda.</p>
        </div>

        <div class="field">
          <label class="field-label" for="new-skill-input">1. Keterampilan Utama (Wajib minimal 1 keahlian)</label>
          <div class="cv-list-stack">
            ${u.skills.map((sk, i) => `<div class="cv-list-row"><span>${sk}</span><button type="button" class="icon-btn icon-btn-sm" data-del-skill="${i}" aria-label="Hapus ${sk}">${icon('trash', 'icon-xs')}</button></div>`).join('')}
          </div>
          <div class="row" style="margin-top:6px">
            <input class="input" id="new-skill-input" placeholder="Ketik nama keahlian (mis. Excavator PC200, Microsoft Excel, Las 3G)..." />
            <button type="button" class="btn btn-md btn-secondary" data-add-skill>${icon('plus')}<span>Tambah</span></button>
          </div>
        </div>

        <div class="stack-sm" style="padding-top:14px;border-top:1px solid var(--border-subtle)">
          <span class="field-label">2. Kemampuan Bahasa (Minimal Bahasa Indonesia)</span>
          <div class="cv-list-stack">
            ${u.languages.map(lg => `<div class="cv-list-row"><span><strong>${lg.name}</strong> <span class="sec">· ${lg.level}</span></span><button type="button" class="icon-btn icon-btn-sm" data-del-lang="${lg.id}" aria-label="Hapus ${lg.name}">${icon('trash', 'icon-xs')}</button></div>`).join('')}
          </div>
          <div class="cv-add-box" style="padding:14px">
            <div class="field">
              <label class="field-label" for="lang-name-input">Nama Bahasa</label>
              <input class="input" id="lang-name-input" placeholder="Contoh: Bahasa Inggris, Bahasa Mandarin, Bahasa Tolaki" />
            </div>
            <div class="field">
              <label class="field-label" for="lang-level">Tingkat Kemahiran</label>
              <select class="select" id="lang-level" data-lang-level>
                ${CV_CATALOG.langLevels.map(l => `<option ${l === ui.langLevel ? 'selected' : ''}>${l}</option>`).join('')}
              </select>
            </div>
            <div><button type="button" class="btn btn-sm btn-secondary" data-add-lang>${icon('plus', 'icon-sm')}<span>Tambahkan Bahasa</span></button></div>
          </div>
        </div>

        <div class="stack-sm" style="padding-top:14px;border-top:1px solid var(--border-subtle)">
          <div class="between">
            <span class="field-label">3. Sertifikasi, Lisensi &amp; SIM (Opsional)</span>
            <button type="button" class="btn btn-sm ${ui.showCertForm ? 'btn-soft' : 'btn-primary'}" data-toggle-cert-form>${icon(ui.showCertForm ? 'x' : 'plus', 'icon-xs')}<span>${ui.showCertForm ? 'Tutup Form' : 'Tambah Sertifikasi'}</span></button>
          </div>
          ${u.certifications.map(ct => `
            <div class="cv-entry-card" style="padding:14px 16px">
              <div class="between" style="align-items:flex-start">
                <div class="row" style="align-items:flex-start;gap:12px">
                  ${ct.imageUrl ? `<img class="cert-thumb" src="${ct.imageUrl}" alt="Bukti ${ct.name}" />` : ''}
                  <div>
                    <div style="font-weight:700;font-size:14.5px">${ct.name}</div>
                    <div class="muted" style="font-size:12px">${ct.issuer} · ${ct.year}${ct.imageName ? ` · Lampiran: ${ct.imageName}` : ''}</div>
                    ${ct.desc ? `<p class="sec" style="font-size:13px;margin-top:4px">${ct.desc}</p>` : ''}
                  </div>
                </div>
                <div class="row" style="gap:6px">
                  <button type="button" class="btn btn-sm btn-ghost" data-edit-cert="${ct.id}" style="padding:0 10px;height:32px;font-size:12px">Ubah</button>
                  <button type="button" class="icon-btn icon-btn-sm" data-del-cert="${ct.id}" aria-label="Hapus ${ct.name}">${icon('trash')}</button>
                </div>
              </div>
            </div>`).join('')}
          ${ui.showCertForm ? `
            <div class="cv-add-box">
              <div style="font-weight:700;font-size:14.5px">${ui.editCertId ? 'Ubah Sertifikasi / Lisensi' : 'Tambah Sertifikasi / Lisensi Baru'}</div>
              <div class="field">
                <label class="field-label" for="cert-name">Nama Sertifikasi / Lisensi / SIM</label>
                <input class="input" id="cert-name" value="${ui.certDraft.name}" placeholder="Contoh: SIO Operator Excavator Kelas 2 / Sertifikat K3 Umum / SIM B2" />
              </div>
              <div class="field">
                <label class="field-label" for="cert-issuer">Lembaga Penerbit (Opsional)</label>
                <input class="input" id="cert-issuer" value="${ui.certDraft.issuer}" placeholder="Contoh: Kemnaker RI / BNSP / BLK Kendari / Kepolisian RI" />
              </div>
              <div class="field">
                <label class="field-label" for="cert-year">Tahun Terbit / Masa Berlaku</label>
                <input class="input" id="cert-year" value="${ui.certLifetime ? 'Berlaku Seumur Hidup' : ui.certDraft.year}" placeholder="Contoh: 2024 - 2029" ${ui.certLifetime ? 'disabled' : ''} />
              </div>
              <label class="checkbox-row">
                <input type="checkbox" data-toggle-cert-life ${ui.certLifetime ? 'checked' : ''} />
                <span>Berlaku seumur hidup (tanpa masa kedaluwarsa)</span>
              </label>
              <div class="field">
                <label class="field-label" for="cert-desc">Deskripsi Sertifikasi</label>
                <textarea class="textarea" id="cert-desc" placeholder="Jelaskan kompetensi, materi pelatihan, atau ruang lingkup sertifikat yang diperoleh...">${ui.certDraft.desc}</textarea>
              </div>
              <div class="field">
                <span class="field-label">Upload Gambar / Foto Sertifikat (Opsional · JPG/PNG, maks. 2 MB)</span>
                <div class="cert-upload-box">
                  ${ui.certDraft.imageUrl ? `<img class="cert-thumb cert-thumb--lg" src="${ui.certDraft.imageUrl}" alt="Pratinjau gambar sertifikat" />` : `<div class="cert-thumb-empty">${icon('upload', 'icon-md')}</div>`}
                  <div class="stack-sm" style="gap:4px;flex:1">
                    <div style="font-size:13px;font-weight:600">${ui.certDraft.imageName || 'Belum ada gambar sertifikat diunggah'}</div>
                    <div class="muted" style="font-size:12px">Unggah foto/scan sertifikat yang jelas agar HR dapat memverifikasi keasliannya.</div>
                    <div class="row" style="margin-top:4px">
                      <label class="btn btn-sm btn-secondary" for="cert-img-file">${icon('upload', 'icon-sm')}<span>${ui.certDraft.imageUrl ? 'Ganti Gambar' : 'Pilih Gambar Sertifikat'}</span></label>
                      <input type="file" id="cert-img-file" accept="image/png,image/jpeg,image/webp" style="display:none" data-upload-cert-img />
                      ${ui.certDraft.imageUrl ? `<button type="button" class="btn btn-sm btn-ghost" data-remove-cert-img>Hapus Gambar</button>` : ''}
                    </div>
                  </div>
                </div>
              </div>
              <div class="row">
                <button type="button" class="btn btn-md btn-primary" data-add-cert>${icon('check')}<span>${ui.editCertId ? 'Perbarui Sertifikasi' : 'Simpan Sertifikasi'}</span></button>
                <button type="button" class="btn btn-md btn-ghost" data-toggle-cert-form>Batal</button>
              </div>
            </div>` : ''}
        </div>

        <div class="optional-drawer">
          <button type="button" class="optional-drawer__btn" data-toggle-opt-docs aria-expanded="${ui.showOptionalDocs}">
            <span><strong>Pelengkap Opsional:</strong> CV PDF Privat (${u.cvFiles.length}/3) &amp; Tautan Portofolio</span>
            ${icon(ui.showOptionalDocs ? 'x' : 'plus', 'icon-sm')}
          </button>
          ${ui.showOptionalDocs ? `
            <div class="stack" style="padding-top:14px">
              <div class="field">
                <label class="field-label" for="p-port">Tautan Portofolio / LinkedIn (Opsional)</label>
                <input class="input" id="p-port" data-prof-field="portfolioUrl" value="${u.portfolioUrl}" placeholder="https://linkedin.com/in/nama-anda" />
              </div>
              <div class="stack-sm">
                <span class="field-label">CV PDF Privat (Opsional, Maks. 3 File @ 2 MB)</span>
                ${u.cvFiles.map(cv => `
                  <div class="cv-list-row">
                    <div><div style="font-weight:600;font-size:13.5px">${cv.name}</div><div class="muted" style="font-size:12px">${cv.size} · ${cv.date} · Storage Privat</div></div>
                    <button type="button" class="icon-btn icon-btn-sm" data-del-cv="${cv.id}" aria-label="Hapus CV">${icon('trash', 'icon-xs')}</button>
                  </div>`).join('')}
                <div><button type="button" class="btn btn-sm btn-secondary" data-sim-upload-cv>${icon('upload', 'icon-sm')}<span>Unggah Berkas CV PDF (${u.cvFiles.length}/3)</span></button></div>
              </div>
            </div>` : ''}
        </div>`;
    }

    return `
      <main id="main-content" class="page-shell">
        <section class="onboarding-stage">
          <div class="stage-head">
            <div>
              ${isMenuPage
                ? `<h1><em>Profil Saya</em> &amp; CV SAMUDRA</h1>
                   <p class="sec">Menu pengelolaan profil pribadi dan CV resmi Anda. Perbarui data diri, pendidikan, pengalaman, keahlian, bahasa, dan sertifikasi kapan saja tanpa mengulang onboarding.</p>`
                : `<h1>Lengkapi <em>Profil CV SAMUDRA</em></h1>
                   <p class="sec">Langkah terakhir pendaftaran (Langkah 3 dari 3) setelah verifikasi KTP. Cukup isi satu kolom dari atas ke bawah agar siap melamar lowongan.</p>`}
            </div>
            <div class="stack-sm" style="align-items:flex-end;gap:8px">
              ${isMenuPage
                ? `<div class="row" style="gap:8px">
                     <button type="button" class="btn btn-sm btn-secondary" data-print-cv>${icon('file-text', 'icon-sm')}<span>Cetak / Unduh CV</span></button>
                     <a href="#08b" class="btn btn-sm btn-soft" data-nav="08b">${icon('settings', 'icon-sm')}<span>Pengaturan Akun</span></a>
                   </div>`
                : `<span class="muted" style="font-size:12px">Tersimpan otomatis saat Anda mengisi</span>`}
            </div>
          </div>

          <div class="cv-progress-track" aria-hidden="true"><div class="cv-progress-fill" style="width:${comp.pct}%"></div></div>

          <nav class="cv-stepper-4" role="tablist" aria-label="Bagian Profil CV SAMUDRA">
            ${steps.map(st => `
              <button type="button" class="cv-step-btn ${tab === st.id ? 'is-active' : ''} ${st.done ? 'is-done' : ''}" data-prof-tab="${st.id}" role="tab" aria-selected="${tab === st.id}">
                <span class="cv-step-num">${st.done ? icon('check', 'icon-xs') : st.num}</span>
                <span class="cv-step-text"><strong>${st.title}</strong><span>${st.sub}</span></span>
              </button>`).join('')}
          </nav>

          <div class="profile-duo">
            <form class="surface-card" data-form="${isMenuPage ? '08c' : '03'}">
              ${editorHtml}
              <div class="form-actions">
                ${isMenuPage
                  ? `${prevStep
                      ? `<button type="button" class="btn btn-md btn-secondary" data-prof-tab="${prevStep.id}">${icon('arrow-left')}<span>Sebelumnya: ${prevStep.title}</span></button>`
                      : `<a href="#04a" class="btn btn-md btn-ghost" data-nav="04a">${icon('arrow-left')}<span>Ke Daftar Lowongan</span></a>`}
                     <div class="row">
                       ${nextStep ? `<button type="button" class="btn btn-md btn-secondary" data-prof-tab="${nextStep.id}"><span>Lanjut: ${nextStep.title}</span>${icon('arrow-right')}</button>` : ''}
                       <button type="submit" class="btn btn-lg btn-primary">${icon('check')}<span>Simpan Perubahan Profil</span></button>
                     </div>`
                  : `${prevStep
                      ? `<button type="button" class="btn btn-md btn-secondary" data-prof-tab="${prevStep.id}">${icon('arrow-left')}<span>Kembali: ${prevStep.title}</span></button>`
                      : `<a href="#02a" class="btn btn-md btn-ghost" data-nav="02a">${icon('arrow-left')}<span>Kembali ke KTP</span></a>`}
                     ${nextStep
                      ? `<button type="button" class="btn btn-lg btn-primary" data-prof-tab="${nextStep.id}"><span>Lanjut: ${nextStep.title}</span>${icon('arrow-right')}</button>`
                      : `<button type="submit" class="btn btn-lg btn-primary"><span>${state.pendingApply ? 'Selesai &amp; Lanjutkan Melamar' : 'Selesai &amp; Mulai Cari Lowongan'}</span>${icon('arrow-right')}</button>`}`}
              </div>
            </form>

            <aside class="cv-preview-card" aria-label="Pratinjau langsung CV SAMUDRA">
              <div class="cv-preview-head" style="flex-direction:column;align-items:stretch;gap:14px">
                <div class="between">
                  <span style="font-size:11px;font-weight:700;letter-spacing:0.06em;color:var(--text-on-dark-muted)">CURRICULUM VITAE · SAMUDRA</span>
                  <button type="button" class="btn btn-sm btn-on-dark-outline" data-print-cv style="height:28px;padding:0 12px;font-size:12px">${icon('file-text', 'icon-xs')}<span>Cetak / PDF</span></button>
                </div>
                <div class="row" style="gap:14px">
                  <div class="cv-avatar" style="overflow:hidden">${u.photoUrl ? `<img src="${u.photoUrl}" alt="${u.name}" style="width:100%;height:100%;object-fit:cover" />` : u.initials}</div>
                  <div style="min-width:0">
                    <div style="font-family:var(--font-display);font-size:19px;font-weight:700;line-height:1.2">${u.name}</div>
                    <div style="font-size:13px;color:#fff;margin-top:2px">${u.headline || 'Pencari Kerja Sulawesi Tenggara'}</div>
                    <div style="font-size:12px;color:var(--text-on-dark-muted);margin-top:2px">${u.city} · ${u.workStatus}</div>
                  </div>
                </div>
              </div>
              <div class="cv-preview-body">
                <div class="between"><span class="status-text status-text-success">${icon('shield-check', 'icon-xs')}<span>NIK Sultra Terverifikasi</span></span><span class="mono muted" style="font-size:12px">${u.nikMasked}</span></div>

                ${u.summary ? `<div><div class="cv-block-title">Ringkasan Profil</div><p class="sec" style="font-size:13px;line-height:1.5">${u.summary}</p></div>` : ''}

                <div class="cv-divider">
                  <div class="cv-block-title">Biodata, Kontak &amp; Target Kerja</div>
                  <div style="font-size:13px;font-weight:600">${u.email} · <span class="mono">${u.phone}</span></div>
                  <div class="sec" style="font-size:12.5px;margin-top:3px">${u.gender} · ${u.birthPlace}, ${u.birthDate}${u.maritalStatus && u.maritalStatus !== 'Tidak dicantumkan' ? ` · ${u.maritalStatus}` : ''}</div>
                  <div class="sec" style="font-size:12.5px;margin-top:2px">Domisili KTP: Kec. ${u.district}, ${u.city}</div>
                  <div class="sec" style="font-size:12.5px;margin-top:2px">Target: ${u.prefArea} · ${u.workTypes.join(', ') || 'Fleksibel'}</div>
                  ${u.expectedSalary ? `<div class="sec" style="font-size:12.5px;margin-top:2px">Ekspektasi gaji: ${u.expectedSalary}</div>` : ''}
                  ${u.disabilityNote ? `<div class="sec" style="font-size:12.5px;margin-top:2px">Aksesibilitas: ${u.disabilityNote}</div>` : ''}
                </div>

                <div class="cv-divider">
                  <div class="cv-block-title">Pendidikan</div>
                  ${u.educations.length ? `<div class="stack-sm">${u.educations.map(ed => `
                    <div>
                      <div style="font-weight:700;font-size:13.5px">${ed.institution}</div>
                      <div class="sec" style="font-size:12.5px">${ed.level}${ed.major ? ` · ${ed.major}` : ''}</div>
                      <div class="muted" style="font-size:11.5px">${ed.period}${ed.score ? ` · ${ed.score}` : ''}</div>
                    </div>`).join('')}</div>` : `<div class="muted" style="font-size:12.5px">Belum diisi.</div>`}
                </div>

                <div class="cv-divider">
                  <div class="cv-block-title">Pengalaman Kerja</div>
                  ${u.freshGraduate && !u.experiences.length
                    ? `<div class="sec" style="font-size:13px">Lulusan Baru (Fresh Graduate) - Siap belajar &amp; beradaptasi.</div>`
                    : (u.experiences.length ? `<div class="stack-sm">${u.experiences.map(ex => `
                        <div>
                          <div style="font-weight:700;font-size:13.5px">${ex.role}</div>
                          <div class="sec" style="font-size:12.5px">${ex.company} · ${ex.location} (${ex.type})</div>
                          <div class="muted" style="font-size:11.5px">${ex.period}</div>
                          <p class="sec" style="font-size:12.5px;margin-top:3px">${ex.desc}</p>
                        </div>`).join('')}</div>` : `<div class="muted" style="font-size:12.5px">Belum diisi.</div>`)}
                </div>

                <div class="cv-divider">
                  <div class="cv-block-title">Keahlian &amp; Sertifikasi</div>
                  <div class="sec" style="font-size:12.5px;line-height:1.55"><strong style="color:var(--text-primary)">Keahlian:</strong> ${u.skills.join(', ') || 'Belum diisi'}</div>
                  ${u.certifications.length ? `<div class="stack-sm" style="gap:8px;margin-top:8px">${u.certifications.map(ct => `
                    <div class="row" style="align-items:flex-start;gap:8px">
                      ${ct.imageUrl ? `<img class="cert-thumb cert-thumb--sm" src="${ct.imageUrl}" alt="Lampiran ${ct.name}" />` : ''}
                      <div>
                        <div style="font-size:12.5px"><strong>${ct.name}</strong> <span class="muted">(${ct.issuer}, ${ct.year})</span></div>
                        ${ct.desc ? `<div class="sec" style="font-size:11.5px;margin-top:2px">${ct.desc}</div>` : ''}
                      </div>
                    </div>`).join('')}</div>` : ''}
                </div>

                <div class="cv-divider">
                  <div class="cv-block-title">Bahasa${u.portfolioUrl ? ' &amp; Portofolio' : ''}</div>
                  <div class="sec" style="font-size:12.5px">${u.languages.map(lg => `${lg.name} (${lg.level})`).join(' · ') || 'Bahasa Indonesia'}</div>
                  ${u.portfolioUrl ? `<div style="font-size:12.5px;margin-top:4px;word-break:break-all"><a href="${u.portfolioUrl}" target="_blank" rel="noopener">${u.portfolioUrl}</a></div>` : ''}
                </div>

                <div class="notice notice-subtle" style="font-size:12px">${icon('info')}<span>Format CV ini langsung diterima perusahaan saat melamar tanpa wajib file PDF.</span></div>
              </div>
            </aside>
          </div>
        </section>
      </main>`;
  }

  window.SamudraScreens['03'] = function () { return renderProfileCvWorkspace(false); };
  window.SamudraScreens['08c'] = function () { return renderProfileCvWorkspace(true); };
})();
