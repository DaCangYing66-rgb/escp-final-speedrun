/* 主题切换：浅色 / 护眼 / 深色
   自带样式与按钮，页面只需 <script src="theme.js"></script>
   不依赖任何外部库，file:// 打开也能用。 */
(function () {
  "use strict";

  var KEY = "kpmap-theme";
  var MODES = ["light", "eye", "dark"];
  var LABEL = { light: "浅色", eye: "护眼", dark: "深色" };
  var ICON = { light: "☀", eye: "🌿", dark: "🌙" };

  var css = [
    /* 告诉浏览器配色由页面自己决定，避免强制反色 */
    'html{color-scheme:light}',
    'html[data-theme="dark"]{color-scheme:dark}',
    /* 护眼：豆沙绿底，压低对比度，长时间看不刺眼 */
    'html[data-theme="eye"]{',
    '--bg:#dce8d4;--card:#f2f6ea;--ink:#2a3328;--muted:#5d6a58;',
    '--line:#c3d2b8;--accent:#2f6b4f;--accent2:#9c5320;--ok:#2e7d4f;',
    '--warn:#8a6a12;--chip:#e4eedb}',
    'html[data-theme="eye"] .chip{color:#33422f}',
    'html[data-theme="eye"] .chip.l3{background:#f0dcc8;color:#8f4a1c}',
    'html[data-theme="eye"] .chip.l2{background:#eee2bd;color:#7a5d0c}',
    'html[data-theme="eye"] .chip.gap{background:#efd4d4;color:#8f2727}',
    'html[data-theme="eye"] .data{background:#e8f0dd;color:#2a3328}',
    'html[data-theme="eye"] .note{background:#f4eccd}',
    'html[data-theme="eye"] th{background:#d3e0c8}',
    /* 深色：暗底浅字，夜间用 */
    'html[data-theme="dark"]{',
    '--bg:#15171c;--card:#1d2127;--ink:#d7dbe0;--muted:#8d96a1;',
    '--line:#2d343d;--accent:#74b0dd;--accent2:#e08a5f;--ok:#5fbf8b;',
    '--warn:#d8ac4e;--chip:#242b34}',
    'html[data-theme="dark"] .chip{color:#c2cad4}',
    'html[data-theme="dark"] .chip.l3{background:#3a2a20;color:#e0a077}',
    'html[data-theme="dark"] .chip.l2{background:#3a3220;color:#dcbb6a}',
    'html[data-theme="dark"] .chip.gap{background:#3a2222;color:#e08c8c}',
    'html[data-theme="dark"] .data{background:#191d22;color:#c2c8d0;border-color:#2d343d}',
    'html[data-theme="dark"] .note{background:#2a2418;border-left-color:#8a6a20}',
    'html[data-theme="dark"] th{background:#232a32}',
    'html[data-theme="dark"] a.card:hover{border-color:#74b0dd}',
    /* 内容块：浅底色的答案框、任务框，深色下要压暗 */
    'html[data-theme="eye"] nav{background:#2b3a2e}',
    'html[data-theme="eye"] nav .sep{border-color:#3d5240}',
    'html[data-theme="eye"] .ans{background:#e6f1e2}',
    'html[data-theme="eye"] .task{background:#e9eef5}',
    'html[data-theme="eye"] .task.hard{background:#f2e4d6}',
    'html[data-theme="eye"] .task .ans{background:#fbfdf7}',
    'html[data-theme="dark"] nav{background:#0f1216}',
    'html[data-theme="dark"] nav .sep{border-color:#232a33}',
    'html[data-theme="dark"] nav a{color:#9aa4b1}',
    'html[data-theme="dark"] .ans{background:#1c2a22}',
    'html[data-theme="dark"] .task{background:#1a1f26}',
    'html[data-theme="dark"] .task.hard{background:#2a2019;border-left-color:#a86b3c}',
    'html[data-theme="dark"] .task .ans{background:#232a32}',
    'html[data-theme="dark"] .big{color:#8fc0e4}',
    /* 平滑过渡，切换不闪 */
    'html,body,.card,.data,.note,th,td,.chip{transition:background-color .18s ease,color .18s ease,border-color .18s ease}',
    /* 按钮 */
    '#theme-toggle{position:fixed;right:14px;bottom:58px;z-index:9999;',
    'width:46px;height:46px;border-radius:50%;border:1px solid var(--line);',
    'background:var(--card);color:var(--ink);font-size:20px;line-height:1;',
    'cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.14);',
    'display:flex;align-items:center;justify-content:center;',
    'transition:transform .15s ease,box-shadow .15s ease,background-color .18s ease}',
    '#theme-toggle:hover{transform:scale(1.08);box-shadow:0 3px 14px rgba(0,0,0,.2)}',
    '#theme-toggle:active{transform:scale(.96)}',
    '#theme-toggle:focus-visible{outline:2px solid var(--accent);outline-offset:2px}',
    '@media print{#theme-toggle{display:none}}'
  ].join("");

  function apply(mode) {
    if (MODES.indexOf(mode) < 0) mode = "light";
    document.documentElement.setAttribute("data-theme", mode);
    var b = document.getElementById("theme-toggle");
    if (b) {
      b.textContent = ICON[mode];
      b.title = "当前：" + LABEL[mode] + "（点击切换）";
      b.setAttribute("aria-label", "切换显示模式，当前" + LABEL[mode]);
    }
    try { localStorage.setItem(KEY, mode); } catch (e) {}
  }

  function current() {
    var m = document.documentElement.getAttribute("data-theme");
    return MODES.indexOf(m) >= 0 ? m : "light";
  }

  function init() {
    var style = document.createElement("style");
    style.textContent = css;
    document.head.appendChild(style);

    var saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) {}
    /* 支持 ?theme=light|eye|dark 直接指定，便于分享与排查 */
    var q = null;
    try { q = new URLSearchParams(location.search).get("theme"); } catch (e) {
      var m = /[?&]theme=(light|eye|dark)/.exec(location.search);
      q = m ? m[1] : null;
    }
    apply(q || saved || "light");

    var btn = document.createElement("button");
    btn.id = "theme-toggle";
    btn.type = "button";
    btn.addEventListener("click", function () {
      var i = MODES.indexOf(current());
      apply(MODES[(i + 1) % MODES.length]);
    });
    document.body.appendChild(btn);
    apply(current());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
