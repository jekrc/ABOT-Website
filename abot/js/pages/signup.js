(function () {
  window.ABOTPages = window.ABOTPages || {};

  window.ABOTSignup = {
    selectRole: function (role) {
      window.signupRole = role;
      if (location.hash === '#signup-buyer' || location.hash === '#signup-farmer') {
        history.replaceState(null, '', role === 'buyer' ? '#signup-buyer' : '#signup-farmer');
      }
      const cards = document.querySelectorAll('.su-role-card');
      cards.forEach(function (card) {
        const isSelected = card.dataset.role === role;
        card.classList.toggle('is-selected', isSelected);
        const input = card.querySelector('input[type="radio"]');
        if (input) input.checked = isSelected;
        const radioSlot = card.querySelector('.su-role-radio');
        if (radioSlot) {
          radioSlot.innerHTML = isSelected
            ? '<img class="su-radio-selected" src="assets/images/radio-selected.svg" width="25" height="25" alt="">'
            : '<img class="su-radio-outline" src="assets/images/radio-outline.svg" width="25" height="25" alt=""><img class="su-radio-shade" src="assets/images/radio-shade.svg" width="15" height="15" alt="">';
        }
      });
    },
    socialNotice: function (provider) {
      const err = document.getElementById('er');
      if (err) {
        err.textContent = provider + ' sign-up is not enabled in this offline demo. Please use the form above.';
      }
    }
  };

  window.ABOTPages.signup = function (c) {
    const selectedRole = (c && c.s && c.s.signupRole) === 'buyer' ? 'buyer' : 'farmer';

    const renderRadio = function (isSelected) {
      return isSelected
        ? '<img class="su-radio-selected" src="assets/images/radio-selected.svg" width="25" height="25" alt="">'
        : '<img class="su-radio-outline" src="assets/images/radio-outline.svg" width="25" height="25" alt=""><img class="su-radio-shade" src="assets/images/radio-shade.svg" width="15" height="15" alt="">';
    };

    const roleCard = function (role, title, desc, bullets) {
      const isSelected = selectedRole === role;
      return `<label class="su-role-card${isSelected ? ' is-selected' : ''}" data-role="${role}" onclick="ABOTSignup.selectRole('${role}')">
        <input class="su-sr-only" type="radio" name="role" value="${role}"${isSelected ? ' checked' : ''}>
        <div class="su-role-head">
          <span class="su-role-title">${title}</span>
          <span class="su-role-radio" aria-hidden="true">${renderRadio(isSelected)}</span>
        </div>
        <p class="su-role-desc">${desc}</p>
        <ul class="su-role-list">
          ${bullets.map(function (b) { return `<li>${b}</li>`; }).join('')}
        </ul>
      </label>`;
    };

    return `<div class="su-page">
      <img class="su-bg" src="assets/images/signup-bg.png" alt="">
      <a class="su-back" href="#home">&larr; Back to ABOT</a>
      <div class="su-card">
        <form data-f="signup" class="su-layout">
          <section class="su-left" aria-label="Account role selection">
            <img class="su-create-icon" src="assets/images/signup-create-icon.png" width="68" height="64" alt="">
            <h1 class="su-title">Create your ABOT account</h1>
            <p class="su-subtitle">Choose your role in ABOT. Required fields unless marked optional.</p>
            <div class="su-roles">
              ${roleCard(
                'farmer',
                'I am a Farmer',
                'Post your products, share contact details, and receive order requests.',
                [
                  'Showcase and sell your farm products',
                  'Set your own prices and quantities',
                  'Manage orders and connect with buyers'
                ]
              )}
              ${roleCard(
                'buyer',
                'I am a Buyer',
                'Find agricultural products and submit an order request directly to a farmer.',
                [
                  'Explore crops and products from local farms',
                  'Order fresh produce for delivery or pickup',
                  'Connect with farmers and support local agriculture'
                ]
              )}
            </div>
          </section>

          <div class="su-vdivider" aria-hidden="true">
            <img src="assets/images/signup-divider-v.svg" width="663" height="1" alt="">
          </div>

          <section class="su-right" aria-label="Registration details">
            <div class="su-form">
              <div class="su-fields">
                <label class="su-field">
                  <span>Full name</span>
                  <input name="name" type="text" placeholder="Enter your full name" required>
                </label>
                <label class="su-field">
                  <span>Contact number</span>
                  <input name="phone" type="tel" placeholder="09XX XXX XXXX" required>
                </label>
                <label class="su-field">
                  <span>Username</span>
                  <input name="user" type="text" placeholder="Choose your username" required autocomplete="username">
                </label>
                <label class="su-field">
                  <span>Email address</span>
                  <input name="email" type="email" placeholder="you@example.com">
                </label>
                <label class="su-field su-field-full">
                  <span>Password</span>
                  <input name="pass" type="password" placeholder="Create a password" required autocomplete="new-password">
                </label>
              </div>
              <p class="su-note">Required details must be complete before creating an account.</p>
              <p class="su-err" id="er" role="alert"></p>
              <button type="submit" class="su-submit">Create account</button>
            </div>

            <div class="su-or">
              <span class="su-or-line"><img src="assets/images/signup-divider-h.svg" width="198.577" height="1" alt=""></span>
              <span class="su-or-text">Or Sign Up With</span>
              <span class="su-or-line"><img src="assets/images/signup-divider-h.svg" width="198.577" height="1" alt=""></span>
            </div>

            <div class="su-oauth" aria-label="Social sign-up options">
              <button type="button" class="su-oauth-btn" onclick="ABOTSignup.socialNotice('Google')" aria-label="Sign up with Google">
                <img class="su-oauth-ring" src="assets/images/oauth-circle-neutral.svg" width="79" height="76" alt="">
                <img class="su-oauth-icon" src="assets/images/oauth-google.png" width="37" height="30" alt="">
              </button>
              <button type="button" class="su-oauth-btn" onclick="ABOTSignup.socialNotice('Facebook')" aria-label="Sign up with Facebook">
                <img class="su-oauth-ring" src="assets/images/oauth-circle-facebook.svg" width="79" height="76" alt="">
                <img class="su-oauth-icon" src="assets/images/oauth-facebook.png" width="37" height="30" alt="">
              </button>
              <button type="button" class="su-oauth-btn" onclick="ABOTSignup.socialNotice('Apple')" aria-label="Sign up with Apple">
                <img class="su-oauth-ring" src="assets/images/oauth-circle-neutral.svg" width="79" height="76" alt="">
                <img class="su-oauth-icon" src="assets/images/oauth-apple.png" width="37" height="30" alt="">
              </button>
            </div>

            <p class="su-login-link">Already have an account? <a href="#login">Log in</a></p>
          </section>
        </form>
      </div>
    </div>`;
  };
})();
