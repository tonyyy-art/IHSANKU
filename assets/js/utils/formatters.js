(function (global) {
  "use strict";
  global.IHSANKU = global.IHSANKU || {};

  var MONTHS_ID = [
    "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
    "Jul", "Agu", "Sep", "Okt", "Nov", "Des"
  ];

  function formatRupiah(amount) {
    var num = Number(amount || 0);
    var sign = num < 0 ? "-" : "";
    var abs = Math.round(Math.abs(num)).toString();
    var formatted = abs.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return sign + "Rp " + formatted;
  }

  function formatDateId(isoOrDate) {
    if (!isoOrDate) return "-";
    var d = new Date(isoOrDate);
    if (isNaN(d.getTime())) return String(isoOrDate);
    var day = String(d.getDate()).padStart(2, "0");
    var mon = MONTHS_ID[d.getMonth()];
    var yr = d.getFullYear();
    return day + " " + mon + " " + yr;
  }

  function formatDateTimeId(isoOrDate) {
    if (!isoOrDate) return "-";
    var d = new Date(isoOrDate);
    if (isNaN(d.getTime())) return String(isoOrDate);
    var hh = String(d.getHours()).padStart(2, "0");
    var mm = String(d.getMinutes()).padStart(2, "0");
    return formatDateId(d) + ", " + hh + ":" + mm;
  }

  function todayIso() {
    var d = new Date();
    var yr = d.getFullYear();
    var mon = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return yr + "-" + mon + "-" + day;
  }

  function getInitials(name) {
    if (!name) return "IH";
    var parts = String(name).replace(/[^a-zA-Z0-9\s]/g, "").trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }

  function calcFinalGrade(tugas, uts, uas) {
    var t = Number(tugas || 0);
    var u1 = Number(uts || 0);
    var u2 = Number(uas || 0);
    return Math.round((t * 0.3 + u1 * 0.3 + u2 * 0.4) * 10) / 10;
  }

  function gradePredicate(score) {
    var s = Number(score || 0);
    if (s >= 90) return "A";
    if (s >= 82) return "A-";
    if (s >= 76) return "B+";
    if (s >= 70) return "B";
    if (s >= 60) return "C";
    return "D";
  }

  global.IHSANKU.fmt = {
    rupiah: formatRupiah,
    date: formatDateId,
    datetime: formatDateTimeId,
    todayIso: todayIso,
    initials: getInitials,
    calcFinalGrade: calcFinalGrade,
    gradePredicate: gradePredicate
  };
})(window);
