(function () {
  window.ABOTPages = window.ABOTPages || {};

  window.ABOTLogin = {
    forgotPassword: function () {
      const notice = document.getElementById('li-notice');
      const err = document.getElementById('er');
      if (err) err.textContent = '';
      if (notice) {
        notice.textContent = 'Demo accounts: Farmer (juan / farm123), Buyer (ben / buy123), Admin (admin / admin123).';
      }
    },
    socialNotice: function (provider) {
      const notice = document.getElementById('li-notice');
      const err = document.getElementById('er');
      if (notice) notice.textContent = '';
      if (err) {
        err.textContent = provider + ' log-in is not enabled in this offline demo. Please use your email or username above.';
      }
    }
  };

  window.ABOTPages.login = function (c) {
    const E = c.E;
    let remembered = '';
    try {
      remembered = localStorage.getItem('abot-remember') || '';
    } catch (e) {}

    return `<div class="li-page">
      <img class="li-bg" src="assets/images/login-bg.png" alt="">
      <a class="li-back" href="#home">&larr; Back to ABOT</a>
      <div class="li-card">
        <img class="li-icon" src="assets/images/login-icon.png" width="68" height="64" alt="">
        <h1 class="li-title">Welcome Back!</h1>
        <p class="li-subtitle">Log in to your account to continue where you left off.</p>

        <form data-f="login" class="li-form">
          <label class="li-field">
            <span>Email address or username</span>
            <input name="user" type="text" placeholder="Type your email or username" value="${E(remembered)}" required autocomplete="username">
          </label>

          <label class="li-field">
            <span>Password</span>
            <input name="pass" type="password" placeholder="Enter your password" required autocomplete="current-password">
          </label>

          <div class="li-row">
            <label class="li-remember">
              <input name="remember" type="checkbox"${remembered ? ' checked' : ''}>
              <span>Remember me</span>
            </label>
            <button type="button" class="li-forgot" onclick="ABOTLogin.forgotPassword()">Forgot Password?</button>
          </div>

          <p class="li-notice" id="li-notice" role="status"></p>
          <p class="li-err" id="er" role="alert"></p>

          <button type="submit" class="li-submit">Log in</button>
        </form>

        <div class="li-or">
          <span class="li-or-line"><img src="assets/images/login-divider-left.svg" width="150" height="1" alt=""></span>
          <span class="li-or-text">Or Log in With</span>
          <span class="li-or-line"><img src="assets/images/login-divider-right.svg" width="150" height="1" alt=""></span>
        </div>

        <div class="li-oauth" aria-label="Social log-in options">
          <button type="button" class="li-oauth-btn" onclick="ABOTLogin.socialNotice('Google')" aria-label="Log in with Google">
            <img class="li-oauth-ring" src="assets/images/oauth-circle-neutral.svg" width="79" height="76" alt="">
            <img class="li-oauth-icon" src="assets/images/oauth-google.png" width="37" height="30" alt="">
          </button>
          <button type="button" class="li-oauth-btn" onclick="ABOTLogin.socialNotice('Facebook')" aria-label="Log in with Facebook">
            <img class="li-oauth-ring" src="assets/images/oauth-circle-facebook.svg" width="79" height="76" alt="">
            <img class="li-oauth-icon" src="assets/images/oauth-facebook.png" width="37" height="30" alt="">
          </button>
          <button type="button" class="li-oauth-btn" onclick="ABOTLogin.socialNotice('Apple')" aria-label="Log in with Apple">
            <img class="li-oauth-ring" src="assets/images/oauth-circle-neutral.svg" width="79" height="76" alt="">
            <img class="li-oauth-icon" src="assets/images/oauth-apple.png" width="37" height="30" alt="">
          </button>
        </div>

        <p class="li-signup-link">Don’t have an account? <a href="#signup">Sign up</a></p>
      </div>
    </div>`;
  };
})();
