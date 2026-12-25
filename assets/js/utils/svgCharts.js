(function (global) {
  "use strict";
  global.IHSANKU = global.IHSANKU || {};
  var esc = global.IHSANKU.escapeHtml;

  /**
   * Horizontal or vertical clean SVG bar chart
   */
  function renderBarChart(items, options) {
    options = options || {};
    var height = options.height || 220;
    var barColor = options.barColor || "#0d9488";
    var unit = options.unit || "";
    var maxVal = options.maxValue || Math.max.apply(null, items.map(function (i) { return i.value; }).concat([1]));
    var w = 560;
    var padLeft = 36;
    var padBottom = 38;
    var padTop = 22;
    var chartW = w - padLeft - 16;
    var chartH = height - padTop - padBottom;
    var gap = 14;
    var bw = Math.max(20, (chartW - gap * (items.length - 1)) / Math.max(1, items.length));

    var gridLines = "";
    for (var g = 0; g <= 4; g++) {
      var gy = padTop + (chartH / 4) * g;
      var gv = Math.round(maxVal - (maxVal / 4) * g);
      gridLines += '<line x1="' + padLeft + '" y1="' + gy + '" x2="' + (w - 16) + '" y2="' + gy + '" stroke="#e2e8f0" stroke-dasharray="3,3" stroke-width="1"/>';
      gridLines += '<text x="' + (padLeft - 6) + '" y="' + (gy + 4) + '" text-anchor="end" font-size="10" fill="#64748b">' + gv + '</text>';
    }

    var bars = items.map(function (item, idx) {
      var bh = Math.max(2, (item.value / maxVal) * chartH);
      var bx = padLeft + idx * (bw + gap);
      var by = padTop + chartH - bh;
      var color = item.color || barColor;
      return (
        '<g>' +
          '<rect x="' + bx + '" y="' + by + '" width="' + bw + '" height="' + bh + '" rx="6" fill="' + color + '"/>' +
          '<text x="' + (bx + bw / 2) + '" y="' + (by - 6) + '" text-anchor="middle" font-size="10" font-weight="600" fill="#334155">' + esc(item.display || (item.value + unit)) + '</text>' +
          '<text x="' + (bx + bw / 2) + '" y="' + (padTop + chartH + 18) + '" text-anchor="middle" font-size="10" fill="#475569">' + esc(item.label) + '</text>' +
        '</g>'
      );
    }).join("");

    return '<svg viewBox="0 0 ' + w + ' ' + height + '" class="w-full h-auto" role="img" aria-label="Grafik batang">' + gridLines + bars + '</svg>';
  }

  /**
   * Pure SVG Donut Chart
   */
  function renderDonutChart(segments, centerLabel, centerValue) {
    var size = 180;
    var r = 64;
    var cx = size / 2;
    var cy = size / 2;
    var circ = 2 * Math.PI * r;
    var total = segments.reduce(function (s, seg) { return s + (seg.value || 0); }, 0) || 1;
    var offset = 0;

    var circles = segments.map(function (seg) {
      var frac = (seg.value || 0) / total;
      var dash = frac * circ;
      var html =
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + seg.color +
        '" stroke-width="22" stroke-dasharray="' + dash.toFixed(2) + ' ' + circ.toFixed(2) +
        '" stroke-dashoffset="' + (-offset).toFixed(2) + '" transform="rotate(-90 ' + cx + ' ' + cy + ')"/>';
      offset += dash;
      return html;
    }).join("");

    var legend = segments.map(function (seg) {
      var pct = Math.round(((seg.value || 0) / total) * 100);
      return (
        '<div class="flex items-center justify-between text-xs gap-3">' +
          '<span class="flex items-center gap-2 text-slate-600">' +
            '<span class="w-2.5 h-2.5 rounded-full inline-block" style="background:' + seg.color + '"></span>' +
            esc(seg.label) +
          '</span>' +
          '<span class="font-semibold text-slate-800">' + esc(seg.value) + ' (' + pct + '%)</span>' +
        '</div>'
      );
    }).join("");

    return (
      '<div class="flex flex-col sm:flex-row items-center gap-5">' +
        '<svg viewBox="0 0 ' + size + ' ' + size + '" class="w-40 h-40 shrink-0" role="img" aria-label="Grafik donut">' +
          '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#f1f5f9" stroke-width="22"/>' +
          circles +
          '<text x="' + cx + '" y="' + (cy - 4) + '" text-anchor="middle" font-size="20" font-weight="700" fill="#0f172a">' + esc(centerValue || total) + '</text>' +
          '<text x="' + cx + '" y="' + (cy + 14) + '" text-anchor="middle" font-size="10" fill="#64748b">' + esc(centerLabel || "Total") + '</text>' +
        '</svg>' +
        '<div class="w-full space-y-2">' + legend + '</div>' +
      '</div>'
    );
  }

  /**
   * Crisp deterministic QR-like SVG matrix (offline demo representation)
   */
  function renderQrSvg(seedText, size) {
    size = size || 132;
    var n = 21;
    var hash = 2166136261;
    var str = String(seedText || "IHSANKU-DEMO");
    for (var i = 0; i < str.length; i++) {
      hash ^= str.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }

    function isFinder(r, c) {
      var corners = [[0, 0], [0, n - 7], [n - 7, 0]];
      for (var k = 0; k < corners.length; k++) {
        var cr = corners[k][0], cc = corners[k][1];
        if (r >= cr && r < cr + 7 && c >= cc && c < cc + 7) {
          var dr = r - cr, dc = c - cc;
          if (dr === 0 || dr === 6 || dc === 0 || dc === 6) return 1;
          if (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4) return 1;
          return 0;
        }
      }
      return -1;
    }

    var rects = "";
    var seed = hash >>> 0;
    for (var r = 0; r < n; r++) {
      for (var c = 0; c < n; c++) {
        var f = isFinder(r, c);
        var filled = false;
        if (f === 1) {
          filled = true;
        } else if (f === 0) {
          filled = false;
        } else {
          seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
          filled = (seed & 3) !== 0 && (seed & 1) === 1 || ((r + c) % 5 === 0 && (seed & 2) === 0);
        }
        if (filled) {
          rects += '<rect x="' + (c + 2) + '" y="' + (r + 2) + '" width="1" height="1" fill="#0f172a"/>';
        }
      }
    }

    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + (n + 4) + ' ' + (n + 4) + '" width="' + size + '" height="' + size + '" class="rounded-lg bg-white border border-slate-200" role="img" aria-label="QR Code Demo">' +
        '<rect width="' + (n + 4) + '" height="' + (n + 4) + '" fill="#ffffff"/>' +
        rects +
      '</svg>'
    );
  }

  /**
   * Schematic Dormitory Map SVG for Patrol LBS page (offline, zero external tiles)
   */
  function renderDormMapSvg(checkpoints, activeId) {
    var w = 600, h = 300;
    var buildings = [
      { label: "Masjid Al-Ihsan", x: 225, y: 26, bw: 150, bh: 56, fill: "#ccfbf1", stroke: "#0f766e" },
      { label: "Gedung Al-Fatih", x: 42, y: 112, bw: 155, bh: 74, fill: "#fef3c7", stroke: "#d97706" },
      { label: "Gedung An-Nur", x: 403, y: 112, bw: 155, bh: 74, fill: "#e0f2fe", stroke: "#0284c7" },
      { label: "Kantin & Koperasi", x: 42, y: 214, bw: 155, bh: 58, fill: "#f1f5f9", stroke: "#64748b" },
      { label: "Pos Gerbang Utama", x: 235, y: 220, bw: 130, bh: 52, fill: "#ffe4e6", stroke: "#e11d48" },
      { label: "Klinik / UKS", x: 403, y: 214, bw: 155, bh: 58, fill: "#dcfce7", stroke: "#16a34a" }
    ];

    var bHtml = buildings.map(function (b) {
      return (
        '<rect x="' + b.x + '" y="' + b.y + '" width="' + b.bw + '" height="' + b.bh + '" rx="10" fill="' + b.fill + '" stroke="' + b.stroke + '" stroke-width="1.5"/>' +
        '<text x="' + (b.x + b.bw / 2) + '" y="' + (b.y + b.bh / 2 + 4) + '" text-anchor="middle" font-size="11" font-weight="600" fill="#1e293b">' + esc(b.label) + '</text>'
      );
    }).join("");

    var paths =
      '<path d="M 300 82 L 300 220 M 197 149 L 403 149 M 197 243 L 235 243 M 365 243 L 403 243" stroke="#cbd5e1" stroke-width="8" stroke-linecap="round"/>' +
      '<path d="M 300 82 L 300 220 M 197 149 L 403 149" stroke="#ffffff" stroke-width="2" stroke-dasharray="6,6"/>';

    var pins = checkpoints.map(function (cp) {
      var isAct = cp.id === activeId;
      var fill = cp.checkedIn ? "#059669" : (isAct ? "#d97706" : "#475569");
      return (
        '<g class="cursor-pointer">' +
          (isAct ? '<circle cx="' + cp.mapX + '" cy="' + cp.mapY + '" r="16" fill="' + fill + '" opacity="0.22"/>' : '') +
          '<circle cx="' + cp.mapX + '" cy="' + cp.mapY + '" r="9" fill="' + fill + '" stroke="#ffffff" stroke-width="2.5"/>' +
          '<text x="' + cp.mapX + '" y="' + (cp.mapY + 3.5) + '" text-anchor="middle" font-size="8.5" font-weight="700" fill="#ffffff">' + esc(cp.code) + '</text>' +
        '</g>'
      );
    }).join("");

    return (
      '<svg viewBox="0 0 ' + w + ' ' + h + '" class="w-full h-auto rounded-xl bg-slate-100 border border-slate-200" role="img" aria-label="Peta denah patroli asrama">' +
        paths + bHtml + pins +
      '</svg>'
    );
  }

  global.IHSANKU.charts = {
    bar: renderBarChart,
    donut: renderDonutChart,
    qr: renderQrSvg,
    dormMap: renderDormMapSvg
  };
})(window);
