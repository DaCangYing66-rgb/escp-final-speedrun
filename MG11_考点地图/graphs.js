// MG11 滑块图（Claude 编写，2026-12-08）。只给适合画图的考点：行业生命周期、BCG、采用曲线、盈亏平衡、利润与现金流。曲线形状是示意，数字与对应运用题一致。
window.GRAPH = window.GRAPH || {};
(function () {
var G = window.GRAPH, R = function (x) { return Math.round(x * 100) / 100; }, F = function (x) { return Math.round(x).toLocaleString("en-US"); };

var life = function (t) { var s = 100 / (1 + Math.exp(-(t - 38) / 7)); return t > 78 ? s * Math.exp(-(t - 78) / 25) : s; };
var STG = [[0, 20, "开发期 development", "竞争低、产品差异大", "innovation（创新）"], [20, 45, "成长期 growth", "高增长、买方弱、进入壁垒低", "growth ability（增长能力）"], [45, 55, "洗牌期 shake-out", "增长放慢、竞争加剧、部分企业退出", "managerial and financial strength（管理与财务实力）"], [55, 78, "成熟期 maturity", "买方更强、产品标准化、进入壁垒更高", "efficiency / cost（效率与成本）"], [78, 100, "衰退期 decline", "竞争极为激烈", "cost control 或 exit（成本控制或退出）"]];
G["K3.9"] = {xr: [0, 100], yr: [0, 110], xl: "时间", yl: "市场规模",
 sliders: {t: {min: 1, max: 99, step: 1, val: 30, label: "现在处在哪个时间点"}},
 draw: function (p, g) {
  var cs = ["b", "g", "o", "p", "r"];
  STG.forEach(function (s, i) { g.fill(life, 0, s[0], s[1], {c: cs[i], op: 0.1}); g.label((s[0] + s[1]) / 2, 104, s[2].split(" ")[0], {c: cs[i]}); });
  g.fn(life, {c: "k", w: 3}); g.vline(p.t, {c: "k", dash: 1}); g.point(p.t, life(p.t), {c: "r"});
  var s = STG.filter(function (x) { return p.t >= x[0] && p.t < x[1]; })[0] || STG[4], gr = life(p.t + 1) - life(p.t);
  g.note("现在：<b>" + s[2] + "</b>。五力状况：" + s[3] + "。成功关键：" + s[4] + "。市场每期增长约 " + R(gr) + "（曲线的斜率）。");
  g.note("S 形：起步慢，成长期最陡，之后变平再下降。判断阶段要给证据（增长率、竞争者数量），不能只看产品新不新。");
 }};

G["K6.7"] = {xr: [0, 3], yr: [-5, 30], xl: "相对市场份额（左低右高，与讲义图一致）", yl: "市场增长率 %",
 sliders: {s: {min: 0.1, max: 3, step: 0.1, val: 0.4, label: "相对市场份额（= 本企业份额 ÷ 最大对手份额）"}, gr: {min: -5, max: 30, step: 1, val: 20, label: "市场增长率 %"}},
 draw: function (p, g) {
  g.poly([[0, 10], [1, 10], [1, 30], [0, 30]], {c: "o", op: 0.12, lab: "问号 question mark"}); g.poly([[1, 10], [3, 10], [3, 30], [1, 30]], {c: "g", op: 0.12, lab: "明星 star"});
  g.poly([[0, -5], [1, -5], [1, 10], [0, 10]], {c: "k", op: 0.12, lab: "瘦狗 dog"}); g.poly([[1, -5], [3, -5], [3, 10], [1, 10]], {c: "b", op: 0.12, lab: "现金牛 cash cow"});
  g.hline(10, {c: "k", dash: 1}); g.vline(1, {c: "k", dash: 1}); g.point(p.s, p.gr, {c: "r", lab: "你的业务"});
  var hi = p.gr >= 10, big = p.s >= 1, q = hi ? (big ? "明星 star：继续投资，保住领先" : "问号 question mark：要么大力投资追上，要么放弃") : (big ? "现金牛 cash cow：维持，收取现金去养明星和问号" : "瘦狗 dog：考虑出售或收缩，但先看它和其他业务有没有协同");
  g.note("相对份额 " + p.s + "（" + (big ? "领先" : "落后") + "于最大对手），市场增长 " + p.gr + "%（" + (hi ? "高" : "低") + "）→ " + q + "。");
  g.note("分界线按惯例取增长 10%、相对份额 1.0，只是示意。局限：「市场」怎么界定会改变份额；忽略业务间协同；只挤奶的现金牛会变瘦狗（self-fulfilling prophecy）。");
 }};

var erf = function (x) { var t = 1 / (1 + 0.3275911 * Math.abs(x)), y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return x >= 0 ? y : -y; };
var Phi = function (x) { return 50 * (1 + erf(x / Math.SQRT2)); };
G["K8.6"] = {xr: [-3, 3], yr: [0, 105], xl: "时间（以标准差为单位）", yl: "%",
 sliders: {x: {min: -3, max: 3, step: 0.1, val: -1.3, label: "现在走到哪里"}},
 draw: function (p, g) {
  var bell = function (x) { return 100 * Math.exp(-x * x / 2); };
  var cat = [[-3, -2, "创新者 2.5%", "b"], [-2, -1, "早期采用者 13.5%", "g"], [-1, 0, "早期大众 34%", "o"], [0, 1, "晚期大众 34%", "p"], [1, 3, "落后者 16%", "k"]];
  cat.forEach(function (c) { g.fill(bell, 0, c[0], c[1], {c: c[3], op: 0.18}); });
  g.fn(bell, {c: "k", lab: "每期新增采用者（相对）", lx: -2.2}); g.fn(Phi, {c: "r", w: 3, lab: "累计采用 %（S 曲线）", lx: 1.8});
  g.vline(-1, {c: "r", dash: 1}); g.label(-1, 98, "鸿沟 chasm", {c: "r"});
  g.vline(p.x, {c: "k", dash: 1}); g.point(p.x, Phi(p.x), {c: "r", lab: R(Phi(p.x)) + "%"});
  var c = cat.filter(function (c) { return p.x >= c[0] && p.x < c[1]; })[0] || cat[4];
  g.note("现在累计采用约 " + R(Phi(p.x)) + "%，正在争取的是<b>" + c[2] + "</b>。" + (p.x < -1 ? "还没跨过鸿沟：早期大众要的是实用和可靠，不是新奇。" : p.x < 1 ? "已经跨过鸿沟，S 曲线最陡的一段：过了 tipping point 后扩散会自己加速。" : "接近 plateau：需求增长将放缓（模拟卷 MCQ9 考的就是 plateau 的含义）。"));
  g.note("黑色钟形是每期新增人数，红色是它的累计，所以红线最陡的地方正好在钟形的顶点。比例来自讲义（Moore）。");
 }};

G["K8.9"] = {xr: function (p) { var b = p.F / Math.max(1, p.P - p.V); return [0, Math.min(Math.max(2 * b, 2000), 40000)]; }, yr: function (p) { var b = p.F / Math.max(1, p.P - p.V), x = Math.min(Math.max(2 * b, 2000), 40000); return [0, Math.max(p.P * x, p.F + p.V * x) * 1.05]; }, xl: "销量（件）", yl: "金额 €",
 sliders: {F: {min: 20000, max: 200000, step: 10000, val: 100000, label: "固定成本 FC €"}, P: {min: 10, max: 80, step: 1, val: 50, label: "单价 €"}, V: {min: 5, max: 60, step: 1, val: 30, label: "单位变动成本 €"}},
 draw: function (p, g) {
  var TR = function (q) { return p.P * q; }, TC = function (q) { return p.F + p.V * q; };
  var b = p.F / Math.max(1, p.P - p.V), xm = Math.min(Math.max(2 * b, 2000), 40000);
  g.hline(p.F, {c: "k", dash: 1, lab: "固定成本"}); g.fn(TC, {c: "r", lab: "总成本 TC", lx: xm * 0.85}); g.fn(TR, {c: "b", lab: "总收入 TR", lx: xm * 0.6});
  if (p.P <= p.V) { g.note("单价不高于单位变动成本：每卖一件都在亏，永远到不了盈亏平衡。"); return; }
  g.fill(TC, TR, 0, b, {c: "r", op: 0.15}); g.fill(TR, TC, b, xm, {c: "g", op: 0.15}); g.point(b, TR(b), {c: "g", lab: "BEP " + F(Math.ceil(b))});
  g.note("单位贡献 = " + p.P + " − " + p.V + " = " + (p.P - p.V) + " €。盈亏平衡点 = " + F(p.F) + " ÷ " + (p.P - p.V) + " = " + R(b) + "，要卖 " + F(Math.ceil(b)) + " 件，收入 " + F(Math.ceil(b) * p.P) + " €。红色是亏损区，绿色是盈利区。");
  g.note("试试：单价从 50 提到 60，盈亏平衡点从 5,000 降到约 3,334；固定成本加到 120,000，变成 6,000。降价要多卖多少才划算，取决于顾客对价格的敏感度。");
 }};

G["K12.11"] = {xr: [0, 12], yr: function (p) { var lo = Math.min(-5000, p.c - 9000 * p.d, p.c + p.S * (12 - p.d) - 108000, (p.S - 9000) * 12), hi = Math.max(p.c, (p.S - 9000) * 12, p.c + p.S * (12 - p.d) - 9000 * 12); return [lo * 1.15, hi * 1.15 + 1000]; }, xl: "月份", yl: "€",
 sliders: {S: {min: 5000, max: 20000, step: 1000, val: 10000, label: "每月销售额 €"}, d: {min: 0, max: 4, step: 1, val: 2, label: "顾客几个月后付款"}, c: {min: 0, max: 20000, step: 1000, val: 5000, label: "期初现金 €"}},
 draw: function (p, g) {
  var cost = 9000, prof = function (t) { return (p.S - cost) * Math.floor(t); };
  var cash = function (t) { var m = Math.floor(t), r = Math.max(0, m - p.d); return p.c + p.S * r - cost * m; };
  g.hline(0, {c: "k"}); g.fn(prof, {c: "b", lab: "累计利润", lx: 11}); g.fn(cash, {c: "r", w: 3, lab: "现金余额", lx: 11.5});
  var low = 1e9, lm = 0; for (var m = 1; m <= 12; m++) { if (cash(m) < low) { low = cash(m); lm = m; } }
  g.point(lm, low, {c: "r", lab: "最低 " + F(low)});
  g.note("每月成本 9,000 €（进货 6,000 + 房租工资 3,000），收入在卖出 " + p.d + " 个月后才到账。每月账面利润 " + F(p.S - cost) + " €，但现金最低跌到 " + F(low) + " €（第 " + lm + " 个月）。" + (p.S <= cost ? "这个销售额下每月本来就在亏损。" : low < 0 ? "<b>现金为负：有利润也会因为付不起钱而倒闭。</b>" : "现金始终为正，撑得过去。"));
  g.note("这就是 profit ≠ cash flow。办法：缩短顾客付款期（把滑块拖到 0）、要求预付、和供应商谈长账期、增加期初现金（bootstrapping 或融资）。");
 }};
})();
