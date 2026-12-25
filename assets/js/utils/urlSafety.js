(function (global) {
  "use strict";
  global.IHSANKU = global.IHSANKU || {};

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function isSafeHref(url) {
    if (!url || typeof url !== "string") return false;
    var trimmed = url.trim();
    if (trimmed.indexOf("javascript:") === 0 || trimmed.indexOf("data:") === 0) return false;
    return true;
  }

  function getQueryParam(name) {
    try {
      var params = new URLSearchParams(window.location.search);
      return params.get(name);
    } catch (e) {
      return null;
    }
  }

  global.IHSANKU.escapeHtml = escapeHtml;
  global.IHSANKU.isSafeHref = isSafeHref;
  global.IHSANKU.getQueryParam = getQueryParam;
})(window);
