/* Screens 01A-01D: Auth (Daftar, OTP 6 Digit, Masuk, Reset Password) */
(function () {
  const { state, getJob, getCompany, escapeHtml } = window.SamudraStore;
  const icon = window.SamudraIcon;

  window.SamudraScreens = window.SamudraScreens || {};

  function pendingApplyBanner(mode) {
    if (!state.pendingApply) return '';
    const job = getJob(state.pendingApply.jobId);
    const co = getCompany(job.companyId);
    const alt = mode === 'login'
      ? 'Belum punya akun? <a href="#01a" data-nav="01a" style="font-weight:700;text-decoration:underline;color:inherit">Buat akun gratis</a>.'
      : 'Sudah punya akun? <a href="#01c" data-nav="01c" style="font-weight:700;text-decoration:underline;color:inherit">Masuk di sini</a>.';
    const actionText = mode === 'login' ? 'Masuk' : 'Buat akun Pencari Kerja';
    return `
      <div class="notice notice-info" role="status">
        ${icon('info')}
        <span>${actionText} untuk melanjutkan lamaran ke <strong>${escapeHtml(job.title)}</strong> (${escapeHtml(co.name)}). ${alt}</span>
      </div>`;
  }

  function roleSwitch() {
    return `
      <div class="role-switch" role="tablist" aria-label="Pilih peran akun">
        <button type="button" class="role-switch__btn ${state.authRole === 'seeker' ? 'is-active' : ''}" data-auth-role="seeker">Pencari Kerja</button>
        <button type="button" class="role-switch__btn ${state.authRole === 'employer' ? 'is-active' : ''}" data-auth-role="employer">Perusahaan</button>
      </div>`;
  }

  window.SamudraScreens['01a'] = function () {
    return `
      <main id="main-content" class="page-shell">
        <section class="auth-stage">
          <div class="auth-header">
            <h1>Mulai langkah <em>karier Anda</em></h1>
            <p class="sec">Satu akun gratis untuk melamar lowongan terverifikasi di seluruh Indonesia (prioritas Sulawesi Tenggara).</p>
          </div>
          <form class="auth-card" data-form="01a">
            ${pendingApplyBanner('register')}
            ${roleSwitch()}
            <div class="field">
              <label class="field-label" for="reg-email">Email aktif</label>
              <input class="input" id="reg-email" type="email" autocomplete="email" value="${state.user.email}" required />
            </div>
            <div class="field">
              <label class="field-label" for="reg-pass">Kata sandi</label>
              <div class="input-wrap">
                <input class="input has-suffix" id="reg-pass" type="password" autocomplete="new-password" value="Sultra2026!" required />
                <button type="button" class="input-suffix-btn" data-toggle-pass="reg-pass">Tampilkan</button>
              </div>
            </div>
            <div class="field">
              <label class="field-label" for="reg-pass2">Ulangi kata sandi</label>
              <input class="input" id="reg-pass2" type="password" autocomplete="new-password" value="Sultra2026!" required />
            </div>
            <label class="checkbox-row" for="reg-pdp">
              <input type="checkbox" id="reg-pdp" checked required />
              <span>Saya menyetujui Syarat Layanan dan pemrosesan data pribadi sesuai UU PDP.</span>
            </label>
            <div class="turnstile-box">
              <span class="turnstile-box__left">${icon('check-circle')}<span>Terverifikasi aman</span></span>
              <span>Cloudflare Turnstile</span>
            </div>
            <button type="submit" class="btn btn-lg btn-primary btn-full"><span>Daftar &amp; Kirim Kode OTP</span>${icon('arrow-right')}</button>
            <div class="auth-card-foot">Sudah punya akun? <a href="#01c" data-nav="01c">Masuk di sini</a></div>
          </form>
        </section>
      </main>`;
  };

  window.SamudraScreens['01b'] = function () {
    const digits = ['4', '8', '2', '9', '1', ''];
    return `
      <main id="main-content" class="page-shell">
        <section class="auth-stage">
          <div class="auth-header">
            <h1>Cek kotak masuk <em>email Anda</em></h1>
            <p class="sec">Kami mengirim kode 6 digit via Resend ke <strong>${state.user.email}</strong>. Berlaku 10 menit.</p>
          </div>
          <form class="auth-card" data-form="01b">
            <div class="field">
              <label class="field-label" for="otp-0">Kode verifikasi 6 digit</label>
              <div class="otp-row">
                ${digits.map((d, i) => `<input id="otp-${i}" class="otp-box ${d ? 'is-filled' : ''}" type="text" inputmode="numeric" maxlength="1" value="${d}" placeholder="-" aria-label="Digit OTP ke-${i + 1}" />`).join('')}
              </div>
            </div>
            <button type="submit" class="btn btn-lg btn-primary btn-full"><span>Verifikasi &amp; Lanjut ke KTP</span>${icon('arrow-right')}</button>
            <div class="auth-card-foot">Belum menerima email? <a href="#01b" data-toast="Kode OTP baru telah dikirim ke email Anda.">Kirim ulang kode (00:45)</a></div>
          </form>
          <p class="muted" style="margin-top:16px;font-size:13px">Periksa folder Spam atau Promosi jika email belum muncul dalam 1 menit.</p>
        </section>
      </main>`;
  };

  window.SamudraScreens['01c'] = function () {
    return `
      <main id="main-content" class="page-shell">
        <section class="auth-stage">
          <div class="auth-header">
            <h1>Selamat datang <em>kembali</em></h1>
            <p class="sec">Masuk ke akun SAMUDRA Anda menggunakan Email dan kata sandi (tanpa OTP saat login).</p>
          </div>
          <form class="auth-card" data-form="01c">
            ${pendingApplyBanner('login')}
            ${roleSwitch()}
            <div class="field">
              <label class="field-label" for="login-email">Email terdaftar</label>
              <input class="input" id="login-email" type="email" autocomplete="email" value="${state.user.email}" required />
            </div>
            <div class="field">
              <div class="field-label"><label for="login-pass">Kata sandi</label><a href="#01d" data-nav="01d" style="font-size:12px">Lupa kata sandi?</a></div>
              <div class="input-wrap">
                <input class="input has-suffix" id="login-pass" type="password" autocomplete="current-password" value="Sultra2026!" required />
                <button type="button" class="input-suffix-btn" data-toggle-pass="login-pass">Tampilkan</button>
              </div>
            </div>
            <button type="submit" class="btn btn-lg btn-primary btn-full"><span>Masuk</span>${icon('arrow-right')}</button>
            <div class="auth-card-foot">Belum punya akun? <a href="#01a" data-nav="01a">Daftar gratis sekarang</a></div>
          </form>
        </section>
      </main>`;
  };

  window.SamudraScreens['01d'] = function () {
    return `
      <main id="main-content" class="page-shell">
        <section class="auth-stage">
          <div class="auth-header">
            <h1>Atur ulang <em>kata sandi</em></h1>
            <p class="sec">Masukkan email terdaftar untuk menerima kode OTP pengaturan ulang kata sandi.</p>
          </div>
          <form class="auth-card" data-form="01d">
            <div class="field">
              <label class="field-label" for="reset-email">Email terdaftar</label>
              <input class="input" id="reset-email" type="email" autocomplete="email" value="${state.user.email}" required />
            </div>
            <button type="submit" class="btn btn-lg btn-primary btn-full"><span>Kirim Kode OTP Reset</span>${icon('arrow-right')}</button>
            <div class="auth-card-foot"><a href="#01c" data-nav="01c">Kembali ke halaman Masuk</a></div>
          </form>
        </section>
      </main>`;
  };
})();
