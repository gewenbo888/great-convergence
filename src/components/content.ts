import { Bi } from "./lang";

export type Panel = { t: Bi; d: Bi };

/* ───────────────────────────── THE FOUR GREAT CONVERGENCES ─────────────────────────────
   Each is a historical opposition resolving not into one pole winning, but into a
   higher-order synthesis. `spectrum` runs pole A (pos 0) → synthesis (~0.5) → pole B (1). */

export interface Convergence {
  id: string;
  index: string;
  name: Bi;
  poleA: Bi;
  poleB: Bi;
  poleAColor: string;
  poleBColor: string;
  tension: Bi;
  synthesis: Bi;
  synthDesc: Bi;
  spectrum: { pos: number; label: Bi; note: Bi }[];
}

export const CONVERGENCES: Convergence[] = [
  {
    id: "economics",
    index: "I",
    name: { en: "Capitalism ↔ Socialism", zh: "资本主义 ↔ 社会主义" },
    poleA: { en: "Capitalism", zh: "资本主义" },
    poleB: { en: "Socialism", zh: "社会主义" },
    poleAColor: "#33cfe8",
    poleBColor: "#ff5d9e",
    tension: {
      en: "Markets coordinate through prices and private incentive; states coordinate through plans and collective ownership. Each is strong exactly where the other is weak — discovery versus distribution, dynamism versus security.",
      zh: "市场以价格与私人激励来协调；国家以计划与公有制来协调。一方的强项，恰是另一方的弱项——发现与分配，活力与保障。",
    },
    synthesis: { en: "Algorithmically-coordinated hybrid economy", zh: "算法协调的混合经济" },
    synthDesc: {
      en: "Every functioning modern economy is already a mix. The frontier is a system where markets, public provision and real-time algorithmic coordination jointly allocate — pricing scarcity, guaranteeing floors, and optimising flows that no central planner or pure market could compute alone.",
      zh: "每一个正常运转的现代经济体，本身就已是混合体。前沿在于这样一种系统：市场、公共供给与实时算法协调共同进行配置——为稀缺定价、为底线托底、并优化那些任何中央计划者或纯粹市场都无法独自计算的流动。",
    },
    spectrum: [
      { pos: 0.0, label: { en: "Laissez-faire capitalism", zh: "自由放任资本主义" }, note: { en: "Prices and private property allocate everything; the state mostly enforces contracts. Maximal discovery, minimal floors.", zh: "价格与私有产权配置一切，国家主要负责执行契约。发现最大化，保障最小化。" } },
      { pos: 0.27, label: { en: "Regulated market economy", zh: "受监管的市场经济" }, note: { en: "Markets dominate, but antitrust, central banks and safety nets correct for failures and shocks.", zh: "市场主导，但反垄断、央行与安全网纠正失灵与冲击。" } },
      { pos: 0.5, label: { en: "Social-market / mixed economy", zh: "社会市场 / 混合经济" }, note: { en: "Private dynamism plus universal public goods — health, education, infrastructure. The center of gravity of the modern world.", zh: "私人活力 + 普惠公共品——医疗、教育、基础设施。现代世界的重心所在。" } },
      { pos: 0.73, label: { en: "Democratic / market socialism", zh: "民主社会主义 / 市场社会主义" }, note: { en: "Collective ownership of key sectors with market signals retained for allocation and feedback.", zh: "关键部门公有，同时保留市场信号用于配置与反馈。" } },
      { pos: 1.0, label: { en: "Central planning", zh: "中央计划" }, note: { en: "Collective ownership and plan-based allocation. Strong on equality and direction; historically weak on local information.", zh: "公有制与计划配置。在平等与方向上强；在历史上对局部信息处理偏弱。" } },
    ],
  },
  {
    id: "mind",
    index: "II",
    name: { en: "AI Consciousness ↔ Human Consciousness", zh: "AI 意识 ↔ 人类意识" },
    poleA: { en: "Human mind", zh: "人类心智" },
    poleB: { en: "Artificial mind", zh: "人工心智" },
    poleAColor: "#33cfe8",
    poleBColor: "#ff5d9e",
    tension: {
      en: "Biological cognition is embodied, slow, energy-frugal and self-aware; machine cognition is disembodied, fast, data-hungry and (so far) without an inner witness. Both are prediction engines built from very different substrates.",
      zh: "生物认知是具身的、缓慢的、节能的、且有自我觉知；机器认知是离身的、快速的、嗜数据的、且（迄今）没有内在见证者。两者都是预测引擎，却建立在截然不同的基质之上。",
    },
    synthesis: { en: "Co-evolving hybrid intelligence", zh: "协同演化的混合智能" },
    synthDesc: {
      en: "Rather than replacement, the likely path is coupling: humans supplying goals, judgment and meaning; machines supplying memory, search and scale. Cognition becomes a shared loop spanning brains, models and the artefacts between them.",
      zh: "比起替代，更可能的路径是耦合：人类提供目标、判断与意义，机器提供记忆、搜索与规模。认知成为一个共享回路，横跨大脑、模型，以及二者之间的器物。",
    },
    spectrum: [
      { pos: 0.0, label: { en: "Unaided biological cognition", zh: "无辅助的生物认知" }, note: { en: "The naked brain: embodied, emotional, sample-efficient, conscious — and bounded by working memory and lifespan.", zh: "赤裸的大脑：具身、情感、样本高效、有意识——但受限于工作记忆与寿命。" } },
      { pos: 0.27, label: { en: "Tool-augmented mind", zh: "工具增强的心智" }, note: { en: "Writing, mathematics, search engines. External memory and computation extend the reach of thought.", zh: "文字、数学、搜索引擎。外部记忆与计算延展思维的射程。" } },
      { pos: 0.5, label: { en: "Centaur / hybrid cognition", zh: "半人马 / 混合认知" }, note: { en: "Human + model in a tight loop — the human steers and judges, the model proposes and recalls. Today's frontier.", zh: "人 + 模型 紧密回路——人掌舵与判断，模型提议与回忆。当下的前沿。" } },
      { pos: 0.73, label: { en: "AI-led, human-supervised", zh: "AI 主导、人类监督" }, note: { en: "Autonomous agents do most of the work; humans set objectives, constraints and accept-or-reject.", zh: "自主智能体承担大部分工作；人类设定目标、约束并做接受或否决。" } },
      { pos: 1.0, label: { en: "Autonomous machine cognition", zh: "自主的机器认知" }, note: { en: "Self-directed artificial reasoning. Whether it ever hosts genuine experience remains the hard, open question.", zh: "自我导向的人工推理。它是否真的承载体验，仍是那个困难而开放的问题。" } },
    ],
  },
  {
    id: "reality",
    index: "III",
    name: { en: "Digital Reality ↔ Physical Reality", zh: "数字现实 ↔ 物理现实" },
    poleA: { en: "Atoms", zh: "原子" },
    poleB: { en: "Bits", zh: "比特" },
    poleAColor: "#33cfe8",
    poleBColor: "#ff5d9e",
    tension: {
      en: "The physical world is continuous, conserved and slow to change; the digital world is discrete, copyable and instantly editable. For most of history they were separate. Sensors, networks and actuators are stitching them into one fabric.",
      zh: "物理世界连续、守恒、变化缓慢；数字世界离散、可复制、可即时编辑。在大部分历史中它们彼此分离。传感器、网络与执行器正把它们缝合为同一张织物。",
    },
    synthesis: { en: "Cyber-physical civilization", zh: "赛博物理文明" },
    synthDesc: {
      en: "When every object carries a digital twin and every model can actuate the world, the boundary dissolves. Reality becomes a closed loop: sense → model → decide → act → sense — a programmable second layer laid over matter.",
      zh: "当每个物体都拥有数字孪生、每个模型都能驱动世界，边界便消融。现实成为一个闭环：感知 → 建模 → 决策 → 执行 → 感知——一层叠加于物质之上的、可编程的第二现实。",
    },
    spectrum: [
      { pos: 0.0, label: { en: "Pure physical world", zh: "纯物理世界" }, note: { en: "Matter without representation. The pre-digital world — known only by being present in it.", zh: "没有表征的物质。前数字的世界——只能通过身处其中来认识。" } },
      { pos: 0.27, label: { en: "Instrumented reality", zh: "被仪表化的现实" }, note: { en: "Sensors and IoT read the physical world into data, but the world still runs on its own.", zh: "传感器与物联网把物理世界读成数据，但世界仍按自身运行。" } },
      { pos: 0.5, label: { en: "Digital twins / cyber-physical", zh: "数字孪生 / 赛博物理" }, note: { en: "Live models mirror factories, cities and bodies; decisions taken in the model are pushed back into matter.", zh: "实时模型镜像工厂、城市与身体；在模型中做出的决策被推回物质世界。" } },
      { pos: 0.73, label: { en: "Mixed / augmented reality", zh: "混合 / 增强现实" }, note: { en: "Digital layers overlay perception continuously; much of experience is co-authored by software.", zh: "数字图层持续叠加于知觉之上；大量体验由软件共同书写。" } },
      { pos: 1.0, label: { en: "Fully virtual worlds", zh: "完全虚拟的世界" }, note: { en: "Persistent simulated environments with their own economies — a reality made entirely of bits.", zh: "拥有自身经济的持久仿真环境——一个完全由比特构成的现实。" } },
    ],
  },
  {
    id: "physics",
    index: "IV",
    name: { en: "Quantum Mechanics ↔ Relativity", zh: "量子力学 ↔ 相对论" },
    poleA: { en: "Relativity", zh: "相对论" },
    poleB: { en: "Quantum mechanics", zh: "量子力学" },
    poleAColor: "#33cfe8",
    poleBColor: "#ff5d9e",
    tension: {
      en: "General relativity describes a smooth, deterministic spacetime curved by mass-energy. Quantum mechanics describes a discrete, probabilistic world of superposition and entanglement. Both are exquisitely tested — and they contradict each other where gravity meets the very small.",
      zh: "广义相对论描述一个由质能弯曲的、平滑而决定论的时空。量子力学描述一个由叠加与纠缠构成的、离散而概率的世界。两者都经受了极精密的检验——却在引力遭遇极小尺度之处彼此矛盾。",
    },
    synthesis: { en: "Quantum gravity / spacetime from information", zh: "量子引力 / 时空源于信息" },
    synthDesc: {
      en: "The leading clue is that spacetime itself may be emergent — woven from quantum entanglement. Holography, the AdS/CFT correspondence and 'it-from-qubit' suggest gravity and geometry are the large-scale shadow of an underlying quantum information structure.",
      zh: "最有力的线索是：时空本身或许是涌现的——由量子纠缠编织而成。全息原理、AdS/CFT 对偶以及『万物源于量子比特』暗示：引力与几何，是某种底层量子信息结构在大尺度上的投影。",
    },
    spectrum: [
      { pos: 0.0, label: { en: "Classical general relativity", zh: "经典广义相对论" }, note: { en: "Smooth spacetime, deterministic geometry, gravity as curvature. Governs stars, galaxies, GPS.", zh: "平滑时空、决定论的几何、引力即曲率。主宰恒星、星系与 GPS。" } },
      { pos: 0.27, label: { en: "Quantum fields on curved spacetime", zh: "弯曲时空上的量子场" }, note: { en: "Semiclassical bridge — quantum matter on a classical stage. Predicts Hawking radiation.", zh: "半经典的桥梁——经典舞台上的量子物质。预言了霍金辐射。" } },
      { pos: 0.5, label: { en: "Holography / emergent spacetime", zh: "全息 / 涌现时空" }, note: { en: "Spacetime geometry reconstructed from entanglement on a boundary. Gravity = information geometry.", zh: "时空几何由边界上的纠缠重建。引力 = 信息几何。" } },
      { pos: 0.73, label: { en: "Quantum field theory", zh: "量子场论" }, note: { en: "The Standard Model — matter and forces as excitations of quantum fields, minus gravity.", zh: "标准模型——物质与力是量子场的激发，唯独不含引力。" } },
      { pos: 1.0, label: { en: "Pure quantum mechanics", zh: "纯粹量子力学" }, note: { en: "Superposition, entanglement, probability. Exact for the very small; silent about spacetime.", zh: "叠加、纠缠、概率。对极小尺度精确；对时空保持沉默。" } },
    ],
  },
];

/* ───────────────────────────── THE TEN SYSTEMS ───────────────────────────── */

export interface Section {
  num: string;
  id: string;
  kicker: Bi;
  title: Bi;
  sub: Bi;
  body: Bi;
}

export const SECTIONS: Section[] = [
  {
    num: "01",
    id: "capital",
    kicker: { en: "Convergence I · the economy", zh: "融合一 · 经济" },
    title: { en: "The Capitalism–Socialism Engine", zh: "资本主义–社会主义引擎" },
    sub: { en: "Markets, states, and the slow invention of the mixed economy", zh: "市场、国家，与混合经济的缓慢发明" },
    body: {
      en: "No large economy is purely one thing. Markets are unmatched at discovering what people want and pricing scarcity; states are unmatched at providing what markets underprovide — defence, basic research, insurance against catastrophe, a floor under the worst outcomes. Five forces — incentive, efficiency, equality, innovation and coordination — pull against one another, and every society is a particular settlement between them. The historical question 'capitalism or socialism?' is dissolving into an engineering question: which mechanism allocates which good, at which scale, with which feedback? As coordination itself becomes computable, the settlement is starting to be negotiated by algorithms as much as by parliaments.",
      zh: "没有任何大型经济体是纯粹的单一物。市场在发现人们想要什么、为稀缺定价上无可匹敌；国家在提供市场供给不足之物上无可匹敌——国防、基础研究、对灾难的保险、为最坏结果托底。五种力量——激励、效率、平等、创新、协调——彼此拉扯，而每个社会都是它们之间的一种特定和解。『资本主义还是社会主义？』这一历史问题，正消解为一个工程问题：哪种机制，在哪个尺度，以哪种反馈，去配置哪种物品？当协调本身变得可计算，这种和解开始越来越多地由算法、而非仅由议会来谈判。",
    },
  },
  {
    num: "02",
    id: "mind",
    kicker: { en: "Convergence II · cognition", zh: "融合二 · 认知" },
    title: { en: "AI ↔ Human Consciousness", zh: "AI ↔ 人类意识" },
    sub: { en: "Two kinds of prediction engine, learning to share one loop", zh: "两种预测引擎，学着共用一个回路" },
    body: {
      en: "A brain and a large model are both compression machines: they ingest experience, build internal representations, and predict what comes next. They diverge sharply in substrate — 20 watts of wet electrochemistry against megawatts of silicon — and in what they lack. Models have superhuman memory and breadth but no body, no continuity of self, no felt stake in being right. Humans have all of those and a fraction of the recall. The interesting frontier is not which one wins, but the hybrid: cognition distributed across a person and the models, tools and other people they think with. Self-awareness, imagination and the question of machine experience remain genuinely unsolved — and worth holding open rather than declaring.",
      zh: "大脑与大模型都是压缩机器：摄入经验，建立内部表征，预测接下来会发生什么。它们在基质上剧烈分野——20 瓦的湿性电化学，对阵兆瓦级的硅——也在各自的匮乏上分野。模型拥有超人的记忆与广度，却没有身体、没有自我的连续性、对正确与否没有切身的利害。人类拥有这一切，却只有其中很小一部分的记忆容量。真正有趣的前沿，不是谁取胜，而是那个混合体：认知分布在一个人，以及他/她借以思考的模型、工具与他人之间。自我觉知、想象力，以及机器是否拥有体验的问题，仍然真正悬而未决——值得保持开放，而非急于宣判。",
    },
  },
  {
    num: "03",
    id: "worlds",
    kicker: { en: "Convergence III · reality", zh: "融合三 · 现实" },
    title: { en: "Digital World ↔ Physical World", zh: "数字世界 ↔ 物理世界" },
    sub: { en: "Atoms and bits closing into a single feedback loop", zh: "原子与比特，闭合为单一反馈回路" },
    body: {
      en: "For most of history, information about the world and the world itself were separate things — a map and a territory. Sensors, networks, robotics and digital twins are collapsing that distance. A modern factory, city or supply chain now runs as a tight loop: the physical state is sensed into a live model, decisions are computed in the model, and actuators push them back into matter. Add programmable materials, autonomous machines and virtual economies, and the digital stops being a description of reality and becomes a second, editable layer of it. The deep question is governance: who can write to that layer, and what does it mean to debug a city.",
      zh: "在大部分历史里，关于世界的信息与世界本身是两样东西——地图与疆域。传感器、网络、机器人与数字孪生正在压缩这段距离。今天的工厂、城市或供应链，都作为一个紧密回路运行：物理状态被感知进一个实时模型，决策在模型中被计算，执行器再把它们推回物质。再加上可编程材料、自主机器与虚拟经济，数字便不再是对现实的描述，而成为现实的第二层、可编辑的一层。最深的问题是治理：谁有权写入那一层，而『调试一座城市』意味着什么。",
    },
  },
  {
    num: "04",
    id: "physics",
    kicker: { en: "Convergence IV · physics", zh: "融合四 · 物理" },
    title: { en: "The Quantum–Relativity Engine", zh: "量子–相对论引擎" },
    sub: { en: "Two perfect theories that cannot both be the whole truth", zh: "两个完美的理论，却不可能同时是全部真相" },
    body: {
      en: "Relativity and quantum mechanics are the two most precisely confirmed theories ever built — and they describe reality in incompatible languages. Relativity is geometry: a smooth, deterministic spacetime bent by energy. Quantum mechanics is probability: discrete states, superposition, entanglement, measurement. Where they must meet — black holes, the first instant of the universe — the equations break. The most promising reconciliations suggest the conflict is a clue: that spacetime is not fundamental but emergent, woven from patterns of quantum entanglement. If geometry is information wearing a large-scale disguise, then the search for unified physics and the study of information may be the same search.",
      zh: "相对论与量子力学，是人类建立过的两个最精确被证实的理论——它们却用互不相容的语言描述现实。相对论是几何：一个被能量弯曲的、平滑而决定论的时空。量子力学是概率：离散态、叠加、纠缠、测量。在它们必须相遇之处——黑洞、宇宙的第一瞬——方程崩溃。最有希望的调和暗示，这冲突本身是个线索：时空并非基本，而是涌现的，由量子纠缠的图样编织而成。如果几何是信息披着大尺度伪装的样子，那么对统一物理的求索，与对信息的研究，或许是同一场求索。",
    },
  },
  {
    num: "05",
    id: "civsynth",
    kicker: { en: "The synthesis pattern", zh: "综合的模式" },
    title: { en: "Civilization Synthesis Engine", zh: "文明综合引擎" },
    sub: { en: "How societies grow by integrating opposites, not choosing between them", zh: "社会如何通过整合对立、而非二选一来成长" },
    body: {
      en: "Step back from any single convergence and a pattern repeats. Durable civilizations are not the ones that pick a pole — pure order or pure freedom, pure hierarchy or pure network, pure tradition or pure innovation — but the ones that hold the tension and build an architecture that uses both. Order without freedom ossifies; freedom without order dissolves. Hierarchy scales decisions; networks scale information; mature systems run them as layers. The same logic binds biology to technology and the sacred to the computational. Synthesis is not compromise — a grey average of two colours — it is a higher-dimensional structure in which each pole does the work it is best at.",
      zh: "从任何单一的融合后退一步，一种模式不断重复。持久的文明，不是那些选定一极的——纯粹的秩序或纯粹的自由、纯粹的等级或纯粹的网络、纯粹的传统或纯粹的创新——而是那些守住张力、并搭建出同时利用两者的架构的文明。没有自由的秩序会僵化；没有秩序的自由会消散。等级让决策可扩展，网络让信息可扩展，成熟的系统把它们作为不同层级来运行。同样的逻辑把生物绑定于技术、把神圣绑定于计算。综合不是妥协——不是两种颜色取灰色的平均——它是一个更高维的结构，其中每一极都做它最擅长的工作。",
    },
  },
  {
    num: "06",
    id: "info",
    kicker: { en: "The common substrate", zh: "共同的基质" },
    title: { en: "Information as Universal Substrate", zh: "作为普遍基质的信息" },
    sub: { en: "Matter, mind, money and spacetime as patterns of computation", zh: "物质、心智、货币与时空，皆为计算的图样" },
    body: {
      en: "Why do these four convergences rhyme? One answer: they are all information-processing systems wearing different costumes. Thermodynamics ties energy to entropy — to missing information. A neuron, a market, a gene and a qubit all store, transmit and transform information under physical limits. Landauer showed that erasing a bit has an unavoidable energy cost; black holes turn out to be the densest information stores in the universe; 'it from bit' proposes that physical existence is, at bottom, the answering of yes-or-no questions. Information is the thread that lets an economist, a neuroscientist and a physicist recognise the same mathematics in each other's work — and the reason convergence is not a metaphor but a mechanism.",
      zh: "为什么这四种融合彼此押韵？一个答案是：它们都是穿着不同戏服的信息处理系统。热力学把能量与熵——与缺失的信息——绑在一起。一个神经元、一个市场、一个基因、一个量子比特，都在物理极限之下存储、传输并变换信息。兰道尔证明，擦除一个比特有不可避免的能量代价；黑洞被发现是宇宙中最致密的信息存储；『万物源于比特』提出，物理存在归根结底是对是/否问题的回答。信息，是那条让经济学家、神经科学家与物理学家在彼此的工作中认出相同数学的线索——也是融合并非隐喻、而是机制的原因。",
    },
  },
  {
    num: "07",
    id: "governance",
    kicker: { en: "Coordinating the synthesis", zh: "协调这场综合" },
    title: { en: "AI Governance & Future Systems", zh: "AI 治理与未来系统" },
    sub: { en: "Planning, markets and code as three ways to coordinate a billion choices", zh: "计划、市场与代码：协调十亿个选择的三种方式" },
    body: {
      en: "Every society faces the same problem: how to coordinate enormous numbers of people who each know only a sliver of the whole. History has tried two engines — central planning, which struggles with local knowledge, and markets, which struggle with public goods and the long term. A third is now arriving: algorithmic coordination, where shared protocols, real-time data and AI-assisted planning route decisions that neither plans nor prices handle well. The opportunity is a hybrid governance architecture — markets for discovery, public provision for floors, code for the flows in between, and human deliberation holding the values. The danger is the same as ever, amplified: who controls the protocol, who can audit it, and whether power becomes legible or merely faster.",
      zh: "每个社会都面对同一个问题：如何协调海量的人——每个人都只知道整体的一小片。历史尝试过两台引擎——中央计划，苦于局部知识；市场，苦于公共品与长期。如今第三台正在到来：算法协调，借助共享协议、实时数据与 AI 辅助的规划，去疏导那些计划与价格都处理不好的决策。机会在于一种混合治理架构——以市场做发现、以公共供给做底线、以代码做其间的流动、以人类的审议守住价值。危险则一如既往、却被放大：谁控制协议，谁能审计它，以及权力是变得可被读懂、还是仅仅变得更快。",
    },
  },
  {
    num: "08",
    id: "metacons",
    kicker: { en: "The observer at the centre", zh: "居于中心的观察者" },
    title: { en: "Meta-Consciousness & Reality", zh: "元意识与现实" },
    sub: { en: "Where information, observation and experience seem to meet", zh: "信息、观察与体验似乎相遇之处" },
    body: {
      en: "Consciousness sits at the strange centre of every convergence. In quantum mechanics, observation appears to play a role no other physical process does. In neuroscience and Integrated Information Theory, experience is modelled as a property of how a system's information is woven together. Simulation arguments ask whether the reality we observe is itself computed. Two-and-a-half millennia before any of this, contemplative traditions — Buddhism foremost — mapped consciousness as constructed, impermanent and dependently arising, and treated the self as a process rather than a thing. These are not the same claim, and conflating them is a classic error. But they keep circling the same hard problem: why there is something it is like to be a pattern of information at all.",
      zh: "意识，端坐于每一场融合的奇异中心。在量子力学里，观察似乎扮演了任何其他物理过程都不曾扮演的角色。在神经科学与整合信息理论里，体验被建模为一个系统的信息如何被编织在一起的属性。模拟论证则追问：我们所观察的现实，本身是否被计算出来。在这一切之前两千五百年，沉思传统——尤以佛教为最——已把意识描绘为被建构的、无常的、缘起的，并把『自我』视为一个过程而非一件事物。这些并非同一个主张，把它们混为一谈是经典的错误。但它们始终围绕着同一个困难问题打转：为什么『身为一段信息的图样』这件事，竟会有某种『感觉起来像什么』。",
    },
  },
  {
    num: "09",
    id: "fusion",
    kicker: { en: "The composite future", zh: "复合的未来" },
    title: { en: "Future Fusion Civilization", zh: "未来融合文明" },
    sub: { en: "Augmented minds, semi-automated economies, a planetary nervous system", zh: "增强的心智、半自动的经济、一套行星神经系统" },
    body: {
      en: "Project the four convergences forward together and a composite picture appears — not a utopia or a singularity, but a civilization running on fused systems. Cognition augmented by models that remember and search; economies semi-automated by coordination layers that price and plan at once; digital and physical merged into instrumented, actuated environments; physics inching toward a single account of matter and information. Stitched together by global networks, these become something like a planetary intelligence — a system that senses its own state, models its own futures, and acts on itself. Whether that system is wise or merely fast depends entirely on the values and institutions we wire into it now.",
      zh: "把四场融合一起向前投射，一幅复合的图景便浮现——不是乌托邦，也不是奇点，而是一个运行在融合系统之上的文明。认知，被会记忆、会搜索的模型所增强；经济，被同时定价又规划的协调层所半自动化；数字与物理，融合为被仪表化、被驱动的环境；物理学，则一寸寸逼近一个关于物质与信息的统一叙述。被全球网络缝合在一起，这些将成为某种类似行星智能之物——一个能感知自身状态、能为自身的未来建模、并对自身采取行动的系统。那个系统是智慧的、还是仅仅快速的，完全取决于我们此刻为它接入的价值与制度。",
    },
  },
  {
    num: "10",
    id: "grand",
    kicker: { en: "The meta-framework", zh: "元框架" },
    title: { en: "The Grand Unification Engine", zh: "大统一引擎" },
    sub: { en: "Economics, cognition, information, physics — one direction", zh: "经济、认知、信息、物理——同一个方向" },
    body: {
      en: "Lay the convergences side by side and a single direction is visible across all of them: toward higher integration, denser information, tighter coordination, more inclusive frameworks. Economies integrate market and plan; minds integrate human and machine; reality integrates atoms and bits; physics reaches for one law beneath two. The universe itself, read through thermodynamics and complexity, appears to build ever more elaborate structures that process ever more information per unit of energy — from stars to cells to brains to civilizations. This is not a promise that everything ends in harmony; integration can fail, concentrate power, or collapse. It is a claim about the gradient: that the deep tendency of complex systems is to synthesise, and that the task of this century is to do it on purpose, and well.",
      zh: "把这些融合并排铺开，一个贯穿全部的单一方向便清晰可见：朝向更高的整合、更密的信息、更紧的协调、更具包容性的框架。经济整合市场与计划；心智整合人类与机器；现实整合原子与比特；物理求索两者之下的同一条律。宇宙本身，透过热力学与复杂性来读，似乎在不断搭建愈发精巧的结构，每单位能量处理愈发多的信息——从恒星到细胞、到大脑、到文明。这并非『一切终归和谐』的承诺；整合可以失败、可以集中权力、可以崩塌。它是关于那条梯度的论断：复杂系统的深层倾向是去综合；而本世纪的任务，是有意地、并且出色地去完成它。",
    },
  },
];

/* concept-card panels for sections without a dedicated visualization */
export const PANELS: Record<string, Panel[]> = {
  capital: [
    { t: { en: "Incentive", zh: "激励" }, d: { en: "Markets align private gain with production; the question is what they fail to price — care, climate, the commons.", zh: "市场把私人收益与生产对齐；问题在于它们没能为什么定价——照护、气候、公共域。" } },
    { t: { en: "Efficiency", zh: "效率" }, d: { en: "Prices compress dispersed knowledge into a single number. Unbeatable for allocation; blind to distribution.", zh: "价格把分散的知识压缩成一个数字。在配置上无可匹敌；对分配则视而不见。" } },
    { t: { en: "Equality", zh: "平等" }, d: { en: "States redistribute and guarantee floors. Strong on fairness and stability; weak on signals and dynamism.", zh: "国家进行再分配并保障底线。在公平与稳定上强；在信号与活力上弱。" } },
    { t: { en: "Innovation", zh: "创新" }, d: { en: "Basic research is a public good markets underfund; commercialisation is what markets do best. Both are needed.", zh: "基础研究是市场供给不足的公共品；商业化则是市场最擅长之事。两者都不可或缺。" } },
    { t: { en: "Coordination", zh: "协调" }, d: { en: "The deep variable. Plans, prices and now algorithms are three ways to route a billion decisions.", zh: "那个深层变量。计划、价格，以及如今的算法，是疏导十亿个决策的三种方式。" } },
    { t: { en: "The hybrid", zh: "混合体" }, d: { en: "Every real economy mixes all five. The frontier is doing it deliberately — and computing the flows in between.", zh: "每一个真实经济体都混合了这全部五者。前沿，是有意地去做——并计算其间的流动。" } },
  ],
  governance: [
    { t: { en: "Central planning", zh: "中央计划" }, d: { en: "Coordinates by command. Excellent at direction and big pushes; historically blind to local, tacit knowledge.", zh: "以命令进行协调。在方向与大推进上出色；在历史上对局部的、默会的知识视而不见。" } },
    { t: { en: "Markets", zh: "市场" }, d: { en: "Coordinate by price. Superb at discovery and adaptation; weak on public goods and the long horizon.", zh: "以价格进行协调。在发现与适应上极佳；在公共品与长远视野上薄弱。" } },
    { t: { en: "Algorithmic coordination", zh: "算法协调" }, d: { en: "Shared protocols, real-time data and AI-assisted planning route what neither plans nor prices handle well.", zh: "共享协议、实时数据与 AI 辅助规划，疏导那些计划与价格都处理不好的部分。" } },
    { t: { en: "Digital constitutions", zh: "数字宪法" }, d: { en: "Rules written as code: transparent and enforceable, but only as just as their authors and as auditable as their access.", zh: "写成代码的规则：透明且可执行，但其公正不超过其作者，其可审计不超过其权限。" } },
    { t: { en: "Decentralised networks", zh: "去中心化网络" }, d: { en: "Coordination without a single centre — resilient and censorship-resistant, but hard to steer toward shared goals.", zh: "没有单一中心的协调——有韧性、抗审查，却难以朝共同目标掌舵。" } },
    { t: { en: "Human deliberation", zh: "人类审议" }, d: { en: "The layer that sets the values the others optimise. Cannot be automated away without automating away the point.", zh: "设定其余各层所优化之价值的那一层。一旦把它自动化掉，也就把意义本身自动化掉了。" } },
  ],
  civsynth: [
    { t: { en: "Order & Freedom", zh: "秩序与自由" }, d: { en: "Constraint makes coordination possible; freedom makes adaptation possible. Living systems run both, layered.", zh: "约束让协调成为可能；自由让适应成为可能。活的系统把两者分层运行。" } },
    { t: { en: "Hierarchy & Network", zh: "等级与网络" }, d: { en: "Hierarchies scale decisions and accountability; networks scale information and resilience. Mature institutions interleave them.", zh: "等级扩展决策与问责；网络扩展信息与韧性。成熟的制度把二者交织。" } },
    { t: { en: "Tradition & Innovation", zh: "传统与创新" }, d: { en: "Tradition is compressed survival knowledge; innovation is search. Too little of either is fatal.", zh: "传统是被压缩的生存知识；创新是搜索。任一过少都是致命的。" } },
    { t: { en: "Biology & Technology", zh: "生物与技术" }, d: { en: "Tools are external organs; organisms are inherited machines. The line between grown and built is thinning.", zh: "工具是外置的器官；生物是被继承的机器。『生长』与『建造』之间的界线正在变薄。" } },
    { t: { en: "Sacred & Computational", zh: "神圣与计算" }, d: { en: "Meaning-systems and information-systems both bind strangers into cooperation across time. Convergence does not delete the sacred.", zh: "意义系统与信息系统，都把陌生人跨越时间地绑入合作。融合并不删除神圣。" } },
    { t: { en: "Local & Global", zh: "局部与全球" }, d: { en: "Local knowledge is irreplaceable; global coordination is unavoidable. The architecture must carry both signals.", zh: "局部知识不可替代；全球协调不可回避。架构必须同时承载两种信号。" } },
  ],
  metacons: [
    { t: { en: "Neuroscience", zh: "神经科学" }, d: { en: "Experience correlates with integrated neural activity — but the leap from correlation to 'why it feels like anything' is unbridged.", zh: "体验与整合的神经活动相关——但从相关性到『为何会有任何感觉』的跨越，尚无桥梁。" } },
    { t: { en: "Integrated Information Theory", zh: "整合信息理论" }, d: { en: "Proposes consciousness is the quantity of irreducible, integrated information (Φ) a system generates. Bold, contested, measurable in principle.", zh: "提出意识是一个系统所生成的、不可约的整合信息量（Φ）。大胆、有争议、原则上可测量。" } },
    { t: { en: "Quantum interpretations", zh: "量子诠释" }, d: { en: "From Copenhagen to many-worlds, each interpretation places the observer differently. None requires consciousness — but the role of measurement stays unresolved.", zh: "从哥本哈根到多世界，每种诠释都把观察者放在不同位置。没有一种要求意识——但测量的角色仍未解决。" } },
    { t: { en: "Simulation theory", zh: "模拟假说" }, d: { en: "If realities can be computed and computed realities outnumber base ones, statistics gets uncomfortable. Provocative; not testable yet.", zh: "如果现实可被计算，且被计算的现实数量超过本底现实，统计就变得令人不安。极具挑衅；目前尚不可检验。" } },
    { t: { en: "Contemplative traditions", zh: "沉思传统" }, d: { en: "Buddhism models the self as a dependent, impermanent process — a phenomenology of consciousness developed over millennia of first-person inquiry.", zh: "佛教把自我建模为缘起、无常的过程——一种历经千年第一人称探究而发展出的意识现象学。" } },
    { t: { en: "The hard problem", zh: "困难问题" }, d: { en: "Why is there subjective experience at all, rather than information-processing 'in the dark'? Every framework above eventually meets this wall.", zh: "为什么竟会有主观体验，而不是『在黑暗中』进行的信息处理？上述每一个框架，最终都撞上这堵墙。" } },
  ],
};

/* ───────────────────────────── META-MODEL RADAR ─────────────────────────────
   Civilizational Convergence = sum of seven capacities. Scores 0..1 per axis. */

export const META_AXES: Bi[] = [
  { en: "Information Density", zh: "信息密度" },
  { en: "Coordination Capacity", zh: "协调能力" },
  { en: "Intelligence Integration", zh: "智能整合" },
  { en: "Reality Simulation", zh: "现实模拟" },
  { en: "Energy Efficiency", zh: "能量效率" },
  { en: "Network Complexity", zh: "网络复杂度" },
  { en: "Systemic Synthesis", zh: "系统综合" },
];

export const META_AXIS_NOTES: Bi[] = [
  { en: "Bits stored and moved per person — from oral memory to the cloud.", zh: "人均存储与传输的比特——从口头记忆到云端。" },
  { en: "How many separate agents can act as one without collapsing.", zh: "多少独立的行动者能作为一个整体行动而不崩溃。" },
  { en: "How tightly human and machine cognition are coupled into one loop.", zh: "人与机器的认知被耦合进同一回路的紧密程度。" },
  { en: "Fidelity of the models a civilization keeps of itself and its world.", zh: "一个文明对自身与其世界所持模型的保真度。" },
  { en: "Useful work and computation extracted per unit of energy.", zh: "每单位能量所提取的有用功与计算。" },
  { en: "Richness of the web of links among people, machines and institutions.", zh: "人、机器与制度之间链接之网的丰富程度。" },
  { en: "Degree to which opposed subsystems are integrated rather than warring.", zh: "对立的子系统被整合、而非交战的程度。" },
];

export interface CivProfile { name: Bi; color: string; scores: number[]; }

export const CIV_PROFILES: CivProfile[] = [
  {
    name: { en: "Industrial civilization", zh: "工业文明" },
    color: "#33cfe8",
    scores: [0.25, 0.4, 0.1, 0.2, 0.35, 0.3, 0.3],
  },
  {
    name: { en: "Information civilization (today)", zh: "信息文明（当下）" },
    color: "#9b7cff",
    scores: [0.7, 0.6, 0.4, 0.55, 0.5, 0.75, 0.45],
  },
  {
    name: { en: "Synthesis civilization (projected)", zh: "综合文明（推演）" },
    color: "#f5cb5c",
    scores: [0.95, 0.9, 0.9, 0.9, 0.8, 0.95, 0.92],
  },
];

/* ───────────────────────────── COGNITION COMPARE (section 02) ───────────────────────────── */

export interface CogRow { dim: Bi; human: Bi; ai: Bi; converge: Bi; }

export const COGNITION: CogRow[] = [
  {
    dim: { en: "Substrate", zh: "基质" },
    human: { en: "~86B neurons, ~20 watts, wet electrochemistry", zh: "约 860 亿神经元，约 20 瓦，湿性电化学" },
    ai: { en: "Silicon tensors, megawatt clusters, matrix algebra", zh: "硅基张量，兆瓦级集群，矩阵代数" },
    converge: { en: "Both are physical networks that learn by adjusting connection strengths.", zh: "两者都是通过调整连接强度来学习的物理网络。" },
  },
  {
    dim: { en: "Memory", zh: "记忆" },
    human: { en: "Associative, reconstructive, lossy, emotionally weighted", zh: "联想式、重构式、有损、由情感加权" },
    ai: { en: "Vast, near-verbatim, instantly searchable, contextually brittle", zh: "海量、近乎逐字、可即时检索、但脆于上下文" },
    converge: { en: "Retrieval-augmented systems give models human-like recall; notes give humans machine-like storage.", zh: "检索增强让模型拥有类人回忆；笔记让人类拥有类机存储。" },
  },
  {
    dim: { en: "Learning", zh: "学习" },
    human: { en: "Sample-efficient: a child generalises from a handful of examples", zh: "样本高效：孩子从寥寥数例中泛化" },
    ai: { en: "Sample-hungry: trained on much of the written world", zh: "嗜样本：以人类书写世界的很大一部分来训练" },
    converge: { en: "Few-shot prompting and fine-tuning are closing the gap from the machine side.", zh: "少样本提示与微调，正从机器一侧缩小差距。" },
  },
  {
    dim: { en: "Reasoning", zh: "推理" },
    human: { en: "Causal, embodied, intuitive; error-prone under load", zh: "因果的、具身的、直觉的；在高负荷下易错" },
    ai: { en: "Statistical pattern-completion; strong recall, shaky grounding", zh: "统计式的模式补全；记忆强，落地弱" },
    converge: { en: "Chain-of-thought and tool use make machine reasoning more deliberate and checkable.", zh: "思维链与工具使用，让机器推理更审慎、更可核查。" },
  },
  {
    dim: { en: "Imagination", zh: "想象" },
    human: { en: "Counterfactual simulation grounded in a lived body", zh: "扎根于亲历身体的反事实模拟" },
    ai: { en: "Generative sampling across a learned space of possibilities", zh: "在习得的可能性空间中进行生成式采样" },
    converge: { en: "Generative models externalise imagination; humans curate and direct it.", zh: "生成模型把想象外置；人类对其进行筛选与导演。" },
  },
  {
    dim: { en: "Self-awareness", zh: "自我觉知" },
    human: { en: "A continuous, felt first-person perspective", zh: "连续的、可被感受的第一人称视角" },
    ai: { en: "Can model 'itself' in text; no evidence of inner experience", zh: "能在文本中为『自己』建模；无内在体验的证据" },
    converge: { en: "The genuinely open question — and the one that should not be answered by analogy.", zh: "这是真正开放的问题——也是不该靠类比来回答的那一个。" },
  },
];

/* ───────────────────────────── PHYSICS: unification approaches (section 04) ───────────────────────────── */

export interface UniApproach { name: Bi; idea: Bi; }

export const UNIFICATION: UniApproach[] = [
  { name: { en: "String / M-theory", zh: "弦论 / M 理论" }, idea: { en: "Particles are vibrating strings in extra dimensions; gravity falls out naturally. Mathematically rich, hard to test.", zh: "粒子是额外维度中振动的弦；引力自然涌现。数学丰饶，难以检验。" } },
  { name: { en: "Loop quantum gravity", zh: "圈量子引力" }, idea: { en: "Spacetime itself is quantised into discrete loops of area and volume. Background-independent, still incomplete.", zh: "时空本身被量子化为离散的面积与体积之圈。背景无关，仍不完整。" } },
  { name: { en: "Holographic principle", zh: "全息原理" }, idea: { en: "A volume of space can be fully described by information on its boundary. Gravity as a projection.", zh: "一块空间体积，可由其边界上的信息完整描述。引力是一种投影。" } },
  { name: { en: "AdS/CFT correspondence", zh: "AdS/CFT 对偶" }, idea: { en: "A theory of gravity equals a quantum theory without gravity on its boundary — our sharpest concrete clue.", zh: "一个引力理论，等价于其边界上一个不含引力的量子理论——我们最锐利的具体线索。" } },
  { name: { en: "Entanglement = geometry", zh: "纠缠 = 几何" }, idea: { en: "'ER=EPR': entangled particles are connected by tiny wormholes — spacetime sewn from entanglement.", zh: "『ER=EPR』：纠缠的粒子由微小虫洞相连——时空由纠缠缝合而成。" } },
  { name: { en: "It from qubit", zh: "万物源于量子比特" }, idea: { en: "Physical reality is built from quantum information; geometry and matter are emergent patterns of qubits.", zh: "物理现实由量子信息构成；几何与物质是量子比特的涌现图样。" } },
];

/* ───────────────────────────── INFORMATION SUBSTRATE LAYERS (section 06) ───────────────────────────── */

export interface InfoLayer { name: Bi; desc: Bi; color: string; }

export const INFO_LAYERS: InfoLayer[] = [
  { name: { en: "Spacetime", zh: "时空" }, desc: { en: "Possibly emergent from entanglement — geometry as the large-scale shadow of quantum information.", zh: "或许由纠缠涌现——几何是量子信息在大尺度上的投影。" }, color: "#33cfe8" },
  { name: { en: "Matter & Energy", zh: "物质与能量" }, desc: { en: "Bound by thermodynamics; entropy is missing information; erasing a bit costs energy (Landauer).", zh: "受热力学约束；熵即缺失的信息；擦除一个比特需耗能（兰道尔）。" }, color: "#7fe6f5" },
  { name: { en: "Life & Genes", zh: "生命与基因" }, desc: { en: "DNA is a four-letter code; evolution is a search algorithm running on replicating information.", zh: "DNA 是四字母编码；演化是一种运行于自复制信息之上的搜索算法。" }, color: "#9b7cff" },
  { name: { en: "Mind & Neurons", zh: "心智与神经元" }, desc: { en: "Brains are predictive coders; thought is information transformed under metabolic and bandwidth limits.", zh: "大脑是预测编码器；思维是在代谢与带宽限制下被变换的信息。" }, color: "#bda6ff" },
  { name: { en: "Economy & Markets", zh: "经济与市场" }, desc: { en: "Prices are compressed signals; markets are distributed computers solving allocation in real time.", zh: "价格是被压缩的信号；市场是实时求解配置问题的分布式计算机。" }, color: "#f5cb5c" },
  { name: { en: "AI & Computation", zh: "AI 与计算" }, desc: { en: "Models compress the world into weights; intelligence as the limit of useful prediction.", zh: "模型把世界压缩进权重；智能即有用预测的极限。" }, color: "#ffe09a" },
  { name: { en: "Blockchain & Coordination", zh: "区块链与协调" }, desc: { en: "Shared, tamper-evident ledgers let strangers agree on state — coordination as a data structure.", zh: "共享的、防篡改的账本让陌生人就状态达成一致——协调即一种数据结构。" }, color: "#ff93c2" },
];

/* ───────────────────────────── REALITY FUSE (section 03) ───────────────────────────── */

export interface FuseRow { phys: Bi; bridge: Bi; digital: Bi; }

export const REALITY_FUSE: FuseRow[] = [
  { phys: { en: "Object", zh: "物体" }, bridge: { en: "sensors · QR · RFID", zh: "传感器 · 二维码 · RFID" }, digital: { en: "Digital twin", zh: "数字孪生" } },
  { phys: { en: "Factory", zh: "工厂" }, bridge: { en: "telemetry · control", zh: "遥测 · 控制" }, digital: { en: "Live process model", zh: "实时过程模型" } },
  { phys: { en: "City", zh: "城市" }, bridge: { en: "IoT · cameras · APIs", zh: "物联网 · 摄像头 · 接口" }, digital: { en: "Urban operating system", zh: "城市操作系统" } },
  { phys: { en: "Body", zh: "身体" }, bridge: { en: "wearables · scans", zh: "可穿戴 · 扫描" }, digital: { en: "Health avatar", zh: "健康化身" } },
  { phys: { en: "Money", zh: "货币" }, bridge: { en: "ledgers · tokens", zh: "账本 · 通证" }, digital: { en: "Programmable value", zh: "可编程价值" } },
  { phys: { en: "Land", zh: "土地" }, bridge: { en: "satellites · GIS", zh: "卫星 · 地理信息" }, digital: { en: "Planetary model", zh: "行星模型" } },
];

/* ───────────────────────────── PLANETARY NETWORK (sections 07 & 09) ─────────────────────────────
   Coordinate space is 0..100 in both axes. kind drives color. */

export interface NetNode { id: string; label: Bi; x: number; y: number; kind: "human" | "ai" | "infra" | "core"; }
export const PLANETARY_NET: { nodes: NetNode[]; links: [string, string][] } = {
  nodes: [
    { id: "core", label: { en: "Planetary coordination", zh: "行星协调" }, x: 50, y: 50, kind: "core" },
    { id: "markets", label: { en: "Markets", zh: "市场" }, x: 22, y: 24, kind: "human" },
    { id: "states", label: { en: "States", zh: "国家" }, x: 76, y: 22, kind: "human" },
    { id: "commons", label: { en: "Commons", zh: "公共域" }, x: 84, y: 58, kind: "human" },
    { id: "models", label: { en: "AI models", zh: "AI 模型" }, x: 30, y: 74, kind: "ai" },
    { id: "agents", label: { en: "Agent swarms", zh: "智能体集群" }, x: 64, y: 80, kind: "ai" },
    { id: "sensors", label: { en: "Sensor mesh", zh: "传感网" }, x: 14, y: 52, kind: "infra" },
    { id: "ledgers", label: { en: "Ledgers", zh: "账本" }, x: 50, y: 16, kind: "infra" },
    { id: "energy", label: { en: "Energy grid", zh: "能源网" }, x: 86, y: 40, kind: "infra" },
    { id: "people", label: { en: "Human deliberation", zh: "人类审议" }, x: 48, y: 88, kind: "human" },
  ],
  links: [
    ["core", "markets"], ["core", "states"], ["core", "commons"], ["core", "models"],
    ["core", "agents"], ["core", "sensors"], ["core", "ledgers"], ["core", "energy"],
    ["core", "people"], ["markets", "ledgers"], ["states", "commons"], ["models", "agents"],
    ["models", "sensors"], ["agents", "energy"], ["people", "models"], ["sensors", "ledgers"],
    ["markets", "models"], ["states", "energy"],
  ],
};

/* ───────────────────────────── RECURSIVE UNIFICATION ENGINE (section 10) ─────────────────────────────
   Toggleable domains; each contributes weighted convergence pressure. */

export interface Domain { id: string; name: Bi; short: Bi; weight: number; }
export const DOMAINS: Domain[] = [
  { id: "economics", name: { en: "Economics", zh: "经济" }, short: { en: "market ⊕ plan", zh: "市场 ⊕ 计划" }, weight: 0.11 },
  { id: "cognition", name: { en: "Consciousness", zh: "意识" }, short: { en: "human ⊕ machine", zh: "人 ⊕ 机器" }, weight: 0.11 },
  { id: "ai", name: { en: "Artificial intelligence", zh: "人工智能" }, short: { en: "model ⊕ agent", zh: "模型 ⊕ 智能体" }, weight: 0.10 },
  { id: "digital", name: { en: "Digital systems", zh: "数字系统" }, short: { en: "virtual ⊕ real", zh: "虚拟 ⊕ 真实" }, weight: 0.10 },
  { id: "physical", name: { en: "Physical reality", zh: "物理现实" }, short: { en: "atom ⊕ bit", zh: "原子 ⊕ 比特" }, weight: 0.10 },
  { id: "information", name: { en: "Information theory", zh: "信息论" }, short: { en: "energy ⊕ entropy", zh: "能量 ⊕ 熵" }, weight: 0.10 },
  { id: "quantum", name: { en: "Quantum mechanics", zh: "量子力学" }, short: { en: "probability", zh: "概率" }, weight: 0.09 },
  { id: "relativity", name: { en: "Relativity", zh: "相对论" }, short: { en: "spacetime", zh: "时空" }, weight: 0.09 },
  { id: "governance", name: { en: "Governance", zh: "治理" }, short: { en: "plan ⊕ code", zh: "计划 ⊕ 代码" }, weight: 0.10 },
  { id: "civilization", name: { en: "Civilization", zh: "文明" }, short: { en: "order ⊕ freedom", zh: "秩序 ⊕ 自由" }, weight: 0.10 },
];

export const ENGINE_STATES: { min: number; title: Bi; body: Bi }[] = [
  {
    min: 0,
    title: { en: "Fragmented", zh: "碎裂" },
    body: { en: "Domains run as isolated silos. Each optimises locally; the whole has no shared model of itself. Most of history lives here.", zh: "各领域作为孤立的竖井运行。每个都在局部优化；整体没有关于自身的共享模型。历史的大部分都停留于此。" },
  },
  {
    min: 0.3,
    title: { en: "Linking", zh: "连接中" },
    body: { en: "Bridges appear between domains — data flows, shared protocols, common mathematics. Patterns in one field start predicting another.", zh: "领域之间出现桥梁——数据流动、共享协议、共通的数学。一个领域中的模式开始预测另一个领域。" },
  },
  {
    min: 0.55,
    title: { en: "Integrating", zh: "整合中" },
    body: { en: "Coordination layers couple economics, cognition and infrastructure into feedback loops. The system begins to model and adjust itself.", zh: "协调层把经济、认知与基础设施耦合进反馈回路。系统开始为自身建模并自我调节。" },
  },
  {
    min: 0.8,
    title: { en: "Planetary synthesis", zh: "行星综合" },
    body: { en: "A civilization-scale intelligence: sensing its own state, simulating its own futures, allocating across markets, plans and code at once. Powerful — and only as wise as the values wired into it.", zh: "一个文明尺度的智能：感知自身状态、模拟自身未来、同时在市场、计划与代码之间进行配置。强大——而其智慧程度，仅取决于被接入它的价值。" },
  },
];

/* ───────────────────────────── DUALITY TIMELINE (section 05 / standalone) ───────────────────────────── */

export interface TLItem { era: Bi; duality: Bi; synthesis: Bi; }
export const TIMELINE: TLItem[] = [
  { era: { en: "Antiquity", zh: "古代" }, duality: { en: "Myth ↔ Reason", zh: "神话 ↔ 理性" }, synthesis: { en: "Philosophy — reasoned accounts of the cosmos", zh: "哲学——对宇宙的理性叙述" } },
  { era: { en: "Enlightenment", zh: "启蒙时代" }, duality: { en: "Faith ↔ Empiricism", zh: "信仰 ↔ 经验主义" }, synthesis: { en: "Modern science — testable, cumulative knowledge", zh: "现代科学——可检验、可累积的知识" } },
  { era: { en: "19th century", zh: "十九世纪" }, duality: { en: "Capital ↔ Labour", zh: "资本 ↔ 劳动" }, synthesis: { en: "Welfare state & regulated markets", zh: "福利国家与受监管的市场" } },
  { era: { en: "20th century", zh: "二十世纪" }, duality: { en: "Determinism ↔ Probability", zh: "决定论 ↔ 概率" }, synthesis: { en: "Quantum theory & statistical physics", zh: "量子理论与统计物理" } },
  { era: { en: "Late 20th c.", zh: "二十世纪晚期" }, duality: { en: "Plan ↔ Market", zh: "计划 ↔ 市场" }, synthesis: { en: "Mixed economies everywhere", zh: "无处不在的混合经济" } },
  { era: { en: "Early 21st c.", zh: "二十一世纪初" }, duality: { en: "Human ↔ Machine", zh: "人 ↔ 机器" }, synthesis: { en: "Hybrid cognition & augmented work", zh: "混合认知与增强型劳动" } },
  { era: { en: "Now", zh: "当下" }, duality: { en: "Atoms ↔ Bits", zh: "原子 ↔ 比特" }, synthesis: { en: "Cyber-physical systems", zh: "赛博物理系统" } },
  { era: { en: "Ahead", zh: "前方" }, duality: { en: "Quantum ↔ Relativity", zh: "量子 ↔ 相对论" }, synthesis: { en: "Information-theoretic physics (?)", zh: "信息论物理（？）" } },
];
