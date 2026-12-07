// EC11 滑块图（Claude 编写，2026-12-08）。每张图对应一个考点的微型课堂，数字和该考点的运用题一致，拖动滑块看曲线和数值怎么变。
window.GRAPH = window.GRAPH || {};
(function () {
var G = window.GRAPH, R = function (x) { return Math.round(x * 100) / 100; };
var D100 = function (Q) { return 100 - Q; }, S20 = function (Q) { return 20 + Q; };

G["K2.2"] = {xr: [0, 32], yr: [0, 11], xl: "数量 Q", yl: "价格 P",
 sliders: {P: {min: 0, max: 10, step: 0.5, val: 3, label: "价格 P"}},
 draw: function (p, g) {
  g.fn(function (Q) { return 10 - Q; }, {c: "k", dash: 1, x0: 0, x1: 10, lab: "甲", lx: 8});
  g.fn(function (Q) { return 5 - Q / 4; }, {c: "k", dash: 1, x0: 0, x1: 20, lab: "乙", lx: 17});
  g.fn(function (Q) { return 10 - Q; }, {c: "b", x0: 0, x1: 5});
  g.fn(function (Q) { return (30 - Q) / 5; }, {c: "b", x0: 5, x1: 30, lab: "市场需求", lx: 24});
  g.fn(function (Q) { return Q / 5; }, {c: "o", lab: "供给", lx: 30});
  var q1 = Math.max(0, 10 - p.P), q2 = Math.max(0, 20 - 4 * p.P), Q = q1 + q2, S = 5 * p.P;
  g.hline(p.P, {c: "r", dash: 1});
  g.point(q1, p.P, {c: "k"}); g.point(q2, p.P, {c: "k"}); g.point(Q, p.P, {c: "b", lab: "Q=" + R(Q)}); g.point(S, p.P, {c: "o"});
  g.note("价格 " + p.P + "：甲买 " + R(q1) + "，乙买 " + R(q2) + "，市场需求 = 两人数量相加 = " + R(Q) + "；供给量 = " + R(S) + "。" + (Q > S ? "需求量大于供给量：短缺。" : Q < S ? "供给量大于需求量：过剩。" : "两者相等：均衡。"));
  g.note("拖到 P = 3 就是均衡（Q = 15）。把价格拖过 5，乙退出市场，市场需求就只剩甲那一段，所以曲线在 P = 5 处折了一下。");
 }};

G["K2.3"] = {xr: [0, 140], yr: [0, 70], xl: "数量 Q", yl: "价格 P",
 sliders: {P: {min: 5, max: 45, step: 1, val: 30, label: "这个商品自己的价格 P"}, s: {min: -30, max: 30, step: 5, val: 0, label: "其他因素（收入、替代品价格…）让需求移动"}},
 draw: function (p, g) {
  g.fn(function (Q) { return (100 - Q) / 2; }, {c: "k", dash: 1, lab: "原需求", lx: 12});
  if (p.s) g.fn(function (Q) { return (100 + p.s - Q) / 2; }, {c: "b", lab: "新需求", lx: (100 + p.s) * 0.75});
  var Q = Math.max(0, 100 + p.s - 2 * p.P);
  g.hline(p.P, {c: "r", dash: 1, x1: Q}); g.point(Q, p.P, {c: "b", lab: "Q=" + R(Q)});
  g.note("拖「自身价格」：点沿着同一条线滑动，叫需求量变化，线本身不动。拖「其他因素」：整条线左右平移，叫需求变化。");
  g.note(p.s > 0 ? "现在需求右移（需求增加）：同样价格下想买的更多。" : p.s < 0 ? "现在需求左移（需求减少）：同样价格下想买的更少。" : "其他因素没变，需求曲线在原位。");
 }};

G["K2.4"] = {xr: [0, 22], yr: [0, 8], xl: "数量 Q", yl: "价格 P",
 sliders: {P: {min: 0, max: 8, step: 0.5, val: 3, label: "价格 P"}},
 draw: function (p, g) {
  g.fn(function (Q) { return Q; }, {c: "k", dash: 1, x0: 0, x1: 8, lab: "B 店", lx: 7});
  g.fn(function (Q) { return (Q + 4) / 2; }, {c: "k", dash: 1, x0: 0, x1: 12, lab: "A 店", lx: 11});
  g.fn(function (Q) { return Q; }, {c: "o", x0: 0, x1: 2});
  g.fn(function (Q) { return (Q + 4) / 3; }, {c: "o", x0: 2, x1: 20, lab: "市场供给", lx: 18});
  var a = p.P >= 2 ? 2 * p.P - 4 : 0, b = p.P, Q = a + b;
  g.hline(p.P, {c: "r", dash: 1}); g.point(a, p.P, {c: "k"}); g.point(b, p.P, {c: "k"}); g.point(Q, p.P, {c: "o", lab: "Q=" + R(Q)});
  g.note("价格 " + p.P + "：A 店卖 " + R(a) + "，B 店卖 " + R(b) + "，市场供给 = " + R(Q) + "。" + (p.P < 2 ? "价格低于 2，A 店还不开工。" : "两家都在供给。"));
 }};

G["K2.6"] = {xr: [0, 110], yr: [0, 42], xl: "数量 Q", yl: "价格 P",
 sliders: {P: {min: 6, max: 40, step: 1, val: 20, label: "市场价格 P"}},
 draw: function (p, g) {
  g.fn(function (Q) { return (120 - Q) / 3; }, {c: "b", lab: "需求", lx: 100});
  g.fn(function (Q) { return (Q + 10) / 2; }, {c: "o", lab: "供给", lx: 65});
  var d = 120 - 3 * p.P, s = 2 * p.P - 10;
  g.point(42, 26, {c: "g", lab: "均衡 (42, 26)"});
  g.hline(p.P, {c: "k", dash: 1}); g.seg(Math.min(d, s), p.P, Math.max(d, s), p.P, {c: "r", w: 5});
  g.point(d, p.P, {c: "b"}); g.point(s, p.P, {c: "o"});
  g.note("价格 " + p.P + "：需求量 " + d + "，供给量 " + s + "。" + (d > s ? "短缺 " + (d - s) + "（红线长度），买不到的人会抬价。" : d < s ? "过剩 " + (s - d) + "（红线长度），卖不掉的人会降价。" : "正好均衡。"));
 }};

G["K2.7"] = {xr: [0, 100], yr: [0, 120], xl: "数量 Q", yl: "价格 P",
 sliders: {d: {min: -30, max: 30, step: 5, val: 0, label: "需求移动（+ 右移）"}, s: {min: -30, max: 30, step: 5, val: 0, label: "供给移动（+ 右移）"}},
 draw: function (p, g) {
  g.fn(D100, {c: "k", dash: 1}); g.fn(S20, {c: "k", dash: 1});
  g.fn(function (Q) { return 100 + p.d - Q; }, {c: "b", lab: "D", lx: 85});
  g.fn(function (Q) { return 20 - p.s + Q; }, {c: "o", lab: "S", lx: 85});
  var Q = (80 + p.d + p.s) / 2, P = 20 - p.s + Q;
  g.point(40, 60, {c: "k", lab: "原均衡"}); g.point(Q, P, {c: "g", lab: "新 (" + R(Q) + ", " + R(P) + ")"});
  var dP = P - 60, dQ = Q - 40, w = function (x) { return x > 0 ? "上升 " + R(x) : x < 0 ? "下降 " + R(-x) : "不变"; };
  g.note("价格" + w(dP) + "，数量" + w(dQ) + "。虚线是原来的曲线。");
  g.note("试试：只动需求，价格和数量同方向；只动供给，两者反方向。两条一起动时，总有一个方向取决于谁移得多（K2.8）。");
 }};
G["K2.8"] = G["K2.7"];

G["K3.1"] = {xr: [0, 100], yr: [0, 110], xl: "数量 Q", yl: "价格 P",
 sliders: {P: {min: 0, max: 100, step: 1, val: 60, label: "价格 P"}},
 draw: function (p, g) {
  var Q = 100 - p.P;
  g.fill(D100, p.P, 0, Q, {c: "b", lab: "CS"}); g.fn(D100, {c: "b", lab: "需求 = 每个人的 WTP", lx: 60});
  g.hline(p.P, {c: "r", dash: 1}); g.point(Q, p.P, {c: "b"});
  g.note("价格 " + p.P + "：WTP 不低于 " + p.P + " 的 " + Q + " 个人会买。消费者剩余 = 蓝色三角形 = ½ × " + Q + " × " + (100 - p.P) + " = " + R(Q * Q / 2) + "。");
 }};

G["K3.2"] = {xr: [0, 100], yr: [0, 110], xl: "数量 Q", yl: "价格 P",
 sliders: {a: {min: 10, max: 90, step: 1, val: 60, label: "原价"}, b: {min: 10, max: 90, step: 1, val: 40, label: "新价"}},
 draw: function (p, g) {
  var lo = Math.min(p.a, p.b), hi = Math.max(p.a, p.b), Qs = 100 - hi, Ql = 100 - lo, rect = Qs * (hi - lo), tri = (Ql - Qs) * (hi - lo) / 2;
  g.poly([[0, lo], [Qs, lo], [Qs, hi], [0, hi]], {c: "g", lab: "矩形"}); g.fill(D100, lo, Qs, Ql, {c: "o", op: 0.35});
  g.fn(D100, {c: "b", lab: "需求", lx: 85}); g.hline(p.a, {c: "k", dash: 1}); g.hline(p.b, {c: "r", dash: 1});
  if (p.b < p.a) g.note("降价：原来就买的 " + Qs + " 人每人少付 " + (hi - lo) + "，矩形 = " + rect + "；新加入的 " + (Ql - Qs) + " 人带来橙色三角形 = " + R(tri) + "。消费者剩余共增加 " + R(rect + tri) + "。");
  else if (p.b > p.a) g.note("涨价：留下的 " + Qs + " 人每人多付 " + (hi - lo) + "，矩形 = " + rect + "；被挤出市场的 " + (Ql - Qs) + " 人失去橙色三角形 = " + R(tri) + "。消费者剩余共减少 " + R(rect + tri) + "。");
  else g.note("两个价格一样，剩余不变。");
 }};

G["K3.3"] = {xr: [0, 100], yr: [0, 110], xl: "数量 Q", yl: "价格 P",
 sliders: {P: {min: 20, max: 100, step: 1, val: 60, label: "价格 P"}},
 draw: function (p, g) {
  var Q = p.P - 20;
  g.fill(p.P, S20, 0, Q, {c: "o", lab: "PS"}); g.fn(S20, {c: "o", lab: "供给 = 每个卖家的成本", lx: 55});
  g.hline(p.P, {c: "r", dash: 1}); g.point(Q, p.P, {c: "o"});
  g.note("价格 " + p.P + "：成本不高于 " + p.P + " 的卖家会卖，共 " + Q + " 单位。生产者剩余 = ½ × " + Q + " × " + Q + " = " + R(Q * Q / 2) + "。");
 }};

G["K3.4"] = {xr: [0, 80], yr: [0, 110], xl: "数量 Q", yl: "价格 P",
 sliders: {Q: {min: 0, max: 70, step: 1, val: 40, label: "实际交易量"}},
 draw: function (p, g) {
  var q = p.Q, m = Math.min(q, 40);
  g.fill(D100, S20, 0, m, {c: "g", lab: "总剩余"});
  if (q < 40) g.fill(D100, S20, q, 40, {c: "r", op: 0.35});
  if (q > 40) g.fill(S20, D100, 40, q, {c: "r", op: 0.35});
  g.fn(D100, {c: "b", lab: "需求", lx: 75}); g.fn(S20, {c: "o", lab: "供给", lx: 75}); g.vline(q, {c: "k", dash: 1});
  var loss = (q - 40) * (q - 40);
  g.note("交易 " + q + " 单位：总剩余 = 1600 − " + loss + " = " + (1600 - loss) + "。" + (q < 40 ? "红色是该做没做的交易（无谓损失）。" : q > 40 ? "红色是多做的交易：这些单位的成本高于买家的价值。" : "正好是均衡量，总剩余最大。"));
 }};

G["K3.5"] = {xr: [0, 80], yr: [0, 110], xl: "数量 Q", yl: "价格 P",
 sliders: {c: {min: 30, max: 90, step: 1, val: 50, label: "价格上限"}},
 draw: function (p, g) {
  g.fn(D100, {c: "b", lab: "需求", lx: 75}); g.fn(S20, {c: "o", lab: "供给", lx: 75}); g.hline(p.c, {c: "r", dash: 1, lab: "上限"});
  if (p.c >= 60) { g.point(40, 60, {c: "g", lab: "仍按 60 成交"}); g.note("上限 " + p.c + " 不低于均衡价 60，没有约束力，市场照常在 P = 60、Q = 40 成交。"); return; }
  var qt = p.c - 20, qd = 100 - p.c, cs = qt * (100 - p.c) - qt * qt / 2, ps = qt * qt / 2, dwl = (40 - qt) * (40 - qt);
  g.fill(D100, p.c, 0, qt, {c: "b", lab: "CS"}); g.fill(p.c, S20, 0, qt, {c: "o", lab: "PS"}); g.fill(D100, S20, qt, 40, {c: "r", op: 0.4});
  g.seg(qt, p.c, qd, p.c, {c: "r", w: 5});
  g.note("上限 " + p.c + "：卖家只肯卖 " + qt + "，买家想买 " + qd + "，短缺 " + (qd - qt) + "（粗红线）。成交量看卖家 = " + qt + "。");
  g.note("CS = " + R(cs) + "（假设东西落到最想要的人手里），PS = " + R(ps) + "，无谓损失（红三角）= " + R(dwl) + "。没管制时 CS = PS = 800。");
 }};

G["K3.7"] = {xr: [0, 80], yr: [0, 110], xl: "数量 Q", yl: "价格 P",
 sliders: {f: {min: 40, max: 95, step: 1, val: 70, label: "价格下限"}},
 draw: function (p, g) {
  g.fn(D100, {c: "b", lab: "需求", lx: 75}); g.fn(S20, {c: "o", lab: "供给", lx: 75}); g.hline(p.f, {c: "r", dash: 1, lab: "下限"});
  if (p.f <= 60) { g.point(40, 60, {c: "g", lab: "仍按 60 成交"}); g.note("下限 " + p.f + " 不高于均衡价 60，没有约束力。"); return; }
  var qt = 100 - p.f, qs = p.f - 20, cs = qt * qt / 2, ps = qt * (p.f - 20) - qt * qt / 2, dwl = (40 - qt) * (40 - qt);
  g.fill(D100, p.f, 0, qt, {c: "b", lab: "CS"}); g.fill(p.f, S20, 0, qt, {c: "o", lab: "PS"}); g.fill(D100, S20, qt, 40, {c: "r", op: 0.4});
  g.seg(qt, p.f, qs, p.f, {c: "r", w: 5});
  g.note("下限 " + p.f + "：买家只买 " + qt + "，卖家想卖 " + qs + "，过剩 " + (qs - qt) + "。成交量看买家 = " + qt + "。");
  g.note("CS = " + R(cs) + "，PS = " + R(ps) + "（假设成本最低的卖家卖出），无谓损失 = " + R(dwl) + "。");
 }};

G["K3.8"] = {xr: [0, 200], yr: [0, 20], xl: "数量 Q", yl: "价格 P",
 sliders: {b: {min: 1, max: 15, step: 1, val: 10, label: "曲线有多平（越大越有弹性）"}, c: {min: 5, max: 10, step: 0.5, val: 8, label: "价格上限"}},
 draw: function (p, g) {
  g.fn(function (Q) { return 10 + (100 - Q) / p.b; }, {c: "b", lab: "需求", lx: 30});
  g.fn(function (Q) { return 10 + (Q - 100) / p.b; }, {c: "o", lab: "供给", lx: 170});
  g.hline(p.c, {c: "r", dash: 1});
  var qd = 100 + p.b * (10 - p.c), qs = 100 - p.b * (10 - p.c);
  g.seg(qs, p.c, qd, p.c, {c: "r", w: 5}); g.point(100, 10, {c: "g"});
  g.note("均衡点处需求弹性 = " + R(p.b / 10) + "。上限 " + p.c + " 时短缺 = " + R(qd - qs) + "。把第一个滑块往右拖：曲线变平、弹性变大，同样的上限造成的短缺更大。");
 }};

G["K3.9"] = {xr: [0, 80], yr: [0, 110], xl: "数量 Q", yl: "价格 P",
 sliders: {q: {min: 0, max: 40, step: 1, val: 20, label: "配额（最多交易量）"}},
 draw: function (p, g) {
  var q = p.q;
  g.poly([[0, 20 + q], [q, 20 + q], [q, 100 - q], [0, 100 - q]], {c: "p", op: 0.15, lab: "配额租金"});
  g.fill(D100, S20, q, 40, {c: "r", op: 0.4, lab: "DWL"});
  g.fn(D100, {c: "b", lab: "需求", lx: 75}); g.fn(S20, {c: "o", lab: "供给", lx: 75}); g.vline(q, {c: "k", dash: 1});
  g.note("配额 " + q + "：在 Q = " + q + " 处买家愿付 " + (100 - q) + "，卖家成本 " + (20 + q) + "，差价 " + (80 - 2 * q) + "。紫色矩形 = " + (q * (80 - 2 * q)) + "，是拿到配额（牌照）的人赚走的，属于转移。红三角 = 无谓损失 = " + ((40 - q) * (40 - q)) + "。");
 }};

G["K4.3"] = {xr: [0, 50], yr: [0, 1400], xl: "价格 P", yl: "总收入 TR",
 sliders: {P: {min: 1, max: 49, step: 1, val: 10, label: "价格 P"}},
 draw: function (p, g) {
  g.fn(function (P) { return P * (100 - 2 * P); }, {c: "g", lab: "TR = P × (100 − 2P)", lx: 40});
  g.vline(25, {c: "k", dash: 1}); g.label(25, 1350, "单位弹性", {c: "k"});
  var Q = 100 - 2 * p.P, e = 2 * p.P / Q, tr = p.P * Q, tr2 = (p.P + 1) * (Q - 2);
  g.point(p.P, tr, {c: "r", lab: "TR=" + tr});
  g.note("需求 Q = 100 − 2P。价格 " + p.P + "：卖 " + Q + "，弹性 = " + R(e) + "（" + (e > 1 ? "富有弹性" : e < 1 ? "缺乏弹性" : "单位弹性") + "）。再涨 1 欧，TR 从 " + tr + " 变成 " + tr2 + "：" + (tr2 > tr ? "上升，价格效应赢。" : tr2 < tr ? "下降，数量效应赢。" : "不变。"));
 }};

G["K4.4"] = {xr: [0, 100], yr: [0, 55], xl: "数量 Q", yl: "价格 P",
 sliders: {P: {min: 2, max: 48, step: 1, val: 10, label: "价格 P"}},
 draw: function (p, g) {
  var D = function (Q) { return 50 - Q / 2; }, Q = 100 - 2 * p.P, e = 2 * p.P / Q;
  g.fill(p.P, 0, 0, Q, {c: "g", op: 0.12});
  g.fn(D, {c: "r", x0: 0, x1: 50, lab: "上半段：富有弹性", lx: 20}); g.fn(D, {c: "b", x0: 50, x1: 100, lab: "下半段：缺乏弹性", lx: 80});
  g.point(50, 25, {c: "k", lab: "中点 E=1"}); g.point(Q, p.P, {c: "p"});
  g.note("同一条直线，斜率处处一样，但弹性 = 2 × P ÷ Q 处处不同。价格 " + p.P + "：Q = " + Q + "，弹性 = " + R(e) + "，总收入（绿色矩形）= " + p.P * Q + "。中点 P = 25 时矩形最大（1250）。");
 }};

G["K5.1"] = {xr: [0, 15], yr: [0, 320], xl: "工人数 L", yl: "总产量 Q",
 sliders: {L: {min: 1, max: 15, step: 0.5, val: 3, label: "工人数 L"}},
 draw: function (p, g) {
  var TP = function (L) { return 6 * L * L - L * L * L / 3; }, m = 12 * p.L - p.L * p.L;
  g.fn(TP, {c: "b", lab: "总产量", lx: 13});
  g.fn(function (x) { return TP(p.L) + m * (x - p.L); }, {c: "r", dash: 1, x0: p.L - 2, x1: p.L + 2});
  g.point(p.L, TP(p.L), {c: "r", lab: "MPL≈" + R(m)});
  g.note("总产量 = 6L² − L³/3（厂房固定）。红色虚线的斜率就是这一点的边际产量 MPL = " + R(m) + "。" + (p.L < 6 ? "L 小于 6：每加一个人多出的产量在变大（分工的好处）。" : p.L < 12 ? "L 在 6 到 12 之间：边际报酬递减，总产量还在涨，但涨得越来越慢。" : "L 超过 12：再加人总产量反而下降，人太挤了。"));
 }};

G["K5.2"] = {xr: [0, 15], yr: [0, 600], xl: "产量 Q", yl: "成本",
 sliders: {F: {min: 0, max: 300, step: 10, val: 100, label: "固定成本 FC"}},
 draw: function (p, g) {
  g.hline(p.F, {c: "k", dash: 1, lab: "FC"});
  g.fn(function (Q) { return 10 * Q + Q * Q; }, {c: "o", lab: "VC", lx: 14});
  g.fn(function (Q) { return p.F + 10 * Q + Q * Q; }, {c: "r", lab: "TC", lx: 13});
  g.note("TC = FC + VC = " + p.F + " + 10Q + Q²。TC 就是把 VC 整条往上抬 FC 那么高，所以在 Q = 0 时 TC = " + p.F + "。拖动 FC：两条线的形状不变，只是距离变了，所以 FC 不影响边际成本。");
 }};

var VC = function (Q) { return Q * Q * Q / 3 - 6 * Q * Q + 48 * Q; }, MC = function (Q) { return Q * Q - 12 * Q + 48; }, AVC = function (Q) { return Q * Q / 3 - 6 * Q + 48; };
function minATC(F) { var b = 1, v = 1e9; for (var q = 0.5; q <= 30; q += 0.01) { var a = AVC(q) + F / q; if (a < v) { v = a; b = q; } } return [b, v]; }

G["K5.4"] = {xr: [0, 16], yr: [0, 100], xl: "产量 Q", yl: "每单位成本",
 sliders: {F: {min: 0, max: 300, step: 10, val: 100, label: "固定成本 FC"}},
 draw: function (p, g) {
  if (p.F > 0) g.fn(function (Q) { return p.F / Q; }, {c: "k", dash: 1, x0: 0.3, lab: "AFC", lx: 15});
  g.fn(AVC, {c: "o", lab: "AVC", lx: 15});
  g.fn(function (Q) { return AVC(Q) + p.F / Q; }, {c: "g", x0: 0.3, lab: "ATC", lx: 14});
  var m = minATC(p.F);
  g.point(9, 21, {c: "o"}); g.point(m[0], m[1], {c: "g", lab: "ATC 最低"});
  g.note("VC = Q³/3 − 6Q² + 48Q。ATC = AFC + AVC：绿线和橙线之间的竖直距离就是 AFC，产量越大越小。ATC 最低点在 Q ≈ " + R(m[0]) + "，值 ≈ " + R(m[1]) + "；AVC 最低点在 Q = 9，值 21。FC 越大，ATC 的最低点越往右。");
 }};

G["K5.5"] = {xr: [0, 16], yr: [0, 100], xl: "产量 Q", yl: "每单位成本",
 sliders: {Q: {min: 1, max: 15, step: 0.5, val: 5, label: "产量 Q"}},
 draw: function (p, g) {
  var ATC = function (Q) { return AVC(Q) + 100 / Q; }, m = minATC(100);
  g.fn(MC, {c: "r", lab: "MC", lx: 15}); g.fn(AVC, {c: "o", lab: "AVC", lx: 15.5}); g.fn(ATC, {c: "g", x0: 0.5, lab: "ATC", lx: 13});
  g.vline(p.Q, {c: "k", dash: 1}); g.point(p.Q, MC(p.Q), {c: "r"}); g.point(p.Q, ATC(p.Q), {c: "g"});
  var mc = MC(p.Q), at = ATC(p.Q);
  g.note("Q = " + p.Q + "：MC = " + R(mc) + "，ATC = " + R(at) + "。" + (mc < at - 0.05 ? "MC 低于 ATC，新的一件比平均便宜，平均被拉低，ATC 在下降。" : mc > at + 0.05 ? "MC 高于 ATC，新的一件比平均贵，平均被拉高，ATC 在上升。" : "MC = ATC，这里就是 ATC 最低点。"));
  g.note("红线 MC 从下往上穿过 AVC 最低点（Q = 9）和 ATC 最低点（Q ≈ " + R(m[0]) + "）。（FC = 100）");
 }};

G["K5.6"] = {xr: [0, 150], yr: [0, 50], xl: "产量 Q", yl: "平均成本",
 sliders: {Q: {min: 5, max: 150, step: 5, val: 20, label: "计划产量 Q"}},
 draw: function (p, g) {
  var s = function (Q) { return 200 / Q + 2 + Q / 10; }, l = function (Q) { return 800 / Q + 2 + Q / 40; };
  g.fn(s, {c: "b", dash: 1, x0: 3, lab: "小厂房", lx: 120}); g.fn(l, {c: "o", dash: 1, x0: 10, lab: "大厂房", lx: 25});
  g.fn(function (Q) { return Math.min(s(Q), l(Q)); }, {c: "g", x0: 3, w: 4});
  g.vline(p.Q, {c: "k", dash: 1}); g.point(p.Q, s(p.Q), {c: "b"}); g.point(p.Q, l(p.Q), {c: "o"});
  g.note("产量 " + p.Q + "：小厂房 ATC = " + R(s(p.Q)) + "，大厂房 ATC = " + R(l(p.Q)) + "，长期选 " + (s(p.Q) < l(p.Q) ? "小厂房" : "大厂房") + "。粗绿线 = 每个产量都选便宜的那个 = 长期平均成本 LRATC（下包络线）。两线在 Q ≈ 89 处相交：产量低于 89 选小厂房，高于 89 选大厂房。");
 }};

G["K6.4"] = {xr: [0, 26], yr: [-55, 55], xl: "数量 Q", yl: "P / MR",
 sliders: {Q: {min: 0, max: 25, step: 0.5, val: 10, label: "数量 Q"}},
 draw: function (p, g) {
  g.hline(0, {c: "k"});
  g.fn(function (Q) { return 50 - 2 * Q; }, {c: "b", lab: "需求 P", lx: 20});
  g.fn(function (Q) { return 50 - 4 * Q; }, {c: "p", lab: "MR", lx: 6});
  var P = 50 - 2 * p.Q, mr = 50 - 4 * p.Q;
  g.vline(p.Q, {c: "k", dash: 1}); g.point(p.Q, P, {c: "b", lab: "P=" + R(P)}); g.point(p.Q, mr, {c: "p", lab: "MR=" + R(mr)});
  g.note("P = 50 − 2Q，TR = 50Q − 2Q² = " + R(p.Q * P) + "。MR = 50 − 4Q：截距相同、斜率两倍，所以总在需求下方。MR = 0 在 Q = 12.5，那里 TR 最大（312.5）；之后 MR 为负，多卖反而少收。");
 }};

G["K6.5"] = {xr: [0, 140], yr: [0, 2700], xl: "产量 Q", yl: "TR / TC",
 sliders: {Q: {min: 5, max: 130, step: 5, val: 30, label: "产量 Q"}},
 draw: function (p, g) {
  var TR = function (Q) { return 50 * Q - Q * Q / 4; }, TC = function (Q) { return 100 + 5 * Q + Q * Q / 8; };
  g.fn(TR, {c: "b", lab: "TR", lx: 120}); g.fn(TC, {c: "r", lab: "TC", lx: 130});
  g.seg(p.Q, TC(p.Q), p.Q, TR(p.Q), {c: "g", w: 4});
  var mr = 50 - p.Q / 2, mc = 5 + p.Q / 4;
  g.note("Q = " + p.Q + "：利润 = TR − TC = " + R(TR(p.Q) - TC(p.Q)) + "（绿线长度）。此处 MR（TR 的斜率）= " + R(mr) + "，MC（TC 的斜率）= " + R(mc) + "。" + (mr > mc ? "MR > MC，多生产还能多赚。" : mr < mc ? "MR < MC，生产多了。" : "MR = MC，两条线一样陡，利润最大。"));
  g.note("拖到 Q = 60：绿线最长（利润 1250），两条曲线在这里平行。");
 }};

G["K6.6"] = {xr: function (p) { return [0, 4 * p.a]; }, yr: function (p) { return [0, p.a + 5]; }, xl: "产量 Q", yl: "价格 / 成本",
 sliders: {a: {min: 30, max: 70, step: 1, val: 50, label: "需求截距（P = a − Q/4）"}, c: {min: 0, max: 25, step: 1, val: 5, label: "MC 截距（MC = c + Q/4）"}},
 draw: function (p, g) {
  var D = function (Q) { return p.a - Q / 4; }, ATC = function (Q) { return 100 / Q + p.c + Q / 8; };
  var Q = 4 * (p.a - p.c) / 3, P = D(Q), at = ATC(Q);
  g.poly([[0, at], [Q, at], [Q, P], [0, P]], {c: P > at ? "g" : "r", op: 0.2});
  g.fn(D, {c: "b", lab: "需求", lx: 3.4 * p.a}); g.fn(function (Q) { return p.a - Q / 2; }, {c: "p", lab: "MR", lx: 1.6 * p.a});
  g.fn(function (Q) { return p.c + Q / 4; }, {c: "r", lab: "MC", lx: 3.4 * p.a}); g.fn(ATC, {c: "g", dash: 1, x0: 2, lab: "ATC", lx: 3 * p.a});
  g.vline(Q, {c: "k", dash: 1, y1: P}); g.point(Q, p.c + Q / 4, {c: "p"}); g.point(Q, P, {c: "b", lab: "P*=" + R(P)});
  g.note("MR = MC ⇒ Q* = " + R(Q) + "；从 Q* 竖直往上到需求曲线读价格 P* = " + R(P) + "（不是 MR 那个点的 " + R(p.c + Q / 4) + "）。利润 = (P* − ATC) × Q* = " + R((P - at) * Q) + "（FC = 100）。");
 }};

G["K6.7"] = {xr: [0, 210], yr: [0, 55], xl: "产量 Q", yl: "价格 / 成本",
 sliders: {t: {min: 0, max: 20, step: 1, val: 6, label: "每单位税 t"}, d: {min: 0, max: 1, step: 0.05, val: 0.25, label: "MC 斜率 d"}},
 draw: function (p, g) {
  var D = function (Q) { return 50 - Q / 4; }, Q0 = 45 / (0.5 + p.d), Q1 = (45 - p.t) / (0.5 + p.d);
  g.fn(D, {c: "b", lab: "需求", lx: 180}); g.fn(function (Q) { return 50 - Q / 2; }, {c: "p", lab: "MR", lx: 90});
  g.fn(function (Q) { return 5 + p.d * Q; }, {c: "r", dash: 1}); g.fn(function (Q) { return 5 + p.t + p.d * Q; }, {c: "r", lab: "MC + 税"});
  g.point(Q0, D(Q0), {c: "k"}); g.point(Q1, D(Q1), {c: "b", lab: "新价格"});
  var dP = D(Q1) - D(Q0);
  g.note("税 " + p.t + "：产量 " + R(Q0) + " → " + R(Q1) + "，价格 " + R(D(Q0)) + " → " + R(D(Q1)) + "，只涨了 " + R(dP) + "，顾客承担 " + (p.t ? R(dP / p.t * 100) + "%" : "—") + "。公式：涨价 = b·t ÷ (2b + d)，b = 1/4。d = 0（MC 是常数）时顾客正好承担一半。");
 }};

var TCc = function (q) { return 100 + 10 * q + q * q; };
G["K7.3"] = {xr: [0, 30], yr: [0, 1500], xl: "企业产量 q", yl: "TR / TC",
 sliders: {P: {min: 10, max: 60, step: 1, val: 40, label: "市场价格 P"}},
 draw: function (p, g) {
  var q = (p.P - 10) / 2;
  g.fn(function (x) { return p.P * x; }, {c: "b", lab: "TR = P·q", lx: 26}); g.fn(TCc, {c: "r", lab: "TC", lx: 28});
  g.seg(q, TCc(q), q, p.P * q, {c: "g", w: 4}); g.point(q, p.P * q, {c: "b"});
  g.note("价格接受者的 TR 是一条直线，斜率就是价格 P。P = MC = 10 + 2q ⇒ q* = " + R(q) + "，利润 = " + R(p.P * q - TCc(q)) + "（绿线）。在 q* 处 TC 的斜率正好等于 TR 的斜率。");
 }};

G["K7.5"] = {xr: [0, 28], yr: [0, 70], xl: "企业产量 q", yl: "价格 / 成本",
 sliders: {P: {min: 4, max: 60, step: 1, val: 24, label: "市场价格 P"}},
 draw: function (p, g) {
  var ATC = function (q) { return 100 / q + 10 + q; }, q = p.P >= 10 ? (p.P - 10) / 2 : 0;
  if (q > 0) g.poly([[0, ATC(q)], [q, ATC(q)], [q, p.P], [0, p.P]], {c: p.P >= ATC(q) ? "g" : "r", op: 0.25});
  g.fn(function (q) { return 10 + 2 * q; }, {c: "r", lab: "MC", lx: 25}); g.fn(ATC, {c: "g", x0: 1.5, lab: "ATC", lx: 26}); g.fn(function (q) { return 10 + q; }, {c: "o", lab: "AVC", lx: 26});
  g.hline(p.P, {c: "b", lab: "P = MR"}); g.point(10, 30, {c: "g", lab: "盈亏平衡 30"}); g.point(0.3, 10.3, {c: "o", lab: "停产点 10"});
  var pr = q > 0 ? p.P * q - TCc(q) : -100;
  g.note("TC = 100 + 10q + q²。价格 " + p.P + "：" + (p.P < 10 ? "低于 AVC 最低值 10，连可变成本都赚不回来，停产，亏 100（固定成本）。" : p.P < 30 ? "在 10 和 30 之间：生产 q = " + R(q) + "，亏 " + R(-pr) + "，比停产亏的 100 少，所以继续生产。" : "不低于 ATC 最低值 30：生产 q = " + R(q) + "，利润 " + R(pr) + "。"));
  g.note("矩形 = (P − ATC) × q：绿色是利润，红色是亏损。MC 在 10 以上的部分就是企业的短期供给曲线。");
 }};
G["K7.4"] = G["K7.5"];

G["K7.6"] = {xr: [0, 1200], yr: [0, 70], xl: "市场总量 Q", yl: "价格 P",
 sliders: {n: {min: 20, max: 120, step: 5, val: 40, label: "企业数 n"}, A: {min: 1000, max: 1600, step: 100, val: 1000, label: "需求截距（Q = A − 20P）"}},
 draw: function (p, g) {
  g.fn(function (Q) { return (p.A - Q) / 20; }, {c: "b", lab: "市场需求", lx: p.A * 0.85});
  g.fn(function (Q) { return 10 + 2 * Q / p.n; }, {c: "o", lab: "短期供给（n 家）", lx: 2.5 * p.n});
  g.hline(30, {c: "g", dash: 1, lab: "最低 ATC = 30"});
  var Q = (p.A - 200) / (1 + 40 / p.n), P = (p.A - Q) / 20, q = (P - 10) / 2, pr = P * q - TCc(q), nStar = (p.A - 600) / 10;
  g.point(Q, P, {c: "r", lab: "P=" + R(P)});
  g.note("n = " + p.n + "：价格 " + R(P) + "，每家生产 " + R(q) + "，每家利润 " + R(pr) + "。" + (pr > 1 ? "有利润 → 会有新企业进入 → 把 n 往右拖。" : pr < -1 ? "亏损 → 会有企业退出 → 把 n 往左拖。" : "利润为零，没人想进也没人想走：长期均衡。"));
  g.note("这个需求下长期均衡企业数 = " + nStar + "，价格回到 30。把需求截距调到 1400，再找新的长期企业数（80）。");
 }};

G["K8.2"] = {xr: [0, 100], yr: [0, 110], xl: "数量 Q", yl: "价格 P",
 sliders: {Q: {min: 5, max: 90, step: 1, val: 30, label: "现在卖的数量"}, k: {min: 1, max: 10, step: 1, val: 5, label: "再多卖几件"}},
 draw: function (p, g) {
  var Q = p.Q, Q2 = Q + p.k, P = 100 - Q, P2 = 100 - Q2;
  g.poly([[Q, 0], [Q2, 0], [Q2, P2], [Q, P2]], {c: "g", op: 0.35}); g.poly([[0, P2], [Q, P2], [Q, P], [0, P]], {c: "r", op: 0.35});
  g.fn(D100, {c: "b", lab: "需求", lx: 85}); g.fn(function (Q) { return 100 - 2 * Q; }, {c: "p", lab: "MR", lx: 40});
  var qe = p.k * P2, pe = Q * (P - P2);
  g.note("从 " + Q + " 件多卖到 " + Q2 + " 件，价格要从 " + P + " 降到 " + P2 + "。数量效应（绿）= +" + qe + "；价格效应（红，之前每件都少收）= −" + pe + "。TR 变化 = " + (qe - pe) + "，平均每件 " + R((qe - pe) / p.k) + "。");
  g.note(qe > pe ? "数量效应更大，MR 为正。" : "价格效应更大，MR 为负：垄断者绝不会卖到这里。");
 }};

G["K8.3"] = {xr: [0, 100], yr: [0, 110], xl: "数量 Q", yl: "价格 / 成本",
 sliders: {F: {min: 0, max: 2500, step: 100, val: 400, label: "固定成本 FC"}},
 draw: function (p, g) {
  var ATC = function (Q) { return p.F / Q + 20; }, at = ATC(40);
  g.poly([[0, at], [40, at], [40, 60], [0, 60]], {c: at < 60 ? "g" : "r", op: 0.25});
  g.fn(D100, {c: "b", lab: "需求", lx: 85}); g.fn(function (Q) { return 100 - 2 * Q; }, {c: "p", lab: "MR", lx: 42});
  g.hline(20, {c: "r", lab: "MC = 20"}); if (p.F > 0) g.fn(ATC, {c: "g", dash: 1, x0: 3, lab: "ATC", lx: 90});
  g.vline(40, {c: "k", dash: 1, y1: 60}); g.point(40, 20, {c: "p"}); g.point(40, 60, {c: "b", lab: "Q=40, P=60"});
  g.note("MR = MC 永远在 Q = 40，价格从需求曲线读 = 60。FC = " + p.F + "：ATC(40) = " + R(at) + "，利润 = " + (2400 - 800 - p.F) + "。" + (1600 - p.F >= 0 ? "不亏，值得经营。" : "亏损，不该进入。") + " FC 只改利润，不改产量和价格。");
 }};

G["K8.4"] = {xr: [0, 100], yr: [0, 110], xl: "数量 Q", yl: "价格 P",
 sliders: {c: {min: 0, max: 80, step: 1, val: 20, label: "边际成本 MC"}},
 draw: function (p, g) {
  var c = p.c, Qm = (100 - c) / 2, Pm = (100 + c) / 2, Qc = 100 - c;
  g.fill(D100, Pm, 0, Qm, {c: "b", lab: "CS"}); g.poly([[0, c], [Qm, c], [Qm, Pm], [0, Pm]], {c: "g", lab: "利润"}); g.fill(D100, c, Qm, Qc, {c: "r", op: 0.4, lab: "DWL"});
  g.fn(D100, {c: "b", lab: "需求", lx: 90}); g.fn(function (Q) { return 100 - 2 * Q; }, {c: "p", lab: "MR", lx: 15}); g.hline(c, {c: "r", lab: "MC"});
  g.point(Qm, Pm, {c: "b", lab: "垄断"}); g.point(Qc, c, {c: "o", lab: "竞争"});
  var cs = Qm * Qm / 2, pr = (Pm - c) * Qm, dwl = Qm * (Pm - c) / 2;
  g.note("竞争：Q = " + Qc + "，P = " + c + "，CS = " + R(Qc * Qc / 2) + "。垄断：Q = " + R(Qm) + "，P = " + R(Pm) + "，CS = " + R(cs) + "，利润 = " + R(pr) + "，DWL = " + R(dwl) + "。检查：" + R(cs) + " + " + R(pr) + " + " + R(dwl) + " = " + R(cs + pr + dwl) + "。");
 }};

G["K8.5"] = {xr: [0, 100], yr: [0, 110], xl: "数量 Q", yl: "价格 / 成本",
 sliders: {P: {min: 20, max: 70, step: 0.5, val: 25.5, label: "政府规定的价格"}},
 draw: function (p, g) {
  var Q = 100 - p.P, pr = (p.P - 20) * Q - 400, dwl = p.P > 20 ? (80 - Q) * (p.P - 20) / 2 : 0;
  g.fn(D100, {c: "b", lab: "需求", lx: 90}); g.fn(function (Q) { return 100 - 2 * Q; }, {c: "p", lab: "MR", lx: 15});
  g.hline(20, {c: "r", lab: "MC"}); g.fn(function (Q) { return 400 / Q + 20; }, {c: "g", x0: 4, lab: "ATC", lx: 10});
  if (p.P > 20) g.fill(D100, 20, Q, 80, {c: "r", op: 0.4});
  g.hline(p.P, {c: "k", dash: 1}); g.point(Q, p.P, {c: "b"});
  g.point(40, 60, {c: "k", lab: "不管制"}); g.point(74.64, 25.36, {c: "g", lab: "P = ATC"}); g.point(80, 20, {c: "r", lab: "P = MC"});
  g.note("价格 " + p.P + "：产量 " + Q + "，企业利润 " + R(pr) + "，消费者剩余 " + R(Q * Q / 2) + "，无谓损失 " + R(dwl) + "。" + (pr < -0.5 ? "企业亏损，没有补贴就不会经营。" : "企业不亏。"));
  g.note("三个方案：不管制 P = 60；P = ATC ≈ 25.36（利润 0、DWL ≈ 14.4，次优）；P = MC = 20（无 DWL，但亏 400 要补贴）。");
 }};

G["K8.6"] = {xr: [0, 100], yr: [0, 110], xl: "数量 Q", yl: "价格",
 sliders: {c: {min: 0, max: 50, step: 1, val: 20, label: "边际成本 MC"}},
 draw: function (p, g) {
  var c = p.c, qa = (100 - c) / 2, pa = (100 + c) / 2, qb = Math.max(0, (60 - c) / 2), pb = (60 + c) / 2;
  g.fn(D100, {c: "b", lab: "上班族需求", lx: 80}); g.fn(function (Q) { return 100 - 2 * Q; }, {c: "b", dash: 1, x1: 50});
  g.fn(function (Q) { return 60 - Q; }, {c: "o", x1: 60, lab: "学生需求", lx: 50}); g.fn(function (Q) { return 60 - 2 * Q; }, {c: "o", dash: 1, x1: 30});
  g.hline(c, {c: "r", lab: "MC"}); g.point(qa, pa, {c: "b", lab: "P=" + R(pa)}); g.point(qb, pb, {c: "o", lab: "P=" + R(pb)});
  var prd = (pa - c) * qa + (pb - c) * qb, ps = (80 + c) / 2, prs = ps <= 60 ? (ps - c) * (160 - 2 * ps) : 0, pa1 = (pa - c) * qa;
  g.note("分别定价：上班族 " + R(pa) + "（弹性 " + R(pa / qa) + "），学生 " + R(pb) + "（弹性 " + R(qb ? pb / qb : 0) + "），利润 " + R(prd) + "。弹性低的那组价格高。");
  g.note("只能定一个价：两组都卖时最优价 " + R(ps) + "，利润 " + R(prs) + "；只卖上班族利润 " + R(pa1) + "。单一价格最多赚 " + R(Math.max(prs, pa1)) + "，比歧视少 " + R(prd - Math.max(prs, pa1)) + "。虚线是各组的 MR。");
 }};

G["K9.3"] = {xr: [0, 100], yr: [0, 100], xl: "企业 1 产量 q₁", yl: "企业 2 产量 q₂",
 sliders: {c: {min: 0, max: 60, step: 1, val: 20, label: "两家的边际成本 MC"}},
 draw: function (p, g) {
  var a = 100 - p.c, q = a / 3, P = 100 - 2 * q;
  g.fn(function (x) { return a - 2 * x; }, {c: "b", lab: "企业 1 的最优反应", lx: a / 2 * 0.25});
  g.fn(function (x) { return (a - x) / 2; }, {c: "o", lab: "企业 2 的最优反应", lx: a * 0.8});
  g.fn(function (x) { return a / 2 - x; }, {c: "g", dash: 1, x1: a / 2}); g.fn(function (x) { return a - x; }, {c: "r", dash: 1, x1: a});
  g.point(q, q, {c: "p", lab: "古诺均衡"}); g.point(a / 4, a / 4, {c: "g", lab: "卡特尔平分"});
  g.note("需求 P = 100 − Q，MC = " + p.c + "。古诺：每家 " + R(q) + "，总量 " + R(2 * q) + "，价格 " + R(P) + "，每家利润 " + R((P - p.c) * q) + "。");
  g.note("绿虚线：卡特尔总量 " + R(a / 2) + "，价格 " + R(100 - a / 2) + "。红虚线：伯特兰总量 " + R(a) + "，价格 = MC = " + p.c + "。古诺夹在中间。");
 }};

G["K9.5"] = {xr: [0, 160], yr: [-15, 22], xl: "数量 Q", yl: "价格 / MR",
 sliders: {m: {min: 0, max: 12, step: 0.5, val: 4, label: "边际成本 MC"}},
 draw: function (p, g) {
  g.hline(0, {c: "k"});
  g.fn(function (Q) { return 15 - Q / 20; }, {c: "b", x0: 0, x1: 100}); g.fn(function (Q) { return 30 - Q / 5; }, {c: "b", x0: 100, x1: 150, lab: "折弯需求", lx: 135});
  g.fn(function (Q) { return 15 - Q / 10; }, {c: "p", x0: 0, x1: 100, lab: "MR", lx: 60}); g.fn(function (Q) { return 30 - 2 * Q / 5; }, {c: "p", x0: 100, x1: 112});
  g.seg(100, -10, 100, 5, {c: "p", dash: 1}); g.hline(p.m, {c: "r", lab: "MC"});
  var Q = p.m <= 5 ? 100 : (15 - p.m) * 10, P = Q === 100 ? 10 : 15 - Q / 20;
  g.point(Q, P, {c: "b", lab: "P=" + R(P)});
  g.note("MR 在 Q = 100 处从 5 跳到 −10，中间断开。MC = " + p.m + (p.m <= 5 ? " 落在断开区间里，最优仍是 Q = 100、P = 10，价格不动。" : " 已经超出断开区间，企业沿上段减产到 Q = " + R(Q) + "，价格涨到 " + R(P) + "。"));
 }};

G["K10.4"] = {xr: [0, 20], yr: function (p) { return [0, 820 / (1 - p.d) + 200]; }, xl: "期数 t", yl: "累计收益（折现后）",
 sliders: {d: {min: 0.3, max: 0.95, step: 0.05, val: 0.6, label: "折扣因子 δ（多看重未来）"}},
 draw: function (p, g) {
  var d = p.d, co = function (t) { var s = 0; for (var k = 0; k <= Math.floor(t); k++) s += 800 * Math.pow(d, k); return s; };
  var ch = function (t) { var s = 875; for (var k = 1; k <= Math.floor(t); k++) s += 750 * Math.pow(d, k); return s; };
  g.fn(co, {c: "g", lab: "一直守约", lx: 15}); g.fn(ch, {c: "r", lab: "今天作弊", lx: 10});
  var C = 800 / (1 - d), X = 875 + 750 * d / (1 - d);
  g.hline(C, {c: "g", dash: 1}); g.hline(X, {c: "r", dash: 1});
  g.note("δ = " + d + "：守约总收益 = 800/(1 − δ) = " + R(C) + "；作弊总收益 = 875 + 750δ/(1 − δ) = " + R(X) + "。" + (C >= X - 0.01 ? "守约更划算，卡特尔稳定。" : "作弊更划算，卡特尔会瓦解。") + " 临界值 δ = 0.6。");
 }};
})();
