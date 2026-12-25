(function (global) {
  "use strict";
  global.IHSANKU = global.IHSANKU || {};
  var store = global.IHSANKU.store;

  function enqueue(type, summary) {
    var state = store.get();
    var isOnline = state.networkOnline;
    var item = {
      id: "SYNC-" + Math.floor(1000 + Math.random() * 9000),
      type: type,
      summary: summary,
      createdAt: new Date().toISOString(),
      status: isOnline ? "Synced" : "Pending"
    };
    store.update(function (s) {
      s.syncQueue.unshift(item);
      if (s.syncQueue.length > 30) s.syncQueue = s.syncQueue.slice(0, 30);
    });
    return item;
  }

  function flushPending() {
    var count = 0;
    store.update(function (s) {
      s.networkOnline = true;
      s.syncQueue.forEach(function (item) {
        if (item.status === "Pending") {
          item.status = "Synced";
          item.syncedAt = new Date().toISOString();
          count++;
        }
      });
    });
    return count;
  }

  function pendingCount() {
    var s = store.get();
    return s.syncQueue.filter(function (i) { return i.status === "Pending"; }).length;
  }

  function setOnline(flag) {
    store.update(function (s) {
      s.networkOnline = !!flag;
    });
  }

  global.IHSANKU.sync = {
    enqueue: enqueue,
    flushPending: flushPending,
    pendingCount: pendingCount,
    setOnline: setOnline
  };
})(window);
