/* Screen S-00: 1:1 Match with Figma SAMUDERA-DESIGN (105:2189) */
(function () {
  const { JOB_FAIRS } = window.SamudraData;
  const { state } = window.SamudraStore;
  const icon = window.SamudraIcon;

  window.SamudraScreens = window.SamudraScreens || {};

  window.SamudraScreens.s00 = function () {
    const faqs = [
      { q: 'Apakah seluruh layanan SAMUDRA benar-benar gratis?', a: 'Ya. SAMUDRA adalah portal layanan publik resmi tanpa pungutan biaya bagi pencari kerja maupun perusahaan. Jika menemukan lowongan yang memungut biaya, gunakan tombol Laporkan Lowongan agar segera ditindak Admin Disnakertrans.', open: true },
      { q: 'Apakah saya bisa melamar jika tidak memiliki file CV PDF?', a: 'Bisa. Anda cukup melengkapi Profil SAMUDRA terstruktur dan langsung melamar lowongan internal tanpa wajib mengunggah berkas CV PDF.' },
      { q: 'Bagaimana keamanan foto KTP saya saat verifikasi NIK?', a: 'Foto KTP diproses secara lokal untuk membaca NIK 16 digit lalu langsung dihapus permanen otomatis segera setelah verifikasi selesai sesuai UU PDP.' },
      { q: 'Apakah ada menu pantau status seleksi setelah melamar?', a: 'Tidak. Alur SAMUDRA berhenti di konfirmasi lamaran terkirim beserta ID Referensi. Seluruh proses seleksi selanjutnya dilakukan langsung oleh HR perusahaan di luar website.' },
      { q: 'Dokumen apa saja yang wajib untuk verifikasi akun Perusahaan?', a: 'Perusahaan wajib melampirkan NIB (OSS), NPWP perusahaan, dan identitas kontak PIC rekrutmen resmi untuk diverifikasi Admin Disnakertrans.' }
    ];

    return `
      <main id="main-content" class="page-shell page-shell--home">
        <section class="hero-section">
          <div class="hero-dots" aria-hidden="true"></div>
          <div class="hero-copy">
            <h1 class="hero-title">Tempat talenta terbaik bertemu <em>peluang nyata.</em></h1>
            <p class="hero-lead">Lamar langsung ke perusahaan terverifikasi NIB &amp; NPWP di seluruh Indonesia tanpa pungutan, dengan prioritas lowongan Sulawesi Tenggara, atau rekrut kandidat lokal siap kerja.</p>
            <div class="row-wrap" style="gap:14px">
              <a href="#04a" class="btn btn-lg btn-primary" data-nav="04a"><span>Cari Lowongan</span>${icon('arrow-right')}</a>
              <a href="#01a" class="btn btn-lg btn-secondary" data-nav="01a" data-set-role="employer">Pasang Lowongan Gratis</a>
            </div>
            <div class="hero-trust-inline">
              <span>${icon('shield-check', 'icon-sm')} Terverifikasi NIB &amp; NPWP</span>
              <span>${icon('file-text', 'icon-sm')} Profil Tanpa Wajib CV PDF</span>
              <span>${icon('map-pin', 'icon-sm')} Lowongan seluruh Indonesia</span>
            </div>
          </div>
          <div class="hero-visual__frame">
            <img class="hero-visual__img" src="assets/hero-trio-sultra.png" alt="Tiga pekerja Sulawesi Tenggara dari sektor pertambangan, mekanik, dan perkantoran" width="1254" height="1254" />
          </div>
        </section>

        <section class="coverage-strip" aria-label="Cakupan layanan resmi">
          <div class="coverage-strip__inner">
            <p class="coverage-strip__label">Cakupan resmi layanan ketenagakerjaan Provinsi Sulawesi Tenggara</p>
            <div class="coverage-strip__items">
              <span>17 Kab/Kota (74.01-74.72)</span>
              <span>100% Gratis Tanpa Pungutan</span>
              <span>Verifikasi NIB &amp; NPWP</span>
              <span>Profil SAMUDRA Tanpa Wajib CV</span>
              <span>Kepatuhan Privasi UU PDP</span>
            </div>
          </div>
        </section>

        <section class="employer-dark-band" aria-label="Keunggulan untuk perusahaan">
          <div class="employer-dark-band__inner">
            <div class="stack">
              <h2 class="section-title section-title--on-dark">Bangun tim terbaik dari <em>talenta Sulawesi Tenggara.</em></h2>
              <p class="employer-dark-band__desc">Temukan kandidat siap kerja lintas 17 Kabupaten/Kota dengan proses verifikasi legalitas sekali di awal dan pengelolaan pelamar yang transparan.</p>
              <div class="row-wrap" style="padding-top:6px">
                <a href="#01a" class="btn btn-lg btn-on-dark" data-nav="01a" data-set-role="employer"><span>Daftar Perusahaan</span>${icon('arrow-right')}</a>
                <a href="#07a" class="btn btn-lg btn-on-dark-outline" data-nav="07a">Syarat NIB &amp; NPWP</a>
              </div>
            </div>
            <div class="numbered-pillars">
              <div class="pillar-item">
                <h3>01 · Verifikasi Legalitas Sekali</h3>
                <p>Ajukan NIB (OSS), NPWP perusahaan, dan kontak PIC resmi untuk memperoleh lencana Terverifikasi Disnakertrans.</p>
              </div>
              <div class="pillar-item">
                <h3>02 · Lowongan Internal &amp; Eksternal</h3>
                <p>Publikasikan lowongan langsung di SAMUDRA atau arahkan pelamar ke portal karir perusahaan Anda.</p>
              </div>
              <div class="pillar-item">
                <h3>03 · Triase &amp; Rekap Skill Gap</h3>
                <p>Tandai kandidat Dilanjutkan / Tidak Dilanjutkan dan bantu Disnakertrans memetakan kebutuhan pelatihan daerah.</p>
              </div>
            </div>
          </div>
        </section>

        <section class="candidate-white-band" aria-label="Keunggulan untuk pencari kerja">
          <div class="candidate-white-band__inner">
            <div class="candidate-top-split">
              <div class="stack">
                <h2 class="section-title">Temukan pekerjaan yang <em>tepat dan aman.</em></h2>
                <p class="sec">Cari lowongan terkurasi tanpa wajib login, lihat rentang gaji dan syarat sejak awal, lalu lamar dengan Profil SAMUDRA.</p>
                <div class="row-wrap" style="padding-top:6px">
                  <a href="#01a" class="btn btn-lg btn-primary" data-nav="01a"><span>Daftar Gratis</span>${icon('arrow-right')}</a>
                  <a href="#04a" class="btn btn-lg btn-secondary" data-nav="04a">Cari Lowongan</a>
                </div>
              </div>
              <div class="preview-window-frame">
                <div class="preview-window-inner">
                  <div class="preview-search-bar">
                    <input type="text" id="s00-quick-search" placeholder="Operator, Admin, K3 · Seluruh Indonesia / Sultra" aria-label="Cari cepat lowongan" />
                    <a href="#04a" data-nav="04a" style="font-size:13px;font-weight:600">Cari</a>
                  </div>
                  <div class="mini-job-row">
                    <div>
                      <div class="muted" style="font-size:12px">PT Sulawesi Energi Nusantara</div>
                      <div style="font-weight:700;font-size:15px">Operator Excavator &amp; Alat Berat</div>
                      <div class="sec" style="font-size:12.5px">Kab. Konawe (74.02) · Rp 5,5 - 7,2 jt/bln · Cocok 92%</div>
                    </div>
                    <button type="button" class="btn btn-sm btn-primary btn-row-w" data-start-apply="job-1">Lamar</button>
                  </div>
                  <div class="mini-job-row">
                    <div>
                      <div class="muted" style="font-size:12px">PT Pelabuhan Kendari Mandiri</div>
                      <div style="font-weight:700;font-size:15px">Staf Administrasi Keuangan &amp; Pajak</div>
                      <div class="sec" style="font-size:12.5px">Kota Kendari (74.71) · Rp 4,2 - 5,0 jt/bln · Terverifikasi</div>
                    </div>
                    <button type="button" class="btn btn-sm btn-primary btn-row-w" data-start-apply="job-4">Lamar</button>
                  </div>
                </div>
              </div>
            </div>

            <div class="candidate-feats-grid">
              <div class="feat-item"><h4><span class="feat-num mono">01</span> Lowongan terkurasi bebas pungli</h4><p>Setiap perusahaan melewati verifikasi NIB dan NPWP oleh Disnakertrans, lengkap dengan tombol lapor lowongan bermasalah.</p></div>
              <div class="feat-item"><h4><span class="feat-num mono">02</span> Verifikasi KTP aman sesuai UU PDP</h4><p>OCR lokal membaca NIK 16 digit (prefix 74 / domisili Sultra) lalu langsung menghapus foto KTP secara otomatis.</p></div>
              <div class="feat-item"><h4><span class="feat-num mono">03</span> Profil SAMUDRA tanpa wajib CV PDF</h4><p>Pelamar sektor formal maupun informal dapat melamar resmi cukup dengan melengkapi profil terstruktur.</p></div>
              <div class="feat-item"><h4><span class="feat-num mono">04</span> Proses jujur dan jelas sejak awal</h4><p>Alur di website selesai saat konfirmasi ID Referensi terbit; seleksi lanjutan dihubungi langsung oleh HR perusahaan.</p></div>
            </div>
          </div>
        </section>

        <section class="jobfair-band" id="event-jobfair" aria-label="Event Job Fair Sulawesi Tenggara">
          <div class="jobfair-band__inner">
            <div class="jobfair-band__head">
              <div class="stack-sm" style="gap:8px">
                <span class="jobfair-kicker">AGENDA RESMI DISNAKERTRANS SULAWESI TENGGARA</span>
                <h2 class="section-title">Event Job Fair <em>Sulawesi Tenggara.</em></h2>
                <p class="sec" style="max-width:680px">Bursa kerja resmi gratis di berbagai kabupaten dan kota. Lengkapi Profil CV SAMUDRA sebelum hadir untuk mempercepat proses wawancara langsung.</p>
              </div>
              <a href="#04a" class="btn btn-md btn-secondary" data-nav="04a"><span>Lihat Lowongan Aktif</span>${icon('arrow-right')}</a>
            </div>
            <div class="jobfair-grid">
              ${JOB_FAIRS.map(ev => {
                const joined = state.rsvpEventIds.includes(ev.id);
                return `
                  <article class="jobfair-card">
                    <div class="jobfair-card__media">
                      ${ev.image
                        ? `<img class="jobfair-card__img" src="${ev.image}" alt="${ev.imageAlt || ev.title}" width="720" height="405" loading="lazy" />`
                        : `<div class="jobfair-card__fallback">${icon('calendar')}<span>Foto Dokumentasi Job Fair</span></div>`}
                    </div>
                    <div class="jobfair-card__content">
                      <div class="stack-sm" style="gap:12px">
                        <div class="row-wrap" style="gap:8px">
                          <span class="status-text ${ev.statusTone === 'success' ? 'status-text-success' : 'status-text-warning'}">${ev.status}</span>
                          <span class="status-text status-text-neutral">${ev.tag}</span>
                        </div>
                        <h3 style="font-size:18px;line-height:1.3">${ev.title}</h3>
                        <div class="stack-sm" style="gap:6px">
                          <div class="job-meta-item" style="font-size:13px;font-weight:500">${icon('calendar', 'icon-sm')}<span>${ev.date}</span></div>
                          <div class="job-meta-item" style="font-size:13px;font-weight:500">${icon('map-pin', 'icon-sm')}<span>${ev.location}</span></div>
                        </div>
                        <p class="sec" style="font-size:13.5px;line-height:1.55">${ev.desc}</p>
                      </div>
                      <div>
                        <button type="button" class="btn btn-sm ${joined ? 'btn-soft' : (ev.primary ? 'btn-primary' : 'btn-secondary')}" data-open-event="${ev.id}">
                          <span>${joined ? 'Terdaftar Hadir' : ev.cta}</span>${icon(joined ? 'check-circle' : 'arrow-right', 'icon-sm')}
                        </button>
                      </div>
                    </div>
                  </article>`;
              }).join('')}
            </div>
          </div>
        </section>

        <section class="faq-band" aria-label="Pertanyaan umum">
          <div class="faq-band__head">
            <span class="faq-kicker">FAQ</span>
            <h2 class="section-title">Pertanyaan yang <em>sering diajukan.</em></h2>
          </div>
          ${faqs.map(f => `
            <details class="faq-item" ${f.open ? 'open' : ''}>
              <summary><span>${f.q}</span>${icon('plus', 'icon-sm')}</summary>
              <p>${f.a}</p>
            </details>`).join('')}
        </section>

        <section class="closing-sprint" aria-label="Ajakan mulai">
          <div class="closing-sprint__inner">
            <h2 class="section-title section-title--on-dark">Siap melangkah ke <em>peluang berikutnya?</em></h2>
            <p>Peluang kerja terverifikasi atau kandidat lokal terbaik, keduanya dimulai di sini.</p>
            <div class="row-wrap" style="justify-content:center;gap:12px">
              <a href="#04a" class="btn btn-lg btn-on-dark" data-nav="04a"><span>Cari Lowongan</span>${icon('arrow-right')}</a>
              <a href="#01a" class="btn btn-lg btn-on-dark-outline" data-nav="01a" data-set-role="employer">Pasang Lowongan Gratis</a>
            </div>
          </div>
        </section>

        <footer class="site-footer site-footer--seamless">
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
        </footer>
      </main>`;
  };
})();
