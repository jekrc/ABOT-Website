(function () {
  window.ABOTPages = window.ABOTPages || {};

  window.ABOTPages.login = function (c) {
    const E = c.E;
    let remembered = "";
    try {
      remembered = localStorage.getItem("abot-remember") || "";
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
              <input name="remember" type="checkbox"${remembered ? " checked" : ""}>
              <span>Remember me</span>
            </label>
            <a class="li-forgot" href="#forgot">Forgot Password?</a>
          </div>

          <p class="li-err" id="er" role="alert"></p>

          <button type="submit" class="li-submit">Log in</button>
        </form>

        <p class="li-signup-link">Don’t have an account? <a href="#signup">Sign up</a></p>
      </div>
    </div>`;
  };
})();
