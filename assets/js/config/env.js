(function (global) {
  "use strict";
  global.IHSANKU = global.IHSANKU || {};

  var basePath = document.documentElement.getAttribute("data-base-path") || ".";
  basePath = basePath.replace(/\/+$/, "");

  global.IHSANKU.ENV = {
    APP_NAME: "IHSANKU",
    APP_SUBTITLE: "Sistem Informasi Pesantren Terpadu",
    VERSION: "1.0.0-web",
    USE_MOCK_API: true,
    STORAGE_PREFIX: "ihsanku_web_v1_",
    BASE_PATH: basePath,
    OFFLINE_SYNC_SIMULATION: true
  };

  /**
   * Resolve relative URL safely from current HTML page depth (works on file:// and http://).
   */
  global.IHSANKU.resolveUrl = function (relPath) {
    if (!relPath) return basePath + "/index.html";
    var clean = String(relPath).replace(/^\/+/, "");
    return basePath + "/" + clean;
  };
})(window);
