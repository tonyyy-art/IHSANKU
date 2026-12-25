(function (global) {
  "use strict";
  global.IHSANKU = global.IHSANKU || {};
  var storage = global.IHSANKU.storage;
  var STATE_KEY = "app_state";

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadState() {
    var saved = storage.get(STATE_KEY, null);
    if (!saved || typeof saved !== "object") {
      var fresh = deepClone(global.IHSANKU.DEFAULT_STATE);
      storage.set(STATE_KEY, fresh);
      return fresh;
    }
    // Ensure new default keys exist if upgraded
    var defaults = global.IHSANKU.DEFAULT_STATE;
    Object.keys(defaults).forEach(function (k) {
      if (typeof saved[k] === "undefined") {
        saved[k] = deepClone(defaults[k]);
      }
    });
    return saved;
  }

  function saveState(state) {
    storage.set(STATE_KEY, state);
    return state;
  }

  function update(mutator) {
    var state = loadState();
    mutator(state);
    return saveState(state);
  }

  function resetAll() {
    var fresh = deepClone(global.IHSANKU.DEFAULT_STATE);
    storage.set(STATE_KEY, fresh);
    return fresh;
  }

  function getStudentById(id) {
    var state = loadState();
    return state.students.find(function (s) { return s.id === id; }) || state.students[0];
  }

  global.IHSANKU.store = {
    get: loadState,
    save: saveState,
    update: update,
    reset: resetAll,
    getStudentById: getStudentById
  };
})(window);
