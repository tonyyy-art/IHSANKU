(function (global) {
  "use strict";
  global.IHSANKU = global.IHSANKU || {};
  var prefix = global.IHSANKU.ENV.STORAGE_PREFIX;

  function get(key, fallback) {
    try {
      var raw = window.localStorage.getItem(prefix + key);
      if (raw === null) return fallback;
      return JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }

  function set(key, value) {
    try {
      window.localStorage.setItem(prefix + key, JSON.stringify(value));
      return true;
    } catch (e) {
      return false;
    }
  }

  function remove(key) {
    try {
      window.localStorage.removeItem(prefix + key);
    } catch (e) {}
  }

  function listKeys() {
    var out = [];
    try {
      for (var i = 0; i < window.localStorage.length; i++) {
        var k = window.localStorage.key(i);
        if (k && k.indexOf(prefix) === 0) out.push(k);
      }
    } catch (e) {}
    return out;
  }

  global.IHSANKU.storage = {
    get: get,
    set: set,
    remove: remove,
    listKeys: listKeys
  };
})(window);
