window.EXAM = {
 "course": "EC11",
 "title": "EC11 微观经济学 · 期末模拟卷",
 "note": "说明：格式依据官方《Guidance for the Final Exam》（2026-11-25）：1.5 小时、纸笔闭卷、可用非编程计算器、MCQ + Problem-Solving（作图、计算、解释推理）、无倒扣、覆盖 Week 1–11。Week 11 Review Q&A 幻灯片写明考试分两部分：Section A 为 MCQ（部分与 weekly online test 相似、部分为新题），Section B 为 problem solving。两部分的题量和分值官方未公布，期中反馈（2026-11-12）也只列常见错误、没有写期中卷的题量与分值，因此本卷采用假设：20 道 MCQ（每题 2 分，40%）+ 3 道大题（每题 20 分，60%）。题目全部为原创或改编自官方练习（数字和情境已改），所有数值都由 verify.py 用代码重新计算并断言。课程未讲税收归宿（tax incidence），故不出税负题。",
 "sets": [
  {
   "id": "S1",
   "short": "第 1 套",
   "title": "第 1 套（标准难度）",
   "minutes": 90,
   "intro": "标准难度：与官方 weekly MCQ / practice worksheet 同级。Part A 20 道 MCQ × 2 分 = 40 分；Part B 3 道大题 × 20 分 = 60 分。建议用时：Part A 约 30 分钟，Part B 约 60 分钟。",
   "sections": [
    {
     "title": "Section A — Multiple Choice (40 marks)",
     "instructions": "Answer ALL 20 questions. Each question has exactly ONE correct answer. 2 marks each (40 marks). No negative marking. Non-programmable calculator allowed.",
     "questions": [
      {
       "type": "mcq",
       "label": "Q1",
       "marks": 2,
       "level": "易",
       "stem": "Lena is offered a summer job that pays €3,000. Instead, she enrols in a summer course with a tuition fee of €1,200. She would spend €800 on food during the summer whether or not she takes the course. What is Lena's opportunity cost of taking the course?",
       "options": [
        "€1,200",
        "€3,000",
        "€4,200",
        "€5,000"
       ],
       "answer": "c",
       "explain": "机会成本 = 为做这个选择而放弃的全部东西 = 显性支出（学费 €1,200）+ 放弃的最佳替代（暑期工资 €3,000）= €4,200。\n• a) 只算了掏出去的学费，漏了放弃的工资（Week 1 MCQ「上大学的成本包括 forgone income」同型）。\n• b) 只算了放弃的工资，漏了学费。\n• d) 把伙食费 €800 也算进去了：上不上课都要吃饭，这笔钱不因选择而改变，不是机会成本。",
       "kp": "K1.3 资源与机会成本 · Week 1 讲义 Principle 2；Week 1 MCQ「The cost of going to a university」同型（改编：换成暑期课程并加入不相关的伙食费）"
      },
      {
       "type": "mcq",
       "label": "Q2",
       "marks": 2,
       "level": "易",
       "stem": "Hot dogs and mustard are complements. The price of hot dogs falls sharply. Other things equal, what happens in the market for mustard?",
       "options": [
        "The quantity of mustard demanded rises: this is a movement along the demand curve for mustard",
        "The supply curve of mustard shifts to the right and the price of mustard falls",
        "The demand curve for mustard shifts to the left; the equilibrium price and quantity of mustard both fall",
        "The demand curve for mustard shifts to the right; the equilibrium price and quantity of mustard both rise"
       ],
       "answer": "d",
       "explain": "热狗变便宜 → 热狗的需求量上升（热狗市场里沿曲线移动）→ 作为互补品的芥末，在每个价格下需求都增加 → 芥末的需求曲线右移 → 芥末均衡价格和数量都上升。\n• a) 期中反馈点名的错误：A 的价格变化只让 A 沿曲线移动，对 B 是「需求移动」，不是 B 的沿曲线移动。\n• b) 热狗价格不是芥末的生产成本，不移动芥末供给。\n• c) 方向反了：互补品价格下降使需求增加（XED < 0）。",
       "kp": "K2.3 需求曲线的移动 vs 沿曲线移动及其原因 · Week 2 讲义；期中反馈「Cross Price Elasticity — if price of A changes … DEMAND for B is affected」"
      },
      {
       "type": "mcq",
       "label": "Q3",
       "marks": 2,
       "level": "中",
       "stem": "E-bikes are a normal good. Battery costs fall sharply and, at the same time, consumers' incomes rise. What happens to the equilibrium in the e-bike market?",
       "options": [
        "Price rises and quantity rises",
        "Price falls; the effect on quantity is ambiguous",
        "Quantity rises; the effect on price is ambiguous",
        "Both price and quantity are ambiguous"
       ],
       "answer": "c",
       "explain": "电池成本下降 → 供给右移（P↓, Q↑）；收入上升且为正常品 → 需求右移（P↑, Q↑）。两个冲击对数量的作用同向 → Q 一定上升；对价格方向相反 → P 取决于两次移动的相对幅度，不确定。\n• 期中反馈原话：同时移动时，总有一个变量确定、另一个不确定。a 把价格也当成确定；b 把确定和不确定的变量搞反；d 两个都不确定是错的。",
       "kp": "K2.8 供给与需求同时移动 · Week 2 讲义；期中反馈「simultaneous shocks … clear effect on one, ambiguous on the other」"
      },
      {
       "type": "mcq",
       "label": "Q4",
       "marks": 2,
       "level": "易",
       "stem": "In a market, demand is P = 50 − Q and supply is P = 10 + Q. What is total surplus at the market equilibrium?",
       "options": [
        "€200",
        "€600",
        "€800",
        "€400"
       ],
       "answer": "d",
       "explain": "均衡：50 − Q = 10 + Q → Q* = 20，P* = 30。\nCS = ½ × (50 − 30) × 20 = 200；PS = ½ × (30 − 10) × 20 = 200；TS = 400。\n• a) 只算了 CS（或只算 PS）。\n• c) 三角形面积忘了 ½。\n• b) 把 CS 和 TS 加在一起重复计算。",
       "kp": "K3.4 总剩余与市场效率 · Week 3 讲义（CS/PS 图形与计算）；Week 3 worksheet 同型（改编：新数字）"
      },
      {
       "type": "mcq",
       "label": "Q5",
       "marks": 2,
       "level": "中",
       "stem": "In the market of Q4 (demand P = 50 − Q, supply P = 10 + Q), the government imposes a price ceiling of €22. Which pair gives the resulting shortage and the deadweight loss?",
       "options": [
        "Shortage = 8 units; DWL = €32",
        "Shortage = 16 units; DWL = €128",
        "Shortage = 16 units; DWL = €64",
        "Shortage = 8 units; DWL = €64"
       ],
       "answer": "c",
       "explain": "€22 < P* = 30 → 有效（binding）。\nQs = 22 − 10 = 12；Qd = 50 − 22 = 28 → 短缺 = 28 − 12 = 16。\n实际成交量 = min(Qs, Qd) = 12。在 Q = 12 处：需求价格 = 50 − 12 = 38，供给价格 = 22。\nDWL = ½ × (38 − 22) × (20 − 12) = 64。\n• a/d) 8 是 Q* − Qs（均衡量减实际成交量），不是短缺；32 = ½ × (30 − 22) × 8：用 (30 − 22) 当高，只算了三角形在 P* = 30 以下的那一半（上下两半各 32）。\n• b) 忘了 ½。",
       "kp": "K3.5 价格上限：有效条件、短缺与福利变化 + K3.9 无谓损失 · Week 3 讲义；期中反馈「Price Controls: consumer/producer surplus / deadweight loss」"
      },
      {
       "type": "mcq",
       "label": "Q6",
       "marks": 2,
       "level": "中",
       "stem": "Which of the following is an inefficiency of a binding price FLOOR but NOT of a binding price CEILING?",
       "options": [
        "Deadweight loss from an inefficiently low quantity traded",
        "Wasted resources",
        "Black markets",
        "Inefficiently high quality of the good"
       ],
       "answer": "d",
       "explain": "期中反馈里的对照表：价格上限 → 质量过低（inefficiently LOW quality）、消费者之间分配低效；价格下限 → 质量过高（inefficiently HIGH quality）、卖方之间分配低效。\n• a) 两者都会使成交量过低，都有 DWL。\n• b) 两者都有资源浪费（上限：排队时间；下限：过剩被浪费）。\n• c) 两者都有黑市（上限：黑市卖得更贵；下限：黑市卖得更便宜）。",
       "kp": "K3.7 价格下限：最低工资、过剩与低效率 + K3.6 价格上限造成的低效率 · 期中反馈表格「Binding Price Ceiling | Binding Price Floor」"
      },
      {
       "type": "mcq",
       "label": "Q7",
       "marks": 2,
       "level": "中",
       "stem": "When a cinema raises its ticket price from €8 to €12, weekly attendance falls from 110 to 90. Using the midpoint method, the price elasticity of demand and the effect on total revenue are:",
       "options": [
        "0.36; inelastic; total revenue rises",
        "2.0; elastic; total revenue falls",
        "0.5; inelastic; total revenue rises",
        "0.5; inelastic; total revenue falls"
       ],
       "answer": "c",
       "explain": "中点法：%ΔQ = (90 − 110) / [(110 + 90)/2] = −20/100 = −20%；%ΔP = (12 − 8)/[(8 + 12)/2] = 4/10 = 40%。\nPED = 20%/40% = 0.5 < 1 → 缺乏弹性。缺乏弹性时提价，价格效应 > 数量效应 → TR 上升：8 × 110 = 880 → 12 × 90 = 1080。\n• a) 0.36 是用起点而不是中点算百分比：(20/110)/(4/8) ≈ 0.36。\n• b) 把分子分母倒过来了。\n• d) 弹性对了，但 TR 方向错了。",
       "kp": "K4.1 需求价格弹性：定义与中点法计算 + K4.3 弹性与总收入 · Week 4 讲义 Midpoint Method；Week 4 MCQ「textbook £70→£60」同型（改编）"
      },
      {
       "type": "mcq",
       "label": "Q8",
       "marks": 2,
       "level": "中",
       "stem": "When Tom's monthly income rises from €2,000 to €2,400, the number of bus rides he takes per month falls from 44 to 36. Using the midpoint method, his income elasticity of demand for bus rides is approximately:",
       "options": [
        "−1.1, so bus rides are an inferior good for Tom",
        "+1.1, so bus rides are a luxury for Tom",
        "−0.91, so bus rides are an inferior good for Tom",
        "−1.1, so bus rides are a normal necessity for Tom"
       ],
       "answer": "a",
       "explain": "%ΔQ = (36 − 44)/40 = −20%；%ΔI = 400/2200 = 18.18%。YED = −20%/18.18% ≈ −1.1。\nYED < 0 → 劣等品（收入上升，需求下降）。\n• b) 丢了负号。\n• c) 分子分母倒过来：18.18/(−20) ≈ −0.91。\n• d) 数值对了，但「YED < 0」意味着劣等品，不是正常品。",
       "kp": "K4.7 收入弹性：正常品、劣等品、奢侈品 · Week 4 讲义；Week 4 MCQ「Joe's income £100→£110」同型（改编）"
      },
      {
       "type": "mcq",
       "label": "Q9",
       "marks": 2,
       "level": "易",
       "stem": "After a 10% rise in the price of rental e-scooters, the quantity supplied rises by 4% within one month and by 25% after two years. Which statement is correct?",
       "options": [
        "PES is 0.4 in the short run and 2.5 in the long run: supply is more elastic in the long run",
        "PES is 2.5 in the short run and 0.4 in the long run: supply is more elastic in the short run",
        "PES is 0.4 in both periods because the price change is the same",
        "PES is 0.04 in the short run and 0.25 in the long run: supply is inelastic in both periods"
       ],
       "answer": "a",
       "explain": "PES = %ΔQs / %ΔP。短期 4%/10% = 0.4（缺乏弹性）；长期 25%/10% = 2.5（富有弹性）。时间越长，生产者越能调整投入 → 供给越有弹性。\n• b) 把短期长期对调。\n• c) 弹性取决于数量反应，不是只看价格变化。\n• d) 0.04 和 0.25 只是把 %ΔQs 写成小数（4% = 0.04，25% = 0.25），忘了再除以 %ΔP = 10%。",
       "kp": "K4.8 供给价格弹性及其决定因素 · Week 4 讲义（PES 与时间因素）"
      },
      {
       "type": "mcq",
       "label": "Q10",
       "marks": 2,
       "level": "中",
       "stem": "A firm faces the linear demand curve Q = 100 − 2P and currently charges P = €30. Which statement is correct?",
       "options": [
        "Demand is inelastic at P = €30; to raise total revenue the firm should raise its price",
        "Demand is elastic at P = €30; total revenue is maximised at P = €25",
        "Demand is unit-elastic at P = €30 because the demand curve is a straight line",
        "Demand is elastic at P = €30; total revenue is maximised at P = €50"
       ],
       "answer": "b",
       "explain": "线性需求曲线上弹性是变化的：价格高的上半段富有弹性，中点单位弹性，下半段缺乏弹性。\n中点：P 截距 = 50，Q 截距 = 100 → 中点 P = 25，Q = 50，此处单位弹性、TR 最大（TR = 25 × 50 = 1250；P = 30 时 TR = 30 × 40 = 1200）。\nP = 30 > 25 → 在上半段 → 富有弹性 → 想提高 TR 应降价。\n• a) 期中反馈点名：PED 沿需求线变化，高价段 > 1。\n• c) 直线 ≠ 弹性恒定（斜率恒定而已）。\n• d) P = 50 时 Q = 0，TR = 0。",
       "kp": "K4.4 线性需求曲线上弹性的变化 + K4.3 · 期中反馈「PED changes along the D curve」；Week 4 MCQ「On a linear demand curve」同型"
      },
      {
       "type": "mcq",
       "label": "Q11",
       "marks": 2,
       "level": "中",
       "stem": "A firm's total cost is TC = 100 + 10Q + Q². At which output is average total cost minimised, and what is its minimum value?",
       "options": [
        "Q = 10; ATC = €20",
        "Q = 5; ATC = €35",
        "Q = 0; ATC = €10",
        "Q = 10; ATC = €30"
       ],
       "answer": "d",
       "explain": "MC = dTC/dQ = 10 + 2Q；ATC = 100/Q + 10 + Q。\nMC 穿过 ATC 的最低点：10 + 2Q = 100/Q + 10 + Q → Q² = 100 → Q = 10；ATC(10) = 10 + 10 + 10 = 30（此时 MC = 30，相等）。\n• a) 20 是 Q = 10 时的 AVC（10 + Q），漏了 AFC。\n• b) Q = 5 时 ATC = 20 + 10 + 5 = 35，不是最低。\n• c) 10 是 AVC 的最低值（Q→0），不是 ATC。",
       "kp": "K5.5 MC 与平均成本的关系、最低成本产量 + K5.3 边际成本 · Week 5 讲义；期中反馈「calculate MC … first derivative of TC」"
      },
      {
       "type": "mcq",
       "label": "Q12",
       "marks": 2,
       "level": "易",
       "stem": "The short-run average total cost curve is U-shaped because:",
       "options": [
        "At low output the spreading effect of fixed cost dominates; at high output the diminishing returns effect dominates",
        "At low output diminishing returns dominate; at high output the spreading effect dominates",
        "Fixed cost rises at first and then falls as output increases",
        "Marginal cost is constant, so average cost must eventually rise"
       ],
       "answer": "a",
       "explain": "期中反馈原话：U 形 ATC 由「分摊效应」和「边际报酬递减效应」共同决定——产量小时，固定成本被分摊到更多单位（AFC 快速下降）占主导；产量大时，边际报酬递减使 AVC 上升占主导。\n• b) 两个效应的顺序反了。\n• c) 固定成本不随产量变化。\n• d) MC 恒定时 ATC 一直下降（趋近 MC），不会是 U 形。",
       "kp": "K5.4 平均成本：ATC、AFC、AVC 与 U 形 · 期中反馈「U shape of ATC is explained by spreading effect and diminishing returns effect」"
      },
      {
       "type": "mcq",
       "label": "Q13",
       "marks": 2,
       "level": "中",
       "stem": "A monopolist can sell 10 units at €20 each. To sell an 11th unit it must cut the price to €18 on all units. What is the marginal revenue of the 11th unit?",
       "options": [
        "€18",
        "€2",
        "−€2",
        "−€20"
       ],
       "answer": "c",
       "explain": "数量效应：多卖 1 单位，收入 +18；价格效应：原来 10 单位每单位少收 2 → −20。\nMR = 18 − 20 = −2（也可直接算：TR 从 200 变成 198）。\n• a) 只算数量效应（误以为 MR = P，这是完全竞争才成立的）。\n• b) 符号错。\n• d) 只算价格效应。",
       "kp": "K6.4 总收益、平均收益与边际收益 + K8.2 垄断者的需求曲线与边际收益 · Week 8 worksheet「8 → 9 units, price effect / quantity effect」同型（改编数字）"
      },
      {
       "type": "mcq",
       "label": "Q14",
       "marks": 2,
       "level": "易",
       "stem": "A profit-maximising firm's annual rent (a fixed cost) rises by €5,000. The firm continues to operate in the short run. What happens?",
       "options": [
        "Output falls because average total cost has increased",
        "Output and price are unchanged; profit falls by €5,000",
        "Output rises to spread the higher fixed cost over more units",
        "Marginal cost rises, so the firm raises its price"
       ],
       "answer": "b",
       "explain": "固定成本不进入 MC（常数求导为 0），所以 MR = MC 决定的产量和价格都不变，利润正好少 5,000。Week 11 复习讲义原话：「FC does not matter for pricing, it matters for profitability」。\n• a/c) 产量由 MR = MC 决定，与 ATC 无关。\n• d) 租金是固定成本，MC 不变。",
       "kp": "K6.7 成本或需求变化对最优产量的影响 + K6.5 · Week 11 Review 讲义 p.4"
      },
      {
       "type": "mcq",
       "label": "Q15",
       "marks": 2,
       "level": "中",
       "stem": "A perfectly competitive firm faces a market price of €12. At the output where P = MC (q = 100), its AVC is €10 and its ATC is €14. In the short run the firm should:",
       "options": [
        "Shut down, because P < ATC; its loss will be €400",
        "Produce 100 units and make a loss of €200",
        "Produce 100 units and make a profit of €200",
        "Shut down; its loss will then be zero"
       ],
       "answer": "b",
       "explain": "停产规则（短期）：P < 最低 AVC 才停产。这里 P = 12 > AVC = 10 → 继续生产。\n生产时利润 = (P − ATC) × q = (12 − 14) × 100 = −200。\n停产时亏损 = FC = (ATC − AVC) × q = (14 − 10) × 100 = 400。生产亏得更少。\n• a) 用 ATC 判断短期停产是常见错误（ATC 是长期退出的标准）。\n• c) 符号错。\n• d) 短期停产仍要付固定成本，亏损不是 0。",
       "kp": "K7.5 短期停产决策与短期供给曲线 + K7.4 · Week 7 MCQ「economic loss but continue to produce」同型；Week 11 Review 讲义 p.5"
      },
      {
       "type": "mcq",
       "label": "Q16",
       "marks": 2,
       "level": "中",
       "stem": "A perfectly competitive, constant-cost industry is in long-run equilibrium. Demand then increases permanently. In the new long-run equilibrium, compared with the original one:",
       "options": [
        "Price is higher, each firm produces more and earns a positive economic profit",
        "Price is lower because many new firms have entered",
        "Price is the same, but each firm produces more and the number of firms is unchanged",
        "Price is the same, each firm produces the same quantity, and there are more firms"
       ],
       "answer": "d",
       "explain": "短期：需求增加 → 价格上升 → 现有企业沿 MC 增产、获得正利润。长期：正利润吸引进入 → 行业供给右移 → 价格回落到最低 ATC（成本不变行业的长期供给曲线是水平的）。\n结果：P 回到原来的最低 ATC，每家企业产量回到 ATC 最低点的产量，企业数量增加，经济利润为 0。\n• a) 那是短期结果。\n• b) 成本不变行业，价格不会低于最低 ATC（否则亏损退出）。\n• c) 长期每家企业仍在 ATC 最低点生产，增加的产量来自新企业。",
       "kp": "K7.6 长期：进入退出与长期均衡 · Week 7 讲义；Week 11 Review 讲义 p.5「In the Long Run P = MC = AC and profit is zero」"
      },
      {
       "type": "mcq",
       "label": "Q17",
       "marks": 2,
       "level": "中",
       "stem": "Market demand is P = 100 − Q and marginal cost is constant at €20 (no fixed cost). Compared with a perfectly competitive industry, a single-price monopolist creates a deadweight loss of:",
       "options": [
        "€400",
        "€800",
        "€1,600",
        "€3,200"
       ],
       "answer": "b",
       "explain": "完全竞争：P = MC → 100 − Q = 20 → Qc = 80，Pc = 20。\n垄断：MR = 100 − 2Q = 20 → Qm = 40，Pm = 100 − 40 = 60。\nDWL = ½ × (Pm − MC) × (Qc − Qm) = ½ × 40 × 40 = 800。\n• c) 忘了 ½（1,600 也正好是垄断利润 (60 − 20) × 40，别混）。\n• d) 3,200 是完全竞争下的 CS。\n• a) 400 = ½ × 40 × 20，把底边误取成 20（例如误把 MC 的值当成数量差）。",
       "kp": "K8.4 垄断与完全竞争的比较、无谓损失 + K8.3 · Week 8 讲义；Week 11 Review 讲义 p.6「QM < QC, PM > PC」"
      },
      {
       "type": "mcq",
       "label": "Q18",
       "marks": 2,
       "level": "中",
       "stem": "Suppose the monopolist in Q17 (P = 100 − Q, MC = €20) can practise perfect (first-degree) price discrimination. Which outcome follows?",
       "options": [
        "Q = 80; consumer surplus = €0; deadweight loss = €0",
        "Q = 40; consumer surplus = €800; deadweight loss = €800",
        "Q = 80; consumer surplus = €3,200; deadweight loss = €0",
        "Q = 40; consumer surplus = €0; deadweight loss = €800"
       ],
       "answer": "a",
       "explain": "完全价格歧视：对每个消费者收其支付意愿 → 只要支付意愿 ≥ MC 就卖 → 一直卖到 P = MC，Q = 80（与完全竞争相同）→ 没有 DWL；全部剩余变成利润 = ½ × 80 × 80 = 3,200，CS = 0。\n讲义原话：perfect price discrimination does not cause inefficiency … consumers do not get any consumer surplus。\n• b) 是单一价格垄断的结果（CS = ½ × 40 × 40 = 800）。\n• c) 3,200 是剩余总量，但归企业，不归消费者。\n• d) 产量错。",
       "kp": "K8.6 价格歧视 · Week 8 讲义 Monopoly p.17–18「Perfect Price Discrimination」"
      },
      {
       "type": "mcq",
       "label": "Q19",
       "marks": 2,
       "level": "易",
       "stem": "An industry has four firms with market shares of 40%, 30%, 20% and 10%. What is the HHI, and by how much would it rise if the two smallest firms merged?",
       "options": [
        "HHI = 3,000; it rises by 400",
        "HHI = 100; it does not change",
        "HHI = 3,000; it rises by 200",
        "HHI = 2,500; it rises by 400"
       ],
       "answer": "a",
       "explain": "HHI = 40² + 30² + 20² + 10² = 1600 + 900 + 400 + 100 = 3,000。\n合并后份额 40、30、30：HHI = 1600 + 900 + 900 = 3,400，上升 400（= 2 × 20 × 10）。\n• b) 100 是份额加总，不是平方和（Week 9 MCQ 的经典干扰项）。\n• c) 少乘了 2。\n• d) 平方算错。",
       "kp": "K9.1 寡头：定义、来源与 HHI · Week 9 讲义（HHI = 60² + 25² + 15²）；Week 9 MCQ「To calculate the HHI」"
      },
      {
       "type": "mcq",
       "label": "Q20",
       "marks": 2,
       "level": "中",
       "stem": "Two firms must choose a technical standard, A or B, at the same time. Payoffs are (Firm 1, Firm 2):\n[[table: |Firm 2: A|Firm 2: B||Firm 1: A|5, 3|0, 0||Firm 1: B|0, 0|3, 5]]\nWhich statement is correct?",
       "options": [
        "Both firms have a dominant strategy, so there is a single Nash equilibrium",
        "This is a coordination game (like the Battle of the Sexes) with two Nash equilibria: (A, A) and (B, B)",
        "This is a prisoner's dilemma: the Nash equilibrium is worse for both firms than another outcome",
        "There is no Nash equilibrium because the firms prefer different standards"
       ],
       "answer": "b",
       "explain": "逐格检查最优反应：Firm 2 选 A 时 Firm 1 选 A（5 > 0）；Firm 2 选 B 时 Firm 1 选 B（3 > 0）→ Firm 1 没有占优策略，Firm 2 同理。\n(A, A)：双方都不想单方面偏离（5 > 0，3 > 0）→ 纳什均衡；(B, B) 同理。两个均衡、双方都想「配合」但各自偏好不同的均衡 → 协调博弈（Battle of the Sexes）。\n• a) 没有占优策略。\n• c) 囚徒困境要求每人都有占优策略且均衡对双方都更差。\n• d) 偏好不同不等于没有均衡。",
       "kp": "K10.3 协调博弈与多重均衡 + K10.2 · Week 10 讲义；Week 10 MCQ Q3/Q10「Coordination game / Battle of Sexes」"
      }
     ]
    },
    {
     "title": "Section B — Problem Solving (60 marks)",
     "instructions": "Answer ALL THREE problems (20 marks each, 60 marks). Show all workings. Where a diagram is asked for, label axes, curves, intercepts, equilibrium points and shaded areas.",
     "questions": [
      {
       "type": "open",
       "label": "Problem 1",
       "marks": 20,
       "level": "中",
       "stem": "Market equilibrium, surplus and a price floor (20 marks)\nThe monthly market for yoga classes in a town is described by\n  Demand: Qd = 120 − 2P      Supply: Qs = 2P − 20\n(P in €, Q in classes per month.)\n\n(a) Find the equilibrium price and quantity. Draw a fully labelled diagram (axes, intercepts, equilibrium) and calculate consumer surplus, producer surplus and total surplus. (5 marks)\n(b) The town introduces a minimum price of €40 per class. Is it binding? Calculate the quantity traded and the excess supply. On your diagram, shade and calculate the new consumer surplus, producer surplus and deadweight loss (assume the classes that are sold are supplied by the lowest-cost producers). (7 marks)\n(c) Using the midpoint method, calculate the price elasticity of demand between P = €35 and P = €40. Explain whether more elastic demand would make the excess supply created by the floor larger or smaller. (3 marks)\n(d) Would a price ceiling of €38 have any effect on this market? Explain. (2 marks)\n(e) Yoga classes and gym memberships are substitutes, with a cross-price elasticity of demand of +0.5. Gym memberships become 20% more expensive and, at the same time, an online booking platform lowers the cost of running yoga classes. (i) By what percentage does demand for yoga classes change at each price? (ii) With no price floor, what happens to the equilibrium price and quantity? Explain with a diagram. (3 marks)",
       "answer": "(a)（5 分）120 − 2P = 2P − 20 → 4P = 140 → P* = 35，Q* = 50。（1 分）\n作图：纵轴 P、横轴 Q。需求线 P 截距 60（Q = 0）、Q 截距 120；供给线 P 截距 10（Qs = 0 时 P = 10）；交点 E(50, 35)。（1 分）\nCS = ½ × (60 − 35) × 50 = 625（1 分）；PS = ½ × (35 − 10) × 50 = 625（1 分）；TS = 1250（1 分）。\n\n(b)（7 分）€40 > P* = 35 → 价格下限有效（binding）。（1 分）\nQd = 120 − 80 = 40；Qs = 80 − 20 = 60 → 过剩（excess supply）= 20。实际成交量 = Qd = 40。（2 分）\n在 Q = 40 处，供给价格 = (40 + 20)/2 = 30。\n新 CS = ½ × (60 − 40) × 40 = 400（三角形：顶点 (0,60)、(0,40)、(40,40)）。（1 分）\n新 PS = 价格 40 以下、供给线以上、Q 从 0 到 40 的梯形 = ½ × [(40 − 10) + (40 − 30)] × 40 = 800（= 长方形 (40 − 30) × 40 = 400 + 三角形 ½ × (30 − 10) × 40 = 400）。（1 分）\nDWL = 三角形，顶点 (40, 40)、(40, 30)、(50, 35)：½ × (40 − 30) × (50 − 40) = 50。（1 分）\n核对：400 + 800 + 50 = 1250 = 原 TS。CS 变化 −225，PS 变化 +175：消费者的一部分剩余（长方形 (40 − 35) × 40 = 200）转给生产者，另有面积变成 DWL。（1 分）\n常见错误（期中反馈）：把过剩 20 当作 DWL 的底；把 PS 画成到 Qs = 60 为止——实际只卖出 40 单位。\n\n(c)（3 分）%ΔQ = (40 − 50)/45 = −22.2%；%ΔP = (40 − 35)/37.5 = 13.3%；PED = 22.2/13.3 ≈ 1.67 → 富有弹性。（2 分）\n需求（和供给）越有弹性，同一个下限下 Qd 下降越多（Qs 上升越多），过剩越大、DWL 越大（期中反馈「The more price elastic demand and supply, the greater … surplus」）。（1 分）\n\n(d)（2 分）没有效果。价格上限只有低于均衡价格才有效；€38 > €35，市场仍在 P = 35、Q = 50 成交。\n\n(e)（3 分）(i) 需求变化 = XED × %ΔP(健身房) = 0.5 × 20% = +10%（每个价格下需求增加 10%）。（1 分）\n(ii) 需求右移（替代品变贵）+ 供给右移（成本下降）→ 均衡数量一定上升；价格方向不确定，取决于两条线移动的相对幅度。图：D 与 S 同时右移，标出新交点。（2 分）",
       "kp": "K2.6 + K3.1–K3.4 + K3.7 价格下限 + K3.8 价格管制与弹性 + K3.9 + K4.1 + K4.6 交叉价格弹性 + K2.8 · Week 3 worksheet 价格管制题型；期中反馈「Price Controls」「Price controls and elasticities」；Week 12 worksheet（往年考题）作图要求"
      },
      {
       "type": "open",
       "label": "Problem 2",
       "marks": 20,
       "level": "中",
       "stem": "Costs and perfect competition (20 marks)\nEach identical firm in a perfectly competitive industry has the total cost function TC = 64 + 4q + q².\n\n(a) Derive MC, AVC and ATC. Find the shut-down price and the break-even price, and the output at which each occurs. (5 marks)\n(b) The market price is €28. Find the firm's profit-maximising output and its economic profit. (4 marks)\n(c) Suppose instead that the price is €10. How much does the firm produce, what is its profit, and should it keep producing in the short run? Explain using the shut-down rule. (4 marks)\n(d) Market demand is Q = 1,000 − 20P. Assuming a constant-cost industry, find the long-run equilibrium price, market quantity, output per firm and number of firms. (5 marks)\n(e) Starting from a price of €28, draw side-by-side diagrams (firm and industry) showing the adjustment to the long run, and explain what drives it. (2 marks)",
       "answer": "(a)（5 分）MC = dTC/dq = 4 + 2q；AVC = VC/q = 4 + q；ATC = 64/q + 4 + q。（2 分）\nAVC 随 q 递增，最低点在 q → 0，最低 AVC = 4 → 停产价格（shut-down price）= €4。（1 分）\nATC 最低点在 MC = ATC：4 + 2q = 64/q + 4 + q → q² = 64 → q = 8，ATC(8) = 8 + 4 + 8 = 20 → 盈亏平衡价格（break-even price）= €20，q = 8。（2 分）\n\n(b)（4 分）P = MC：28 = 4 + 2q → q = 12。（2 分）\nTR = 28 × 12 = 336；TC = 64 + 48 + 144 = 256；利润 = 80（ATC(12) ≈ 21.33 < 28）。（2 分）\n\n(c)（4 分）10 = 4 + 2q → q = 3。TR = 30；TC = 64 + 12 + 9 = 85；利润 = −55。（2 分）\n若停产，亏损 = FC = 64。因为 P = 10 > AVC(3) = 7（也高于最低 AVC = 4），生产时亏 55 < 停产亏 64 → 短期继续生产。（2 分）\n\n(d)（5 分）长期均衡：P = 最低 ATC = 20（零经济利润）。（1 分）\n市场量 Q = 1000 − 20 × 20 = 600。（1 分）\n每家企业 q = 8。（1 分）\n企业数 n = 600 / 8 = 75。（2 分）\n\n(e)（2 分）右图（行业）：P = 28 时企业有正利润 → 新企业进入 → 短期行业供给曲线右移 → 价格降到 20。左图（企业）：水平需求线 P = MR 从 28 降到 20，企业产量从 12 沿 MC 降到 8（ATC 最低点），利润从 80 变为 0。驱动力：自由进入 + 正经济利润。",
       "kp": "K5.3 + K5.4 + K5.5 + K7.3 完全竞争下的利润最大化 + K7.4 盈亏平衡价格 + K7.5 短期停产 + K7.6 长期均衡 · Week 7 讲义（shut-down price = min AVC；break-even price = min ATC）；Week 11 Review Q&A Exercise 2（长期均衡、企业数）同型（改编：新成本函数与需求）；Week 12 worksheet「firm generating a loss in the short run … two graphs」"
      },
      {
       "type": "open",
       "label": "Problem 3",
       "marks": 20,
       "level": "中",
       "stem": "Oligopoly and game theory (20 marks)\n\n(a) In a national mobile-phone market, the five operators have market shares of 35%, 25%, 20%, 10% and 10%. Calculate the HHI and classify the market using the guidelines from the course. The operators with 20% and 10% propose to merge. Calculate the post-merger HHI and the change, and explain how the antitrust authorities are likely to react. (5 marks)\n(b) Two operators, A and B, each decide whether to run a large advertising campaign. If neither advertises, each earns €10m. If both advertise, each earns €6m. If only one advertises, it earns €12m and the other earns €4m. (i) Draw the payoff matrix. (ii) Does each firm have a dominant strategy? (iii) Find the Nash equilibrium and the cooperative outcome, and explain why this is a prisoner's dilemma. (iv) How might the firms reach the cooperative outcome without an enforceable contract? (6 marks)\n(c) A potential entrant E decides whether to Enter or Stay out. If E enters, the incumbent I decides whether to Fight (price war) or Accommodate. Payoffs (E, I): Stay out → (0, 100); Enter, Fight → (−20, 30); Enter, Accommodate → (40, 60).\n(i) Draw the game tree and solve it by backward induction. (ii) I announces that it will fight any entry. Is this threat credible? (iii) Before E moves, I can invest in extra capacity. This changes I's payoffs to: Stay out → 85; Enter, Fight → 55; Enter, Accommodate → 45 (E's payoffs are unchanged). Solve the new game. Should I invest? (6 marks)\n(d) Prices in oligopolies are often 'sticky'. Use the kinked demand curve model, with a diagram, to explain why. (3 marks)",
       "answer": "(a)（5 分）HHI = 35² + 25² + 20² + 10² + 10² = 1225 + 625 + 400 + 100 + 100 = 2450。（1 分）\n按课程讲义的标准：HHI > 1800 → 寡头（高度集中）。（1 分）\n合并后份额 35、25、30、10：HHI = 1225 + 625 + 900 + 100 = 2850，上升 400（= 2 × 20 × 10）。（1 分）\n反垄断：讲义原话「In an industry with an HHI above 1,000, a merger that results in a significant increase in the HHI will receive special scrutiny and is likely to be disallowed」→ 很可能被严格审查甚至禁止。（1 分）补充：如果市场是可竞争的（contestable，进入容易），高 HHI 不一定意味着高价格（讲义 AT&T 例子）。（1 分）\n\n(b)（6 分）(i) 矩阵（A, B）：[[table: |B: Advertise|B: Don't||A: Advertise|6, 6|12, 4||A: Don't|4, 12|10, 10]]（1 分）\n(ii) A：若 B 做广告，做广告得 6 > 4；若 B 不做，做广告得 12 > 10 → 做广告是 A 的占优策略；B 对称。（2 分）\n(iii) 纳什均衡 (Advertise, Advertise) = (6, 6)；合作结果 (Don't, Don't) = (10, 10)。每人追求自身利益的结果对双方都更差 → 囚徒困境。（2 分）\n(iv) 重复博弈中的默契合谋：例如 tit-for-tat（第一轮合作，之后模仿对手上一轮的行动），用未来的惩罚威胁维持合作；明示的卡特尔协议违反反垄断法。（1 分）\n\n(c)（6 分）(i) 树：E 在根节点选 Enter / Stay out；Stay out → (0, 100)；Enter 之后 I 选 Fight → (−20, 30) 或 Accommodate → (40, 60)。逆向归纳：先看最后一步，I 在 Enter 之后比较 30 与 60 → Accommodate；把树剪掉后 E 比较 Enter 得 40 与 Stay out 得 0 → Enter。结果 (Enter, Accommodate)，收益 (40, 60)。（3 分）\n(ii) 不可信：一旦 E 已经进入，打价格战只让 I 得 30 < 60，理性的 I 不会执行（talk is cheap）。（1 分）\n(iii) 投资后：Enter 之后 I 比较 Fight 55 与 Accommodate 45 → Fight；E 比较 Enter 得 −20 与 Stay out 得 0 → Stay out；I 得 85。85 > 不投资时的 60 → 应该投资。投资是一种承诺（commitment），让「打价格战」的威胁变得可信，从而阻止进入。（2 分）\n\n(d)（3 分）作图：需求曲线在当前价格 P* 处折弯——P* 以上很平（富有弹性：我提价，对手不跟，我失去大量顾客），P* 以下很陡（缺乏弹性：我降价，对手跟着降，我只多卖一点）。对应的 MR 曲线在 Q* 处有一段垂直缺口。（2 分）\n结论：提价和降价都会让 TR 下降，所以价格倾向于不动；MC 在 MR 缺口内变动时，利润最大化的 P 和 Q 都不变 → 价格黏性。（1 分）",
       "kp": "K9.1 HHI + K9.6 反垄断 + K9.4 囚徒困境 + K10.2 + K10.4 重复博弈 + K10.5 序贯博弈、博弈树与逆向归纳 + K10.6 承诺、进入阻止与声誉 + K9.5 折弯需求曲线 · Week 9 讲义（HHI 阈值 1,000 / 1,800）；Week 10 worksheet 广告博弈（Philip Morris vs R.J. Reynolds）同型（改编数字）；Week 10 讲义「Talk is Cheap; Commitment is Expensive」；Week 10 worksheet「Prices tend to stay relatively constant」"
      }
     ]
    }
   ]
  },
  {
   "id": "S2",
   "short": "第 2 套",
   "title": "第 2 套（中等偏难 · 跨周综合）",
   "minutes": 90,
   "intro": "中等偏难：更多跨周综合（沉没成本 + 机会成本、弹性 + 价格管制、成本表 + 停产点、垄断 + 价格歧视 + DWL + 进入决策、HHI + 反垄断、同时 vs 序贯博弈）。结构同第 1 套：20 MCQ × 2 分 + 3 道大题 × 20 分。",
   "sections": [
    {
     "title": "Section A — Multiple Choice (40 marks)",
     "instructions": "Answer ALL 20 questions. Each question has exactly ONE correct answer. 2 marks each (40 marks). No negative marking. Non-programmable calculator allowed.",
     "questions": [
      {
       "type": "mcq",
       "label": "Q1",
       "marks": 2,
       "level": "中",
       "stem": "You paid €60 (non-refundable) for a concert ticket. On the evening of the concert, a neighbour offers you €80 to babysit instead. You value attending the concert at €100. What is the opportunity cost of attending, and what should you do?",
       "options": [
        "€140; babysit",
        "€80; attend the concert",
        "€60; attend the concert",
        "€80; babysit"
       ],
       "answer": "b",
       "explain": "门票 €60 已经付了且不退 → 沉没成本，不论去不去都拿不回来，决策时忽略（Week 11 复习讲义：「Opportunity cost – Include; Sunk Cost – Ignore」）。\n去听音乐会放弃的最佳替代 = 看孩子的 €80 → 机会成本 = 80。收益 100 > 80 → 去听。\n• a) 把沉没成本加进机会成本（80 + 60）。\n• c) 把沉没成本当成机会成本。\n• d) 机会成本算对了，但比较错了（100 > 80）。",
       "kp": "K1.3 资源与机会成本 + K6.3 沉没成本 · Week 1 MCQ「free ticket to the opera」同型；Week 11 Review 讲义 p.3（跨 Week 1 与 Week 6）"
      },
      {
       "type": "mcq",
       "label": "Q2",
       "marks": 2,
       "level": "中",
       "stem": "In a market, Qd = 100 − 2P and Qs = 3P − 20. Then, at every price, demand rises by 20 units and supply falls by 10 units. What are the new equilibrium price and quantity?",
       "options": [
        "P = 28, Q = 64",
        "P = 26, Q = 48",
        "P = 30, Q = 60",
        "P = 24, Q = 52"
       ],
       "answer": "c",
       "explain": "原均衡：100 − 2P = 3P − 20 → P = 24，Q = 52（这就是 d，是移动前的点）。\n新曲线：Qd = 120 − 2P，Qs = 3P − 30 → 120 − 2P = 3P − 30 → P = 30，Q = 60。\n价格一定上升（需求增、供给减都推高价格）；数量这次上升，因为需求移动的影响更大——数量的方向取决于幅度，这正是同时移动的「一个确定、一个不确定」。\n• a) 只移动了需求（P = 28，Q = 64）。\n• b) 只移动了供给（P = 26，Q = 48）。",
       "kp": "K2.8 供给与需求同时移动 + K2.6 · 期中反馈「simultaneous shocks … depends on the strength of the shocks」；Week 2 worksheet 均衡计算同型（改编）"
      },
      {
       "type": "mcq",
       "label": "Q3",
       "marks": 2,
       "level": "难",
       "stem": "Coffee and tea are substitutes. A frost destroys part of the coffee harvest and, at the same time, a widely reported study finds that tea is good for health. In the market for tea:",
       "options": [
        "Price rises; the effect on quantity is ambiguous",
        "Quantity rises; the effect on price is ambiguous",
        "Both price and quantity are ambiguous",
        "Both price and quantity rise"
       ],
       "answer": "d",
       "explain": "陷阱：霜冻是「咖啡市场」的供给冲击，不是茶市场的。咖啡供给左移 → 咖啡价格上升 → 替代品茶的需求右移。健康研究 → 茶的需求也右移（偏好）。\n两个冲击都在茶的「需求侧」、方向相同 → 需求大幅右移，茶的供给不变 → P 和 Q 都上升，没有不确定性。\n• a/b/c) 误以为这是供需同时移动，套用「一个确定一个不确定」。只有当两条曲线都移动时才会出现不确定。",
       "kp": "K2.3 需求曲线的移动 vs 沿曲线移动及其原因（替代品价格、偏好）+ K2.7 单边移动 + K2.8 · 期中反馈「revise the shocks which explain shift in demand and shift in supply」"
      },
      {
       "type": "mcq",
       "label": "Q4",
       "marks": 2,
       "level": "中",
       "stem": "Markets X and Y have the same equilibrium price and quantity, and the government imposes the same binding price ceiling in both. Demand and supply are both more price-elastic in market X than in market Y. Compared with market Y, market X will have:",
       "options": [
        "A larger shortage",
        "A smaller shortage",
        "The same shortage, because the ceiling is the same",
        "No shortage, because elastic markets adjust quickly"
       ],
       "answer": "a",
       "explain": "价格上限把价格压低 ΔP。弹性越大，同样的 ΔP 使 Qd 增加得越多、Qs 减少得越多 → 短缺 Qd − Qs 越大。期中反馈原话：「The more price elastic demand and supply, the greater shortage in the situation of a binding price ceiling」。\n• c) 同样的价格，不同的斜率 → 不同的数量反应。\n• d) 有效上限下价格不能调整，短缺不会自动消失。",
       "kp": "K3.8 价格管制与弹性 · 期中反馈「Price controls and elasticities」"
      },
      {
       "type": "mcq",
       "label": "Q5",
       "marks": 2,
       "level": "难",
       "stem": "In a labour market, labour demand is L = 1,000 − 50W and labour supply is L = 100W − 500 (W = hourly wage in €). A minimum wage of €12 is introduced. What are the resulting unemployment (excess supply of labour) and the deadweight loss?",
       "options": [
        "300 workers; €300",
        "100 workers; €150",
        "300 workers; €150",
        "300 workers; €100"
       ],
       "answer": "c",
       "explain": "均衡：1000 − 50W = 100W − 500 → W* = 10，L* = 500。€12 > 10 → 有效下限。\nLd = 1000 − 600 = 400；Ls = 1200 − 500 = 700 → 失业 = 300。\n实际就业 = Ld = 400。在 L = 400 处：需求方工资 = 12；供给方工资 = (400 + 500)/100 = 9。\nDWL = ½ × (12 − 9) × (500 − 400) = 150。\n• a) 忘了 ½。\n• b) 100 是 L* − Ld（就业减少量），不是过剩。\n• d) 只算了均衡工资以上的那一块：½ × (12 − 10) × 100 = 100。",
       "kp": "K3.7 价格下限：最低工资、过剩与低效率 + K3.9 无谓损失 · Week 3 讲义（最低工资）；期中反馈「deadweight loss … identify on the graph」"
      },
      {
       "type": "mcq",
       "label": "Q6",
       "marks": 2,
       "level": "中",
       "stem": "Demand for a prescription medicine has a price elasticity of 0.4. If the producer raises the price by 10%, total revenue will change by approximately:",
       "options": [
        "−4.0%",
        "+5.6%",
        "+14.0%",
        "−5.6%"
       ],
       "answer": "b",
       "explain": "PED = 0.4 → 价格 +10% 使需求量 −4%。新 TR / 旧 TR = 1.10 × 0.96 = 1.056 → TR 约 +5.6%（粗略近似 10% − 4% = +6%）。缺乏弹性 → 价格效应 > 数量效应 → 提价使 TR 上升。\n• a) 只算了数量变化。\n• c) 把数量下降也当成加分（10% + 4%）。\n• d) 方向错：缺乏弹性时提价，TR 上升。",
       "kp": "K4.3 弹性与总收入：价格效应与数量效应 · 期中反馈「change of price and effect on the total revenue」；Week 4 MCQ「restaurant PED = 2, +5%」同型（改编）"
      },
      {
       "type": "mcq",
       "label": "Q7",
       "marks": 2,
       "level": "难",
       "stem": "Demand for good X is Qx = 200 − 4Px + 2Py. Px is fixed at €20. When Py rises from €30 to €40, using the midpoint method, the cross-price elasticity of demand for X with respect to Py is approximately:",
       "options": [
        "+0.33; X and Y are substitutes",
        "−0.37; X and Y are complements",
        "+2.71; X and Y are substitutes",
        "+0.37; X and Y are substitutes"
       ],
       "answer": "d",
       "explain": "Py = 30：Qx = 200 − 80 + 60 = 180；Py = 40：Qx = 200 − 80 + 80 = 200。\n%ΔQx = 20/190 = 10.53%；%ΔPy = 10/35 = 28.57%；XED = 10.53/28.57 ≈ +0.37 > 0 → 替代品。\n（从函数也能直接看出：Py 的系数 +2 > 0，Y 变贵时 X 的需求增加。）\n• a) 用起点算百分比：(20/180)/(10/30) = 0.33。\n• b) 符号错。\n• c) 分子分母倒置。",
       "kp": "K4.6 交叉价格弹性 + K4.1 中点法 · Week 4 讲义；Week 4 MCQ「cereal +25%, milk −50%」同型（改编为需求函数）"
      },
      {
       "type": "mcq",
       "label": "Q8",
       "marks": 2,
       "level": "中",
       "stem": "Real incomes are expected to rise by 5% a year. Products A, B, C and D have income elasticities of demand of 0.3, −1.2, 1.8 and 0, respectively. Other things equal, which statement is correct?",
       "options": [
        "Demand for C rises by about 9% a year and demand for B falls by about 6% a year; C is a luxury",
        "Demand for B rises by about 6% a year because its elasticity has the largest absolute value",
        "Demand for A falls because its income elasticity is below 1",
        "Demand for D rises by 5% a year"
       ],
       "answer": "a",
       "explain": "需求变化 ≈ YED × 收入变化：A：0.3 × 5% = +1.5%（正常品、必需品）；B：−1.2 × 5% = −6%（劣等品）；C：1.8 × 5% = +9%（YED > 1，奢侈品）；D：0（收入无关）。\n• b) 忽略了负号。\n• c) 0 < YED < 1 仍是正常品，需求增加，只是增速低于收入。\n• d) YED = 0 → 不变。",
       "kp": "K4.7 收入弹性：正常品、劣等品、奢侈品 · Week 12 worksheet（往年考题）「income elasticities X 0.46, Y −1.73, Z 0, W 2.45」同型（改编数字）"
      },
      {
       "type": "mcq",
       "label": "Q9",
       "marks": 2,
       "level": "易",
       "stem": "On a given morning, the supply of fresh fish at a harbour market is fixed (perfectly inelastic). If demand for fish rises that morning:",
       "options": [
        "Price and quantity sold both rise",
        "Price rises and quantity sold is unchanged; PES = 0",
        "Quantity sold rises and price is unchanged; PES is infinite",
        "Price is unchanged because supply does not respond"
       ],
       "answer": "b",
       "explain": "完全无弹性供给 = 垂直的供给线，PES = 0。需求右移只能沿垂直线抬高价格，数量不变。\n• a) 那是向上倾斜的供给。\n• c) 那是完全弹性（水平）供给。\n• d) 正因为供给不能调整，价格要承担全部调整。",
       "kp": "K4.8 供给价格弹性及其决定因素 + K4.2 两个极端 · Week 4 讲义"
      },
      {
       "type": "mcq",
       "label": "Q10",
       "marks": 2,
       "level": "中",
       "stem": "A firm's short-run total cost schedule is:\n[[table:Q|0|1|2|3|4|5||TC (€)|50|80|100|114|136|175]]\nWhich statement is correct?",
       "options": [
        "Marginal cost is lowest for the 3rd unit, and average variable cost is lowest at Q = 3 (≈ €21.33)",
        "Marginal cost is lowest for the 2nd unit, and average variable cost is lowest at Q = 2 (€25)",
        "Average total cost is lowest at Q = 3 (€38)",
        "Fixed cost is €80"
       ],
       "answer": "a",
       "explain": "FC = TC(0) = 50。MC（逐单位）：30, 20, 14, 22, 39 → 第 3 单位最低（之后边际报酬递减，MC 上升：「Nike 形」）。\nAVC = (TC − 50)/Q：30, 25, 21.33, 21.5, 25 → Q = 3 最低。\nATC = TC/Q：80, 50, 38, 34, 35 → Q = 4 最低（34），所以 c 错。\n• b) 第 2 单位 MC = 20 > 14。\n• d) FC 是 Q = 0 时的成本 50；80 是 TC(1)。\n注意：MC 先穿过 AVC 最低点（Q≈3），再穿过 ATC 最低点（Q≈4）。",
       "kp": "K5.2 + K5.3 + K5.4 + K5.5 · Week 5 worksheet 成本表题同型（改编数字）；期中反馈「Costs Curves: formulas and shape … Nike shape」"
      },
      {
       "type": "mcq",
       "label": "Q11",
       "marks": 2,
       "level": "难",
       "stem": "Which statement is correct?",
       "options": [
        "Diminishing returns to the variable input explain why the long-run average cost curve eventually rises",
        "Economies of scale mean that marginal cost falls whenever output rises in the short run",
        "Diminishing returns are a short-run concept (a variable input added to a fixed input) that makes MC rise; diseconomies of scale are a long-run concept (all inputs variable)",
        "A firm experiencing economies of scale must have a falling short-run AVC curve"
       ],
       "answer": "c",
       "explain": "边际报酬递减：短期，至少一种投入固定，不断增加可变投入 → 边际产量下降 → MC 上升。规模经济/不经济：长期，所有投入都可变，描述 LRATC 随规模下降/上升。\n• a) 把短期概念用于长期曲线（LRATC 上升是规模不经济，如协调问题）。\n• b) 规模经济是长期概念，与短期 MC 无关。\n• d) 规模经济描述 LRATC，不决定某条短期 AVC 的形状。",
       "kp": "K5.1 边际报酬递减 + K5.6 短期与长期成本 + K5.7 规模经济与规模不经济 · Week 5 讲义；Week 11 Review 讲义 p.3–4（Short Run vs Long Run 成本图）"
      },
      {
       "type": "mcq",
       "label": "Q12",
       "marks": 2,
       "level": "中",
       "stem": "A firm faces demand P = 90 − 2Q and has total cost TC = 100 + 10Q + 2Q². What are its profit-maximising output, price and profit?",
       "options": [
        "Q = 10, P = €50, profit = €100",
        "Q = 10, P = €70, profit = €400",
        "Q = 13.3, P = €63.3, profit = €256",
        "Q = 10, P = €70, profit = €300"
       ],
       "answer": "d",
       "explain": "TR = 90Q − 2Q² → MR = 90 − 4Q；MC = 10 + 4Q。MR = MC → 8Q = 80 → Q = 10。\n价格要回到需求曲线上找：P = 90 − 20 = 70。\n利润 = TR − TC = 700 − (100 + 100 + 200) = 300。\n• a) 把 MR 的值（90 − 40 = 50）当成价格（讲义 Pitfalls：要从 MR = MC 的交点「向上」到需求曲线）。\n• b) 忘了扣固定成本 100。\n• c) 用了 P = MC（完全竞争规则），但这家企业面对向下倾斜的需求，应该用 MR = MC。",
       "kp": "K6.6 数值求解 MR = MC + K8.3 · Profit-max exercise（10 月 14 日，Q = 120 − 2P, TC = Q²）同型（改编数字）；Week 9 Monopoly 讲义 Pitfalls「Finding the Monopoly Price」"
      },
      {
       "type": "mcq",
       "label": "Q13",
       "marks": 2,
       "level": "中",
       "stem": "A perfectly competitive firm has TC = 50 + 2q + 0.5q². The market price is €12. Which statement is correct?",
       "options": [
        "The firm produces 12 units and earns a positive economic profit",
        "The firm produces 10 units and earns a profit of €50",
        "The firm should shut down because €12 is below its minimum AVC",
        "The firm produces 10 units and earns zero economic profit: €12 is its break-even price"
       ],
       "answer": "d",
       "explain": "MC = 2 + q = 12 → q = 10。TR = 120；TC = 50 + 20 + 50 = 120 → 利润 0。\nATC = 50/q + 2 + 0.5q，最低点在 MC = ATC：2 + q = 50/q + 2 + 0.5q → q² = 100 → q = 10，ATC = 12 → €12 正是盈亏平衡价格（= 最低 ATC）。\n停产价格 = 最低 AVC = 2（q→0），12 远高于它，所以 c 错。\n• a) 把 P 当成产量。\n• b) 忘了扣固定成本（120 − 70 = 50）。",
       "kp": "K7.4 盈利判断与盈亏平衡价格 + K7.3 · Week 7 讲义「break-even price = minimum average total cost」"
      },
      {
       "type": "mcq",
       "label": "Q14",
       "marks": 2,
       "level": "难",
       "stem": "The firms in Q13 (TC = 50 + 2q + 0.5q²) form a constant-cost, perfectly competitive industry. Market demand increases permanently from Q = 1,200 − 50P to Q = 1,500 − 50P. In the new long-run equilibrium, how many firms are there?",
       "options": [
        "60",
        "90",
        "30",
        "150"
       ],
       "answer": "b",
       "explain": "长期 P = 最低 ATC = 12，每家企业 q = 10（见 Q13）。\n原来：Q = 1200 − 600 = 600 → 60 家。新：Q = 1500 − 600 = 900 → 90 家。\n• a) 原来的企业数。\n• c) 30 是新增进入的数量，不是总数。\n• d) 150 = 1500/10，直接用需求截距，忘了代入 P = 12。",
       "kp": "K7.6 长期：进入退出与长期均衡 · Week 11 Review Q&A Exercise 2「long run equilibrium price, quantity each firm produces and the number of firms」同型（改编）"
      },
      {
       "type": "mcq",
       "label": "Q15",
       "marks": 2,
       "level": "中",
       "stem": "A monopolist with positive marginal cost will never choose an output on the inelastic part of its demand curve because:",
       "options": [
        "On the inelastic part MR is negative, so reducing output would raise revenue and lower cost",
        "On the inelastic part price is below marginal cost",
        "Consumers do not buy goods with inelastic demand",
        "On the inelastic part MR is greater than price"
       ],
       "answer": "a",
       "explain": "缺乏弹性 → 降价使 TR 下降 → 多卖一单位 MR < 0。因 MC > 0，MR = MC 只能出现在 MR > 0 的地方，也就是富有弹性的部分。若在缺乏弹性的部分，减产提价能同时提高 TR、降低 TC，利润一定上升。\n• b) 价格与 MC 的关系不由弹性区段决定。\n• d) 垄断者 MR 总是 < P（Week 8 MCQ）。",
       "kp": "K8.2 垄断者的需求曲线与边际收益 + K4.4 · Week 8 MCQ「Marginal revenue for a monopolist is less than price」；Week 4 弹性与 TR（跨 Week 4 与 Week 8）"
      },
      {
       "type": "mcq",
       "label": "Q16",
       "marks": 2,
       "level": "难",
       "stem": "A monopolist with constant MC = €10 sells to students (P = 40 − Qs) and to business travellers (P = 100 − Qb) and can prevent resale. If it price-discriminates, what prices does it charge, and which group has the more price-elastic demand at those prices?",
       "options": [
        "Students €25, business €55; students have the more elastic demand",
        "Students €55, business €25; business travellers have the more elastic demand",
        "€40 to both groups; their demand elasticities are equal",
        "Students €25, business €55; business travellers have the more elastic demand"
       ],
       "answer": "a",
       "explain": "学生：MR = 40 − 2Qs = 10 → Qs = 15，Ps = 25。商务：MR = 100 − 2Qb = 10 → Qb = 45，Pb = 55。\n利润 = (25 − 10) × 15 + (55 − 10) × 45 = 225 + 2025 = 2250。\n弹性（在各自价格处）：学生 = 25/15 ≈ 1.67，商务 = 55/45 ≈ 1.22 → 学生更有弹性 → 价格更低。讲义原话：charge higher prices to low-elasticity consumers and lower prices to high-elasticity consumers。\n• b) 价格对调。\n• c) 统一价格放弃了歧视的利润。\n• d) 价格对、弹性判断反了。",
       "kp": "K8.6 价格歧视 + K6.6 · Week 8 Monopoly 讲义 p.16–17（航空公司两类顾客）；Week 8 MCQ「higher price for consumers with a less elastic demand」"
      },
      {
       "type": "mcq",
       "label": "Q17",
       "marks": 2,
       "level": "难",
       "stem": "Market demand is P = 120 − Q and marginal cost is MC = 2Q. What deadweight loss does a single-price monopolist create, relative to perfect competition?",
       "options": [
        "€50",
        "€100",
        "€150",
        "€300"
       ],
       "answer": "c",
       "explain": "完全竞争：P = MC → 120 − Q = 2Q → Qc = 40，Pc = 80。\n垄断：MR = 120 − 2Q = 2Q → Qm = 30，Pm = 90；此时 MC = 60。\nDWL = ½ × (Pm − MC(Qm)) × (Qc − Qm) = ½ × (90 − 60) × 10 = 150。\n• a) 用 Pm − Pc = 10 当高：½ × 10 × 10 = 50（MC 向上倾斜时，三角形的下边是 MC 曲线，不是 Pc 水平线）。\n• b) (90 − 80) × 10 = 100。\n• d) 忘了 ½。",
       "kp": "K8.4 垄断与完全竞争的比较、无谓损失 · Week 8 讲义（monopoly vs perfect competition 图）"
      },
      {
       "type": "mcq",
       "label": "Q18",
       "marks": 2,
       "level": "中",
       "stem": "An industry has five firms with market shares of 30%, 30%, 20%, 10% and 10%. Which proposed merger is most likely to be challenged by antitrust authorities, and by how much would it raise the HHI?",
       "options": [
        "The two 10% firms; HHI rises by 200",
        "A 30% firm with the 20% firm; HHI rises by 50",
        "The two 30% firms; HHI rises by 60",
        "The two 30% firms; HHI rises by 1,800"
       ],
       "answer": "d",
       "explain": "合并前 HHI = 900 + 900 + 400 + 100 + 100 = 2400。合并份额为 a、b 的两家，HHI 增加 (a + b)² − a² − b² = 2ab。\n两家 10%：+200；30% + 20%：+1200；两家 30%：+1800（新 HHI = 3600 + 400 + 100 + 100 = 4200）。\nHHI 已 > 1,800，增幅最大的合并最可能被禁止（讲义：HHI > 1,000 时显著上升的合并会被重点审查）。\n• b) +50 是错算（正确是 +1200）。\n• c) +60 是把份额相加而不是平方。",
       "kp": "K9.1 HHI + K9.6 反垄断 · Week 9 讲义（HHI 指引）；Week 10 worksheet 早餐谷物 HHI 题（改编为合并分析）"
      },
      {
       "type": "mcq",
       "label": "Q19",
       "marks": 2,
       "level": "中",
       "stem": "An oligopolist faces a kinked demand curve at the current price. Its marginal cost rises, but the new MC curve still passes through the vertical gap in the marginal revenue curve. The firm will:",
       "options": [
        "Raise its price, because rivals will follow a price increase",
        "Keep its price and output unchanged",
        "Cut output but keep the price unchanged",
        "Lower its price to gain market share"
       ],
       "answer": "b",
       "explain": "折弯点处 MR 不连续（有垂直缺口）。只要 MC 在缺口内移动，MR = MC 的产量仍在折弯点，价格也不变 → 价格黏性。讲义原话：the kinked demand curve illustrates how tacit collusion can make an oligopolist unresponsive to changes in marginal cost within a certain range。\n• a) 折弯模型的假设是对手「不跟随」提价。\n• c) 价格和产量在需求线上一一对应，价格不变时产量也不变。\n• d) 降价时对手会跟进，只多卖很少。",
       "kp": "K9.5 默契合谋与折弯需求曲线 · Week 9 讲义 Kinked Demand Curve；Week 10 worksheet 价格黏性题"
      },
      {
       "type": "mcq",
       "label": "Q20",
       "marks": 2,
       "level": "难",
       "stem": "Payoffs are (Player 1, Player 2):\n[[table: |Player 2: Left|Player 2: Right||Player 1: Up|3, 1|0, 0||Player 1: Down|0, 0|1, 3]]\nIf the game is played sequentially, with Player 1 moving first and Player 2 observing Player 1's move, what is the outcome found by backward induction?",
       "options": [
        "(Down, Right) with payoffs (1, 3)",
        "There are still two equilibria, (Up, Left) and (Down, Right)",
        "(Up, Left) with payoffs (3, 1): Player 1 has a first-mover advantage",
        "There is no equilibrium, because the players prefer different outcomes"
       ],
       "answer": "c",
       "explain": "同时行动时这是 Battle of the Sexes：两个纳什均衡 (Up, Left) 和 (Down, Right)。\n改为序贯、Player 1 先动：逆向归纳先看 Player 2——看到 Up 时选 Left（1 > 0），看到 Down 时选 Right（3 > 0）。Player 1 比较 Up → 3 与 Down → 1 → 选 Up。结果 (Up, Left) = (3, 1)。先动者能选择对自己有利的均衡 → 先动优势。\n• a) 那是 Player 2 先动时的结果。\n• b) 序贯后逆向归纳只给出一个结果。",
       "kp": "K10.5 序贯博弈、博弈树与逆向归纳 + K10.3 协调博弈 · Week 11 worksheet（博弈论）「Assume the game is sequential … Player 1 is the leader」同型（改编为协调博弈）"
      }
     ]
    },
    {
     "title": "Section B — Problem Solving (60 marks)",
     "instructions": "Answer ALL THREE problems (20 marks each, 60 marks). Show all workings. Where a diagram is asked for, label axes, curves, intercepts, equilibrium points and shaded areas.",
     "questions": [
      {
       "type": "open",
       "label": "Problem 1",
       "marks": 20,
       "level": "难",
       "stem": "Rent control, elasticity and simultaneous shifts (20 marks)\nThe weekly market for student rooms in a city is described by\n  Demand: Qd = 240 − 2P      Supply: Qs = 3P − 60\n(P = weekly rent in €, Q = number of rooms, in hundreds.)\n\n(a) Find the equilibrium rent and quantity; draw a labelled diagram and calculate consumer surplus, producer surplus and total surplus. (4 marks)\n(b) The city introduces a rent ceiling of €50. Is it binding? Find the quantity supplied, the quantity demanded and the shortage. Assuming the available rooms go to the tenants with the highest willingness to pay, calculate the new consumer surplus, producer surplus and deadweight loss, and the change in CS and PS. Shade the areas on your diagram. (6 marks)\n(c) What is the highest rent a tenant would be willing to pay on a black market for the rooms that are actually supplied? List three inefficiencies of the rent ceiling other than the deadweight loss. (3 marks)\n(d) Using the midpoint method, calculate the price elasticity of supply and the price elasticity of demand between €50 and €60. In the long run, supply becomes Qs = 6P − 240 (which passes through the same equilibrium). What is the long-run shortage at €50? Explain the link between elasticity and the size of the shortage. (4 marks)\n(e) Remove the ceiling. Incomes rise, so demand becomes Qd = 270 − 2P, and at the same time new building increases supply to Qs = 3P − 30. Find the new equilibrium. Explain why the effect of such simultaneous shifts on price is in general ambiguous, and why the price is unchanged here. (3 marks)",
       "answer": "(a)（4 分）240 − 2P = 3P − 60 → P* = 60，Q* = 120。需求 P 截距 120，供给 P 截距 20（Qs = 0）。（1 分）\nCS = ½ × (120 − 60) × 120 = 3600；PS = ½ × (60 − 20) × 120 = 2400；TS = 6000。（3 分）\n（单位提示：Q 以「百间」计，所以本题剩余数值的单位是「€ × 百间」，例如 CS = 3600 即每周 €360,000；短缺 50 即 5,000 间。）\n\n(b)（6 分）50 < 60 → 有效。Qs = 150 − 60 = 90；Qd = 240 − 100 = 140；短缺 = 50。（2 分）\n实际成交 90。在 Q = 90 处需求价格 = (240 − 90)/2 = 75。\nCS = 需求线以下、50 以上、Q 从 0 到 90 的梯形 = ½ × [(120 − 50) + (75 − 50)] × 90 = 4275（ΔCS = +675）。（1 分）\nPS = ½ × (50 − 20) × 90 = 1350（ΔPS = −1050）。（1 分）\nDWL = ½ × (75 − 50) × (120 − 90) = 375，三角形顶点 (90, 75)、(90, 50)、(120, 60)。（1 分）\n核对：4275 + 1350 + 375 = 6000。租客整体受益（如果房间分到最想要的人手里），房东受损，社会损失 375。（1 分）\n\n(c)（3 分）只有 90 间，第 90 个租客的支付意愿 = 75 → 黑市租金最高可达 €75。（1 分）\n低效率（期中反馈表格）：对消费者的分配低效（房间不一定落到支付意愿最高的人手里，这时 CS 会低于 4275）；资源浪费（找房、排队的时间）；质量过低（房东没有动力维护）；黑市。任答三个。（2 分）\n\n(d)（4 分）PES：Qs 90 → 120，%ΔQ = 30/105 = 28.6%；%ΔP = 10/55 = 18.2% → PES ≈ 1.57。（1 分）\nPED：Qd 140 → 120，%ΔQ = 20/130 = 15.4% → PED ≈ 0.85。（1 分）\n长期：Qs(50) = 300 − 240 = 60 → 短缺 = 140 − 60 = 80 > 50。（1 分）\n长期供给更有弹性（长期 PES ≈ 3.67），同一个上限使供给量下降更多 → 短缺随时间扩大（期中反馈：弹性越大，短缺越大）。（1 分）\n\n(e)（3 分）270 − 2P = 3P − 30 → 5P = 300 → P = 60，Q = 150。（1 分）\n需求右移推高价格，供给右移压低价格，方向相反，价格变化取决于两次移动的相对幅度，所以一般不确定；数量一定上升。（1 分）\n这里需求在每个价格下增加 30，供给也增加 30，在原价格 60 处新增的需求量正好等于新增的供给量 → 价格不变。（1 分）",
       "kp": "K3.5 价格上限 + K3.6 价格上限造成的低效率 + K3.9 + K3.8 价格管制与弹性 + K4.1 + K4.8 供给价格弹性及其决定因素 + K2.8 · Week 3 讲义（租金管制例子）；期中反馈「Price Controls」「Inefficiencies of price controls」「Price controls and elasticities」"
      },
      {
       "type": "open",
       "label": "Problem 2",
       "marks": 20,
       "level": "难",
       "stem": "Monopoly, efficiency and price discrimination (20 marks)\nA monopolist faces the demand curve P = 180 − 2Q and has total cost TC = 1,000 + 20Q.\n\n(a) Find the single-price monopolist's profit-maximising output, price and profit. Draw D, MR, MC and ATC, and shade the profit. (6 marks)\n(b) At the monopoly output, is demand elastic or inelastic? Explain using MR, and locate the unit-elastic point on the demand curve. (3 marks)\n(c) Compare with the outcome where price equals marginal cost: find that quantity and price. Calculate consumer surplus under monopoly and under P = MC, and the deadweight loss of monopoly. Why might P = MC be hard to achieve for this firm? (5 marks)\n(d) Suppose the monopolist can practise perfect price discrimination. Find output, profit, consumer surplus and deadweight loss. (3 marks)\n(e) Suppose instead the fixed cost is €3,500. Would a single-price monopolist enter this market? Would a perfectly price-discriminating monopolist? Comment. (3 marks)",
       "answer": "(a)（6 分）TR = 180Q − 2Q² → MR = 180 − 4Q；MC = 20。MR = MC → Q = 40；P = 180 − 80 = 100。（3 分）\nTC = 1000 + 800 = 1800；TR = 4000；利润 = 2200。ATC(40) = 1000/40 + 20 = 45，利润长方形 = (100 − 45) × 40 = 2200。（2 分）\n作图：D 截距 (0, 180) 与 (90, 0)；MR 截距 (0, 180) 与 (45, 0)，斜率是 D 的两倍；MC 水平线 20；ATC = 1000/Q + 20 一路下降并趋近 MC；从 MR = MC 的交点 (40, 20) 向上到需求线得 (40, 100)。（1 分）\n\n(b)（3 分）MR = 20 > 0 → 降价能提高 TR → 在需求的富有弹性部分。（1 分）\n单位弹性点在 MR = 0 处：Q = 45，P = 90（线性需求的中点）。100 > 90，处于上半段 → 富有弹性（点弹性 = 0.5 × 100/40 = 1.25）。（2 分）\n\n(c)（5 分）P = MC：180 − 2Q = 20 → Q = 80，P = 20。（1 分）\n垄断 CS = ½ × (180 − 100) × 40 = 1600；P = MC 时 CS = ½ × (180 − 20) × 80 = 6400。（2 分）\nDWL = ½ × (100 − 20) × (80 − 40) = 1600。（1 分）\n困难：ATC = 1000/Q + 20 在所有产量上都下降（规模经济，自然垄断）；若 P = MC = 20，企业亏损 = 固定成本 1000，需要补贴或改用平均成本定价（P = ATC）。（1 分）\n\n(d)（3 分）完全价格歧视：卖到 P = MC → Q = 80；收入 = 需求线下面积 = 180 × 80 − 80² = 8000；利润 = 8000 − (1000 + 1600) = 5400；CS = 0；DWL = 0。\n\n(e)（3 分）单一价格下的经营利润（不含 FC）= (100 − 20) × 40 = 3200 < 3500 → 利润 −300 → 不进入。（1 分）\n完全价格歧视：可提取的剩余 = ½ × 160 × 80 = 6400；6400 − 3500 = 2900 > 0 → 进入。（1 分）\n评论：价格歧视能让原本不存在的市场出现，并把产量推到有效水平（与 Week 12 worksheet 往年考题「monopolist … fixed entry cost … would the firm enter」同一思路）。（1 分）",
       "kp": "K8.2 + K8.3 + K8.4 + K8.5 自然垄断 + K8.6 价格歧视 + K4.4 + K6.6 · Week 11 Review Q&A Exercise 1（P = 200 − 2Q, C = 2,000 + 40Q）同型（改编：新数字并加入弹性、价格歧视与进入决策）；Week 12 worksheet 进入决策题"
      },
      {
       "type": "open",
       "label": "Problem 3",
       "marks": 20,
       "level": "难",
       "stem": "Market concentration, strategy and commitment (20 marks)\n\n(a) On an airline route, four carriers have market shares A 45%, B 25%, C 20% and D 10%. Calculate the HHI and classify the market. Two mergers are proposed: C with D, or B with C. Calculate the post-merger HHI and its change for each. Which merger is more likely to be blocked? Could a market with a very high HHI still be harmless for consumers? (5 marks)\n(b) Carriers A and B each choose a High or Low fare. Payoffs (A, B) in €m:\n[[table: |B: High|B: Low||A: High|12, 8|4, 10||A: Low|14, 3|6, 5]]\nDoes each carrier have a dominant strategy? Find the Nash equilibrium. Is this a prisoner's dilemma? Explain. (6 marks)\n(c) Explain why repeated interaction may allow tacit collusion even though the one-shot Nash equilibrium is non-cooperative, and give two factors that make tacit collusion easier to sustain. (3 marks)\n(d) Carrier A first decides whether to Expand capacity or Not; carrier B observes this and decides whether to Enter a new route or Stay out. Payoffs (A, B): Expand, Enter → (20, −5); Expand, Stay out → (60, 0); Not, Enter → (40, 15); Not, Stay out → (70, 0).\n(i) Draw the game tree and solve it by backward induction. (ii) If the two decisions were simultaneous, what would the Nash equilibrium be? (iii) Explain the difference. (6 marks)",
       "answer": "(a)（5 分）HHI = 45² + 25² + 20² + 10² = 2025 + 625 + 400 + 100 = 3150 > 1800 → 寡头、高度集中。（1 分）\nC + D（30%）：2025 + 625 + 900 = 3550，+400。（1 分）\nB + C（45%）：2025 + 2025 + 100 = 4150，+1000。（1 分）\nB + C 的增幅更大，形成两家各 45% 的双寡头 → 更可能被禁止。（1 分）\n可以无害：如果市场可竞争（contestable，进入/退出成本低），潜在进入者会约束价格；讲义问「100% 份额、HHI = 10000 一定有害吗？」答「No – if the markets are contestable」。（1 分）\n\n(b)（6 分）A：若 B 选 High，Low 得 14 > 12；若 B 选 Low，Low 得 6 > 4 → Low 是 A 的占优策略。（2 分）\nB：若 A 选 High，Low 得 10 > 8；若 A 选 Low，Low 得 5 > 3 → Low 是 B 的占优策略。（1 分）\n纳什均衡 (Low, Low) = (6, 5)。（1 分）\n是囚徒困境：双方都有占优策略，但均衡 (6, 5) 比 (High, High) = (12, 8) 对双方都差——个人理性导致集体不理性。注意收益不对称并不影响判断。（2 分）\n\n(c)（3 分）一次性博弈中「低价」占优；但若无限次/不确定次数重复，企业可以用 tit-for-tat 之类策略：今天背叛，明天被惩罚，未来利润损失可能超过今天的好处 → 默契合谋可以维持（Week 10 MCQ「Repeated Prisoner's Dilemma games with punishment」）。（1 分）\n更容易维持的因素（任两个）：企业少；产品同质、价格透明易于监督；进入壁垒高；需求稳定；企业成本相近；有价格领导者。反之 Stigler (1964) 认为卡特尔不稳定，因为每个成员都有作弊动机。（2 分）\n\n(d)（6 分）(i) 树：A 在根节点选 Expand / Not；每个分支上 B 选 Enter / Stay out。逆向归纳：Expand 之后 B 比较 −5 与 0 → Stay out；Not 之后 B 比较 15 与 0 → Enter。A 比较 Expand → 60 与 Not → 40 → Expand。结果 (Expand, Stay out) = (60, 0)。（3 分）\n(ii) 同时行动：A 若 B Enter：Not 40 > Expand 20；若 B Stay out：Not 70 > Expand 60 → Not 是 A 的占优策略；B 对 Not 的最优反应是 Enter → 纳什均衡 (Not, Enter) = (40, 15)。（2 分）\n(iii) 同时行动时扩张不是最优，所以「扩张」的威胁没人信；序贯时 A 先投下扩张这一不可逆的承诺（commitment），B 看到后不进入，A 得 60 > 40 → 先动/承诺的价值。（1 分）",
       "kp": "K9.1 HHI + K9.6 反垄断 + K9.4 囚徒困境 + K10.2 + K10.4 卡特尔的稳定性与重复博弈 + K10.5 逆向归纳 + K10.6 承诺、进入阻止与声誉 · Week 9 讲义（contestable markets / AT&T）；Week 10 讲义 Backward Induction 步骤；Week 11 worksheet「Assume the game is sequential」（跨 Week 9–10 综合）"
      }
     ]
    }
   ]
  },
  {
   "id": "S3",
   "short": "第 3 套",
   "title": "第 3 套（偏难 · 挑战卷）",
   "minutes": 90,
   "intro": "偏难：每题都要多步推理或反向推理（隐性成本、同时移动的反推、两市场价格管制对比、三次成本函数、短期→长期的完整调整、价格歧视 vs 统一定价、自然垄断管制、无纯策略均衡、不可信威胁、卡特尔与折弯需求的数值版）。不超纲：所有工具都在 Week 1–11 讲义和练习里出现过。结构同前：20 MCQ × 2 分 + 3 道大题 × 20 分。",
   "sections": [
    {
     "title": "Section A — Multiple Choice (40 marks)",
     "instructions": "Answer ALL 20 questions. Each question has exactly ONE correct answer. 2 marks each (40 marks). No negative marking. Non-programmable calculator allowed.",
     "questions": [
      {
       "type": "mcq",
       "label": "Q1",
       "marks": 2,
       "level": "难",
       "stem": "A family firm reports an accounting profit of €40,000. The owner works full-time in the firm and could earn €30,000 a year elsewhere, and the firm uses a building it owns that could be rented out for €50,000 a year. What is the firm's economic profit?",
       "options": [
        "€40,000",
        "€10,000",
        "−€40,000",
        "−€10,000"
       ],
       "answer": "c",
       "explain": "会计利润 = TR − 显性成本；经济利润 = 会计利润 − 隐性成本（机会成本）。\n隐性成本 = 老板放弃的工资 30,000 + 自有房子放弃的租金 50,000 = 80,000。\n经济利润 = 40,000 − 80,000 = −40,000 → 虽然账面盈利，但从经济角度应关门、出租房子、去打工。\n• a) 没扣隐性成本。\n• b) 只扣了工资（漏了自有房产的租金）。\n• d) 只扣了租金（漏了老板的时间）。",
       "kp": "K6.1 显性与隐性成本、会计利润与经济利润 + K1.3 机会成本 · Week 6 讲义；Week 1 MCQ 机会成本题（跨 Week 1 与 Week 6）"
      },
      {
       "type": "mcq",
       "label": "Q2",
       "marks": 2,
       "level": "难",
       "stem": "In a competitive market, the equilibrium price rises and the equilibrium quantity falls. Which of the following CANNOT explain this outcome?",
       "options": [
        "Supply decreases while demand is unchanged",
        "Supply decreases and demand increases by a smaller amount",
        "Supply decreases and demand decreases by a smaller amount",
        "Supply increases and demand increases"
       ],
       "answer": "d",
       "explain": "P↑ 且 Q↓ 是「供给减少」的标志。\n• a) 只有供给左移：P↑ Q↓ ✓。\n• b) 供给左移（P↑ Q↓）+ 需求右移（P↑ Q↑）：P 一定↑，Q 由较大的供给移动决定 → ↓ ✓。\n• c) 供给左移（P↑ Q↓）+ 需求左移（P↓ Q↓）：Q 一定↓，P 由较大的供给移动决定 → ↑ ✓。\n• d) 供需都右移：Q 一定上升，不可能 Q↓ → 不能解释。\n思路：反向推理——同时移动时，先找「两个冲击同向」的变量（它的方向确定）。",
       "kp": "K2.8 供给与需求同时移动 + K2.7 · 期中反馈「simultaneous shocks」（反向推理版，难度高于 Week 2 MCQ）"
      },
      {
       "type": "mcq",
       "label": "Q3",
       "marks": 2,
       "level": "中",
       "stem": "A drought reduces the supply of wheat. Demand for wheat is price-inelastic. Which outcome is most likely?",
       "options": [
        "Price rises by a small amount and farmers' total revenue falls",
        "Price rises sharply and farmers' total revenue rises",
        "Price rises sharply and farmers' total revenue falls",
        "Quantity falls sharply and price barely changes"
       ],
       "answer": "b",
       "explain": "供给左移，沿陡峭（缺乏弹性）的需求曲线移动 → 价格大幅上升、数量小幅下降。缺乏弹性 → 价格效应 > 数量效应 → 农民的总收入上升（「歉收反而增收」）。\n• a/c) 缺乏弹性时价格变化大、TR 随价格同向变化。\n• d) 那是需求富有弹性时的情形。",
       "kp": "K2.7 单边移动 + K4.3 弹性与总收入 + K4.5 弹性的决定因素 · Week 4 讲义；Week 12 worksheet「corn price lowest in summer」思路（跨 Week 2 与 Week 4）"
      },
      {
       "type": "mcq",
       "label": "Q4",
       "marks": 2,
       "level": "难",
       "stem": "Demand is Q = 100 − 4P. The price falls from €15 to €10. By how much does consumer surplus rise, and how is the gain split between existing buyers and new buyers?",
       "options": [
        "+€250: €200 to existing buyers and €50 to new buyers",
        "+€250: €150 to existing buyers and €100 to new buyers",
        "+€200: all of it to existing buyers",
        "+€450: €400 to existing buyers and €50 to new buyers"
       ],
       "answer": "a",
       "explain": "需求 P 截距 = 25。P = 15：Q = 40，CS = ½ × (25 − 15) × 40 = 200。P = 10：Q = 60，CS = ½ × 15 × 60 = 450。ΔCS = 250。\n两个渠道（Week 12 worksheet 往年考题「through what two channels」）：原有 40 位买家每单位少付 5 → 40 × 5 = 200；新进入的 20 位买家获得小三角形 ½ × 5 × 20 = 50。\n• b) 分拆错误。\n• c) 漏了新买家的那块三角形。\n• d) 450 是新的 CS 总量，不是变化量。",
       "kp": "K3.2 价格变化如何影响消费者剩余 · Week 3 讲义；Week 12 worksheet「Define the consumer surplus … effect of a fall of price … two channels」"
      },
      {
       "type": "mcq",
       "label": "Q5",
       "marks": 2,
       "level": "难",
       "stem": "Markets A and B both have equilibrium P = €20 and Q = 100.\nMarket A: Qd = 200 − 5P, Qs = 10P − 100.\nMarket B: Qd = 140 − 2P, Qs = 20 + 4P.\nA price ceiling of €16 is imposed in both markets. Which statement is correct?",
       "options": [
        "Market B has the larger shortage and the larger deadweight loss",
        "Both markets have the same deadweight loss, because in both the demand price at the quantity supplied is €28",
        "Market A has the larger shortage (60 vs 24) and the larger deadweight loss (€240 vs €96)",
        "Market A has the larger shortage (60 vs 24) but the smaller deadweight loss (€96 vs €240)"
       ],
       "answer": "c",
       "explain": "A：Qs = 160 − 100 = 60，Qd = 200 − 80 = 120 → 短缺 60。Q = 60 处需求价格 = (200 − 60)/5 = 28。DWL = ½ × (28 − 16) × (100 − 60) = 240。\nB：Qs = 20 + 64 = 84，Qd = 140 − 32 = 108 → 短缺 24。Q = 84 处需求价格 = (140 − 84)/2 = 28。DWL = ½ × (28 − 16) × (100 − 84) = 96。\nA 的供需都更有弹性 → 短缺与 DWL 都更大（期中反馈：弹性越大，短缺越大）。\n• b) 高度相同（都是 12），但底边（Q* − Qs）不同：40 vs 16。\n• d) DWL 对调。",
       "kp": "K3.8 价格管制与弹性 + K3.5 + K3.9 · 期中反馈「Price controls and elasticities」（数值化、两市场对比）"
      },
      {
       "type": "mcq",
       "label": "Q6",
       "marks": 2,
       "level": "中",
       "stem": "A price floor of €40 is set in a market where the equilibrium price is €45. Later, a new technology increases supply so that, without the floor, the equilibrium price would be €35. Which statement is correct?",
       "options": [
        "The floor had no effect at first, but after the supply shift it becomes binding, creating excess supply and a deadweight loss",
        "The floor was binding at first and becomes non-binding after the supply shift",
        "The floor is never binding because it is below the original equilibrium price",
        "After the supply shift, the floor creates a shortage"
       ],
       "answer": "a",
       "explain": "价格下限要「高于」均衡价格才有效（期中反馈原话）。一开始 40 < 45 → 无效，市场在 45 成交。供给右移后均衡价格变为 35 < 40 → 下限变成有效 → Qs > Qd，出现过剩，成交量过低 → DWL。\n• b) 顺序反了。\n• c) 「是否有效」要和「当前」均衡比较，市场变化后可能改变。\n• d) 有效下限造成过剩，不是短缺（短缺来自上限）。",
       "kp": "K3.7 价格下限 + K2.7 · 期中反馈「binding price ceiling and price floor」"
      },
      {
       "type": "mcq",
       "label": "Q7",
       "marks": 2,
       "level": "难",
       "stem": "Demand is Q = 120 − 3P. The price rises from €15 to €25. Using the midpoint method, the price elasticity of demand and the change in total revenue are:",
       "options": [
        "0.6; total revenue rises",
        "1.67; total revenue falls",
        "1.0; total revenue rises",
        "1.0; total revenue is unchanged"
       ],
       "answer": "d",
       "explain": "P = 15：Q = 75；P = 25：Q = 45。%ΔQ = −30/60 = −50%；%ΔP = 10/20 = 50% → PED = 1（单位弹性）。\nTR：15 × 75 = 1125；25 × 45 = 1125 → 不变。价格效应与数量效应正好抵消。（中点价格 20 正是这条直线的单位弹性点：P 截距 40 的一半。）\n• a) 用起点算：(30/75)/(10/15) = 0.6。\n• b) 倒数。\n• c) 弹性对，但单位弹性时 TR 不变。",
       "kp": "K4.1 中点法 + K4.3 + K4.4 · Week 4 MCQ「e-Books £6 → £8, total revenue remains constant; unit elastic」同型（改编为需求函数）"
      },
      {
       "type": "mcq",
       "label": "Q8",
       "marks": 2,
       "level": "难",
       "stem": "The income elasticity of demand for good X is +1.5 and the cross-price elasticity of demand for X with respect to the price of good Y is −0.8. Next year, income rises by 10% and the price of Y rises by 5%. Other things equal, demand for X at its current price changes by approximately:",
       "options": [
        "+19% (Y is a substitute for X)",
        "+11% (Y is a complement of X)",
        "+15% (only income matters for demand)",
        "−4% (the price effect dominates)"
       ],
       "answer": "b",
       "explain": "收入效应：1.5 × 10% = +15%。互补品价格效应：−0.8 × 5% = −4%（XED < 0 → 互补品）。合计约 +11%（两个弹性的线性近似叠加）。\n• a) 把 XED 的符号用反（当成替代品）。\n• c) 漏了 Y 的价格变化：Y 的价格变化移动的是 X 的需求曲线（期中反馈点名）。\n• d) 只算了 Y 的影响。",
       "kp": "K4.6 交叉价格弹性 + K4.7 收入弹性 · Week 4 MCQ「Burger King / McDonald's 0.8」「peaches 1.43」两题合并（改编）"
      },
      {
       "type": "mcq",
       "label": "Q9",
       "marks": 2,
       "level": "中",
       "stem": "When the price of a good rises from €4 to €6, the quantity supplied rises from 100 to 200. Using the midpoint method, the price elasticity of supply is:",
       "options": [
        "0.6; inelastic",
        "2.0; elastic",
        "1.67; elastic",
        "2.5; elastic"
       ],
       "answer": "c",
       "explain": "%ΔQs = 100/150 = 66.7%；%ΔP = 2/5 = 40% → PES = 1.67 > 1 → 富有弹性。\n• a) 倒数。\n• b) 用起点：100%/50% = 2。\n• d) 数量用起点、价格用中点混着算：100%/40% = 2.5。",
       "kp": "K4.8 供给价格弹性 + K4.1 中点法 · Week 4 讲义 Midpoint Method"
      },
      {
       "type": "mcq",
       "label": "Q10",
       "marks": 2,
       "level": "难",
       "stem": "A firm's total cost is TC = 500 + 30q − 6q² + 0.5q³. What is its short-run shut-down price, and at which output is marginal cost at its minimum?",
       "options": [
        "Shut-down price €12; MC is minimised at q = 4",
        "Shut-down price €6; MC is minimised at q = 4",
        "Shut-down price €12; MC is minimised at q = 6",
        "Shut-down price €30; MC is minimised at q = 0"
       ],
       "answer": "a",
       "explain": "MC = dTC/dq = 30 − 12q + 1.5q²；dMC/dq = −12 + 3q = 0 → q = 4，MC 最低 = 30 − 48 + 24 = 6（「Nike 形」的谷底）。\nAVC = 30 − 6q + 0.5q²；dAVC/dq = −6 + q = 0 → q = 6，最低 AVC = 30 − 36 + 18 = 12 → 停产价格 €12。检验：MC(6) = 30 − 72 + 54 = 12 = AVC(6)，MC 穿过 AVC 最低点。\n• b) 把最低 MC（6）当成停产价格——停产点是最低 AVC。\n• c) 把 AVC 最低点的产量当成 MC 最低点。\n• d) 30 是 q→0 时的 AVC/MC。",
       "kp": "K5.3 边际成本：定义、计算与形状 + K5.5 + K7.5 · 期中反馈「calculate MC when an equation for TC is presented … Nike shape」"
      },
      {
       "type": "mcq",
       "label": "Q11",
       "marks": 2,
       "level": "中",
       "stem": "Which statement about short-run cost curves is ALWAYS true?",
       "options": [
        "When MC is rising, ATC must be rising",
        "When MC is below ATC, ATC is falling, even if MC is rising",
        "The minimum of AVC occurs at a larger output than the minimum of ATC",
        "AFC is U-shaped"
       ],
       "answer": "b",
       "explain": "平均与边际的关系：边际 < 平均 → 平均下降；边际 > 平均 → 平均上升，与边际本身在升还是降无关。MC 上升但仍低于 ATC 时，ATC 继续下降（直到 MC 从下方穿过 ATC 最低点）。\n• a) 正是这个常见误解。\n• c) 反了：AVC 最低点在 ATC 最低点的左边（ATC = AVC + AFC，AFC 一直下降）。\n• d) AFC = FC/Q 一直下降（双曲线）。",
       "kp": "K5.5 MC 与平均成本的关系 + K5.4 · Week 5 讲义；期中反馈「MC intersecting average cost in the minimum level」"
      },
      {
       "type": "mcq",
       "label": "Q12",
       "marks": 2,
       "level": "难",
       "stem": "A monopolist faces demand P = 60 − Q and has TC = 100 + Q². The government then requires it to pay an annual licence fee of €400 (paid whatever the output). Which statement is correct?",
       "options": [
        "Q falls from 15 to 10 and the price rises to €50",
        "Q stays at 15 and P at €45; profit falls from €350 to −€50, so if the fee is permanent the firm will leave the market in the long run",
        "Q stays at 15 and P at €45; profit falls from €350 to −€50, so the firm shuts down immediately",
        "The firm raises its price to €60 to pass the fee on to consumers"
       ],
       "answer": "b",
       "explain": "MR = 60 − 2Q，MC = 2Q → Q = 15，P = 45，利润 = 675 − (100 + 225) = 350。\n许可费与产量无关 → 相当于固定成本 → MC 不变 → Q、P 不变，利润 = 350 − 400 = −50。\n短期：许可费无论生产与否都要付；停产会亏 100 + 400 = 500，生产只亏 50 → 继续生产。长期：若许可费持续，可以通过退出避免 → 退出。\n• a) 固定成本不影响 MR = MC。\n• c) 短期停产亏得更多。\n• d) 涨到 60 时 Q = 0。",
       "kp": "K6.7 成本或需求变化对最优产量的影响 + K6.6 + K8.3 · Week 11 Review 讲义 p.4「FC does not matter for pricing, it matters for profitability」"
      },
      {
       "type": "mcq",
       "label": "Q13",
       "marks": 2,
       "level": "难",
       "stem": "A perfectly competitive industry has 50 identical firms, each with TC = 100 + q² (so MC = 2q). Market demand is Q = 600 − 25P. In the short-run equilibrium, the market price and each firm's profit are:",
       "options": [
        "P = €12; profit = €36",
        "P = €20; profit = €0",
        "P = €12; profit = −€64",
        "P = €8; profit = −€100"
       ],
       "answer": "c",
       "explain": "每家企业的短期供给：P = MC = 2q → q = P/2（最低 AVC = 0，任何正价格都生产）。行业供给 Qs = 50 × P/2 = 25P。\n600 − 25P = 25P → P = 12，Q = 300，每家 q = 6。利润 = 12 × 6 − (100 + 36) = −64（亏损小于停产时的 FC 100 → 继续生产）。\n• a) 忘了扣固定成本（72 − 36 = 36）。\n• b) 那是长期均衡价格（最低 ATC）。\n• d) 把企业供给写成 q = P（漏了 MC = 2q 的 2）：P = 8，q = 8，利润 = 64 − 164 = −100。",
       "kp": "K7.5 短期供给曲线 + K7.3 + K2.4 供给表、供给曲线与市场供给 · Week 7 讲义（industry supply curve）"
      },
      {
       "type": "mcq",
       "label": "Q14",
       "marks": 2,
       "level": "难",
       "stem": "In the industry of Q13 (identical firms with TC = 100 + q², market demand Q = 600 − 25P), what happens in the long run, assuming a constant-cost industry?",
       "options": [
        "Firms exit until P = €20; 10 firms remain, each producing 10 units",
        "Firms enter until P = €12; there are 60 firms",
        "Nothing changes because each firm covers its average variable cost",
        "Firms exit until P = €20; 50 firms remain, each producing 2 units"
       ],
       "answer": "a",
       "explain": "长期 P = 最低 ATC：ATC = 100/q + q，MC = ATC → 2q = 100/q + q → q = 10，ATC = 20。\n市场量 Q = 600 − 25 × 20 = 100 → 企业数 = 100/10 = 10（40 家退出）。\n• b) 亏损导致退出，不是进入。\n• c) 覆盖 AVC 只够短期留下，长期必须覆盖 ATC。\n• d) 长期每家企业在 ATC 最低点（q = 10）生产，调整靠企业数量。",
       "kp": "K7.6 长期：进入退出与长期均衡 · Week 11 Review Q&A Exercise 2 同型；Week 7 MCQ「negative economic profits … supply curve shifts left」"
      },
      {
       "type": "mcq",
       "label": "Q15",
       "marks": 2,
       "level": "中",
       "stem": "A monopolist is currently producing at an output where the price elasticity of demand is 0.8. Which statement is correct?",
       "options": [
        "It is maximising profit because demand is inelastic",
        "MR is positive, so it should raise output",
        "It should lower its price to increase total revenue",
        "MR is negative, so it can raise profit by cutting output and raising its price"
       ],
       "answer": "d",
       "explain": "PED = 0.8 < 1 → 缺乏弹性 → 降价使 TR 下降，即多卖一单位的 MR < 0。减产提价：TR 上升、TC 下降 → 利润一定上升。所以利润最大化的垄断者只会在富有弹性的部分生产。\n• a) 缺乏弹性恰恰说明还没到最优点。\n• b) 缺乏弹性时 MR < 0。\n• c) 缺乏弹性时降价使 TR 下降。",
       "kp": "K8.2 + K4.3 弹性与总收入 · Week 4 + Week 8 讲义（跨周）"
      },
      {
       "type": "mcq",
       "label": "Q16",
       "marks": 2,
       "level": "难",
       "stem": "A monopolist with constant MC = €6 sells in two separated markets with demand Q1 = 70 − 5P1 and Q2 = 60 − 2P2 (no resale is possible). Which statement is correct?",
       "options": [
        "P1 = €18 and P2 = €10; profit = €368",
        "P1 = €10 and P2 = €18; profit = €368",
        "A single price of about €12.29 in both markets maximises profit at about €277",
        "P1 = €10 and P2 = €18; profit = €632"
       ],
       "answer": "b",
       "explain": "市场 1：P1 = 14 − Q1/5，MR1 = 14 − 2Q1/5 = 6 → Q1 = 20，P1 = 10。\n市场 2：P2 = 30 − Q2/2，MR2 = 30 − Q2 = 6 → Q2 = 24，P2 = 18。\n利润 = (10 − 6) × 20 + (18 − 6) × 24 = 80 + 288 = 368。市场 1 弹性更大 → 价格更低。\n• a) 价格对调。\n• c) 两个市场合并需求 Q = 130 − 7P（P ≤ 14）上 MR = MC 得 P ≈ 12.29、利润 ≈ 276.6；但最优统一价格其实是 €18（只卖给市场 2，利润 288）。无论哪个统一价格，利润都低于歧视的 368。\n• d) 632 是总收入，忘了扣成本。",
       "kp": "K8.6 价格歧视 + K6.6 · Week 8 Monopoly 讲义 p.16「charge higher prices to low-elasticity consumers」（数值化，难度高于官方 MCQ）"
      },
      {
       "type": "mcq",
       "label": "Q17",
       "marks": 2,
       "level": "难",
       "stem": "A natural monopoly faces demand P = 100 − Q and has TC = 1,200 + 20Q. A regulator imposes average-cost pricing (P = ATC, choosing the larger output). What are the regulated price and output?",
       "options": [
        "P = €60, Q = 40",
        "P = €20, Q = 80",
        "P = €40, Q = 60",
        "P = €80, Q = 20"
       ],
       "answer": "c",
       "explain": "ATC = 1200/Q + 20，一路下降 → 自然垄断。P = ATC：100 − Q = 1200/Q + 20 → Q² − 80Q + 1200 = 0 → Q = 20 或 60；取较大的 Q = 60，P = 40（零利润）。\n• a) 不受管制的垄断：MR = 100 − 2Q = 20 → Q = 40，P = 60（利润 = 2400 − 2000 = 400）。\n• b) 边际成本定价 P = MC = 20：企业亏损 1200（= FC），需要补贴。\n• d) 方程的另一个根（产量较小、价格较高），不是讲义里「the best regulated price」。",
       "kp": "K8.5 垄断与公共政策：反垄断与自然垄断管制 · Week 8 Monopoly 讲义 p.15「Regulated Natural Monopoly … price equal to average total cost」"
      },
      {
       "type": "mcq",
       "label": "Q18",
       "marks": 2,
       "level": "难",
       "stem": "An industry consists of N firms of equal size and has an HHI of 2,500. If two of these firms merge, what is the new HHI?",
       "options": [
        "3,125",
        "5,000",
        "2,500 (unchanged, because total market share is unchanged)",
        "3,750"
       ],
       "answer": "d",
       "explain": "N 家等规模企业：HHI = N × (100/N)² = 10000/N = 2500 → N = 4，每家 25%。\n两家合并：50² + 25² + 25² = 2500 + 625 + 625 = 3750（增幅 = 2 × 25 × 25 = 1250）。\n• a) 增幅少乘 2（2500 + 625）。\n• b) 只剩 2 家等规模企业时才是 5000。\n• c) HHI 是平方和，合并会提高集中度。",
       "kp": "K9.1 HHI · Week 9 讲义 HHI 定义；Week 9 MCQ「A monopoly will have an HHI equal to 10,000」（反推版）"
      },
      {
       "type": "mcq",
       "label": "Q19",
       "marks": 2,
       "level": "难",
       "stem": "Payoffs are (Player 1, Player 2):\n[[table: |Player 2: Left|Player 2: Right||Player 1: Up|6, 4|2, 5||Player 1: Mid|5, 3|4, 2||Player 1: Down|3, 6|3, 1]]\nWhich statement is correct?",
       "options": [
        "(Up, Left) is the unique Nash equilibrium",
        "Right is a dominant strategy for Player 2",
        "(Mid, Left) is a Nash equilibrium",
        "Down is strictly dominated by Mid, and the game has no Nash equilibrium in pure strategies"
       ],
       "answer": "d",
       "explain": "Down vs Mid：Left 下 3 < 5，Right 下 3 < 4 → Down 被 Mid 严格占优。\n最优反应：Player 2 对 Up 选 Right（5 > 4），对 Mid 选 Left（3 > 2），对 Down 选 Left（6 > 1）；Player 1 对 Left 选 Up（6），对 Right 选 Mid（4）。\n逐格检查：(Up, Left)：P2 想改 Right → 不是；(Up, Right)：P1 想改 Mid → 不是；(Mid, Left)：P1 想改 Up → 不是；(Mid, Right)：P2 想改 Left → 不是；Down 行同理都不是。→ 没有纯策略纳什均衡（双方会一直「绕圈」）。\n• b) Right 只在 Up 下更好，不是占优。\n注：本课程只讨论纯策略均衡；Week 10 MCQ 也有「None of these answers is correct」型选项。",
       "kp": "K10.2 占优策略、劣势策略与纳什均衡 · Week 12 worksheet（往年考题）Up/Mid/Down × Left/Right 题同型（改编数字，设计为无纯策略均衡）；Week 10 MCQ Game 3"
      },
      {
       "type": "mcq",
       "label": "Q20",
       "marks": 2,
       "level": "难",
       "stem": "Player 1 chooses Left or Right; Player 2 observes this and then responds. Payoffs (Player 1, Player 2):\nLeft → l: (5, 1)   Left → r: (0, 0)\nRight → l': (3, 3)   Right → r': (2, 4)\nWhat is the backward-induction outcome?",
       "options": [
        "Left, then l, with payoffs (5, 1); a threat by Player 2 to play r after Left is not credible",
        "Right, then l', with payoffs (3, 3), because it gives the highest total payoff",
        "Right, then r', with payoffs (2, 4)",
        "Left, then r, with payoffs (0, 0), because Player 2 punishes Player 1"
       ],
       "answer": "a",
       "explain": "从最后一步开始：Left 之后 Player 2 比较 l → 1 与 r → 0，选 l；Right 之后比较 l' → 3 与 r' → 4，选 r'。\n剪枝后 Player 1 比较 Left → 5 与 Right → 2 → 选 Left。结果 (Left, l) = (5, 1)。\nPlayer 2 想威胁「你选 Left 我就选 r」以逼 P1 选 Right，但 Left 发生后执行威胁只会让自己从 1 降到 0 → 不可信。\n• b) 博弈论不最大化总收益；而且 Right 之后 P2 会选 r'，不是 l'。\n• c) 这是 P1 选 Right 时的结果，但 P1 预见到这一点不会选 Right。\n• d) 理性的 P2 不会执行不可信的惩罚。",
       "kp": "K10.5 序贯博弈、博弈树与逆向归纳 + K10.6 承诺、进入阻止与声誉 · Week 10 讲义 Backward Induction 步骤（Start with the last move … Trim the tree）"
      }
     ]
    },
    {
     "title": "Section B — Problem Solving (60 marks)",
     "instructions": "Answer ALL THREE problems (20 marks each, 60 marks). Show all workings. Where a diagram is asked for, label axes, curves, intercepts, equilibrium points and shaded areas.",
     "questions": [
      {
       "type": "open",
       "label": "Problem 1",
       "marks": 20,
       "level": "难",
       "stem": "Price support, welfare and simultaneous shocks (20 marks)\nThe market for a farm product is described by\n  Demand: Qd = 180 − 3P      Supply: Qs = 2P − 20\n(P in € per unit, Q in thousand units.)\n\n(a) Find the equilibrium; draw a labelled diagram and calculate CS, PS and total surplus. (4 marks)\n(b) The government sets a price floor of €46. Is it binding? Find Qd, Qs and the excess supply. Assuming the units that are sold are produced by the lowest-cost producers, calculate the new CS, PS and deadweight loss, and the change in CS and PS. Who gains and who loses? Shade the areas. (6 marks)\n(c) Calculate the midpoint price elasticity of demand between €40 and €46, and consumers' total expenditure before and after the floor. Are the two results consistent? (3 marks)\n(d) Explain three inefficiencies (other than deadweight loss) caused by a binding price floor, and how they differ from those caused by a binding price ceiling. (3 marks)\n(e) The floor is removed. The good is inferior: incomes rise, and demand falls by 15 thousand units at every price. At the same time, a drought reduces supply by 10 thousand units at every price. Find the new equilibrium. More generally, if demand falls by a units and supply falls by b units at every price, show that P* = 40 − (a − b)/5 and Q* = 60 − (2a + 3b)/5, and use this to state when the price rises. (4 marks)",
       "answer": "(a)（4 分）180 − 3P = 2P − 20 → P* = 40，Q* = 60。需求 P 截距 60，Q 截距 180；供给 P 截距 10。（1 分）\nCS = ½ × (60 − 40) × 60 = 600；PS = ½ × (40 − 10) × 60 = 900；TS = 1500。（3 分）\n（单位提示：Q 以「千单位」计，所以本题剩余数值的单位是「€ 千」，例如 CS = 600 即 €600,000。）\n\n(b)（6 分）46 > 40 → 有效。Qd = 180 − 138 = 42；Qs = 92 − 20 = 72；过剩 = 30。成交 42。（2 分）\nQ = 42 处供给价格 = (42 + 20)/2 = 31。\nCS = ½ × (60 − 46) × 42 = 294（ΔCS = −306）。（1 分）\nPS = ½ × [(46 − 10) + (46 − 31)] × 42 = 1071（ΔPS = +171）。（1 分）\nDWL = ½ × (46 − 31) × (60 − 42) = 135，三角形顶点 (42, 46)、(42, 31)、(60, 40)。（1 分）\n核对 294 + 1071 + 135 = 1500。消费者受损，（能卖出去的）生产者受益，社会净损失 135。（1 分）\n\n(c)（3 分）%ΔQ = −18/51 = −35.3%；%ΔP = 6/43 = 14.0%；PED ≈ 2.53（富有弹性）。（1 分）\n支出：40 × 60 = 2400 → 46 × 42 = 1932，下降。（1 分）\n一致：需求富有弹性时，提价使总支出（= 卖方总收入）下降。（1 分）\n\n(d)（3 分）价格下限：①卖方之间分配低效（低成本的卖家可能卖不出去，高成本的卖出去了）；②资源浪费（过剩产品被浪费/销毁）；③质量过高（卖家无法降价竞争，只能用不必要的高质量竞争）；④黑市（以低于下限的价格非法交易）。（2 分，任三条）\n价格上限对应的是：消费者之间分配低效、排队时间浪费、质量过低、黑市以「更高」价格成交（期中反馈对照表：看起来相似，但并不相同）。（1 分）\n\n(e)（4 分）新曲线：Qd = 165 − 3P，Qs = 2P − 30 → 195 = 5P → P = 39，Q = 48。（1 分）\n一般情形：Qd = 180 − a − 3P，Qs = 2P − 20 − b → 5P = 200 − a + b → P* = 40 − (a − b)/5；Q* = 2P* − 20 − b = 60 − 2(a − b)/5 − b = 60 − (2a + 3b)/5。（2 分）\n结论：数量一定下降（a, b > 0）；价格在 b > a（供给减少幅度大于需求减少幅度）时上升，a > b 时下降，a = b 时不变——这就是「同时移动 → 一个变量确定、另一个取决于幅度」的代数版本。本题 a = 15 > b = 10 → 价格下降 1 欧元。（1 分）",
       "kp": "K3.7 价格下限 + K3.3 + K3.9 + K4.1 + K4.3 + K4.7 劣等品 + K2.8 · 期中反馈「Price Controls」「Inefficiencies of price controls」表格「simultaneous shocks」"
      },
      {
       "type": "open",
       "label": "Problem 2",
       "marks": 20,
       "level": "难",
       "stem": "Cost curves and long-run adjustment in perfect competition (20 marks)\nEach firm in a perfectly competitive, constant-cost industry has TC = 256 + 20q − 4q² + 0.5q³.\n\n(a) Derive MC, AVC and ATC. Find the output at which MC is minimised, the shut-down price (and output) and the break-even price (and output). Explain the shape of the MC curve. (6 marks)\n(b) Initially the industry is in long-run equilibrium with market demand Q = 4,600 − 50P. Find the price, market quantity and number of firms. (4 marks)\n(c) Demand falls permanently to Q = 2,800 − 50P. Show that, with the number of firms fixed in the short run, the new market price is €26. Find each firm's output and profit. Should firms keep producing in the short run? (5 marks)\n(d) Find the new long-run equilibrium (price, market quantity, number of firms) and how many firms exit. Draw side-by-side firm and industry diagrams showing the short-run and long-run adjustment. (5 marks)",
       "answer": "(a)（6 分）MC = 20 − 8q + 1.5q²；AVC = 20 − 4q + 0.5q²；ATC = 256/q + 20 − 4q + 0.5q²。（2 分）\nMC 最低：dMC/dq = −8 + 3q = 0 → q = 8/3 ≈ 2.67，MC ≈ 9.33。（1 分）\nAVC 最低：−4 + q = 0 → q = 4，AVC = 12 → 停产价格 €12（检验 MC(4) = 20 − 32 + 24 = 12）。（1 分）\nATC 最低：MC = ATC → q = 8（检验 MC(8) = 20 − 64 + 96 = 52；ATC(8) = 32 + 20 − 32 + 32 = 52）→ 盈亏平衡价格 €52。（1 分）\nMC 形状：产量很小时专业化分工、边际产量递增 → MC 下降；过了 q ≈ 2.67 后边际报酬递减 → MC 加速上升（「Nike 形」）。MC 依次穿过 AVC 最低点（q = 4）和 ATC 最低点（q = 8）。（1 分）\n\n(b)（4 分）长期 P = 最低 ATC = 52（1 分）；Q = 4600 − 2600 = 2000（1 分）；每家 q = 8；n = 2000/8 = 250。（2 分）\n\n(c)（5 分）短期每家企业沿 MC（P ≥ 12 的部分）供给。P = 26：1.5q² − 8q + 20 = 26 → 3q² − 16q − 12 = 0 → q = 6（另一根为负）。行业供给 = 250 × 6 = 1500；需求 = 2800 − 50 × 26 = 1500 → 市场出清，P = 26 是短期均衡（行业供给递增、需求递减，均衡唯一）。（2 分）\n利润 = 26 × 6 − TC(6) = 156 − (256 + 120 − 144 + 108) = 156 − 340 = −184。（2 分）\n继续生产：P = 26 > AVC(6) = 14（也高于最低 AVC 12）；生产亏 184 < 停产亏 FC = 256。（1 分）\n\n(d)（5 分）亏损 → 企业退出 → 行业供给左移，直到价格回到最低 ATC：P = 52，每家 q = 8。（1 分）\nQ = 2800 − 2600 = 200；n = 200/8 = 25；退出 250 − 25 = 225 家。（2 分）\n作图：右图（行业）——D 从 D1 左移到 D2，短期沿原 S 价格由 52 跌到 26；随后 S 左移，价格回到 52，量从 2000 → 1500（短期）→ 200（长期）；长期供给是 P = 52 的水平线。左图（企业）——P = MR 线由 52 降到 26，企业沿 MC 从 q = 8 减到 6，阴影亏损 = (ATC(6) − 26) × 6 = (56.67 − 26) × 6 = 184；长期回到 q = 8，利润 0。（2 分）",
       "kp": "K5.3 + K5.4 + K5.5 + K5.1 边际报酬递减 + K7.4 + K7.5 + K7.6 + K7.3 · 期中反馈「Nike shape」「MC is the first derivative of TC」；Week 11 Review Q&A Exercise 2 同型（改编：三次成本函数、需求下降）；Week 12 worksheet「firm generating a loss … two graphs」"
      },
      {
       "type": "open",
       "label": "Problem 3",
       "marks": 20,
       "level": "难",
       "stem": "Cartels, kinked demand, coordination and concentration (20 marks)\n\n(a) Two firms form a duopoly. Market demand is P = 120 − Q and marginal cost is zero (no fixed cost). If they collude as a cartel and split the monopoly output equally, find total output, price and each firm's profit. Compare with the perfectly competitive outcome (P = MC) and calculate the deadweight loss of the cartel. (5 marks)\n(b) Each firm can produce either its cartel quota of 30 or cheat and produce 40. Build the payoff matrix (profits), identify dominant strategies and the Nash equilibrium, and explain why Stigler (1964) argued that cartels are unstable. What could sustain the cartel? (5 marks)\n(c) An oligopolist sells at a price of €60. If it raises its price, rivals do not follow and its demand is P = 80 − 0.5Q; if it cuts its price, rivals follow and its demand is P = 100 − Q. Find the output at the kink and the gap in the MR curve. Show that any MC between €20 and €40 leaves price and output unchanged. If MC rises to €45, find the new output and price. (4 marks)\n(d) Two firms choose a technology standard simultaneously. Payoffs (Firm 1, Firm 2): both choose X → (8, 4); both choose Y → (4, 8); different standards → (1, 1). Find the Nash equilibria and any dominant strategies. What happens if Firm 1 moves first? (3 marks)\n(e) Another industry has six firms with market shares of 28%, 24%, 18%, 12%, 10% and 8%. Calculate the HHI. The 12% and 8% firms propose to merge: calculate the new HHI and the change, and comment as an antitrust authority. (3 marks)",
       "answer": "(a)（5 分）卡特尔 = 联合垄断：MR = 120 − 2Q = 0 → Q = 60，P = 60；总利润 3600，各 1800（各产 30）。（2 分）\n完全竞争：P = MC = 0 → Q = 120。（1 分）\nDWL = ½ × (60 − 0) × (120 − 60) = 1800；CS 从竞争时的 7200 降到 1800。（2 分）\n\n(b)（5 分）计算：(30, 30)：Q = 60，P = 60 → (1800, 1800)；(40, 30)：Q = 70，P = 50 → 作弊者 2000，守约者 1500；(40, 40)：Q = 80，P = 40 → (1600, 1600)。（2 分）\n[[table: |Firm 2: 30|Firm 2: 40||Firm 1: 30|1800, 1800|1500, 2000||Firm 1: 40|2000, 1500|1600, 1600]]\n对方守约时作弊 2000 > 1800，对方作弊时作弊 1600 > 1500 → 生产 40 是占优策略；纳什均衡 (40, 40)，双方都比守约差 → 囚徒困境。（2 分）\nStigler：每个成员都有作弊动机，所以卡特尔不稳定；维持手段：重复博弈 + 惩罚（tit-for-tat）、监督容易、成员少（Week 10 MCQ「Repeated Prisoner's Dilemma games with punishment」）。（1 分）\n\n(c)（4 分）折弯点：60 = 80 − 0.5Q → Q = 40（也满足 100 − 40 = 60）。（1 分）\nMR 上段 = 80 − Q → Q = 40 时为 40；MR 下段 = 100 − 2Q → Q = 40 时为 20 → MR 在 Q = 40 处从 40 跳到 20，缺口为 [20, 40]。MC 在此区间内都与 MR 的垂直缺口相交 → Q = 40，P = 60 不变。（2 分）\nMC = 45 > 40：在上段 80 − Q = 45 → Q = 35，P = 80 − 17.5 = 62.5（下段 100 − 2Q = 45 得 Q = 27.5 < 40，不在下段范围内）。（1 分）\n\n(d)（3 分）(X, X) 与 (Y, Y) 都是纳什均衡（单方面偏离只得 1）；双方都没有占优策略（最优选择取决于对方）→ 协调博弈 / Battle of the Sexes。（2 分）\nFirm 1 先动：Firm 2 会跟随 Firm 1 的选择（4 > 1；8 > 1），Firm 1 预见到这一点选 X → (X, X) = (8, 4)，先动优势。（1 分）\n\n(e)（3 分）HHI = 784 + 576 + 324 + 144 + 100 + 64 = 1992 > 1800 → 寡头。（1 分）\n合并后（20%）：784 + 576 + 324 + 400 + 100 = 2184，增加 192（= 2 × 12 × 8）。（1 分）\n评论：按讲义标准，HHI 已高于 1,000（且高于 1,800），合并使 HHI 再上升 192 → 会受到特别审查，若被认定为「显著上升」则可能被禁止；企业可以用效率提升（规模经济）或市场可竞争（contestable）来抗辩，合并后的企业也只是第 3 大（20%）。答出「会被审查 + 理由」即可得分。（1 分）",
       "kp": "K9.2 合谋、卡特尔与作弊激励 + K9.3 数量竞争 + K8.4 + K9.4 + K10.4 + K9.5 折弯需求曲线 + K10.3 协调博弈 + K10.5 + K9.1 HHI + K9.6 反垄断 · Week 9 讲义（卡特尔/折弯需求/HHI 阈值）；Week 10 讲义（Stigler 1964、tit-for-tat、Battle of Sexes）；Week 11 worksheet 简答题清单"
      }
     ]
    }
   ]
  }
 ]
};
