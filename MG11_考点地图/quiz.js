// MG11 周测（Claude 编写，2026-12-08）。每组 5 题：官方题优先（模拟卷选择题有官方答案；知识题和批判题按官方范文的结构写提纲；作业题和期末指南的练习由 Claude 写提纲），其余是按讲义原句出的自拟选择题。
// 期末结构：A 13 道选择题（20 分）/ B 知识题 2 选 1（30 分，约 350 词）/ C 批判题（50 分，约 700 词）。书面题的分步是答题思路（中文），答案是可以直接背的英文提纲。
window.QUIZ = [
 {
  "week": "1",
  "title": "第 1 周 · Business 与商业模式",
  "items": [
   {
    "src": "官方模拟卷 · B 知识题（有官方范文）",
    "kps": [
     "K1.2",
     "K12.5",
     "K12.8"
    ],
    "q": "What is a business model? Can it be represented in a structured way? If so, what does it look like? Explain how it helps an entrepreneur and stakeholders to understand what the business does. Use examples to illustrate your points.",
    "steps": [
     {
      "s": "拆题：四个小问——定义 business model；能否结构化表示；长什么样；对创业者和利益相关者有什么用；全程配例子。",
      "why": "B 题约 350 词，按小问分段，每段一个小问。"
     },
     {
      "s": "定义：企业怎样创造、交付价值并获得收入和利润。顺带区分 revenue model（顾客怎么付钱）。",
      "why": "官方范文第一段就做了这个区分，说明老师看重概念边界。"
     },
     {
      "s": "结构化表示：Business Model Canvas 的九块，指出 value proposition 是中心。",
      "why": "只列九块不够，要说明各块之间的关系（创造、交付、获取价值）。"
     },
     {
      "s": "例子：用一家面包店把九块走一遍（本地顾客、新鲜面包、门店、烤箱和员工、按次收费、原料和房租）。",
      "why": "范文用一个简单例子，就能把抽象的九块变具体。"
     },
     {
      "s": "对创业者的用处：把想法写清楚，检查各部分是否一致，发现弱点（价值主张太贵、市场太小）。",
      "why": "这是「Explain how it helps」的核心，要写具体问题而不是空话。"
     },
     {
      "s": "对利益相关者的用处：投资者看怎么赚钱，伙伴看自己的角色，员工看自己的贡献，顾客看得到的价值。",
      "why": "按不同利益相关者分开写，层次清楚。"
     }
    ],
    "answer": "A business model explains how a firm creates value for customers, delivers it, and captures part of it as revenue and profit; it is broader than a revenue model, which only describes how customers pay. It can be represented with the Business Model Canvas: customer segments, value proposition, channels, customer relationships, revenue streams, key resources, key activities, key partnerships and cost structure, with the value proposition at the centre. Example: a bakery targets local consumers, offers fresh bread, sells through its shop, relies on ovens, staff and suppliers, earns revenue per transaction and pays for ingredients, labour, rent and energy. For the entrepreneur, the canvas makes the idea explicit and tests coherence: who is the customer, what problem is solved, which resources are needed, will revenue exceed costs? It also exposes weaknesses such as a value proposition too costly to deliver. For stakeholders, investors see how profit is generated, partners see their role, employees see how their work contributes, and customers see the value they receive.",
    "rep": "官方模拟卷的 B 题原题。商业模式和 BMC 同时出现在 L1 和研讨课，是全课贯穿的概念。"
   },
   {
    "src": "自拟 · 依据讲义 L1 p16",
    "kps": [
     "K1.1"
    ],
    "q": "Any profit-seeking organization that provides goods and services designed to satisfy customers' needs is referred to as a(n) ________.",
    "options": [
     "not-for-profit organization",
     "business model",
     "business (also called an enterprise or firm)",
     "economy",
     "industry"
    ],
    "ok": 2,
    "steps": [
     {
      "s": "对照讲义原文定位答案：L1 p16 原文定义：business = 'Any profit-seeking organization that provides goods and services designed to satisfy the customers' needs'，also called enterprise or firm。",
      "why": "MG11 选择题大多直接考讲义定义原句。抓住题干的关键词，就能定位到讲义那一页。"
     },
     {
      "s": "排除其他选项：a) L1 p22：没有 profit motive，与题干的 profit-seeking 矛盾；b) L1 p19：business model 是对企业如何产生收入的简要描述，不是组织本身；d) L1 p39：economy 是一个地区内全部经济活动的总和；e) L3 p6：industry 是一组生产基本相同产品/服务的企业，不是单个组织",
      "why": "干扰项多是同一讲里相邻概念的定义。用排除法再确认一遍，也顺便复习了这些相邻概念。"
     }
    ],
    "answer": "c) business (also called an enterprise or firm)",
    "rep": "按讲义原句出的定义题，对应期末 A 部分（13 道选择题，20 分）。"
   },
   {
    "src": "自拟 · 依据讲义 L1 p23–p24",
    "kps": [
     "K1.3"
    ],
    "q": "According to the lecture on major types of businesses, which of the following statements is correct?",
    "options": [
     "Service businesses tend to be capital-intensive businesses",
     "Goods-producing businesses are often capital-intensive businesses",
     "Goods-producing businesses create value mainly by performing activities that deliver some benefit to customers",
     "Service businesses create value by making things, most of which are tangible",
     "In developed countries, the goods-producing sector accounts for about 75% of a nation's economic output"
    ],
    "ok": 1,
    "steps": [
     {
      "s": "对照讲义原文定位答案：L1 p23 原文：'Goods-producing businesses are often capital-intensive businesses'；p24 对应写 service businesses 'tend to be labor-intensive'。",
      "why": "MG11 选择题大多直接考讲义定义原句。抓住题干的关键词，就能定位到讲义那一页。"
     },
     {
      "s": "排除其他选项：a) L1 p24 写的是 service businesses tend to be labor-intensive；c) 这是 L1 p24 对 service businesses 的定义；goods-producing 是 making things, most of which are tangible（p23）；d) 这是 L1 p23 对 goods-producing businesses 的定义，主体弄反了；e) L1 p24 说占 75% 的是 service sector，不是 goods-producing",
      "why": "干扰项多是同一讲里相邻概念的定义。用排除法再确认一遍，也顺便复习了这些相邻概念。"
     }
    ],
    "answer": "b) Goods-producing businesses are often capital-intensive businesses",
    "rep": "按讲义原句出的定义题，对应期末 A 部分（13 道选择题，20 分）。"
   },
   {
    "src": "自拟 · 依据讲义 L1 p34",
    "kps": [
     "K1.4"
    ],
    "q": "Which functional area of a business enterprise is charged with identifying opportunities in the marketplace, working with R&D to develop products that address them, creating branding and advertising strategies, and setting prices?",
    "options": [
     "Marketing",
     "Research and development (R&D)",
     "Finance and accounting",
     "Manufacturing, production, or operations",
     "Business services"
    ],
    "ok": 0,
    "steps": [
     {
      "s": "对照讲义原文定位答案：L1 p34 对 Marketing 的描述逐条对应题干：identifying opportunities、working with R&D、branding and advertising、setting prices。",
      "why": "MG11 选择题大多直接考讲义定义原句。抓住题干的关键词，就能定位到讲义那一页。"
     },
     {
      "s": "排除其他选项：b) L1 p32：R&D 负责 conceiving and designing new products；题干里 R&D 是 marketing 的合作方；c) L1 p35：负责资金、监控支出、对内外出报告；d) L1 p33：企业「做它所做的事」，含 purchasing、logistics、facilities management；e) L1 p37：帮助企业满足法律、银行、房地产等特定需求",
      "why": "干扰项多是同一讲里相邻概念的定义。用排除法再确认一遍，也顺便复习了这些相邻概念。"
     }
    ],
    "answer": "a) Marketing",
    "rep": "按讲义原句出的定义题，对应期末 A 部分（13 道选择题，20 分）。"
   },
   {
    "src": "自拟 · 依据讲义 L1 p46",
    "kps": [
     "K1.5"
    ],
    "q": "The value of the most appealing alternative not chosen is known as ________.",
    "options": [
     "scarcity",
     "capital",
     "opportunity cost",
     "variable cost",
     "added value"
    ],
    "ok": 2,
    "steps": [
     {
      "s": "对照讲义原文定位答案：L1 p46 原文：Opportunity cost = 'The value of the most appealing alternative not chosen'。",
      "why": "MG11 选择题大多直接考讲义定义原句。抓住题干的关键词，就能定位到讲义那一页。"
     },
     {
      "s": "排除其他选项：a) L1 p46：scarcity 是资源供给有限（finite supply）的状态，不是一种价值；b) L1 p43：为企业运营融资的资金及厂房、电脑等人造生产要素；d) L8 p30：随产量增加的成本，与「放弃的选择」无关；e) L1 p17–p18 讲企业在链条各环节增加的价值，不是被放弃的选择",
      "why": "干扰项多是同一讲里相邻概念的定义。用排除法再确认一遍，也顺便复习了这些相邻概念。"
     }
    ],
    "answer": "c) opportunity cost",
    "rep": "按讲义原句出的定义题，对应期末 A 部分（13 道选择题，20 分）。"
   }
  ]
 },
 {
  "week": "2",
  "title": "第 2 周 · 创业与初创企业",
  "items": [
   {
    "src": "官方 · L2 作业题（无官方答案，提纲由 Claude 编写）",
    "kps": [
     "K2.1",
     "K2.2",
     "K2.5"
    ],
    "q": "On your preferred company (or a start-up that has become a company): How did it begin its life? Was there a specific opportunity on the market that contributed to its creation? If so, comment on the nature of this opportunity! How would you qualify its entrepreneurial intensity today? How have the company's products/services evolved over time?",
    "steps": [
     {
      "s": "选一家你能写出可核实事实的公司。下面用 Airbnb 示范（2007–2008 年创始人在旧金山出租气垫床起步），写进答卷前请自己核对事实。",
      "why": "老师要求事实可核实（EX p5）。选你最熟悉的公司，比选「高大上」的公司更安全。"
     },
     {
      "s": "起点：先说 idea（把空余空间短租给陌生人）是怎么变成 opportunity 的：设计大会期间酒店满房，有真实需求、有人愿意付钱。",
      "why": "K2.1：idea ≠ opportunity，机会要有需求和付费意愿。"
     },
     {
      "s": "机会的性质：发现型（causation，需求本来存在）还是创造型（effectuation，从手头资源出发、边做边改）？Airbnb 起步用的是自己的公寓和人脉，更接近 effectuation。",
      "why": "用 K2.2 两种观点给机会定性，这是题目的「comment on the nature」。"
     },
     {
      "s": "今天的 entrepreneurial intensity：从创新频率、承担风险的程度判断，并给证据（例如持续推出新的住宿和体验类别）。",
      "why": "K2.5：创业强度看创新和风险，不看公司大小。"
     },
     {
      "s": "产品演变：比较最初的产品和现在的产品，说明背后机会的变化。",
      "why": "最后一问要写「为什么变」，不只是列清单。"
     }
    ],
    "answer": "Airbnb began in 2007–2008 when its founders rented out air mattresses in their San Francisco flat during a conference when hotels were full (verify details before using). The idea — renting spare space to strangers — became an opportunity because there was real demand and willingness to pay. Its origin fits effectuation more than causation: the founders started from the means they had (their flat, design skills, network), tested cheaply and adapted rather than following a pre-set plan. Today its entrepreneurial intensity remains relatively high: it keeps launching new categories and taking risks beyond its core, although as a large listed firm it also behaves more conservatively in its main business. Its offer evolved from shared rooms to whole homes, longer stays and experiences, following changes in travellers' needs.",
    "rep": "L2 作业。它练的是期末 C 题最常见的结构：拿一家公司，套两三个讲义概念，再给判断。"
   },
   {
    "src": "官方 · L2 作业题（无官方答案，提纲由 Claude 编写）",
    "kps": [
     "K2.4",
     "K2.6"
    ],
    "q": "Reflexive question: The risk of failure is an inherent part of free enterprise. Does society have an obligation to come to the aid of entrepreneurs who try but fail? Why or why not?",
    "steps": [
     {
      "s": "WHAT：界定「帮助」：是事前支持（孵化器、融资、培训），还是事后救助（偿还亏损、纾困）。",
      "why": "先把模糊的词界定清楚，后面的论证才不会两边打架。"
     },
     {
      "s": "SO WHAT（反对救助）：失败风险是创业的一部分，熊彼特的 creative destruction 需要失败者退出；事后救助会制造道德风险（moral hazard，K1.3）。",
      "why": "用讲义里的概念支撑一方观点。"
     },
     {
      "s": "SO WHAT（支持帮助）：新企业失败率高（K2.6），而创业有正外部性：就业、新产品、承担大企业不愿承担的风险（K2.5）。孵化器等事前支持能降低信息不对称。",
      "why": "另一方也要有讲义依据。"
     },
     {
      "s": "THEREFORE：有条件的结论——社会有理由提供事前支持和「允许重来」的制度（例如合理的破产制度），但不应替失败者承担亏损。",
      "why": "反思题的高分在于给出有条件的判断，而不是简单的是或否。"
     }
    ],
    "answer": "It depends on what 'help' means. Society should not bail out failed entrepreneurs: risk is inherent in free enterprise, creative destruction requires failing firms to exit, and covering losses would create moral hazard. However, society does have good reasons to support entrepreneurs before and after failure in other ways. New ventures fail often — for leadership, financial and marketing reasons — while successful ones create jobs, new products and take risks large firms avoid. Incubators, mentoring, access to finance and fair bankruptcy rules that allow a fresh start reduce information asymmetries and keep talented people in entrepreneurship. In my opinion, the obligation is to lower the cost of trying, not to remove the consequences of failing.",
    "rep": "L2 作业里的反思题。期末 C 题常有这种「你同意吗」的开放问法，练的是两边论证 + 有条件结论。"
   },
   {
    "src": "自拟 · 依据讲义 L2 p58",
    "kps": [
     "K2.7"
    ],
    "q": "Private individuals who invest money in start-ups, usually earlier in a business's life and in smaller amounts than VCs are willing to invest or banks are willing to lend, are called ________.",
    "options": [
     "venture capitalists (VCs)",
     "micro lenders",
     "crowd funders",
     "angel investors",
     "IPO subscribers"
    ],
    "ok": 3,
    "steps": [
     {
      "s": "对照讲义原文定位答案：L2 p58 原文：Angel investors = 'Private individuals who invest money in start-ups, usually earlier ... and in smaller amounts than VCs ...'。",
      "why": "MG11 选择题大多直接考讲义定义原句。抓住题干的关键词，就能定位到讲义那一页。"
     },
     {
      "s": "排除其他选项：a) L2 p57：VC 换取部分所有权、目标是转售获利；题干正是拿 VC 作对比对象；b) L2 p56：通常是非营利组织（organizations），不是 private individuals；c) L2 p59：crowdfunding 是向公众（members of the public）募集资金；e) L2 p58：IPO 是公司首次向公众发行股票，不是早期个人投资",
      "why": "干扰项多是同一讲里相邻概念的定义。用排除法再确认一遍，也顺便复习了这些相邻概念。"
     }
    ],
    "answer": "d) angel investors",
    "rep": "按讲义原句出的定义题，对应期末 A 部分（13 道选择题，20 分）。"
   },
   {
    "src": "自拟 · 依据讲义 L2 p62",
    "kps": [
     "K2.8"
    ],
    "q": "A business owner who pays for the rights to sell the products and use the business system of another company is called a ________.",
    "options": [
     "franchisor",
     "angel investor",
     "business incubator",
     "venture capitalist",
     "franchisee"
    ],
    "ok": 4,
    "steps": [
     {
      "s": "对照讲义原文定位答案：L2 p62 原文：Franchisee = 'A business owner who pays for the rights to sell the products and use the business system of a franchisor'。",
      "why": "MG11 选择题大多直接考讲义定义原句。抓住题干的关键词，就能定位到讲义那一页。"
     },
     {
      "s": "排除其他选项：a) L2 p62：franchisor 是授权方（licenses elements of its business system），方向正好相反；b) L2 p58：出钱投资初创企业的个人，不是购买经营权的人；c) L2 p55：为早期小企业提供场地和支持服务的设施；d) L2 p57：出资换取所有权的投资者",
      "why": "干扰项多是同一讲里相邻概念的定义。用排除法再确认一遍，也顺便复习了这些相邻概念。"
     }
    ],
    "answer": "e) franchisee",
    "rep": "按讲义原句出的定义题，对应期末 A 部分（13 道选择题，20 分）。"
   },
   {
    "src": "自拟 · 依据讲义 L2 p52–p53",
    "kps": [
     "K2.8"
    ],
    "q": "Compared with creating a new independent business, buying an existing independent business is characterized by ________.",
    "options": [
     "banks being more willing to lend because the business is a 'going concern'",
     "very high owner's freedom and flexibility",
     "business processes and systems that must be designed and created from scratch",
     "no customer base, which must be built from scratch",
     "rigid adherence to the franchisor's processes"
    ],
    "ok": 0,
    "steps": [
     {
      "s": "对照讲义原文定位答案：L2 p53 Buy an existing business 一行，借款一栏原文：'Banks are more willing to lend to \"going concerns\"'。",
      "why": "MG11 选择题大多直接考讲义定义原句。抓住题干的关键词，就能定位到讲义那一页。"
     },
     {
      "s": "排除其他选项：b) L2 p52：这是 create a new business 的特点；p53 写买现有企业自由度 'Less than when creating a new business'；c) L2 p52：这是新建企业；p53 写买现有企业流程 'Already in place'；d) L2 p52：这是新建企业的客户基础一栏；e) L2 p63：这是 buy into a franchise system 的特点",
      "why": "干扰项多是同一讲里相邻概念的定义。用排除法再确认一遍，也顺便复习了这些相邻概念。"
     }
    ],
    "answer": "a) banks being more willing to lend because the business is a 'going concern'",
    "rep": "按讲义原句出的定义题，对应期末 A 部分（13 道选择题，20 分）。"
   }
  ]
 },
 {
  "week": "3",
  "title": "第 3 周 · 行业分析（PESTEL、五力）",
  "items": [
   {
    "src": "官方模拟卷 · 选择题 10（官方答案）",
    "kps": [
     "K3.2",
     "K12.3"
    ],
    "q": "Rodney, the managing director of Do It Better Inc., is using the PESTEL framework to analyse the company's macro environment and its impact on company strategies. While analysing the market environment, which of the following aspects should Rodney cover?",
    "options": [
     "The company's interactions with non-governmental organisations",
     "Environmental participants affecting resources, revenues and profit",
     "New trade regulation policies",
     "Activists campaigning against the products of the company"
    ],
    "ok": 1,
    "steps": [
     {
      "s": "先翻译：Rodney 用 PESTEL 分析宏观环境。分析「市场环境（market environment）」时应涵盖哪一项？",
      "why": "讲义把 PESTEL 的结果分成 market 和 non-market 两类（K3.3）。"
     },
     {
      "s": "market environment：影响企业资源、收入和利润的市场参与者（供应商、顾客、竞争者）→ b。",
      "why": "官方答案 b。"
     },
     {
      "s": "a) 和非政府组织的互动、c) 新贸易法规、d) 反对公司产品的活动人士 → 都属于 non-market environment。",
      "why": "政府、NGO、活动人士、法规都是非市场因素。"
     }
    ],
    "answer": "b) Environmental participants affecting resources, revenues and profit",
    "rep": "模拟卷第 10 题。很多人只背了 PESTEL 六个字母，没注意 market / non-market 的划分，这里就会错。"
   },
   {
    "src": "官方模拟卷 · 选择题 8（官方答案）",
    "kps": [
     "K3.6",
     "K11.6"
    ],
    "q": "In the context of the Five Forces framework, which of the following factors increases the reactiveness of defenders in a market?",
    "options": [
     "If the defender thinks that the market is highly competitive and has the required data to counter the competitors.",
     "If the defender works with a multi-domestic strategy, rather than a globally integrated strategy.",
     "If the defender is keen on maximising local responsiveness.",
     "If the defender thinks that the market is valuable to it and has the required managerial capabilities to coordinate its response."
    ],
    "ok": 3,
    "steps": [
     {
      "s": "先翻译：什么因素会提高市场上防守者（defenders）的反应程度？",
      "why": "这题挂着「五力」的名字，实际考的是 L11 的 Global gamesmanship（K11.6）。"
     },
     {
      "s": "讲义：防守者反应的可能性和程度，取决于这个市场对它有多重要，以及它有没有协调回应的能力。",
      "why": "两个条件：valuable to it + capabilities to coordinate its response。"
     },
     {
      "s": "d) 同时包含「市场对它有价值」和「有管理能力协调回应」→ 选 d。",
      "why": "官方答案 d。"
     },
     {
      "s": "a) 只讲「市场竞争激烈、有数据」；b)、c) 讲国际战略类型和本地响应，都不是讲义说的条件。",
      "why": "干扰项借用了 K11.4 的术语。"
     }
    ],
    "answer": "d) If the defender thinks that the market is valuable to it and has the required managerial capabilities to coordinate its response.",
    "rep": "模拟卷第 8 题。注意题干的框架名称可能和真正考的考点不一样，要看内容。"
   },
   {
    "src": "官方 · L3 作业题（无官方答案，提纲由 Claude 编写）",
    "kps": [
     "K3.6",
     "K3.7",
     "K3.9"
    ],
    "q": "Read the text about the evolution of the steel industry from a Porter's 5 forces angle.",
    "steps": [
     {
      "s": "先定行业和时间：全球钢铁业。讲义给的结构事实：前五大不到全球产量四分之一，最大的 ArcelorMittal 不到 10%，高度分散（K3.5）。",
      "why": "五力分析前先界定行业边界，这正是五力的局限一（K3.7）。"
     },
     {
      "s": "竞争强度：产能过剩、产品同质、固定成本高 → 竞争激烈，价格周期性下跌。",
      "why": "每一力都写「强 / 弱 + 原因」。"
     },
     {
      "s": "买方力量：汽车、建筑等大客户集中、采购量大 → 强。供应商力量：铁矿石、焦煤供应集中 → 强。",
      "why": "上下游两头受挤，是钢铁业利润薄的关键。"
     },
     {
      "s": "替代品：铝、复合材料、塑料在汽车等领域替代钢 → 中等。进入威胁：规模经济和资本要求高 → 较低；但退出壁垒也高，产能退不出去，加剧竞争。",
      "why": "注意退出壁垒：它不在五力名字里，却决定了竞争强度。"
     },
     {
      "s": "结论：行业吸引力低。企业的应对是整合（Mittal 收购 Arcelor）和差异化（高强度钢）。",
      "why": "从五力推到企业选择，这是 WHAT → SO WHAT → THEREFORE。"
     },
     {
      "s": "局限：五力是静态的，看不到中国产能变化、碳政策（CBAM）等冲击；也忽略了政府的作用。",
      "why": "写出模型局限是 EX p5 的加分项。"
     }
    ],
    "answer": "Steel is a fragmented global industry: the top five producers make less than a quarter of world output and the largest, ArcelorMittal, less than 10%. Rivalry is intense because of overcapacity, homogeneous products and high fixed costs, which create cyclical price falls; high exit barriers keep capacity in the market. Buyer power is strong (large automotive and construction customers), supplier power is strong (concentrated iron ore and coking coal), substitutes such as aluminium and composites are a moderate threat, and entry is limited by scale and capital requirements. Overall the industry is unattractive, which explains moves such as consolidation (Mittal's acquisition of Arcelor) and differentiation into high-strength steel. Limits: five forces is static and misses shocks such as carbon regulation or state-driven capacity, so it should be combined with PESTEL.",
    "rep": "L3 作业。五力分析的完整写法：每一力给判断和理由，最后推到企业选择和模型局限。"
   },
   {
    "src": "自拟 · 依据讲义 L3 p29",
    "kps": [
     "K3.5"
    ],
    "q": "A situation in which many sellers differentiate their products from those of competitors in at least some small ways is called ________.",
    "options": [
     "pure competition",
     "oligopoly",
     "monopoly",
     "monopolistic competition",
     "duopoly"
    ],
    "ok": 3,
    "steps": [
     {
      "s": "对照讲义原文定位答案：L3 p29 原文：Monopolistic competition = 'A situation in which many sellers differentiate their products from those of competitors in at least some small ways'。",
      "why": "MG11 选择题大多直接考讲义定义原句。抓住题干的关键词，就能定位到讲义那一页。"
     },
     {
      "s": "排除其他选项：a) L3 p27：买卖双方多到没有任何一方能单独影响价格，讲义没有提差异化；b) L3 p29：只有很少的供应商（有时只有两家），不是 many sellers；c) L3 p28：一家公司主导市场到可以控制价格；e) L3 p29：只有两家供应商的 oligopoly",
      "why": "干扰项多是同一讲里相邻概念的定义。用排除法再确认一遍，也顺便复习了这些相邻概念。"
     }
    ],
    "answer": "d) monopolistic competition",
    "rep": "按讲义原句出的定义题，对应期末 A 部分（13 道选择题，20 分）。"
   },
   {
    "src": "自拟 · 依据讲义 L3 p44–p45",
    "kps": [
     "K3.8"
    ],
    "q": "In the context of the value net, an organisation is your ________ if customers value your product more when they have the other organisation's product than when they have your product alone (e.g. sausages and mustard).",
    "options": [
     "complementor",
     "competitor",
     "supplier",
     "substitute",
     "new entrant"
    ],
    "ok": 0,
    "steps": [
     {
      "s": "对照讲义原文定位答案：L3 p44 原文：'An organisation is a complementor if customers value your product more when they have the other organisation's product than when they have your product alone (e.g. sausages and mustard)'。",
      "why": "MG11 选择题大多直接考讲义定义原句。抓住题干的关键词，就能定位到讲义那一页。"
     },
     {
      "s": "排除其他选项：b) L3 p45：competitor 的条件正好相反——顾客拥有对方产品时更不看重你的产品（value less）；c) L3 p44：value net 里 supplier 是提供资源的一方；题干描述的是顾客对两种产品的联合评价；d) 五力中的替代品会降低你的产品价值，与 'value more' 相反；e) 五力中的潜在进入者，与题干的互补关系无关",
      "why": "干扰项多是同一讲里相邻概念的定义。用排除法再确认一遍，也顺便复习了这些相邻概念。"
     }
    ],
    "answer": "a) complementor",
    "rep": "按讲义原句出的定义题，对应期末 A 部分（13 道选择题，20 分）。"
   }
  ]
 },
 {
  "week": "4",
  "title": "第 4 周 · 资源与能力（VRIO）",
  "items": [
   {
    "src": "官方模拟卷 · 选择题 11（官方答案）",
    "kps": [
     "K4.3",
     "K4.4"
    ],
    "q": "What are the components to be considered while analysing the value of resources and capabilities?",
    "options": [
     "Whether the resources and capabilities are different from other organisations, given that it is the sole basis of competitive advantage.",
     "Whether the resources and capabilities seize available opportunities and address threats in an organisation's environment.",
     "Whether the resources are priced at a premium rate to attract only a certain niche market.",
     "Whether the capabilities of an organisation are similar to the resources and capabilities of its competitors."
    ],
    "ok": 1,
    "steps": [
     {
      "s": "先翻译：分析资源和能力的「价值（value）」时，要考虑什么？",
      "why": "考核心竞争力五条标准中的 V（K4.4）。"
     },
     {
      "s": "讲义 L4 p17：Value = 利用机会、化解威胁；为顾客提供价值；成本允许可接受的回报。",
      "why": "V 的判据是「能不能帮企业抓机会、挡威胁」。"
     },
     {
      "s": "b)「资源和能力能否抓住环境中的机会、应对威胁」→ 选 b。",
      "why": "官方答案 b。"
     },
     {
      "s": "a) 讲「与其他组织不同」= rarity，而且「唯一基础」说法太绝对；d) 和对手相似 = parity；c) 定高价只吸引小众，与价值标准无关。",
      "why": "干扰项把 VRIO 的其他字母混进来。"
     }
    ],
    "answer": "b) Whether the resources and capabilities seize available opportunities and address threats in an organisation's environment.",
    "rep": "模拟卷第 11 题。VRIO 每个字母的判据要分开背。"
   },
   {
    "src": "官方 · L4 作业题（无官方答案，提纲由 Claude 编写）",
    "kps": [
     "K4.2",
     "K4.3",
     "K4.4",
     "K4.5"
    ],
    "q": "Seen as a system, what are the main inputs to the transformation process (added value) and the output? Evaluate the core competences criteria (value, rarity, inimitability, robust, non-substitutable). Can you draw conclusions on the sustainable competitive advantage? Read the AstraZeneca text with the lenses of resources and capabilities.",
    "steps": [
     {
      "s": "系统观（K4.2）：投入（科学家、资本、数据、专利化合物）→ 转换（研发、临床试验、生产）→ 产出（获批药品）。增值主要发生在研发和临床开发阶段。",
      "why": "先画出投入—转换—产出，再说增值在哪一步。"
     },
     {
      "s": "分清资源和能力（K4.3）：专利、资金、实验室是资源；把化合物推进到获批药物的研发流程是能力。",
      "why": "五条标准要分别用在具体的资源或能力上，不能笼统地评「公司」。"
     },
     {
      "s": "逐条检验 R&D 能力：Value（解决未满足的医疗需求、带来专利收益）；Rarity（少数大药企具备）；Inimitability（隐性知识、团队、长期积累，因果模糊）；Robust（组织流程支撑）；Non-substitutable（短期内难有替代路径）。",
      "why": "每条标准配一句证据。案例中的具体数字以原文为准。"
     },
     {
      "s": "结论（K4.5）：如果五条都满足，是可持续竞争优势；但要加上讲义的条件 as long as no disruptive technology arises（如 AI 药物发现）。",
      "why": "结论带上限制条件，体现批判性。"
     },
     {
      "s": "再判断它是 threshold 还是 distinctive capability：基础研发对大药企是门槛，特定治疗领域的管线和平台才可能是独特能力（K4.7）。",
      "why": "这一步把 K4.7 连进来，是加分的「connect the dots」。"
     }
    ],
    "answer": "As a system, AstraZeneca transforms inputs — scientists, capital, data, compounds and patents — through research, clinical development and manufacturing into approved medicines; most added value is created in R&D and clinical development. Its patents and funding are resources, while its ability to move compounds through the pipeline is a capability. Applying the criteria: the R&D capability is valuable (addresses unmet medical needs and generates patent-protected returns), rare (few firms can run global late-stage trials), hard to imitate (tacit knowledge, accumulated experience, causal ambiguity), supported by robust organisational processes, and not easily substituted. It can therefore support a sustained competitive advantage, but only as long as no disruptive technology (for example AI-driven discovery) changes how drugs are developed. Basic R&D is a threshold capability in big pharma; distinctive advantage comes from specific therapeutic pipelines and platforms. (Use the facts in the case text.)",
    "rep": "L4 作业。系统观 + 五条标准 + 竞争地位结论，是资源能力单元的标准答题链。"
   },
   {
    "src": "官方 · 期末指南「概念连接卡」（提纲由 Claude 编写）",
    "kps": [
     "K4.4",
     "K5.3"
    ],
    "q": "Concept connection card: VRIO ↔ Competitive Advantage. For the pair answer: 1. What does A tell us? 2. What does B tell us? 3. How can the output of A influence B? 4. Give one company example.",
    "steps": [
     {
      "s": "1. VRIO 告诉我们：一项资源或能力能否带来可持续的竞争优势（价值、稀缺、难模仿、组织支撑、不可替代）。",
      "why": "四个小问逐个回答，每问两三句。"
     },
     {
      "s": "2. 竞争优势告诉我们：企业比对手创造更多价值并持续获利（能力 → 竞争优势 → 长期利润，K5.3）。",
      "why": "说清 B 是「结果」，A 是「检验工具」。"
     },
     {
      "s": "3. 连接：VRIO 的结果决定优势停在哪一级——只有价值是 parity，加稀缺是 temporary advantage，加难模仿和组织支撑才是 sustained advantage（K4.5）。",
      "why": "连接点要写成因果关系，这是概念连接卡的核心。"
     },
     {
      "s": "4. 例子：IKEA 单独的平板包装已不稀缺（parity）；但从设计、采购到门店的整套低成本体系难以整体模仿，带来可持续优势（K4.4 的运用题）。",
      "why": "一个例子同时展示两种结果，最能说明连接。"
     }
    ],
    "answer": "VRIO tests whether a resource or capability can sustain an advantage: is it valuable, rare, hard to imitate, organisationally supported and non-substitutable? Competitive advantage is the outcome: the firm creates more value than rivals and earns superior returns over time. The link is causal: the VRIO result determines the level of advantage — valuable only gives parity, valuable and rare gives a temporary advantage, and only when it is also hard to imitate and organised does it become sustained. IKEA's flat-pack design alone is no longer rare (parity), but its integrated low-cost system from design and purchasing to stores is hard to imitate as a whole and supports a sustained advantage.",
    "rep": "老师在期末指南里给的 8 张概念连接卡之一。C 题的「connect the dots」就是这样两两连起来。"
   },
   {
    "src": "自拟 · 依据讲义 L4 p27",
    "kps": [
     "K4.7"
    ],
    "q": "Capabilities needed for an organisation to meet the necessary requirements to compete in a given market and achieve parity with competitors in that market are called ________.",
    "options": [
     "distinctive capabilities",
     "dynamic capabilities",
     "core competences",
     "tacit knowledge",
     "threshold capabilities"
    ],
    "ok": 4,
    "steps": [
     {
      "s": "对照讲义原文定位答案：L4 p27 原文：'Threshold capabilities are those needed for an organisation to meet the necessary requirements to compete in a given market and achieve parity with competitors'。",
      "why": "MG11 选择题大多直接考讲义定义原句。抓住题干的关键词，就能定位到讲义那一页。"
     },
     {
      "s": "排除其他选项：a) L4 p27：distinctive capabilities 用来获得 competitive advantage（对顾客有价值且对手难模仿），不是 parity；b) L4 讲的 sensing、seizing、reconfiguring 能力，用于适应变化，不是「参与竞争的门槛」；c) L4 p23：valuable、rare、难模仿的核心竞争力指向（临时或持续的）竞争优势，不是仅仅持平；d) L4 p28：个人化、难以形式化的知识，是知识类型而不是门槛能力",
      "why": "干扰项多是同一讲里相邻概念的定义。用排除法再确认一遍，也顺便复习了这些相邻概念。"
     }
    ],
    "answer": "e) threshold capabilities",
    "rep": "按讲义原句出的定义题，对应期末 A 部分（13 道选择题，20 分）。"
   },
   {
    "src": "自拟 · 依据讲义 L4 p34",
    "kps": [
     "K4.10"
    ],
    "q": "In a TOWS matrix, strategic options that take advantage of opportunities by overcoming weaknesses belong to the ________ quadrant.",
    "options": [
     "SO",
     "ST",
     "WO",
     "WT",
     "SW"
    ],
    "ok": 2,
    "steps": [
     {
      "s": "对照讲义原文定位答案：L4 p34 TOWS 矩阵图（幻灯片为图片，已看过原图）：WO strategic options = 'Generate options here that take advantage of opportunities by overcoming weaknesses'。",
      "why": "MG11 选择题大多直接考讲义定义原句。抓住题干的关键词，就能定位到讲义那一页。"
     },
     {
      "s": "排除其他选项：a) L4 p34：SO 是 use strengths to take advantage of opportunities；b) L4 p34：ST 是 use strengths to avoid threats；d) L4 p34：WT 是 minimise weaknesses and avoid threats；e) TOWS 矩阵是内部（S/W）× 外部（O/T），没有 S 与 W 交叉的格子",
      "why": "干扰项多是同一讲里相邻概念的定义。用排除法再确认一遍，也顺便复习了这些相邻概念。"
     }
    ],
    "answer": "c) WO",
    "rep": "按讲义原句出的定义题，对应期末 A 部分（13 道选择题，20 分）。"
   }
  ]
 },
 {
  "week": "5",
  "title": "第 5 周 · 竞争优势与通用战略",
  "items": [
   {
    "src": "官方 · L5 作业（IKEA 案例，提纲由 Claude 编写）",
    "kps": [
     "K4.1",
     "K5.4",
     "K5.5",
     "K5.7",
     "K6.5"
    ],
    "q": "IKEA case: 1. How would you categorise IKEA's overall strategy: cost leadership, differentiation, or a hybrid of both? 2. To what extent does IKEA's vertical integration strengthen its competitive advantage compared to more fragmented rivals? 3. How does IKEA's 'phygital' approach help it respond to emerging online competitors like Amazon and Alibaba? 4. How does the recent partial localisation represent both a cost saving and sustainability shift? Does it clash with its competitive advantage of vertical integration?",
    "steps": [
     {
      "s": "1. 用 Porter 和 Bowman 两个模型定位：低价 + 设计感 → hybrid（Bowman 路线 3）；并解释它为什么没有 stuck in the middle：差异化本身（自助、平板包装、自己组装）就是降成本的手段（K5.5）。",
      "why": "两个模型一起用，并回应 Porter 的「卡在中间」观点。"
     },
     {
      "s": "2. 纵向一体化机制链：VI → 设计、生产、分销、零售协调 → 规模、成本控制、质量一致 → 更低相对成本 + 差异化主张。代价：固定投资高、复杂、可能僵化（F2F L5 p10，K6.5）。",
      "why": "题目问「to what extent」，所以要写好处和代价两面。"
     },
     {
      "s": "3. Phygital：门店的体验和灵感样板间 + 线上下单和配送，回应 Amazon、Alibaba 的便利性，同时保留线上对手没有的实体体验。",
      "why": "说明它守住了哪一块优势、补上了哪一块短板。"
     },
     {
      "s": "4. 部分本地化：在市场附近生产，降低运输成本和排放（成本 + 可持续）；但会削弱对整条价值链的集中控制，和纵向一体化有张力。",
      "why": "第 4 问明确要「是否冲突」：写出取舍，再给判断。"
     }
    ],
    "answer": "1. IKEA is best described as a hybrid (Bowman route 3): low prices with design and an inspiring store experience. It avoids being stuck in the middle because its differentiating features — self-service, flat-pack, customer assembly — are themselves cost drivers. 2. Vertical integration coordinates design, production, distribution and retail, delivering scale, cost control and consistent quality, i.e. lower relative cost plus a distinctive proposition versus fragmented rivals; the trade-off is higher fixed investment, complexity and possible rigidity. 3. Phygital combines inspirational stores with online ordering and delivery, matching online convenience while keeping an experience pure online players cannot copy. 4. Partial localisation shortens supply chains, saving transport costs and emissions; it partly loosens centralised control of the value chain, so it creates tension with vertical integration, but it can be complementary if design and purchasing remain integrated.",
    "rep": "L5 的 IKEA 案例。IKEA 贯穿 L4、L5、L6 和官方 C 题范文，是全课最重要的案例之一。"
   },
   {
    "src": "官方 · 期末指南「概念连接卡」（提纲由 Claude 编写）",
    "kps": [
     "K3.6",
     "K5.4"
    ],
    "q": "Concept connection card: Five Forces ↔ Generic Strategy. For the pair answer: 1. What does A tell us? 2. What does B tell us? 3. How can the output of A influence B? 4. Give one company example.",
    "steps": [
     {
      "s": "1. 五力告诉我们：行业利润被哪些力量拿走，行业有没有吸引力（K3.6）。",
      "why": "先回答 A 的用途。"
     },
     {
      "s": "2. 通用战略告诉我们：企业靠成本还是差异化、在宽还是窄的范围里竞争（K5.4）。",
      "why": "再回答 B 的用途。"
     },
     {
      "s": "3. 连接：找出最强的那一种力，再说明哪种通用战略能防住它。例如买方议价力强时，差异化降低价格敏感度，成本领先则让企业承受得起压价。",
      "why": "连接卡的关键：要说出具体是哪一种力、为什么这个战略能应对。"
     },
     {
      "s": "4. 例子：欧洲廉价航空业买方价格敏感、供应商集中 → Ryanair 用极致成本领先（单一机型、次要机场、附加收费）在不利结构中生存（K3.6 的运用题）。",
      "why": "用一个行业 + 一家公司，把两个框架串起来。"
     }
    ],
    "answer": "Five forces show where industry profit goes and how attractive an industry is; generic strategy shows how a firm chooses to compete — through lower cost or differentiation, across a broad or narrow scope. The link: identify the strongest force and choose the strategy that defends against it. Strong buyer power can be countered by differentiation, which reduces price sensitivity, or by cost leadership, which lets the firm survive price pressure. In European low-cost aviation, buyers are extremely price-sensitive and suppliers (aircraft makers, airports) are concentrated; Ryanair responds with extreme cost leadership — one aircraft type, secondary airports and ancillary fees — succeeding inside an unattractive structure rather than changing it.",
    "rep": "期末指南的概念连接卡。五力 → 通用战略是 C 题最常见的连接之一（3-Link Challenge B 也从这里开始）。"
   },
   {
    "src": "自拟 · 依据讲义 L5 p9",
    "kps": [
     "K5.1"
    ],
    "q": "According to Michael Porter, as cited in the lecture, competitive strategy is about ________.",
    "options": [
     "the long-term direction of an organisation",
     "a pattern in a stream of decisions",
     "a firm theory about how to gain competitive advantage",
     "the determination of the long-run goals and objectives of an enterprise and the allocation of resources necessary for carrying out these goals",
     "being different: deliberately choosing a different set of activities to deliver a unique mix of value"
    ],
    "ok": 4,
    "steps": [
     {
      "s": "对照讲义原文定位答案：L5 p9 Porter 原文：'Competitive strategy is about being different. It means deliberately choosing a different set of activities to deliver a unique mix of value'。",
      "why": "MG11 选择题大多直接考讲义定义原句。抓住题干的关键词，就能定位到讲义那一页。"
     },
     {
      "s": "排除其他选项：a) L5 p9：这是 Exploring Strategy 的定义；b) L5 p9：这是 Henry Mintzberg 的定义；c) L5 p9：这是 Peter Drucker 的定义；d) L5 p9：这是 Alfred D. Chandler 的定义",
      "why": "干扰项多是同一讲里相邻概念的定义。用排除法再确认一遍，也顺便复习了这些相邻概念。"
     }
    ],
    "answer": "e) being different: deliberately choosing a different set of activities to deliver a unique mix of value",
    "rep": "按讲义原句出的定义题，对应期末 A 部分（13 道选择题，20 分）。"
   },
   {
    "src": "自拟 · 依据讲义 L5 p31",
    "kps": [
     "K5.6"
    ],
    "q": "In operations, the generic capability described as 'doing things on-time', i.e. honoring the delivery time given to customers, is the ________ advantage.",
    "options": [
     "dependability",
     "speed",
     "quality",
     "flexibility",
     "cost"
    ],
    "ok": 0,
    "steps": [
     {
      "s": "对照讲义原文定位答案：L5 p31 原文：Dependability advantage = 'doing things on-time' – honoring the delivery time；Dependability = due delivery time – actual delivery time。",
      "why": "MG11 选择题大多直接考讲义定义原句。抓住题干的关键词，就能定位到讲义那一页。"
     },
     {
      "s": "排除其他选项：b) L5 p31：speed 是 'doing things fast'，指流程从开始到结束经过的时间；c) L5 p31：quality 是 'doing things right'；d) L5 p31：flexibility 是 'being able to change what you do'；e) L5 p31：cost 是 'doing things productively'",
      "why": "干扰项多是同一讲里相邻概念的定义。用排除法再确认一遍，也顺便复习了这些相邻概念。"
     }
    ],
    "answer": "a) dependability",
    "rep": "按讲义原句出的定义题，对应期末 A 部分（13 道选择题，20 分）。"
   },
   {
    "src": "自拟 · 依据讲义 L5 p10",
    "kps": [
     "K5.1"
    ],
    "q": "According to Johnson, Scholes & Whittington (2005), strategy is the direction and scope of an organization over the long term, which achieves advantage in a changing environment through its configuration of resources and competences with the aim of ________.",
    "options": [
     "maximising short-term shareholder profit",
     "fulfilling the stakeholders' expectations",
     "following the perfect plan whatever may come",
     "beating every competitor and doing everything first",
     "setting as many goals as possible"
    ],
    "ok": 1,
    "steps": [
     {
      "s": "对照讲义原文定位答案：L5 p10 原文结尾：'with the aim of fulfilling the stakeholders' expectations'；p11 Dell 例子对应为 CSR。",
      "why": "MG11 选择题大多直接考讲义定义原句。抓住题干的关键词，就能定位到讲义那一页。"
     },
     {
      "s": "排除其他选项：a) 定义说 long term 且对象是 stakeholders（更宽），不是短期股东利润；c) L5 p8：'having the perfect plan and sticking to it' 被列为「不是战略」；d) L5 p8：'Race for the best' 被列为「不是战略」；e) L5 p8：'Setting lots of goals' 被列为「不是战略」",
      "why": "干扰项多是同一讲里相邻概念的定义。用排除法再确认一遍，也顺便复习了这些相邻概念。"
     }
    ],
    "answer": "b) fulfilling the stakeholders' expectations",
    "rep": "按讲义原句出的定义题，对应期末 A 部分（13 道选择题，20 分）。"
   }
  ]
 },
 {
  "week": "6",
  "title": "第 6 周 · 公司层战略",
  "items": [
   {
    "src": "官方模拟卷 · 选择题 4（官方答案）",
    "kps": [
     "K6.3"
    ],
    "q": "Selling existing products to new markets is referred to as ________.",
    "options": [
     "market development",
     "product development",
     "market segmentation",
     "market penetration",
     "vertical integration"
    ],
    "ok": 0,
    "steps": [
     {
      "s": "先翻译：把现有产品卖到新市场，叫什么？",
      "why": "考 Ansoff 矩阵（K6.3）。"
     },
     {
      "s": "画出 Ansoff：现有产品 × 现有市场 = market penetration；新产品 × 现有市场 = product development；现有产品 × 新市场 = market development；新 × 新 = diversification。",
      "why": "画出 2×2 再对号入座，最不容易错。"
     },
     {
      "s": "现有产品 + 新市场 → market development，选 a。",
      "why": "官方答案 a。"
     },
     {
      "s": "排除：market segmentation 是 STP 的第一步；vertical integration 是进入产业链上下游（K6.5）。",
      "why": "这两个不属于 Ansoff 四格。"
     }
    ],
    "answer": "a) market development",
    "rep": "模拟卷第 4 题。Ansoff 四格的英文名称必须分毫不差。"
   },
   {
    "src": "官方模拟卷 · 选择题 12（官方答案）",
    "kps": [
     "K6.5"
    ],
    "q": "What is a primary advantage of vertical integration?",
    "options": [
     "It enables companies to neutralise the power of buyers and suppliers in the value system.",
     "It enables companies to focus on a narrow segment of activity and customise products to the needs of that segment.",
     "It enables companies to analyse competitors' likely moves and the implications of these moves for their own strategy.",
     "It ensures that companies maintain product distinctiveness to gain a competitive advantage over competitors."
    ],
    "ok": 0,
    "steps": [
     {
      "s": "先翻译：纵向一体化（vertical integration）的主要优势是什么？",
      "why": "考 K6.5。"
     },
     {
      "s": "纵向一体化 = 成为自己的供应商或客户，所以能削弱买方和供应商的议价力 → 选 a。",
      "why": "官方答案 a。这也连到五力：买方、供应商两种力量被「内部化」了（K3.6）。"
     },
     {
      "s": "b) 聚焦窄细分并定制 = focus strategy；c) 分析竞争者的动向 = competitor analysis；d) 保持产品独特性 = differentiation。",
      "why": "三个干扰项都是别的战略概念。"
     }
    ],
    "answer": "a) It enables companies to neutralise the power of buyers and suppliers in the value system.",
    "rep": "模拟卷第 12 题。可以顺带记住纵向一体化的代价：固定投资高、复杂、可能僵化（K5.7）。"
   },
   {
    "src": "官方 · L6 作业（Chipotle 案例，提纲由 Claude 编写）",
    "kps": [
     "K6.6",
     "K6.7",
     "K6.8",
     "K6.9",
     "K6.10"
    ],
    "q": "Chipotle: doing things differently. Drawing from the different frameworks – BCG, McKinsey and Parenting matrix – map McDonald's portfolio. Justify your answer.",
    "steps": [
     {
      "s": "先用 Ansoff 定位：McDonald's 核心是 market penetration；1998 年投资 Chipotle 属于 market development（F2F L6 p5）。",
      "why": "老师课上的推理链从 Ansoff 开始。"
     },
     {
      "s": "BCG：McDonald's 本体是 cash cow；Chipotle 1998 年是 question mark，2005 年移到 question mark 与 star 的交界（F2F L6 p6–p8）。",
      "why": "BCG 说明「值得投资」，用现金牛的钱养问号。"
     },
     {
      "s": "McKinsey：Chipotle 所在的快休闲餐饮吸引力高、业务实力在上升 → 投资增长区。",
      "why": "多指标评估，补充 BCG 的两指标。"
     },
     {
      "s": "母合矩阵：McDonald's 的能力是标准化、规模、低成本；Chipotle 的关键成功因素是新鲜食材、现场制作、更高定位 → 匹配度低，接近 value trap 或 alien（K6.9）。",
      "why": "这是全题的转折：BCG 说值得投，母合矩阵说「谁拥有它最好」。"
     },
     {
      "s": "结论：2006 年分拆是理性的；再写各矩阵的局限（只看少数指标、忽略协同、打分主观）。",
      "why": "结论 + 模型局限，是 C 题的完整收尾。"
     }
    ],
    "answer": "Ansoff: McDonald's core business is market penetration, while investing in Chipotle (1998) was market development. BCG: McDonald's core is a cash cow; Chipotle started as a question mark and by 2005 sat between question mark and star, so it deserved investment funded by the cash cow. McKinsey: fast-casual dining was attractive and Chipotle's business strength was rising, placing it in the invest-and-grow area. The parenting matrix changes the conclusion: McDonald's skills — standardisation, scale, cost control — do not fit Chipotle's critical success factors of fresh ingredients, on-site preparation and a premium position, so Chipotle was closer to a value trap or alien business where parental intervention could destroy value. The 2006 spin-off was therefore rational. Limits: BCG and McKinsey rely on few or subjective indicators and ignore synergies, which is why the parenting view is needed.",
    "rep": "L6 的 Chipotle 案例，老师课上一次走完四个框架。公司层战略题最可能这样考。"
   },
   {
    "src": "自拟 · 依据讲义 L6 p7",
    "kps": [
     "K6.2"
    ],
    "q": "Which of the following routes on Bowman's strategy clock is classified as a FAILURE strategy?",
    "options": [
     "Hybrid",
     "Focused differentiation",
     "Monopoly pricing",
     "Low price",
     "Differentiation"
    ],
    "ok": 2,
    "steps": [
     {
      "s": "对照讲义原文定位答案：L6 p7 Bowman 钟：Failure strategies = 6 High margins (standard product)、7 Monopoly pricing、8 Low utility, standard price。",
      "why": "MG11 选择题大多直接考讲义定义原句。抓住题干的关键词，就能定位到讲义那一页。"
     },
     {
      "s": "排除其他选项：a) L6 p7：路线 3，属于 success strategies；b) L6 p7：路线 5，属于 success strategies；d) L6 p7：路线 2，属于 success strategies；e) L6 p7：路线 4，属于 success strategies",
      "why": "干扰项多是同一讲里相邻概念的定义。用排除法再确认一遍，也顺便复习了这些相邻概念。"
     }
    ],
    "answer": "c) Monopoly pricing",
    "rep": "按讲义原句出的定义题，对应期末 A 部分（13 道选择题，20 分）。"
   },
   {
    "src": "自拟 · 依据讲义 L6 p7",
    "kps": [
     "K6.2"
    ],
    "q": "On Bowman's strategy clock, which of the following is listed as a SUCCESS strategy?",
    "options": [
     "Monopoly pricing",
     "High margins (standard product)",
     "Low utility, standard price",
     "Stuck in the middle",
     "Low price + low utility"
    ],
    "ok": 4,
    "steps": [
     {
      "s": "对照讲义原文定位答案：L6 p7：路线 1 'Low price + Low utility' 被列在 Success strategies 下（低质低价也可以成功，对应价格敏感的细分市场）。",
      "why": "MG11 选择题大多直接考讲义定义原句。抓住题干的关键词，就能定位到讲义那一页。"
     },
     {
      "s": "排除其他选项：a) L6 p7：路线 7，failure strategy；b) L6 p7：路线 6，failure strategy；c) L6 p7：路线 8，failure strategy；d) 这是 Porter 通用战略里的失败情形（L5），根本不是 Bowman 钟上的路线",
      "why": "干扰项多是同一讲里相邻概念的定义。用排除法再确认一遍，也顺便复习了这些相邻概念。"
     }
    ],
    "answer": "e) Low price + low utility",
    "rep": "按讲义原句出的定义题，对应期末 A 部分（13 道选择题，20 分）。"
   }
  ]
 },
 {
  "week": "7",
  "title": "第 7 周 · 营销",
  "items": [
   {
    "src": "官方模拟卷 · 选择题 3（官方答案）",
    "kps": [
     "K7.6",
     "K12.7"
    ],
    "q": "The process of collecting and interpreting information about customers, competitors, and other related marketing issues is known as ________.",
    "options": [
     "social commerce",
     "product development",
     "market development",
     "permission-based marketing",
     "marketing research"
    ],
    "ok": 4,
    "steps": [
     {
      "s": "先翻译：收集并解释关于顾客、竞争者和其他营销问题的信息，这个过程叫什么？",
      "why": "关键词是 collecting and interpreting information。"
     },
     {
      "s": "对照 K7.6 定义：marketing research = systematic design, collection, analysis, and reporting of data relevant to a specific marketing situation。",
      "why": "和题干几乎逐字对应。"
     },
     {
      "s": "排除：product development、market development 是 Ansoff 矩阵的增长方向（K6.3）；social commerce、permission-based marketing 是营销手段。",
      "why": "干扰项都是别的单元的术语。"
     },
     {
      "s": "选 e) marketing research。",
      "why": "官方答案 e。"
     }
    ],
    "answer": "e) marketing research",
    "rep": "模拟卷第 3 题，纯定义题。注意 product / market development 常被拿来当干扰项。"
   },
   {
    "src": "官方模拟卷 · 选择题 5（官方答案）",
    "kps": [
     "K7.7"
    ],
    "q": "________ refers to the categorization of customers according to their relationship with products or response to product characteristics.",
    "options": [
     "Demographic segmentation",
     "Geographic segmentation",
     "Ethnographic segmentation",
     "Psychographic segmentation",
     "Behavioral segmentation"
    ],
    "ok": 4,
    "steps": [
     {
      "s": "先翻译：按顾客与产品的关系、或对产品特征的反应来给顾客分类，叫什么？",
      "why": "关键词是 relationship with products 和 response to product characteristics。"
     },
     {
      "s": "回忆四类细分：demographic（年龄、收入）、geographic（地区）、psychographic（生活方式、价值观）、behavioral（使用频率、追求的利益、忠诚度）。",
      "why": "讲义 L7 p39–p40 只有这四类。"
     },
     {
      "s": "和产品的关系、对产品的反应 → behavioral，选 e。",
      "why": "官方答案 e。"
     },
     {
      "s": "c) ethnographic segmentation 不在四类里，是凑数的干扰项。",
      "why": "看到不在讲义列表里的术语，可以先排除。"
     }
    ],
    "answer": "e) Behavioral segmentation",
    "rep": "模拟卷第 5 题，K7.7 四类细分的辨析。"
   },
   {
    "src": "官方模拟卷 · C 批判题（有官方范文）",
    "kps": [
     "K5.4",
     "K5.5",
     "K7.5",
     "K7.7",
     "K7.9",
     "K7.11"
    ],
    "q": "What does marketing strategy mean? In your answer, define marketing strategy, explain how it aligns with the generic strategy and market choices. If the marketing strategy goes wrong, what might be the implications for the firm's sustaining competitive advantage? Illustrate your answer with examples.",
    "steps": [
     {
      "s": "WHAT：定义营销战略 = STP：选择服务哪些顾客（segmentation、targeting），并在他们心中建立独特位置（positioning）；它连接企业战略方向与市场、顾客、价值主张和营销组合（K7.5）。",
      "why": "先把题目里的三个任务拆出来：定义、与通用战略和市场选择的对齐、出错的后果。"
     },
     {
      "s": "流程：环境和顾客分析 → 目标 → 细分 → 选目标市场 → 定位 → 营销组合 → 执行、衡量、调整。",
      "why": "范文先交代营销计划流程，显示你知道 STP 在哪个位置。"
     },
     {
      "s": "细分与目标：好目标可识别、可衡量、够大、可触达、有利可图，并与企业能力匹配（例：小型高端自行车装备企业瞄准认真的业余车手）（K7.7、K7.8）。",
      "why": "用一个小例子证明你会用标准，而不是只背标准。"
     },
     {
      "s": "定位：相对竞争者，在目标顾客心中被怎样看待；好的定位陈述要有目标顾客、参照系、清楚的利益、可信的理由（例：IKEA「平价设计 + 顾客参与」，由平板包装、门店和采购能力支撑）（K7.9）。",
      "why": "「可信」要靠能力支撑，这一点把营销接回资源。"
     },
     {
      "s": "与通用战略对齐：成本领先（IKEA 标准化设计、平板运输、顾客组装）；差异化（Geox 透气鞋，有研发和专利支撑）；聚焦；做不出清楚选择就 stuck in the middle（K5.4、K5.5）。",
      "why": "这一段回答「aligns with the generic strategy」。"
     },
     {
      "s": "出错的后果：Segway 有有价值的技术，但目标市场不清、价格高、定位模糊，技术价值没有变成顾客价值。后果是需求弱、营销费用浪费、品牌混乱、顾客留不住（K7.11）。",
      "why": "这一段回答「implications for sustaining competitive advantage」。"
     },
     {
      "s": "THEREFORE：营销战略不是独立于企业战略的东西；持续优势要求所选细分、传达的定位、组织里的各项活动三者一致。",
      "why": "用一致性收尾，这正是老师的 connect the dots。"
     }
    ],
    "answer": "WHAT: marketing strategy is the set of STP decisions through which a firm chooses which customers to serve (segmentation and targeting) and builds a distinctive position in their minds (positioning); it links strategic direction to market choices, value proposition and the marketing mix, within a planning cycle of analysis, objectives, STP, mix, implementation and control. A good target is measurable, substantial, accessible, profitable and compatible with the firm's capabilities. A good positioning names the target, the frame of reference, a clear benefit and a credible reason to believe — IKEA's affordable design with customer participation is credible because flat-pack products, store format and purchasing capabilities deliver it. SO WHAT: STP must fit the generic strategy. Cost leadership (IKEA's standardisation and self-assembly) and differentiation (Geox's breathable shoes backed by patents) require different segments and promises; mixing them without clear choices leaves the firm stuck in the middle. When marketing goes wrong, valuable resources fail to become customer value: Segway had strong engineering but an unclear target, high price and vague positioning, leading to weak demand, wasted spending and brand confusion. THEREFORE: sustaining competitive advantage requires consistency between the chosen segment, the positioning communicated and the activities performed across the organisation.",
    "rep": "官方模拟卷的 C 题原题。营销战略 + 通用战略 + Segway 的组合，期末很可能换个问法再考。"
   },
   {
    "src": "自拟 · 依据讲义 L7 p24",
    "kps": [
     "K7.4"
    ],
    "q": "In Kotler and Kelly's concept of customer perceived value (CPV), which of the following belongs on the PERCEIVED COSTS side?",
    "options": [
     "Image benefits",
     "Relational benefits",
     "Service benefits",
     "Psychological costs",
     "Hedonic value"
    ],
    "ok": 3,
    "steps": [
     {
      "s": "对照讲义原文定位答案：L7 p24：Perceived costs = Monetary、Time、Energy、Psychological costs。",
      "why": "MG11 选择题大多直接考讲义定义原句。抓住题干的关键词，就能定位到讲义那一页。"
     },
     {
      "s": "排除其他选项：a) L7 p24：属于 perceived benefits；b) L7 p24：属于 perceived benefits；c) L7 p24：属于 perceived benefits；e) L7 p25：是一类价值（体验价值），不在 CPV 的成本一侧",
      "why": "干扰项多是同一讲里相邻概念的定义。用排除法再确认一遍，也顺便复习了这些相邻概念。"
     }
    ],
    "answer": "d) Psychological costs",
    "rep": "按讲义原句出的定义题，对应期末 A 部分（13 道选择题，20 分）。"
   },
   {
    "src": "自拟 · 依据讲义 L7 p14",
    "kps": [
     "K7.2"
    ],
    "q": "The era of marketing (1930–50) in which sales campaigns persuaded customers of the advantages of a specific product, and which saw the advent of personal selling, print, radio and TV advertising, is the ________.",
    "options": [
     "Production Era",
     "Marketing Era",
     "Relationship Era",
     "New Marketing Era",
     "Sales Era"
    ],
    "ok": 4,
    "steps": [
     {
      "s": "对照讲义原文定位答案：L7 p12 给出 Sales Era 1930–50；p14 原文：'Sales campaigns persuade customers ...'，'This era saw the advent of personal selling, print, radio and TV advertising'。",
      "why": "MG11 选择题大多直接考讲义定义原句。抓住题干的关键词，就能定位到讲义那一页。"
     },
     {
      "s": "排除其他选项：a) L7 p12–p13：up to 1930，大规模生产单一产品，business 掌握权力；b) L7 p12、p15：1950–60，出现营销部门、以顾客为中心；c) L7 p12、p16：after 1960，又称 value-based era，关系营销；d) L7 p17：近 20 年的大数据、社交媒体、互联网、大规模定制",
      "why": "干扰项多是同一讲里相邻概念的定义。用排除法再确认一遍，也顺便复习了这些相邻概念。"
     }
    ],
    "answer": "e) Sales Era",
    "rep": "按讲义原句出的定义题，对应期末 A 部分（13 道选择题，20 分）。"
   }
  ]
 },
 {
  "week": "8",
  "title": "第 8 周 · 创新与定价",
  "items": [
   {
    "src": "官方模拟卷 · 选择题 9（官方答案）",
    "kps": [
     "K8.6"
    ],
    "q": "In the context of the diffusion S-curve, what information does the timing of the plateau convey?",
    "options": [
     "It helps managers predict the likelihood of an eventual slowdown in demand growth.",
     "It gives managers information about the possibility of a sudden increase in growth.",
     "It helps managers estimate the period for which the initial slow growth of a product will last.",
     "It gives managers information about the requirements for investment in product differentiating."
    ],
    "ok": 0,
    "steps": [
     {
      "s": "先翻译：在扩散 S 曲线上，plateau（平台期）出现的时间告诉管理者什么？",
      "why": "考 K8.6 S 曲线的四个决策点：tipping point、plateau、extent of diffusion、tripping point。"
     },
     {
      "s": "plateau 是曲线变平的地方：累计采用接近饱和，新增变少。",
      "why": "可以拖 K8.6 的滑块图看：右端曲线变平。"
     },
     {
      "s": "所以它帮助预测需求增长何时放缓 → 选 a。",
      "why": "官方答案 a。"
     },
     {
      "s": "排除 b)「突然加速」= tipping point；c)「初期慢增长持续多久」也对应 tipping point 之前的阶段。",
      "why": "把每个决策点和曲线上的位置对上，就不会混。"
     }
    ],
    "answer": "a) It helps managers predict the likelihood of an eventual slowdown in demand growth.",
    "rep": "模拟卷第 9 题，K8.6 的 S 曲线。"
   },
   {
    "src": "官方模拟卷 · B 知识题（有官方范文）",
    "kps": [
     "K4.6",
     "K8.2",
     "K8.5"
    ],
    "q": "Explain what the innovator's dilemma is. Define disruption. Illustrate your answer with examples.",
    "steps": [
     {
      "s": "拆题：三件事——解释创新者的窘境；定义颠覆；举例。",
      "why": "三件事各占一段，最后用一句话收尾。"
     },
     {
      "s": "窘境：在位企业的理性行为（服务最赚钱的顾客、投资需求强的产品、保护稳定收益）反而让它不愿投资起初看起来性能差、利润低的新技术。",
      "why": "关键词是「理性」：失败不是因为愚蠢（K8.5）。"
     },
     {
      "s": "颠覆：新进入者或新商业模式先给被忽视或要求低的顾客提供更简单、便宜、易得的方案，逐步改进后挑战主流市场；它改变的是竞争的基础。",
      "why": "范文强调：颠覆不等于任何技术创新。"
     },
     {
      "s": "例子 Kodak：胶卷、冲印、打印很赚钱，资源和流程都围绕它；Kodak 发明了早期数码相机，但大力发展数码会蚕食（cannibalise）胶卷业务。",
      "why": "要点是「有技术，却没能把它变成可行的商业模式」。"
     },
     {
      "s": "用动态能力分析：sensing（看到了技术，但没充分理解战略后果）、seizing（没开发出数码产品和新收入模式）、reconfiguring（资源、激励、结构仍绑在胶卷和化学上）。",
      "why": "把 K4.6 接进来，这是范文的加分段。"
     },
     {
      "s": "收尾：窘境是「利用现有优势」和「培养适应所需能力」之间的张力。",
      "why": "一句话总结，回到题目。"
     }
    ],
    "answer": "The innovator's dilemma is the difficulty established firms face when a new technology threatens their existing source of profit: by rationally serving their most profitable customers and protecting reliable returns, they under-invest in an emerging innovation whose early performance, profit or demand looks limited. Disruption is a process in which a new entrant or business model first offers a simpler, cheaper or more accessible solution to overlooked or less demanding customers, then improves and challenges incumbents in the mainstream market; it changes the basis of competition, not just the technology. Kodak illustrates this: its resources and routines were built around film, processing and printing. It even developed an early digital camera, but going digital aggressively risked cannibalising its profitable core. In dynamic-capability terms, Kodak sensed the technology but misread its strategic consequences, failed to seize the opportunity with digital products and revenue models, and could not reconfigure resources, incentives and structure still tied to film. The dilemma is the tension between exploiting an existing advantage and building the capabilities needed to adapt.",
    "rep": "官方模拟卷的 B 题原题。Kodak 是本课最常用的例子，K4.6、K8.5 都要能用它。"
   },
   {
    "src": "官方模拟卷 · C 批判题（有官方范文）",
    "kps": [
     "K4.6",
     "K5.3",
     "K8.1",
     "K8.3",
     "K8.5"
    ],
    "q": "Why do companies innovate and why is there so much focus on innovation? Why does management urge their teams to innovate? Illustrate your answer with examples of your choice.",
    "steps": [
     {
      "s": "WHAT：界定创新——不只是技术发明，也包括产品、流程、顾客体验、收入方式（商业模式）的新做法（K8.2、K8.3）。",
      "why": "批判题先界定范围，避免把创新只写成「研发新技术」。"
     },
     {
      "s": "SO WHAT 1：创新和竞争优势相连——流程创新降成本、支持成本领先；产品创新带来顾客愿意付溢价的价值，支持差异化（K5.3、K5.4）。",
      "why": "把创新接到通用战略上，这是 connect the dots。"
     },
     {
      "s": "SO WHAT 2：优势不持久——对手模仿，技术、法规、偏好、行业结构变化让现有资源贬值，所以要不断更新优势来源。",
      "why": "这一段回答「为什么这么重视创新」。"
     },
     {
      "s": "SO WHAT 3：三地平线——H1 改进核心、保护现有收入；H2 投资正在成长的新业务；H3 探索不确定的未来选项。管理层要在 exploitation 和 exploration 之间平衡（K8.1）。",
      "why": "这一段回答「为什么管理层要推动团队创新」。"
     },
     {
      "s": "例子：Netflix 从 DVD 到流媒体需要新技术、新能力、新商业模式；Kodak 有早期数码技术，却因为会威胁胶卷收入而没能转型（K8.5）。",
      "why": "一正一反两个例子，比只举一个更有说服力。"
     },
     {
      "s": "组织条件：鼓励质疑和实验，同时发展动态能力（sensing、seizing、reconfiguring），并由管理层给方向、配资源（K4.6）。",
      "why": "说明「光有创意不够」，体现批判性。"
     },
     {
      "s": "THEREFORE：创新不是目的本身；成功的创新要解决有意义的顾客问题、契合可行的商业模式、有资源和能力支撑。今天成功的模式可能成为明天的束缚。",
      "why": "最后给出有条件的判断，而不是一味赞美创新。"
     }
    ],
    "answer": "WHAT: innovation is not only technological invention but any new way of creating value — products, processes, customer experiences or business models. SO WHAT: it is linked to competitive advantage: process innovation lowers relative cost (cost leadership), product innovation creates benefits customers pay a premium for (differentiation). Advantage is rarely permanent: rivals imitate, and changes in technology, regulation or customer preferences erode existing resources, so firms must renew their sources of advantage. Management pushes innovation across the Three Horizons: H1 protects and improves the core, H2 builds emerging growth businesses, H3 explores uncertain future options; focusing only on H1 makes a firm efficient in a business that may become obsolete, focusing only on H3 wastes resources. Netflix's move from DVD to streaming shows innovation renewing the business model; Kodak, despite inventing an early digital camera, failed because digital threatened film revenues. Innovation also needs organisational conditions: experimentation, knowledge sharing and dynamic capabilities (sensing, seizing, reconfiguring), plus strategic direction and resources. THEREFORE: in my opinion innovation should not be an end in itself; it creates value only when it solves a meaningful customer problem, fits a viable business model and is supported by the right capabilities.",
    "rep": "官方模拟卷的 C 题原题（50 分）。三地平线 + 动态能力 + Kodak 的组合，是创新单元最完整的一条链。"
   },
   {
    "src": "自拟 · 依据讲义 L8 p32",
    "kps": [
     "K8.9"
    ],
    "q": "A start-up has fixed costs of €120,000. It sells its product at €40 per unit, and the variable cost is €25 per unit. What is its break-even point?",
    "options": [
     "1,846 units",
     "3,000 units",
     "4,800 units",
     "6,000 units",
     "8,000 units"
    ],
    "ok": 4,
    "steps": [
     {
      "s": "对照讲义原文定位答案：L8 p32 公式：Break-even point = Fixed costs ÷ (Selling price − Variable costs per unit) = 120,000 ÷ (40 − 25) = 120,000 ÷ 15 = 8,000 件（已用 Python 计算）。",
      "why": "MG11 选择题大多直接考讲义定义原句。抓住题干的关键词，就能定位到讲义那一页。"
     },
     {
      "s": "排除其他选项：a) 120,000 ÷ (40 + 25)：把变动成本加到了售价上；b) 120,000 ÷ 40：只除以售价，漏掉了变动成本；c) 120,000 ÷ 25：错把单位变动成本当分母；d) 120,000 ÷ 20：单位贡献算错（40 − 25 = 15，不是 20）",
      "why": "干扰项多是同一讲里相邻概念的定义。用排除法再确认一遍，也顺便复习了这些相邻概念。"
     }
    ],
    "answer": "e) 8,000 units",
    "rep": "按讲义原句出的定义题，对应期末 A 部分（13 道选择题，20 分）。"
   },
   {
    "src": "自拟 · 依据讲义 L8 p35",
    "kps": [
     "K8.10"
    ],
    "q": "Compared with penetration pricing, skim pricing ________.",
    "options": [
     "generates more short-term profits but attracts competition",
     "discourages competition but yields less short-term profits",
     "follows the supplier's cost function",
     "introduces a new product at a low price in hopes of building sales volume quickly",
     "allows customers to pay the amount they think the product is worth"
    ],
    "ok": 0,
    "steps": [
     {
      "s": "对照讲义原文定位答案：L8 p35 对比表：Skimming 跟随顾客支付意愿，Strength = more short-term profits，Weakness = attracts competition。",
      "why": "MG11 选择题大多直接考讲义定义原句。抓住题干的关键词，就能定位到讲义那一页。"
     },
     {
      "s": "排除其他选项：b) L8 p35：这是 penetration pricing 的优劣势；c) L8 p35：这是 penetration pricing 的依据；skim 跟随 customers' willingness to pay；d) L8 p35：这是 penetration pricing 的定义；e) L8 p37：这是 participative pricing",
      "why": "干扰项多是同一讲里相邻概念的定义。用排除法再确认一遍，也顺便复习了这些相邻概念。"
     }
    ],
    "answer": "a) generates more short-term profits but attracts competition",
    "rep": "按讲义原句出的定义题，对应期末 A 部分（13 道选择题，20 分）。"
   }
  ]
 },
 {
  "week": "9",
  "title": "第 9 周 · 组织设计、管理与变革",
  "items": [
   {
    "src": "官方模拟卷 · 选择题 1（官方答案）",
    "kps": [
     "K9.8"
    ],
    "q": "Unlike conventional organizations, unstructured organizations tend to ________.",
    "options": [
     "provide employees opportunity to form close bonds with co-workers",
     "have less control over independent contractors than they do permanent employees",
     "have lower flexibility in adjusting their expense levels to match revenue levels",
     "have clear lines of accountability up and down the chain of command",
     "invest in employees over months or years, giving them time and opportunities to develop deep knowledge and skills"
    ],
    "ok": 1,
    "steps": [
     {
      "s": "先翻译：和传统组织相比，unstructured organization（无结构组织）往往……",
      "why": "先确认考的是哪个概念：K9.8 的无结构组织，按需从开放市场召集人才。"
     },
     {
      "s": "a)「员工有机会和同事建立亲密关系」、d)「指挥链上下问责清楚」、e)「多年投资员工、让他们积累深度知识」→ 都是传统组织的特点。",
      "why": "无结构组织的挑战正好相反：diminished loyalty（忠诚下降）、协调和问责难、知识难积累（L9 p49）。"
     },
     {
      "s": "c)「按收入调整开支的灵活性更低」→ 说反了。无结构组织 lower fixed costs、flexible capacity，灵活性更高。",
      "why": "讲义把灵活成本列为它对公司的好处。"
     },
     {
      "s": "b)「对独立承包人的控制少于对正式员工」→ 正确，对应挑战 complexity and control。",
      "why": "官方答案 b。"
     }
    ],
    "answer": "b) have less control over independent contractors than they do permanent employees",
    "rep": "模拟卷第 1 题，考 K9.8 无结构组织的利弊。期末 A 部分很可能用同一种「和传统组织相比」的问法。"
   },
   {
    "src": "官方模拟卷 · 选择题 2（官方答案）",
    "kps": [
     "K9.1",
     "K9.3"
    ],
    "q": "Which of the following functions is typically performed by top managers of an organization?",
    "options": [
     "Establishing the structure for the organization",
     "Supervising lower-level managers",
     "Translating strategic goals into actions",
     "Putting the systems and resources in place",
     "Translating strategic objectives into the actions"
    ],
    "ok": 0,
    "steps": [
     {
      "s": "先翻译：下列哪项职能通常由 top managers（高层管理者）承担？",
      "why": "考管理金字塔三层的分工（K9.3）。"
     },
     {
      "s": "b)「监督较低层的管理者」→ 中层管理者 coordinate first-line managers。",
      "why": "中层夹在高层和一线之间。"
     },
     {
      "s": "c)、e)「把战略目标或战略目标转化为行动」→ 中层：develop plans to implement top managers' goals。",
      "why": "两个选项几乎同义，正好说明它们都不是答案：考题常用近义干扰项。"
     },
     {
      "s": "d)「把系统和资源落实到位」→ 执行层面的工作，不是高层的核心职责。",
      "why": "高层管理者设定战略目标、承担最大的权力和责任。"
     },
     {
      "s": "a)「为组织确立结构」→ 高层的决策，选 a。",
      "why": "官方答案 a。组织结构属于全局性决定（K9.6）。"
     }
    ],
    "answer": "a) Establishing the structure for the organization",
    "rep": "模拟卷第 2 题。管理三层的分工是 K9.1、K9.3 的高频考点。"
   },
   {
    "src": "官方 · L9 作业（Netflix / Qwikster，提纲由 Claude 编写）",
    "kps": [
     "K8.5",
     "K9.6",
     "K9.7",
     "K9.10",
     "K9.12"
    ],
    "q": "Netflix / Qwikster case: 1. What managerial problem was Reed Hastings trying to solve, and what risk did he prioritize? 2. Identify the structural move Netflix announced. Why might leadership believe two separate units were needed? 3. From the customer's point of view, list three frictions the split created and relate them to organization design choices. 4. As COO, propose an alternative organization design to run DVD and streaming without breaking the customer experience — justify the trade-offs. 5. Connect the dots: Is Reed Hastings facing the innovator's dilemma? Why or why not?",
    "steps": [
     {
      "s": "1. 管理问题：DVD 业务会拖慢流媒体转型；他优先考虑的风险是「转得太慢」，而不是「得罪顾客」。",
      "why": "先说清管理者想解决什么，后面的结构选择才有逻辑。"
     },
     {
      "s": "2. 结构动作：把 DVD 拆成独立品牌 Qwikster（divisional 结构）。理由：两种业务的资源、能力、竞争对手、商业模式都不同，分开可以专注、各自问责。",
      "why": "用 K9.7 的事业部制解释内部好处。"
     },
     {
      "s": "3. 顾客的三个摩擦：两个网站、两套账单、推荐和评分不互通。它们都来自「内部组织边界暴露在顾客面前」这个设计选择。",
      "why": "把每个摩擦连回组织设计，这是题目明确要求的。"
     },
     {
      "s": "4. COO 方案：separate operational divisions × shared functions / platform——内部两个事业部各自预算和团队，外部一个品牌、一个账户、一个网站和支付系统。取舍：协调成本更高，但顾客体验不被破坏。",
      "why": "替代方案必须说出代价，不能只说好处。"
     },
     {
      "s": "5. 创新者窘境：部分符合（流媒体会蚕食 DVD 利润）；但 Netflix 主动自我颠覆，和经典窘境「在位者不愿颠覆自己」不同。问题出在变革过程，不在方向。",
      "why": "「是或不是」都要给理由，最好的回答是「部分是」并说清哪部分。"
     }
    ],
    "answer": "1. Hastings wanted to stop the declining DVD business from slowing the shift to streaming; he prioritised the risk of moving too slowly over the risk of upsetting customers. 2. Netflix announced a divisional split, moving DVD into a separate brand, Qwikster, because the two businesses needed different resources, capabilities and business models, and separation promised focus and accountability. 3. Customers faced two websites, two bills and ratings and recommendations that no longer connected — internal boundaries became visible in the market. 4. A better design keeps separate operational divisions with their own budgets and teams but shares one brand, account, website and payment platform; coordination costs rise, but the customer experience stays intact. 5. Partly: streaming cannibalised DVD profits, as in the innovator's dilemma, but unlike classic incumbents Netflix actively disrupted itself; its failure was in managing the change, not in its strategic direction.",
    "rep": "L9 的 Netflix 案例，老师亲自示范的连点案例（K9.12），能同时考结构、变革和创新。"
   },
   {
    "src": "自拟 · 依据讲义 L9 p60",
    "kps": [
     "K9.9"
    ],
    "q": "In the context of culture as a liability, strong cultures put considerable pressure on employees to conform, which may lead to institutionalized bias. This describes culture as a barrier to ________.",
    "options": [
     "change",
     "acquisitions and mergers",
     "selection",
     "diversity",
     "socialization"
    ],
    "ok": 3,
    "steps": [
     {
      "s": "对照讲义原文定位答案：L9 p60 原文：Barrier to diversity = 'Strong cultures put considerable pressure on employees to conform, which may lead to institutionalized bias'。",
      "why": "MG11 选择题大多直接考讲义定义原句。抓住题干的关键词，就能定位到讲义那一页。"
     },
     {
      "s": "排除其他选项：a) L9 p60：barrier to change 指文化价值观与快速变革所需的价值观不一致；b) L9 p60：指不兼容的文化可能毁掉本来成功的并购；c) L9 p56：selection 是维持文化的手段之一，不是文化的负担；e) L9 p56：socialization 也是维持文化的手段",
      "why": "干扰项多是同一讲里相邻概念的定义。用排除法再确认一遍，也顺便复习了这些相邻概念。"
     }
    ],
    "answer": "d) diversity",
    "rep": "按讲义原句出的定义题，对应期末 A 部分（13 道选择题，20 分）。"
   },
   {
    "src": "自拟 · 依据讲义 L9 p68",
    "kps": [
     "K9.11"
    ],
    "q": "In the Harley-Davidson case of managing change, the turning point came when senior managers ________.",
    "options": [
     "decided merely to imitate the Japanese",
     "increased production from 16,000 to 70,000 units within a few years",
     "benchmarked Honda by visiting its Ohio plant",
     "introduced a computer-controlled inventory system focused on quantity",
     "added new features to attract more customers"
    ],
    "ok": 2,
    "steps": [
     {
      "s": "对照讲义原文定位答案：L9 p68 原文：'A turning point => Benchmarking Honda; senior managers visited Honda's Ohio plant'（Honda 工厂更简单，用 JIT 控制库存）。",
      "why": "MG11 选择题大多直接考讲义定义原句。抓住题干的关键词，就能定位到讲义那一页。"
     },
     {
      "s": "排除其他选项：a) L9 p68：这是转折前的错误应对；b) L9 p68：这导致了质量与可靠性问题，是问题的原因；d) L9 p68：这是 Harley 原有的系统，与 Honda 的 JIT 形成对比；e) L9 p68：属于转折前的做法，伴随质量问题",
      "why": "干扰项多是同一讲里相邻概念的定义。用排除法再确认一遍，也顺便复习了这些相邻概念。"
     }
    ],
    "answer": "c) benchmarked Honda by visiting its Ohio plant",
    "rep": "按讲义原句出的定义题，对应期末 A 部分（13 道选择题，20 分）。"
   }
  ]
 },
 {
  "week": "10",
  "title": "第 10 周 · 人力资本管理",
  "items": [
   {
    "src": "官方模拟卷 · 选择题 6（官方答案）",
    "kps": [
     "K10.5",
     "K10.7"
    ],
    "q": "________ refers to the idea that carefully designed performance targets can motivate employees to higher performance",
    "options": [
     "Goal-setting theory",
     "Theory Y",
     "Herzberg's two-factor theory",
     "David McClelland's three needs theory",
     "Expectancy theory"
    ],
    "ok": 0,
    "steps": [
     {
      "s": "先翻译：精心设计的绩效目标能激励员工取得更高绩效，这是哪个理论？",
      "why": "关键词是 performance targets。"
     },
     {
      "s": "goal-setting theory：设定具体、有挑战、员工参与的目标来激励（K10.7）→ 选 a。",
      "why": "官方答案 a。"
     },
     {
      "s": "排除 e) expectancy theory：讲的是 E × I × V 三个环节，不是目标本身（K10.6）。",
      "why": "这是最容易混的一个。"
     },
     {
      "s": "排除 c) Herzberg（保健因素与激励因素）、d) McClelland（成就、权力、归属需要）、b) Theory Y（对人性的假设）。",
      "why": "这些都是讲义 L10 p44–p45 的经典激励理论，但都不讲「目标」。"
     }
    ],
    "answer": "a) Goal-setting theory",
    "rep": "模拟卷第 6 题。激励理论的名称和一句话要点要能一一对应。"
   },
   {
    "src": "官方 · L10 作业（提纲由 Claude 编写）",
    "kps": [
     "K10.6",
     "K10.9"
    ],
    "q": "Knowing expectancy theory, think of what's in it for you to get motivated. If your manager was to motivate you, what should she/he leverage? (Connect the dots: continue with the Netflix case.)",
    "steps": [
     {
      "s": "写出期望理论：Motivation = Expectancy × Instrumentality × Valence（L10 p46），三个问题：努力能做好吗？做好能得到回报吗？回报是我想要的吗？",
      "why": "先摆出理论，再套到自己身上。"
     },
     {
      "s": "分析自己：哪一环最弱？例如觉得目标太难（期望低），或回报和表现不挂钩（工具性低），或奖励不是自己在乎的（效价低）。",
      "why": "这是个人反思题，要写具体，不要泛泛而谈。"
     },
     {
      "s": "经理该用的杠杆：对应最弱的一环——提供培训和资源（提高期望）、兑现承诺、透明的评估（提高工具性）、让员工选择奖励形式（提高效价）。",
      "why": "每个杠杆都对应一个环节，因果清楚。"
     },
     {
      "s": "连回 Netflix：分拆时员工面临不确定，尤其是 DVD 团队；HR 要说明理由（期望）、设计留任激励（工具性）、给发展机会（效价）（K10.9）。",
      "why": "题目要求 connect the dots，最后必须接回案例。"
     }
    ],
    "answer": "Expectancy theory says motivation = expectancy × instrumentality × valence: I must believe effort leads to performance, performance leads to rewards, and the rewards matter to me; if any link is zero, motivation is zero. For me, valence is strongest when rewards include learning and responsibility, while instrumentality is weakest when evaluation is unclear. A manager should therefore give me challenging but achievable goals with the training to reach them (expectancy), transparent criteria that link results to recognition (instrumentality), and rewards I value such as new projects rather than generic bonuses (valence). In the Netflix split, DVD employees faced a shrinking business: HR needed to explain the rationale, offer retention incentives tied to clear milestones, and show career paths after the transition.",
    "rep": "L10 作业，期望理论的应用题。模拟卷 MCQ6 也考激励理论，概念要能写也要能选。"
   },
   {
    "src": "自拟 · 依据讲义 L10 p14",
    "kps": [
     "K10.2"
    ],
    "q": "A statement describing the kind of person who would be best for a given job, including the skills, education, and previous experience that the job requires, is a ________.",
    "options": [
     "job description",
     "job specification",
     "job analysis",
     "performance appraisal",
     "succession plan"
    ],
    "ok": 1,
    "steps": [
     {
      "s": "对照讲义原文定位答案：L10 p14 原文：Job specification = 'A statement describing the kind of person who would be best for a given job—including the skills, education, and previous experience that the job requires'。",
      "why": "MG11 选择题大多直接考讲义定义原句。抓住题干的关键词，就能定位到讲义那一页。"
     },
     {
      "s": "排除其他选项：a) L10 p14：描述岗位的任务和工作条件（tasks + conditions），说的是「岗位」而不是「人」；c) L10 p11、p16：规划流程中的一步，不是题干所说的这份陈述；d) L10 p27：定期评估员工工作；e) L10 p16：识别接替人选",
      "why": "干扰项多是同一讲里相邻概念的定义。用排除法再确认一遍，也顺便复习了这些相邻概念。"
     }
    ],
    "answer": "b) job specification",
    "rep": "按讲义原句出的定义题，对应期末 A 部分（13 道选择题，20 分）。"
   },
   {
    "src": "自拟 · 依据讲义 L10 p52",
    "kps": [
     "K10.8"
    ],
    "q": "In the portfolio model of human capital, knowledge about routines and procedures, corporate culture and informal structures, and systems and processes that are unique to a company is called ________.",
    "options": [
     "general human capital",
     "strategic human capital",
     "industry human capital",
     "relationship human capital",
     "company-specific human capital"
    ],
    "ok": 4,
    "steps": [
     {
      "s": "对照讲义原文定位答案：L10 p52（Groysberg, McLean & Nohria, 2006）原文：Company specific Human Capital = 'knowledge about routines and procedures, corporate culture and informal structures, and systems and processes that are unique to a company'。",
      "why": "MG11 选择题大多直接考讲义定义原句。抓住题干的关键词，就能定位到讲义那一页。"
     },
     {
      "s": "排除其他选项：a) L10 p52：领导力、决策能力与职能专长；b) L10 p52：削减成本、推动增长等特定战略技能；c) L10 p52：某行业特有的技术、监管、客户或供应商知识；d) L10 p52：与团队成员或同事已建立的关系",
      "why": "干扰项多是同一讲里相邻概念的定义。用排除法再确认一遍，也顺便复习了这些相邻概念。"
     }
    ],
    "answer": "e) company-specific human capital",
    "rep": "按讲义原句出的定义题，对应期末 A 部分（13 道选择题，20 分）。"
   },
   {
    "src": "自拟 · 依据讲义 L10 p21",
    "kps": [
     "K10.3"
    ],
    "q": "According to the lecture, which of the following is a DISADVANTAGE of internal recruitment?",
    "options": [
     "Upgrade skills",
     "Business stagnation",
     "New ideas increase opportunity for innovation",
     "Low cost of recruitment",
     "Easier assessment of applicants"
    ],
    "ok": 1,
    "steps": [
     {
      "s": "对照讲义原文定位答案：L10 p21 Disadvantages of internal recruitment：Business stagnation；被提拔者未必有能力胜任高层；员工间竞争导致合作变差。",
      "why": "MG11 选择题大多直接考讲义定义原句。抓住题干的关键词，就能定位到讲义那一页。"
     },
     {
      "s": "排除其他选项：a) L10 p21：external recruitment 的优点；c) L10 p21：external recruitment 的优点；d) L10 p21：internal recruitment 的优点（广告、差旅、培训、社会化成本低）；e) L10 p21：internal recruitment 的优点（技能和表现已被观察过）",
      "why": "干扰项多是同一讲里相邻概念的定义。用排除法再确认一遍，也顺便复习了这些相邻概念。"
     }
    ],
    "answer": "b) Business stagnation",
    "rep": "按讲义原句出的定义题，对应期末 A 部分（13 道选择题，20 分）。"
   }
  ]
 },
 {
  "week": "11",
  "title": "第 11 周 · 全球市场扩张",
  "items": [
   {
    "src": "官方模拟卷 · 选择题 7（官方答案）",
    "kps": [
     "K11.3"
    ],
    "q": "Which of the following is an example of how home demand conditions become a source of competitive advantage for businesses?",
    "options": [
     "The multilingual ability of the employees at Swiss banks have traditionally provided a significant competitive advantage to their banking industry.",
     "A high demand for a consumer goods manufacturer in the current market has encouraged the company to expand its geographical scope.",
     "A fashion house in Paris has been at the top of world fashion trends mostly because of the local customers' sense of style and preference for high fashion",
     "A bakery, its raw material suppliers and companies manufacturing required machineries are located in the same area, making it mutually beneficial for all of them."
    ],
    "ok": 2,
    "steps": [
     {
      "s": "先翻译：下列哪个例子说明了「本国需求条件（home demand conditions）」成为竞争优势的来源？",
      "why": "考 Porter's Diamond 的四个要素之一（K11.3）。"
     },
     {
      "s": "a) 瑞士银行员工会多种语言 → 人才是 factor conditions（要素条件）。",
      "why": "人力、资源、技能属于要素。"
     },
     {
      "s": "d) 面包店、原料供应商、设备厂聚在一起 → related and supporting industries。",
      "why": "产业集群是相关支持产业。"
     },
     {
      "s": "b) 当前市场需求高，促使公司扩张 → 讲的是需求量，不是本国顾客的挑剔程度。",
      "why": "Diamond 里的需求条件强调本国顾客要求高、推动企业升级。"
     },
     {
      "s": "c) 巴黎时装屋因本地顾客的品味和对高级时装的偏好而领先世界 → home demand conditions，选 c。",
      "why": "官方答案 c。"
     }
    ],
    "answer": "c) A fashion house in Paris has been at the top of world fashion trends mostly because of the local customers' sense of style and preference for high fashion",
    "rep": "模拟卷第 7 题，实际出自 L11。Diamond 四要素各对应一个例子，考试会这样一一对照。"
   },
   {
    "src": "官方 · L11 作业（往年期末批判题，提纲由 Claude 编写）",
    "kps": [
     "K11.2",
     "K11.4",
     "K11.5",
     "K11.7",
     "K11.9"
    ],
    "q": "(A critical question from a final exam, ≤700 words) What are the challenges associated with doing business in an increasingly globalised world? Please discuss and illustrate your answer. Link the challenges with the context a business is in or with the choices a business can make.",
    "steps": [
     {
      "s": "WHAT：区分 globalization（宏观环境）和 internationalization（企业行动），说明从企业角度讨论（K11.1）。",
      "why": "C 题第一步界定范围。"
     },
     {
      "s": "挑战一：距离。CAGE 四种距离和 liability of foreignness；文化和行政距离越大，越需要调整产品和沟通（K11.5）。",
      "why": "每个挑战都要连到具体情境（题目明确要求）。"
     },
     {
      "s": "挑战二：global–local dilemma。标准化降成本但会错过本地需求，本地化满足需求但损失规模；企业要选择 export / multi-domestic / global / transnational（K11.4）。",
      "why": "连到企业可以做的选择。"
     },
     {
      "s": "挑战三：竞争。本地防守者的反应和实力（Global gamesmanship，K11.6），全球竞争者进入本地市场。",
      "why": "说明在什么情境下这个挑战更严重。"
     },
     {
      "s": "挑战四：进入和管理。进入模式在控制和风险之间取舍（export → license → JV → WOS），子公司角色管理（K11.7、K11.8）。",
      "why": "进入模式本身就是应对挑战的选择。"
     },
     {
      "s": "反方 / 补充：全球化也带来机会（扩大市场、global sourcing）；近年的贸易摩擦让挑战的性质在变。",
      "why": "批判性：挑战不是全部，环境也在变。"
     },
     {
      "s": "THEREFORE：挑战的核心是「全球效率」与「本地响应」的取舍；企业应按行业的全球化驱动力（Yip，K11.2）选择战略。局限：框架多来自西方大企业经验，对 born-global 企业适用性有限。",
      "why": "有条件的结论 + 模型局限。"
     }
    ],
    "answer": "WHAT: globalisation is the macro trend of integrated markets; internationalisation is what a firm does abroad. Challenge 1 — distance: cultural, administrative, geographic and economic distance (CAGE) and the liability of foreignness raise costs and require adaptation; for example, a French retailer entering Japan faces far greater distance than entering Belgium. Challenge 2 — the global–local dilemma: standardisation brings scale economies but ignores local needs, while multi-domestic adaptation raises costs; firms must choose between export, multi-domestic, global and transnational strategies according to their industry. Challenge 3 — competition: defenders that value their market and have clout will react strongly, while global rivals enter home markets. Challenge 4 — entry and management: modes from export to wholly owned subsidiaries trade control against risk, and subsidiaries must be given appropriate roles. Globalisation also creates opportunities (larger markets, global sourcing), and rising trade tensions are changing the challenges. THEREFORE: the central challenge is balancing global efficiency with local responsiveness, guided by the industry's globalisation drivers; these frameworks reflect large Western firms and fit born-global firms less well.",
    "rep": "L11 作业就是往年期末 C 题原题，老师说期末批判题和它类似。"
   },
   {
    "src": "自拟 · 依据讲义 L11 p6",
    "kps": [
     "K11.1"
    ],
    "q": "The practice of conducting business according to both local and global considerations is known as ________.",
    "options": [
     "globalization",
     "internationalization",
     "glocalization",
     "global strategy",
     "a multinational enterprise"
    ],
    "ok": 2,
    "steps": [
     {
      "s": "对照讲义原文定位答案：L11 p6 原文：Glocalization = 'the practice of conducting business according to both local and global considerations'。",
      "why": "MG11 选择题大多直接考讲义定义原句。抓住题干的关键词，就能定位到讲义那一页。"
     },
     {
      "s": "排除其他选项：a) L11 p6：以自由贸易、资本自由流动和利用更便宜的海外劳动力为特征的、日益一体化的全球经济；b) L11 p6：任何涉及本国以外商业伙伴的活动和过程；d) L11 p7：在全球多国分散的活动之间进行高度协调；e) L11 p6：在本国以外至少一个国家拥有设施等资产的公司，是组织形态，不是一种实践",
      "why": "干扰项多是同一讲里相邻概念的定义。用排除法再确认一遍，也顺便复习了这些相邻概念。"
     }
    ],
    "answer": "c) glocalization",
    "rep": "按讲义原句出的定义题，对应期末 A 部分（13 道选择题，20 分）。"
   },
   {
    "src": "自拟 · 依据讲义 L11 p36",
    "kps": [
     "K11.8"
    ],
    "q": "In Bartlett and Ghoshal's model of subsidiary roles, a subsidiary located in a local environment of HIGH strategic importance but with a LOW level of local resources and capabilities is a ________.",
    "options": [
     "strategic leader",
     "black hole",
     "implementer",
     "contributor",
     "born-global firm"
    ],
    "ok": 1,
    "steps": [
     {
      "s": "对照讲义原文定位答案：L11 p36 的 2×2 矩阵：纵轴是本地环境的战略重要性，横轴是本地资源与能力。高重要性 + 低资源 = Black hole。",
      "why": "MG11 选择题大多直接考讲义定义原句。抓住题干的关键词，就能定位到讲义那一页。"
     },
     {
      "s": "排除其他选项：a) L11 p36：高重要性 + 高资源；c) L11 p36：低重要性 + 低资源；d) L11 p36：低重要性 + 高资源；e) L11 p35：快速国际化的新小企业，是企业类型，不是子公司角色",
      "why": "干扰项多是同一讲里相邻概念的定义。用排除法再确认一遍，也顺便复习了这些相邻概念。"
     }
    ],
    "answer": "b) black hole",
    "rep": "按讲义原句出的定义题，对应期末 A 部分（13 道选择题，20 分）。"
   },
   {
    "src": "自拟 · 依据讲义 L11 p6",
    "kps": [
     "K11.1"
    ],
    "q": "When a firm undertakes foreign direct investment by investing from scratch in a new facility abroad, this is called a ________ investment.",
    "options": [
     "brownfield",
     "greenfield",
     "joint venture",
     "export",
     "alliance"
    ],
    "ok": 1,
    "steps": [
     {
      "s": "对照讲义原文定位答案：L11 p6：FDI 下分两种：'Acquiring or merging with a local firm = brownfield'；'Investing from scratch = greenfield'。",
      "why": "MG11 选择题大多直接考讲义定义原句。抓住题干的关键词，就能定位到讲义那一页。"
     },
     {
      "s": "排除其他选项：a) L11 p6：收购或合并当地企业；c) L11 p6：与伙伴合资，被列为与 FDI 并列的另一种国际化活动；d) L11 p6：出口，不涉及在海外投资设施；e) L11 p6：结盟，被列为与 FDI 并列的另一种国际化活动",
      "why": "干扰项多是同一讲里相邻概念的定义。用排除法再确认一遍，也顺便复习了这些相邻概念。"
     }
    ],
    "answer": "b) greenfield",
    "rep": "按讲义原句出的定义题，对应期末 A 部分（13 道选择题，20 分）。"
   }
  ]
 },
 {
  "week": "12",
  "title": "第 12 周 · 研讨课：从想法到商业计划 + 期末连点练习",
  "items": [
   {
    "src": "官方 · 期末指南 3-Link Challenge A（有官方示范句）",
    "kps": [
     "K4.4",
     "K5.3",
     "K7.8"
    ],
    "q": "3-Link Challenge A: build one causal argument using three concepts: VRIO → Targeting → Competitive advantage.",
    "steps": [
     {
      "s": "第一环 VRIO：企业拥有有价值、难以模仿的能力，可以支撑与众不同的顾客价值（K4.4）。",
      "why": "三环链每一环一句话，用「因为……所以……」连接。"
     },
     {
      "s": "第二环 Targeting：但只有选中真正看重这种差异的顾客群，能力才会变成被认可的价值（K7.8）。",
      "why": "这是官方示范句的转折点：能力本身不等于优势。"
     },
     {
      "s": "第三环 竞争优势：顾客认可并愿意付钱的定位，才是竞争优势（K5.3）。",
      "why": "落到结果。"
     },
     {
      "s": "规则：如果某一环的联系是间接的，要明说；不要硬把框架塞进论证。",
      "why": "这是老师在指南里写的规则（tips p12）。"
     }
    ],
    "answer": "Official example: 'Valuable and difficult-to-imitate capabilities can support distinctive customer value. But they create advantage only if the firm targets customers who value that difference and builds a positioning they recognise and are willing to pay for.' Rule: if a link is indirect, say so — never force a framework into the argument.",
    "rep": "期末指南的官方示范，答案就是老师自己写的句子，可以直接背。"
   },
   {
    "src": "官方 · 期末指南「用 6 个问题解释一家公司」（提纲由 Claude 编写）",
    "kps": [
     "K3.2",
     "K3.6",
     "K4.4",
     "K5.4",
     "K7.7",
     "K7.9",
     "K10.10"
    ],
    "q": "Explain a company or your business project through MG11 course: 1 What was happening around the firm? (PESTEL • Five Forces) 2 What did the firm have? (Resources • Capabilities • VRIO) 3 What did it decide to do? (Generic • Corporate • International strategy) 4 Who did it choose to serve? (Segmentation • Targeting) 5 What value did it promise and how? (Positioning • 4Ps) 6 What happened — and why? (Fit • Alignment • Competitive advantage)",
    "steps": [
     {
      "s": "1. 环境：用 PESTEL 和五力只挑对后面有用的发现。以 IKEA 为例：城市化和小户型增加（S），家具零售竞争分散。",
      "why": "每一步只写对下一步有用的，不要把框架填满。"
     },
     {
      "s": "2. 资源能力：全球采购网络、设计能力、纵向一体化的整套低成本体系，用 VRIO 说明难以模仿（K4.4）。",
      "why": "资源能力决定了第 3 步能选什么战略。"
     },
     {
      "s": "3. 选择：hybrid 通用战略；接近全球战略加部分本地化（K5.5、K11.4）。",
      "why": "战略要能被第 2 步的能力支撑。"
     },
     {
      "s": "4. 顾客：年轻家庭和预算有限、喜欢设计的人（STP）。",
      "why": "目标顾客要和战略一致。"
     },
     {
      "s": "5. 价值与执行：定位「人人买得起的好设计」；4Ps：平板包装产品、低价、郊区大店加线上、样板间与目录推广（K7.9、K7.10）。",
      "why": "4Ps 要反映定位。"
     },
     {
      "s": "6. 结果与原因：长期增长（FY21：63 个市场、465 家店），原因是六步之间高度一致（fit / alignment）；局限：郊区大店模式在市中心和电商时代受挑战。",
      "why": "最后一步回答「为什么」：一致性就是竞争优势的来源。"
     }
    ],
    "answer": "1 Environment: urbanisation and smaller homes, price-conscious consumers, a fragmented furniture retail industry. 2 Resources and capabilities: global sourcing, in-house design and an integrated low-cost system that is valuable, rare and hard to imitate as a whole. 3 Choices: a hybrid generic strategy and a largely global strategy with partial localisation. 4 Customers: young families and budget-conscious buyers who value design. 5 Value promised: 'affordable good design', delivered through flat-pack products, low prices, large stores plus online channels, and inspirational room sets. 6 Outcome: sustained growth (63 markets, 465 stores in FY21) because every step fits the others; the limit is that the large out-of-town store model is challenged by city-centre living and e-commerce.",
    "rep": "老师在期末指南里给的「解释一家公司」的六步，C 题可以直接套这个骨架。"
   },
   {
    "src": "自拟 · 依据研讨课 S9 p12–p14",
    "kps": [
     "K12.12"
    ],
    "q": "A start-up estimates its annual revenue in two ways. Top-down: a region of 200,000 people, 10% are targeted customers, it expects a 5% market share, and each customer buys 12 units per year at an accepted price of €8. Bottom-up: it can produce 40 units per workday over 250 workdays at a selling price of €8. Following the seminar's advice, which projected annual revenue should it retain?",
    "options": [
     "€8,000",
     "€80,000",
     "€88,000",
     "€96,000",
     "€176,000"
    ],
    "ok": 1,
    "steps": [
     {
      "s": "对照讲义原文定位答案：S9 p12：top-down = 200,000 × 10% × 5% × 12 × €8 = €96,000；S9 p13：bottom-up = €8 × 40 × 250 = €80,000；S9 p14：'Compare both revenues. Be cautious, keep the lower one' → €80,000（已用 Python 计算）。",
      "why": "MG11 选择题大多直接考讲义定义原句。抓住题干的关键词，就能定位到讲义那一页。"
     },
     {
      "s": "排除其他选项：a) top-down 漏乘了每年购买次数 12；c) 两者平均。讲义没有说取平均，说的是 keep the lower one；d) 这是 top-down 的结果，比 bottom-up 高，按讲义应保留较低值；e) 两者相加，属于重复计算",
      "why": "干扰项多是同一讲里相邻概念的定义。用排除法再确认一遍，也顺便复习了这些相邻概念。"
     }
    ],
    "answer": "b) €80,000",
    "rep": "按讲义原句出的定义题，对应期末 A 部分（13 道选择题，20 分）。"
   },
   {
    "src": "自拟 · 依据研讨课 S8 p8",
    "kps": [
     "K12.11"
    ],
    "q": "In the seminar's 'myths about finance', which of the following statements is presented as the REALITY?",
    "options": [
     "A business can be profitable on paper but still run out of cash",
     "Profit equals cash",
     "Finance is just accounting",
     "Financial plans are fixed once written",
     "Investors only care about profit"
    ],
    "ok": 0,
    "steps": [
     {
      "s": "对照讲义原文定位答案：S8 p8：Myth 'Profit equals cash.' 对应的 Reality 是 'A business can be profitable on paper but still run out of cash.'",
      "why": "MG11 选择题大多直接考讲义定义原句。抓住题干的关键词，就能定位到讲义那一页。"
     },
     {
      "s": "排除其他选项：b) S8 p8：被列为 myth；c) S8 p8：被列为 myth；reality 是会计记录过去，财务用数据规划未来；d) S8 p8：被列为 myth；reality 是预测应随新数据更新；e) S8 p8：被列为 myth；reality 是投资人看可扩展性、风险管理与现金流可靠性",
      "why": "干扰项多是同一讲里相邻概念的定义。用排除法再确认一遍，也顺便复习了这些相邻概念。"
     }
    ],
    "answer": "a) A business can be profitable on paper but still run out of cash",
    "rep": "按讲义原句出的定义题，对应期末 A 部分（13 道选择题，20 分）。"
   },
   {
    "src": "自拟 · 依据研讨课 S2 p10",
    "kps": [
     "K12.2"
    ],
    "q": "In the Balanced Breakthrough Model, asking whether you have the required capabilities to implement an idea and, if not, whether you can acquire them, build them internally, lease them or find an outside partner relates to ________.",
    "options": [
     "desirability",
     "feasibility",
     "viability",
     "sustainability",
     "adaptability"
    ],
    "ok": 1,
    "steps": [
     {
      "s": "对照讲义原文定位答案：S2 p10 的 FEASIBILITY 一格原文：'Do you have the required and appropriate capabilities to implement the idea? If not, can you acquire them, build them internally, lease them, or find an outside partner?'",
      "why": "MG11 选择题大多直接考讲义定义原句。抓住题干的关键词，就能定位到讲义那一页。"
     },
     {
      "s": "排除其他选项：a) S2 p10：目标顾客与人数、是否解决痛点/创造 wow、竞争；c) S2 p10：能否产生收入、ROI、是否符合企业目标、能否长期持续；d) S2 p10：社会与环境影响、人权、是否符合联合国 SDGs；e) Balanced Breakthrough Model 只有四个维度，没有这一项",
      "why": "干扰项多是同一讲里相邻概念的定义。用排除法再确认一遍，也顺便复习了这些相邻概念。"
     }
    ],
    "answer": "b) feasibility",
    "rep": "按讲义原句出的定义题，对应期末 A 部分（13 道选择题，20 分）。"
   }
  ]
 }
];
