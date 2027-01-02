"use client";

import { ReactNode } from "react";
import { LangProvider, LangToggle, T, useLang } from "./lang";
import { SECTIONS, PANELS, CONVERGENCES } from "./content";
import ConvergenceField from "./ConvergenceField";
import ConvergenceDial from "./ConvergenceDial";
import CognitionCompare from "./CognitionCompare";
import RealityFuse from "./RealityFuse";
import SpacetimeQuantum from "./SpacetimeQuantum";
import InfoFlow from "./InfoFlow";
import PlanetaryNetwork from "./PlanetaryNetwork";
import DualityTimeline from "./DualityTimeline";
import ConvergenceRadar from "./ConvergenceRadar";
import RecursiveEngine from "./RecursiveEngine";

function ConceptPanels({ id }: { id: string }) {
  const { lang } = useLang();
  const set = PANELS[id];
  if (!set) return null;
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {set.map((c, i) => (
        <div key={i} className="panel rounded-xl p-5">
          <div key={lang} className={`display text-lg text-gold-300 lang-fade ${lang === "zh" ? "zh" : ""}`}>{c.t[lang]}</div>
          <p key={`d-${lang}`} className={`mt-2 text-sm leading-relaxed text-ink-300 lang-fade ${lang === "zh" ? "zh" : ""}`}>{c.d[lang]}</p>
        </div>
      ))}
    </div>
  );
}

const VIS: Record<string, ReactNode> = {
  capital: <ConceptPanels id="capital" />,
  mind: <CognitionCompare />,
  worlds: <RealityFuse />,
  physics: <SpacetimeQuantum />,
  civsynth: (
    <div className="space-y-12">
      <ConceptPanels id="civsynth" />
      <DualityTimeline />
    </div>
  ),
  info: <InfoFlow />,
  governance: <ConceptPanels id="governance" />,
  metacons: <ConceptPanels id="metacons" />,
  fusion: <PlanetaryNetwork />,
};

function Header() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between border-b border-ink-100/10 bg-void-950/80 px-5 py-3 backdrop-blur md:px-9">
      <div className="flex items-center gap-3">
        <div className="grid h-8 w-8 place-items-center rounded-md border border-gold-500/30 bg-void-800">
          <svg viewBox="0 0 32 32" className="h-5 w-5">
            <circle cx="16" cy="16" r="3.2" fill="#f5cb5c" />
            <path d="M16 16 C 7 9, 7 23, 16 16" fill="none" stroke="#33cfe8" strokeWidth="1.5" />
            <path d="M16 16 C 25 9, 25 23, 16 16" fill="none" stroke="#ff5d9e" strokeWidth="1.5" />
          </svg>
        </div>
        <div className="leading-tight">
          <div className="display text-base text-ink-50">The Great Convergence</div>
          <div className="zh text-[0.6rem] text-ink-500">大融合</div>
        </div>
      </div>
      <nav className="hidden gap-5 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-ink-500 lg:flex">
        <a href="#dial" className="hover:text-gold-400">Convergences</a>
        <a href="#mind" className="hover:text-gold-400">Mind</a>
        <a href="#physics" className="hover:text-gold-400">Physics</a>
        <a href="#info" className="hover:text-gold-400">Information</a>
        <a href="#model" className="hover:text-gold-400">Model</a>
        <a href="#grand" className="hover:text-gold-400">Engine</a>
      </nav>
      <div className="flex items-center gap-3">
        <LangToggle />
        <a href="https://psyverse.fun" className="hidden font-mono text-[0.6rem] uppercase tracking-[0.18em] text-flux-500 hover:text-gold-400 sm:block">← Psyverse</a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <div className="absolute inset-0 z-0">
        <ConvergenceField />
      </div>
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-void-950/30 via-transparent to-void-950" />
      <div className="relative z-20 mx-auto w-full max-w-6xl px-6 md:px-12">
        <div className="label-mono">Psyverse · the great convergence</div>
        <div className="mt-2 font-mono text-[0.6rem] uppercase tracking-[0.3em] text-ink-500">
          EN · 中文 · economics × consciousness × reality × physics
        </div>
        <h1 className="display mt-6 text-5xl leading-[0.94] text-ink-50 md:text-8xl">
          The Great <span className="spark-text">Convergence</span>
        </h1>
        <h2 className="zh mt-3 text-3xl text-ink-200 md:text-5xl">大融合</h2>

        <p className="mt-9 max-w-2xl font-serif text-lg leading-relaxed text-ink-100 md:text-xl">
          <T v={{
            en: "Four of history's great oppositions are no longer behaving like opposites. Capitalism and socialism, machine and human minds, the digital and the physical, quantum mechanics and relativity — each is resolving not by one pole defeating the other, but by merging into something of a higher order. This is an atlas of that merger.",
            zh: "历史上四大对立，已不再表现得像对立。资本主义与社会主义、机器与人类的心智、数字与物理、量子力学与相对论——每一组都在化解，却非靠一极击败另一极，而是融合为某种更高阶之物。这是一张关于那场融合的图志。",
          }} />
        </p>

        <div className="mt-10 max-w-2xl panel rounded-lg p-6">
          <div className="label-mono">Central thesis · 核心论点</div>
          <p className="mt-3 font-serif text-xl leading-relaxed text-ink-50 md:text-2xl">
            <T v={{
              en: "The future may belong not to pure ideologies, but to synthesis architectures.",
              zh: "未来或许不属于纯粹的意识形态，而属于综合的架构。",
            }} />
          </p>
        </div>

        <div className="mt-12 flex flex-wrap gap-x-8 gap-y-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ink-500">
          <span>4 convergences · 四大融合</span>
          <span>10 systems · 十大系统</span>
          <span>synthesis · information · coordination · emergence</span>
        </div>
      </div>
    </section>
  );
}

function SectionBlock({ s, vis }: { s: (typeof SECTIONS)[number]; vis?: ReactNode }) {
  return (
    <section id={s.id} className="relative border-t border-ink-100/8 px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="label-mono"><T v={s.kicker} /></div>
        <div className="mt-3 flex items-baseline gap-4">
          <span className="display text-5xl text-gold-500/30">{s.num}</span>
          <div>
            <h2 className="display text-3xl text-ink-50 md:text-5xl"><T v={s.title} /></h2>
            <h3 className="mt-1 text-base text-flux-500 md:text-lg"><T v={s.sub} /></h3>
          </div>
        </div>
        <div className="mt-5 h-px rule-gold opacity-60" />
        <p className="mt-8 max-w-3xl font-serif text-lg leading-relaxed text-ink-200"><T v={s.body} /></p>
        {vis && <div className="mt-12">{vis}</div>}
      </div>
    </section>
  );
}

function Body() {
  const { lang } = useLang();
  const grand = SECTIONS.find((s) => s.id === "grand")!;
  const rest = SECTIONS.filter((s) => s.id !== "grand");

  return (
    <main className="relative bg-void-950 text-ink-100">
      <Header />
      <Hero />

      {/* ticker */}
      <div className="border-y border-ink-100/10 bg-void-900 py-2.5 overflow-hidden">
        <div className="whitespace-nowrap font-mono text-[0.65rem] uppercase tracking-[0.3em] text-gold-400/80">
          {(lang === "zh"
            ? "市场 ⊕ 计划 · 人 ⊕ 机器 · 原子 ⊕ 比特 · 量子 ⊕ 时空 · 自由 ⊕ 平等 · 个体 ⊕ 集体 · 决定论 ⊕ 概率 · 能量 ⊕ 信息 · 未来属于综合的架构 · "
            : "MARKET ⊕ PLAN · HUMAN ⊕ MACHINE · ATOMS ⊕ BITS · QUANTUM ⊕ SPACETIME · FREEDOM ⊕ EQUALITY · INDIVIDUAL ⊕ COLLECTIVE · DETERMINISM ⊕ PROBABILITY · ENERGY ⊕ INFORMATION · THE FUTURE BELONGS TO SYNTHESIS · ").repeat(2)}
        </div>
      </div>

      {/* Feature — the four great convergences (interactive) */}
      <section id="dial" className="relative border-t border-ink-100/8 px-6 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="label-mono">The four convergences · 四大融合</div>
          <h2 className="display mt-3 text-4xl text-ink-50 md:text-5xl">
            <T v={{ en: "Slide between the poles", zh: "在两极之间滑动" }} />
          </h2>
          <p className="mt-6 max-w-3xl font-serif text-lg leading-relaxed text-ink-200">
            <T v={{
              en: "Each convergence is a spectrum, not a switch. Pick one and move between its two poles — at the extremes sit the pure forms; near the centre, a synthesis appears that is more than the average of the two. The same shape recurs in all four.",
              zh: "每一场融合都是一条光谱，而非一个开关。选择其一，在它的两极之间移动——极端处坐落着纯粹的形态；靠近中心，则浮现出一种综合，多于二者的平均。同样的形状，在四场融合中反复出现。",
            }} />
          </p>
          <div className="mt-10"><ConvergenceDial /></div>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {CONVERGENCES.map((c) => (
              <a key={c.id} href={`#${c.id === "economics" ? "capital" : c.id === "reality" ? "worlds" : c.id}`} className="panel rounded-lg p-3 text-center">
                <div className="font-mono text-[0.6rem] text-gold-400/70">{c.index}</div>
                <div className="mt-1 text-xs leading-tight text-ink-200"><T v={c.name} /></div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Sections 01–09 */}
      {rest.map((s) => (
        <SectionBlock key={s.id} s={s} vis={VIS[s.id]} />
      ))}

      {/* Meta-model — the convergence index radar */}
      <section id="model" className="relative border-t border-ink-100/8 px-6 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="label-mono">Meta-model · 元模型</div>
          <h2 className="display mt-3 text-4xl text-ink-50 md:text-5xl">
            <T v={{ en: "The Convergence Index", zh: "融合指数" }} />
          </h2>
          <p className="mt-6 max-w-3xl font-serif text-lg leading-relaxed text-ink-200">
            <T v={{
              en: "If convergence is a measurable property, it has components. Score a civilization across seven capacities — information density, coordination capacity, intelligence integration, reality simulation, energy efficiency, network complexity, systemic synthesis — and its distinctive shape appears. The industrial age, the information age and a projected synthesis civilization trace very different polygons.",
              zh: "如果融合是一种可度量的性质，它便有其组分。把一个文明在七种容量上打分——信息密度、协调能力、智能整合、现实模拟、能量效率、网络复杂度、系统综合——它独特的形状便会显现。工业时代、信息时代，以及一个被推演出的综合文明，描出截然不同的多边形。",
            }} />
          </p>
          <div className="mt-6 max-w-3xl rounded-lg border border-gold-500/20 bg-void-900/50 p-4 font-mono text-[0.7rem] leading-relaxed text-gold-300/90">
            {lang === "zh"
              ? "文明融合 = 信息密度 + 协调能力 + 智能整合 + 现实模拟 + 能量效率 + 网络复杂度 + 系统综合"
              : "Civilizational Convergence = Information Density + Coordination Capacity + Intelligence Integration + Reality Simulation + Energy Efficiency + Network Complexity + Systemic Synthesis"}
          </div>
          <div className="mt-12"><ConvergenceRadar /></div>
        </div>
      </section>

      {/* Section 10 — the grand unification engine */}
      <section id={grand.id} className="relative border-t border-ink-100/8 px-6 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="label-mono"><T v={grand.kicker} /></div>
          <div className="mt-3 flex items-baseline gap-4">
            <span className="display text-5xl text-gold-500/30">{grand.num}</span>
            <div>
              <h2 className="display text-3xl text-ink-50 md:text-5xl"><T v={grand.title} /></h2>
              <h3 className="mt-1 text-base text-flux-500 md:text-lg"><T v={grand.sub} /></h3>
            </div>
          </div>
          <div className="mt-5 h-px rule-gold opacity-60" />
          <p className="mt-8 max-w-3xl font-serif text-lg leading-relaxed text-ink-200"><T v={grand.body} /></p>
          <div className="mt-12"><RecursiveEngine /></div>
        </div>
      </section>

      {/* Closing */}
      <section className="relative border-t border-ink-100/8 px-6 py-32 md:px-12">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="display text-4xl leading-snug text-ink-50 md:text-6xl">
            <T v={{ en: "The deep tendency of complex systems is to synthesise.", zh: "复杂系统的深层倾向，是去综合。" }} />
          </h2>
          <p className="mx-auto mt-8 max-w-2xl font-serif text-lg leading-relaxed text-ink-300">
            <T v={{
              en: "The future may not belong to pure capitalism or pure socialism, pure biology or pure machines, pure physicality or any single theory of physics. It may belong to the integration of intelligence, information, coordination, consciousness and reality itself. Integration is not guaranteed — it can fail, concentrate power, or collapse. The task of this century is to do it on purpose, and well.",
              zh: "未来或许不属于纯粹的资本主义或纯粹的社会主义，不属于纯粹的生物或纯粹的机器，不属于纯粹的物质性，也不属于任何单一的物理理论。它或许属于智能、信息、协调、意识，以及现实本身的整合。整合并非注定——它可以失败、可以集中权力、可以崩塌。本世纪的任务，是有意地、并且出色地去完成它。",
            }} />
          </p>
          <div className="mx-auto mt-10 max-w-xl rounded-lg border border-gold-500/25 bg-void-900 p-5">
            <p className="text-xs leading-relaxed text-ink-500">
              <T v={{
                en: "A conceptual, educational resource synthesising economics, cognitive science, computer science, information theory and physics. Interpretive, not the last word — every convergence here remains an open scientific and philosophical question.",
                zh: "一份概念性、教育性的资料，综合了经济学、认知科学、计算机科学、信息论与物理学。它是诠释，而非定论——此处的每一场融合，都仍是开放的科学与哲学问题。",
              }} />
            </p>
          </div>
          <div className="mx-auto mt-12 h-px w-40 rule-gold" />
          <p className="mt-6 font-mono text-[0.6rem] uppercase tracking-[0.4em] text-flux-500/70">
            The Great Convergence · 大融合 · Psyverse · 2026
          </p>
        </div>
      </section>

      {/* SOVEREIGN INFRASTRUCTURE FUNNEL */}
      <section className="px-6 pb-16 md:px-12">
        <div className="mx-auto max-w-5xl rounded-xl border border-gold-400/20 bg-void-900/70 p-6 md:p-8">
          <div className="font-mono text-[0.62rem] uppercase tracking-[0.28em] text-gold-400 mb-2">
            {lang === "zh" ? "独立建设者主权基础设施" : "SOVEREIGN INFRASTRUCTURE"}
          </div>
          <h2 className="text-2xl md:text-3xl font-semibold text-ink-100 mb-3">
            {lang === "zh" ? "别再让 12% 平台抽成吞噬你的现金流" : "Stop Losing $400+/mo on 12% Platform Fees"}
          </h2>
          <p className="text-sm text-ink-300 leading-relaxed mb-5">
            {lang === "zh"
              ? "别再让 12% 平台抽成吞噬你的现金流：经过 29 天 180 轮实测 131 款在线工具，所以我们将 131 个 MCP/x402 接口、129 套自托管源码包（$59 对比 $2,651 立省 $2,592）与 18 万字《现实主权》数字版（¥99 / $29）直接打包交付，利润 100% 归你。"
              : "After 29 days testing 131 live tools across 180 runs, we open-sourced all 131 MCP/x402 APIs and bundled 129 self-hosted kits ($59 vs $2,651 — save $2,592) plus the 180k-word Reality Sovereignty Digital OS ($29), so 100% margin stays yours."}
          </p>
          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            <a href="https://psyverse.fun/pay?sku=master&src=great-convergence&sku=master#checkout" target="_blank" rel="noopener noreferrer" className="block rounded-lg border border-gold-400/20 bg-void-950/80 p-4 hover:border-gold-400/60 transition-colors">
              <div className="font-mono text-[0.6rem] uppercase tracking-wider text-gold-400">{lang === "zh" ? "旗舰著作 · ¥99 / $29" : "FLAGSHIP TREATISE · $29 / ¥99"}</div>
              <div className="text-base font-medium text-ink-100 mt-1">{lang === "zh" ? "《现实主权》五卷本数字自贩机 →" : "Reality Sovereignty Digital Edition →"}</div>
            </a>
            <a href="https://psyverse.fun/pay?sku=master&src=great-convergence&sku=sovereign-ai#arsenal" target="_blank" rel="noopener noreferrer" className="block rounded-lg border border-flux-500/25 bg-void-950/80 p-4 hover:border-flux-500/60 transition-colors">
              <div className="font-mono text-[0.6rem] uppercase tracking-wider text-flux-400">{lang === "zh" ? "生产源码合辑 · $59 对比 $2,651" : "PRODUCTION BUNDLE · $59 VS $2,651"}</div>
              <div className="text-base font-medium text-ink-100 mt-1">{lang === "zh" ? "Sovereign AI Hub（131 工具 · 129 源码包）→" : "Sovereign AI Hub (131 Tools · 129 Kits) →"}</div>
            </a>
          </div>
          <div className="flex flex-wrap gap-5 font-mono text-xs text-ink-400">
            <a href="https://sovereign-ai.psyverse.fun/?src=great-convergence" target="_blank" rel="noopener noreferrer" className="hover:text-gold-300">{lang === "zh" ? "Sovereign AI Hub（131 工具）↗" : "Sovereign AI Hub (131 APIs) ↗"}</a>
            <a href="https://sovereign-ai.psyverse.fun/?tier=starter&src=great-convergence#bundle-checkout" target="_blank" rel="noopener noreferrer" className="hover:text-gold-300">{lang === "zh" ? "$9 核心 5 件套体验包 ↗" : "$9 Top-5 Starter Pack ↗"}</a>
            <a href="https://ai-for-money.psyverse.fun/?src=great-convergence" target="_blank" rel="noopener noreferrer" className="hover:text-gold-300">{lang === "zh" ? "AI 搞钱实战配方库 ↗" : "AI for Money Playbooks ↗"}</a>
            <a href="https://psyverse.fun/payment?src=great-convergence" target="_blank" rel="noopener noreferrer" className="hover:text-gold-300">{lang === "zh" ? "官方收款通道（微信 · 支付宝 · USDC · PayPal）↗" : "Official Settlement (WeChat · Alipay · USDC · PayPal) ↗"}</a>
          </div>
        </div>
      </section>

      <footer className="border-t border-ink-100/10 bg-void-950 px-6 py-16 md:px-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 md:grid-cols-3">
          <div>
            <div className="display text-xl text-ink-50">The Great Convergence</div>
            <div className="zh mt-1 text-sm text-ink-300">大融合</div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-500">
              <T v={{ en: "Capitalism & socialism, AI & human consciousness, digital & physical reality, quantum mechanics & relativity — and the synthesis architectures rising between them.", zh: "资本主义与社会主义、AI 与人类意识、数字与物理现实、量子力学与相对论——以及在它们之间崛起的综合架构。" }} />
            </p>
          </div>
          <div>
            <div className="label-mono">Systems · 系统</div>
            <ul className="mt-4 space-y-1.5 font-mono text-[0.65rem] uppercase tracking-[0.15em] text-ink-500">
              {SECTIONS.slice(0, 6).map((s) => (
                <li key={s.id}><a href={`#${s.id}`} className="hover:text-gold-400">{s.num} · <T v={s.title} /></a></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="label-mono">Companion archives</div>
            <ul className="mt-4 space-y-1.5 text-sm text-ink-300">
              <li><a href="https://civilization-kernel.psyverse.fun" className="hover:text-gold-300">Civilization Kernel · 文明内核</a></li>
              <li><a href="https://token-civilization.psyverse.fun" className="hover:text-gold-300">Token Civilization · 通证文明</a></li>
              <li><a href="https://reality-stack.psyverse.fun" className="hover:text-gold-300">Reality Stack · 现实栈</a></li>
              <li className="pt-3"><a href="https://psyverse.fun" className="text-flux-500 hover:text-gold-300">↩ All Psyverse archives</a></li>
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-12 h-px max-w-7xl rule-gold" />
        <div className="mx-auto mt-6 flex max-w-7xl items-center justify-between text-[0.58rem] uppercase tracking-[0.3em] text-ink-500">
          <div>© 2026 Gewenbo · Psyverse</div>
          <div>EN · 中文 · educational</div>
        </div>
      </footer>
    </main>
  );
}

export default function GreatConvergence() {
  return (
    <LangProvider>
      <Body />
    </LangProvider>
  );
}
