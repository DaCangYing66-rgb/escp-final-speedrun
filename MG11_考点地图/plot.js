/* plot.js：仿 Desmos 的小型滑块画图库（Claude 编写，2026-12-07）。不依赖外部库，file:// 和 GitHub Pages 都能用。
   用法：window.GRAPH["K3.2"] = {xr:[0,100], yr:[0,50], xl:"Q", yl:"P",
           sliders:{a:{min,max,step,val,label}}, draw(p,g){ g.fn(x=>p.a-x,{c:"b",lab:"D"}); g.note("…"); }}
   g 提供：fn(f,o) 曲线 | hline(y,o) | vline(x,o) | seg(x1,y1,x2,y2,o) | point(x,y,o) | fill(f1,f2,x0,x1,o) 两曲线间填色（f 可以是数字）
          | poly([[x,y],…],o) 多边形 | label(x,y,文字,o) | note(文字) 图下方的数值说明
   o 常用：c 颜色（b 蓝 o 橙 g 绿 r 红 p 紫 k 灰，或任意颜色）、lab 标签、dash 虚线、x0/x1 限定曲线范围、op 填色透明度 */
(function () {
  var C = { b: "#2f7fc1", o: "#d9822b", g: "#3a9a5b", r: "#c94a4a", p: "#8a5cc2", k: "#8b9098" };
  var uid = 0;
  function fmt(v) { if (Math.abs(v) >= 1000) return String(Math.round(v)); return String(+(+v).toFixed(2)); }
  function ticks(a, b) {
    var raw = (b - a) / 5, mag = Math.pow(10, Math.floor(Math.log10(raw))), n = raw / mag;
    var st = (n < 1.5 ? 1 : n < 3 ? 2 : n < 7 ? 5 : 10) * mag, t = [];
    for (var v = Math.ceil(a / st) * st; v <= b + 1e-9; v += st) t.push(+v.toFixed(10));
    return t;
  }
  window.PLOT = function (el, G) {
    var W = 520, H = 320, L = 46, R = 16, T = 14, B = 36, id = "pc" + (++uid);
    var p = {}, k;
    for (k in G.sliders || {}) p[k] = G.sliders[k].val;
    el.classList.add("plot");
    el.innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '"></svg><div class="pnote"></div><div class="psl"></div>';
    var svg = el.querySelector("svg"), note = el.querySelector(".pnote"), sl = el.querySelector(".psl"), sh = "";
    for (k in G.sliders || {}) {
      var s = G.sliders[k];
      sh += '<label><span>' + (s.label || k) + ' = <b data-v="' + k + '">' + s.val + '</b></span><input type="range" min="' + s.min + '" max="' + s.max + '" step="' + (s.step || 1) + '" value="' + s.val + '" data-k="' + k + '"></label>';
    }
    sl.innerHTML = sh;
    Array.prototype.forEach.call(sl.querySelectorAll("input"), function (i) {
      i.oninput = function () { p[i.dataset.k] = +i.value; sl.querySelector('[data-v="' + i.dataset.k + '"]').textContent = i.value; draw(); };
    });
    function draw() {
      var xr = typeof G.xr === "function" ? G.xr(p) : G.xr, yr = typeof G.yr === "function" ? G.yr(p) : G.yr;
      var X = function (x) { return L + (x - xr[0]) / (xr[1] - xr[0]) * (W - L - R); };
      var Y = function (y) { return H - B - (y - yr[0]) / (yr[1] - yr[0]) * (H - T - B); };
      var span = yr[1] - yr[0], cl = function (y) { return Math.max(yr[0] - span, Math.min(yr[1] + span, y)); };
      var s = '<defs><clipPath id="' + id + '"><rect x="' + L + '" y="' + T + '" width="' + (W - L - R) + '" height="' + (H - T - B) + '"/></clipPath></defs>', top = "", notes = [];
      ticks(xr[0], xr[1]).forEach(function (v) { s += '<line class="pg" x1="' + X(v) + '" y1="' + T + '" x2="' + X(v) + '" y2="' + (H - B) + '"/><text class="pt" x="' + X(v) + '" y="' + (H - B + 14) + '" text-anchor="middle">' + fmt(v) + "</text>"; });
      ticks(yr[0], yr[1]).forEach(function (v) { s += '<line class="pg" x1="' + L + '" y1="' + Y(v) + '" x2="' + (W - R) + '" y2="' + Y(v) + '"/><text class="pt" x="' + (L - 5) + '" y="' + (Y(v) + 4) + '" text-anchor="end">' + fmt(v) + "</text>"; });
      s += '<line class="pa" x1="' + L + '" y1="' + (H - B) + '" x2="' + (W - R) + '" y2="' + (H - B) + '"/><line class="pa" x1="' + L + '" y1="' + T + '" x2="' + L + '" y2="' + (H - B) + '"/>';
      s += '<text class="pt" x="' + (W - R) + '" y="' + (H - 4) + '" text-anchor="end">' + (G.xl || "x") + '</text><text class="pt" x="6" y="' + (T + 4) + '">' + (G.yl || "y") + "</text>";
      var col = function (o) { return C[(o || {}).c] || (o || {}).c || C.b; };
      var line = function (o) { o = o || {}; return 'stroke="' + col(o) + '" stroke-width="' + (o.w || 2.2) + '"' + (o.dash ? ' stroke-dasharray="5 4"' : "") + ' fill="none" clip-path="url(#' + id + ')"'; };
      var num = function (f) { return typeof f === "function" ? f : function () { return f; }; };
      var g = {
        fn: function (f, o) {
          o = o || {}; var a = o.x0 != null ? o.x0 : xr[0], b = o.x1 != null ? o.x1 : xr[1], d = "", pen = false;
          for (var i = 0; i <= 200; i++) { var x = a + (b - a) * i / 200, y = f(x); if (!isFinite(y)) { pen = false; continue; } d += (pen ? "L" : "M") + X(x).toFixed(1) + " " + Y(cl(y)).toFixed(1); pen = true; }
          s += '<path d="' + d + '" ' + line(o) + "/>";
          if (o.lab) { var lx = o.lx != null ? o.lx : a + (b - a) * 0.9; g.label(lx, f(lx), o.lab, { c: o.c, dy: -7 }); }
        },
        hline: function (y, o) {
          o = o || {}; var a = o.x0 != null ? o.x0 : xr[0], b = o.x1 != null ? o.x1 : xr[1];
          g.seg(a, y, b, y, {c: o.c, w: o.w, dash: o.dash});
          if (o.lab) g.label(b, y, o.lab, { c: o.c, dx: -4, dy: -6, anchor: "end" });
        },
        vline: function (x, o) { o = o || {}; g.seg(x, o.y0 != null ? o.y0 : yr[0], x, o.y1 != null ? o.y1 : yr[1], o); },
        seg: function (x1, y1, x2, y2, o) {
          o = o || {}; s += '<line x1="' + X(x1) + '" y1="' + Y(cl(y1)) + '" x2="' + X(x2) + '" y2="' + Y(cl(y2)) + '" ' + line(o) + "/>";
          if (o.lab) g.label(x2, y2, o.lab, { c: o.c, dx: 4, anchor: "start" });
        },
        point: function (x, y, o) {
          o = o || {}; if (!isFinite(x) || !isFinite(y)) return;
          top += '<circle cx="' + X(x) + '" cy="' + Y(y) + '" r="4.5" fill="' + col(o) + '"/>';
          if (o.lab) g.label(x, y, o.lab, { c: o.c, dx: 7, dy: -7, anchor: "start" });
        },
        fill: function (f1, f2, x0, x1, o) {
          o = o || {}; f1 = num(f1); f2 = num(f2); if (!(x1 > x0)) return; var a = [], b = [];
          for (var i = 0; i <= 80; i++) { var x = x0 + (x1 - x0) * i / 80; a.push(X(x).toFixed(1) + "," + Y(cl(f1(x))).toFixed(1)); b.unshift(X(x).toFixed(1) + "," + Y(cl(f2(x))).toFixed(1)); }
          s += '<polygon points="' + a.concat(b).join(" ") + '" fill="' + col(o) + '" fill-opacity="' + (o.op || 0.22) + '" clip-path="url(#' + id + ')"/>';
          if (o.lab) { var mx = (x0 + x1) / 2; g.label(mx, (f1(mx) + f2(mx)) / 2, o.lab, { c: o.c, anchor: "middle" }); }
        },
        poly: function (pts, o) {
          o = o || {}; s += '<polygon points="' + pts.map(function (q) { return X(q[0]).toFixed(1) + "," + Y(cl(q[1])).toFixed(1); }).join(" ") + '" fill="' + col(o) + '" fill-opacity="' + (o.op || 0.22) + '" clip-path="url(#' + id + ')"/>';
          if (o.lab) { var cx = 0, cy = 0; pts.forEach(function (q) { cx += q[0]; cy += q[1]; }); g.label(cx / pts.length, cy / pts.length, o.lab, { c: o.c, anchor: "middle" }); }
        },
        label: function (x, y, t, o) {
          o = o || {}; if (!isFinite(y)) return;
          top += '<text class="pl" x="' + (X(x) + (o.dx || 0)) + '" y="' + (Y(cl(y)) + (o.dy || 4)) + '" fill="' + col(o) + '" text-anchor="' + (o.anchor || "middle") + '">' + t + "</text>";
        },
        note: function (t) { notes.push(t); }
      };
      try { G.draw(p, g); } catch (e) { notes.push("画图出错：" + e.message); }
      svg.innerHTML = s + top;
      note.innerHTML = notes.join("<br>");
    }
    draw();
  };
  window.mountGraphs = function () {
    if (!window.GRAPH) return;
    Array.prototype.forEach.call(document.querySelectorAll(".gph[data-g]:not(.plot)"), function (el) {
      var G = window.GRAPH[el.dataset.g];
      if (G) try { window.PLOT(el, G); } catch (e) { el.textContent = "图加载失败：" + e.message; }
    });
  };
})();
