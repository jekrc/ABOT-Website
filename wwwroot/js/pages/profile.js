(function () {
  window.ABOTPages = window.ABOTPages || {};

  function splitName(name) {
    const parts = String(name || '').trim().split(/\s+/).filter(Boolean);
    return {
      first: parts.shift() || '',
      last: parts.join(' ')
    };
  }

  function ensureAddresses(me) {
    if (!Array.isArray(me.addresses)) {
      me.addresses = [
        {
          id: 'home',
          title: 'Home',
          name: me.name,
          phone: me.phone,
          address: '12 Mabini St., Quezon City'
        },
        {
          id: 'office',
          title: 'Office',
          name: me.name,
          phone: me.phone,
          address: '88 Ayala Ave, Makati City'
        }
      ];
    }
    if (!me.selectedAddress) me.selectedAddress = 'home';
    return me.addresses;
  }

  window.ABOTPages.profile = function (c) {
    const { s, E } = c;
    const me = s.me;
    const name = splitName(me.name);
    const activeTab = ['personal', 'address', 'password', 'logout'].includes(s.profileTab)
      ? s.profileTab
      : 'personal';
    const addresses = ensureAddresses(me);
    const tabs = [
      ['personal', 'Personal Information', 'PERSONAL INFORMATION'],
      ['address', 'Manage Address', 'MANAGE ADDRESS'],
      ['password', 'Password Manager', 'PASSWORD MANAGER'],
      ['logout', 'Logout', 'LOGOUT']
    ];
    const currentCrumb = tabs.find(function (tab) { return tab[0] === activeTab; })[2];
    const addressCards = addresses.map(function (address) {
      const selected = me.selectedAddress === address.id;
      return `<label class="abot-profile-address-card${selected ? ' is-selected' : ''}" onclick="A.profileAddressSelect('${E(address.id)}')">
        <input type="radio" name="selectedAddress" value="${E(address.id)}"${selected ? ' checked' : ''}>
        <div><div class="abot-profile-address-title">${E(address.title)}</div><div class="abot-profile-address-meta">${E(address.name)} &bull; ${E(address.phone)}</div><div class="abot-profile-address-line">${E(address.address)}</div></div>
      </label>`;
    }).join('');

    return `<div class="figma-profile abot-profile">
      <div class="abot-profile-breadcrumb">HOME / MY ACCOUNT / ${currentCrumb}</div>
      <h1>Account Settings</h1>
      <div class="abot-profile-layout">
        <aside class="abot-profile-tabs" role="tablist" aria-label="Account settings sections">${tabs.map(function (tab) {
          return `<button type="button" class="${activeTab === tab[0] ? 'is-active' : ''}" role="tab" aria-selected="${activeTab === tab[0]}" onclick="profileTab='${tab[0]}';render()">${tab[1]}</button>`;
        }).join('')}</aside>
        <section class="abot-profile-content">
          <div class="abot-profile-panel${activeTab === 'personal' ? ' is-active' : ''}">
            <div class="abot-profile-avatar">
              <img src="${E(me.avatar || 'assets/images/hero-kaboo.png')}" alt="${E(me.name)} profile photo">
              <button type="button" aria-label="Change profile photo" onclick="this.nextElementSibling.click()">&#9998;</button>
              <input type="file" accept="image/*" hidden onchange="A.profileAvatar(this)">
            </div>
            <form data-f="profilePersonal" class="abot-profile-form">
              <div class="abot-profile-form-grid">
                <label>First name*<input name="firstName" value="${E(name.first)}" required></label>
                <label>Last name*<input name="lastName" value="${E(name.last)}" required></label>
                <label class="is-full">Email address*<input name="emailAddress" type="email" value="${E(me.email || '')}" required></label>
                <label class="is-full">Contact number*<input name="contactNumber" type="tel" value="${E(me.phone || '')}" required></label>
                <div class="is-full"><button class="abot-profile-primary" type="submit">Update changes</button></div>
              </div>
            </form>
          </div>

          <div class="abot-profile-panel${activeTab === 'address' ? ' is-active' : ''}">
            <div class="abot-profile-address-list">${addressCards}</div>
            <form data-f="profileAddress" class="abot-profile-form">
              <h2>Add a new address</h2>
              <div class="abot-profile-form-grid">
                <label>Full name<input name="addrFullName" value="${E(me.name)}" required></label>
                <label>Contact number<input name="addrContact" value="${E(me.phone)}" required></label>
                <label class="is-full">Address<input name="addrStreet" placeholder="House/Unit No., Street" required></label>
                <label>Barangay<input name="addrBarangay" placeholder="Enter your barangay"></label>
                <label>City<input name="addrCity" placeholder="Enter your city or municipality" required></label>
                <label>Province<input name="addrProvince" placeholder="Enter your province"></label>
                <label>ZIP code<input name="addrZip" placeholder="4-digit ZIP code" maxlength="4"></label>
                <div class="is-full"><label class="abot-profile-checkbox"><input name="saveAddressNextTime" type="checkbox"><span>Save this information for next time</span></label></div>
                <label class="is-full">Landmark or directions (optional)<textarea name="addrLandmark" placeholder="e.g. Beside the barangay hall, blue gate"></textarea></label>
                <div class="is-full"><button class="abot-profile-primary" type="submit">Save address</button></div>
              </div>
            </form>
          </div>

          <div class="abot-profile-panel${activeTab === 'password' ? ' is-active' : ''}">
            <h2>Password Manager</h2>
            <p>Update your password to keep your ABOT account secure.</p>
            <form data-f="profilePassword" class="abot-profile-password-form">
              <label>Current password*<input name="currentPassword" type="password" required></label>
              <label>New password*<input name="newPassword" type="password" minlength="8" required></label>
              <label>Confirm new password*<input name="confirmPassword" type="password" minlength="8" required></label>
              <button class="abot-profile-primary" type="submit">Update password</button>
            </form>
          </div>

          <div class="abot-profile-panel${activeTab === 'logout' ? ' is-active' : ''}">
            <h2>Logout</h2>
            <p>Are you sure you want to log out?</p>
            <button class="abot-profile-primary" type="button" onclick="A.out()">Yes, Logout</button>
          </div>
        </section>
      </div>
    </div>`;
  };
})();
