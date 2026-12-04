(function () {
  window.ABOTPages = window.ABOTPages || {};
  window.ABOTPages.signup = function () {
    const roleOption = function (role, checked) {
      return `<label class="row" style="font-weight:400;margin:0"><input type="radio" name="role" value="${role}" style="width:auto"${checked ? ' checked' : ''}> ${role[0].toUpperCase() + role.slice(1)}</label>`;
    };
    return `<div class="w"><h1>Create your ABOT account</h1>
      <p class="lead">Choose your role, then enter your details. Fields are required unless marked optional.</p>
      <div class="two"><form data-f="signup" class="fm"><div class="row" style="margin:0"><b>I am joining as a</b>${roleOption('farmer', true)}${roleOption('buyer', false)}</div>
        <label>Full name<input name="name" required></label>
        <label>Contact number<input name="phone" placeholder="09XX XXX XXXX" required></label>
        <label>Username<input name="user" required autocomplete="username"></label>
        <label>Email address (optional)<input name="email" type="email"></label>
        <label>Password<input name="pass" type="password" required autocomplete="new-password"></label>
        <button class="btn">Create account</button><p class="err" id="er"></p><a href="#login">Already registered? Log in →</a>
      </form><aside class="box"><h3>For farmers</h3><p>Post your products, share contact details, and receive order requests.</p>
        <h3>For buyers</h3><p>Find agricultural products and submit an order request directly to a farmer.</p>
        <h3>Your contact details</h3><p>Use a contact number where farmers or buyers can reach you.</p>
      </aside></div></div>`;
  };
})();
