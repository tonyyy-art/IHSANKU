(function (global) {
  "use strict";
  global.IHSANKU = global.IHSANKU || {};

  function csvCell(val) {
    var s = String(val == null ? "" : val).replace(/"/g, '""');
    return '"' + s + '"';
  }

  function exportToCsv(filename, headers, rows) {
    var lines = [headers.map(csvCell).join(",")];
    rows.forEach(function (row) {
      lines.push(row.map(csvCell).join(","));
    });
    var csv = "\uFEFF" + lines.join("\r\n");
    var blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  global.IHSANKU.exportToCsv = exportToCsv;
})(window);
