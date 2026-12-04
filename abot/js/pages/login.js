(function () {
  window.ABOTPages = window.ABOTPages || {};
  window.ABOTPages.login = function () {
    return `<div class="w"><div class="two"><div class="box">
      <h1 style="margin-top:0">Welcome to ABOT</h1><h3>Create an account or log in to buy, sell, and learn.</h3>
      <p class="mu">Connect with farmers and buyers, discover local products, and explore practical farming information.</p>
      <p><b>Buy local. Sell your harvest. Learn together.</b></p>
    </div><form data-f="login" class="fm"><h2 style="margin-top:0">Log in to your account</h2>
      <label>Username<input name="user" required autocomplete="username"></label>
      <label>Password<input name="pass" type="password" required autocomplete="current-password"></label>
      <button class="btn">Log in</button><p class="err" id="er"></p><p>New to ABOT?</p>
      <a class="btn o" href="#signup" style="text-align:center">Create an account</a>
    </form></div></div>`;
  };
})();
