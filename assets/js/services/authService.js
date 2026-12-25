(function (global) {
  "use strict";
  global.IHSANKU = global.IHSANKU || {};
  var storage = global.IHSANKU.storage;
  var SESSION_KEY = "auth_session";

  function buildToken(account) {
    return "ihsk_" + account.role + "_" + btoa(account.email + ":" + Date.now()).slice(0, 22);
  }

  function getSession() {
    return storage.get(SESSION_KEY, null);
  }

  function loginWithAccount(account) {
    var session = {
      token: buildToken(account),
      role: account.role,
      id: account.id,
      idLabel: account.idLabel,
      name: account.name,
      email: account.email,
      unit: account.unit,
      loggedInAt: new Date().toISOString()
    };
    storage.set(SESSION_KEY, session);
    return session;
  }

  function login(identifier, password) {
    var cleanId = String(identifier || "").trim().toLowerCase();
    var accounts = global.IHSANKU.DEMO_ACCOUNTS;
    var found = accounts.find(function (a) {
      return a.email.toLowerCase() === cleanId || a.id.toLowerCase() === cleanId || a.role === cleanId;
    });
    if (!found) {
      return { ok: false, message: "Akun tidak ditemukan. Gunakan email/ID dari halaman Akun Demo." };
    }
    if (String(password || "") !== found.password) {
      return { ok: false, message: "Kata sandi salah. Sandi demo: Password123!" };
    }
    return { ok: true, session: loginWithAccount(found) };
  }

  function loginDemoByRole(role) {
    var found = global.IHSANKU.DEMO_ACCOUNTS.find(function (a) { return a.role === role; });
    if (!found) return null;
    return loginWithAccount(found);
  }

  function logout() {
    storage.remove(SESSION_KEY);
  }

  /**
   * Ensure user has a valid session matching requiredRole (auto-logs demo if absent only when user picks demo? No, redirect to login or demo-accounts).
   */
  function requireRole(requiredRole) {
    var session = getSession();
    if (!session) {
      // Redirect gracefully to login with return target
      window.location.href = global.IHSANKU.resolveUrl("pages/auth/demo-accounts.html?required=" + encodeURIComponent(requiredRole));
      return null;
    }
    if (requiredRole && session.role !== requiredRole) {
      // Allow switching transparently via Demo banner or redirect to user's own dashboard
      var roleCfg = global.IHSANKU.ROLES[session.role];
      if (roleCfg) {
        window.location.href = global.IHSANKU.resolveUrl("pages/auth/demo-accounts.html?required=" + encodeURIComponent(requiredRole));
        return null;
      }
    }
    return session;
  }

  global.IHSANKU.auth = {
    getSession: getSession,
    login: login,
    loginDemoByRole: loginDemoByRole,
    logout: logout,
    requireRole: requireRole
  };
})(window);
