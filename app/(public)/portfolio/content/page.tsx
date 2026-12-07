import Link from "next/link"
import { ArrowLeft, ArrowRight, ChartNoAxesCombined, CircleCheck, FileText, Search, Sparkles } from "lucide-react"

import { JsonLd } from "@/components/JsonLd"
import { absoluteUrl, buildMetadata, breadcrumbJsonLd } from "@/lib/site-seo"

export const metadata = buildMetadata({
  title: "Content & Search Portfolio | Tochukwu Nkwocha",
  description:
    "Content strategy, editorial samples and verified 28-day Search Console comparisons across Sure Imports, Tochukwu Tech, Effikos, FAYA, SMA Hope and UnsaidBox.",
  path: "/portfolio/content"
})

type Metric = { label: string; current: string; previous: string; currentValue: number; previousValue: number }
type SiteResult = {
  site: string
  domain: string
  stage: string
  timeline?: string
  note: string
  tint: string
  dot: string
  bar: string
  clicks: Metric
  impressions: Metric
}

const results: SiteResult[] = [
  {
    site: "Sure Imports", domain: "sureimports.com", stage: "Established platform",
    note: "The visibility gain is site-wide. The comparison does not isolate the effect of any article.",
    tint: "from-indigo-500/20 via-violet-500/10 to-transparent", dot: "bg-indigo-500", bar: "bg-indigo-500",
    clicks: { label: "Clicks", current: "1.12K", previous: "945", currentValue: 1120, previousValue: 945 },
    impressions: { label: "Impressions", current: "46.2K", previous: "34.9K", currentValue: 46200, previousValue: 34900 },
  },
  {
    site: "Tochukwu Tech", domain: "tochukwunkwocha.com", stage: "Growing education platform",
    note: "The article set is young; more impressions have not yet translated into proportionate click-through.",
    tint: "from-sky-500/20 via-cyan-500/10 to-transparent", dot: "bg-sky-500", bar: "bg-sky-500",
    clicks: { label: "Clicks", current: "25", previous: "19", currentValue: 25, previousValue: 19 },
    impressions: { label: "Impressions", current: "2.02K", previous: "1.48K", currentValue: 2020, previousValue: 1480 },
  },
  {
    site: "Effikos", domain: "effikos.com", stage: "Recent content rebuild",
    timeline: "Content rebuild resumed: within the three months before 7 December 2026",
    note: "I returned to its content recently. Impressions rose while clicks were essentially flat in this window.",
    tint: "from-emerald-500/20 via-teal-500/10 to-transparent", dot: "bg-emerald-500", bar: "bg-emerald-500",
    clicks: { label: "Clicks", current: "42", previous: "44", currentValue: 42, previousValue: 44 },
    impressions: { label: "Impressions", current: "13.1K", previous: "8.03K", currentValue: 13100, previousValue: 8030 },
  },
  {
    site: "FAYA UK", domain: "myfaya.co.uk", stage: "New market site",
    timeline: "Content work began: within the two months before 7 December 2026",
    note: "Early data from a small base; product and buying-guide visibility is still developing.",
    tint: "from-orange-500/20 via-rose-500/10 to-transparent", dot: "bg-orange-500", bar: "bg-orange-500",
    clicks: { label: "Clicks", current: "5", previous: "1", currentValue: 5, previousValue: 1 },
    impressions: { label: "Impressions", current: "438", previous: "66", currentValue: 438, previousValue: 66 },
  },
  {
    site: "FAYA Nigeria", domain: "myfaya.ng", stage: "New market site",
    timeline: "Content work began: within the two months before 7 December 2026",
    note: "Early data from a very small base; the first click appeared in this comparison window.",
    tint: "from-amber-500/20 via-orange-500/10 to-transparent", dot: "bg-amber-500", bar: "bg-amber-500",
    clicks: { label: "Clicks", current: "1", previous: "0", currentValue: 1, previousValue: 0 },
    impressions: { label: "Impressions", current: "440", previous: "11", currentValue: 440, previousValue: 11 },
  },
  {
    site: "SMA Hope", domain: "smahope.org", stage: "Recent content work",
    timeline: "Content work began: within the two months before 7 December 2026",
    note: "Education and support content is recent; these are early search signals, not a long-term trend.",
    tint: "from-rose-500/20 via-pink-500/10 to-transparent", dot: "bg-rose-500", bar: "bg-rose-500",
    clicks: { label: "Clicks", current: "12", previous: "2", currentValue: 12, previousValue: 2 },
    impressions: { label: "Impressions", current: "1.64K", previous: "25", currentValue: 1640, previousValue: 25 },
  },
  {
    site: "UnsaidBox", domain: "unsaidbox.com", stage: "Early product site",
    timeline: "First article published: 7 October 2026, 00:40 BST (6 October UTC)",
    note: "Content publishing began in October 2026. Clicks rose while total impressions fell.",
    tint: "from-fuchsia-500/20 via-purple-500/10 to-transparent", dot: "bg-fuchsia-500", bar: "bg-fuchsia-500",
    clicks: { label: "Clicks", current: "18", previous: "5", currentValue: 18, previousValue: 5 },
    impressions: { label: "Impressions", current: "262", previous: "710", currentValue: 262, previousValue: 710 },
  }
]

const caseStudies = [
  {
    number: "01", label: "COMPLEX COMMERCE · SURE IMPORTS", title: "Make the buyer's next decision clear",
    challenge: "A reader searching for a Chinese supplier, a safe payment method or a way to order from 1688 needs more than a polished service page. They need the risks, the sequence of decisions and the practical next step.",
    work: "I connect query evidence to distinct guides, supplier-intelligence services and the order walkthrough. Editorial audits look for weak claims, broken paths, duplicated intent and missed internal links before adding more content.",
    proof: [
      { label: "Supplier payment guide", href: "https://www.sureimports.com/blog/how-to-pay-chinese-suppliers-from-nigeria-safely-in-2026" },
      { label: "1688 buying-agent guide", href: "https://www.sureimports.com/blog/1688-buying-agent-in-nigeria-what-a-good-agent-should-actually-do" },
      { label: "Order walkthrough", href: "https://www.sureimports.com/buy-from-chinese-websites/video" }
    ]
  },
  {
    number: "02", label: "AI EDUCATION · TOCHUKWU TECH", title: "Turn abstract AI advice into useful practice",
    challenge: "Generic AI content can earn impressions without helping someone decide what to do. Readers need worked methods, responsible-use boundaries and routes to a real project or course.",
    work: "I built a structured article library around learners, teachers, teams and founders. I use Search Console and full-content audits to distinguish articles by intent, repair discovery gaps and improve what a reader can actually use.",
    proof: [
      { label: "AI output verification", href: "https://www.tochukwunkwocha.com/blog/how-to-check-ai-output-before-you-trust-it" },
      { label: "Editorial voice with AI", href: "https://www.tochukwunkwocha.com/blog/how-to-use-ai-to-create-social-media-content-without-sounding-generic" },
      { label: "Project-based course", href: "https://www.tochukwunkwocha.com/courses/prompt-to-profit" }
    ]
  },
  {
    number: "03", label: "EDUCATION & TOOLS · EFFIKOS", title: "Explain the calculation before asking for the click",
    challenge: "A GPA or CGPA tool only earns trust when students can understand its inputs, method and limits. An opportunity page also needs clear eligibility and useful context.",
    work: "I recently refreshed Effikos content around student questions, worked examples and calculator journeys. The methodology page makes the calculation rules explicit; the articles lead into the tools where they are useful.",
    proof: [
      { label: "GPA worked examples", href: "https://www.effikos.com/how-to-calculate-gpa-and-cgpa-in-a-nigerian-university/" },
      { label: "Calculation methodology", href: "https://www.effikos.com/methodology" }
    ]
  },
  {
    number: "04", label: "PRODUCT EDUCATION · FAYA", title: "Make the product page answer the buying question",
    challenge: "A charging accessory needs clear specifications, compatibility and market-specific buying information. The UK and Nigerian sites serve different customers and should not blur those details.",
    work: "I shaped product and guide content around practical use, care and purchase decisions, with localized storefronts and an editorial CMS for future education content.",
    proof: [
      { label: "FAYA UK", href: "https://myfaya.co.uk" },
      { label: "FAYA Nigeria", href: "https://myfaya.ng" }
    ]
  },
  {
    number: "05", label: "TRUST & SUPPORT · SMA HOPE / UNSAIDBOX", title: "Write with the right boundaries",
    challenge: "Health support and anonymous feedback both demand precise, empathetic language. A useful explanation should make privacy, eligibility and limitations easy to understand.",
    work: "For SMA Hope, my recent content work focuses on clear educational and support journeys. For UnsaidBox, I wrote product and privacy explanations around the actual consent and follow-up behavior of the platform.",
    proof: [
      { label: "SMA Hope", href: "https://smahope.org" },
      { label: "First published article", href: "https://unsaidbox.com/blog/how-to-create-an-anonymous-feedback-form" },
      { label: "UnsaidBox privacy and safety", href: "https://unsaidbox.com/safety" }
    ]
  }
]

function MetricBars({ metric, bar }: { metric: Metric; bar: string }) {
  const max = Math.max(metric.currentValue, metric.previousValue, 1)
  return <div>
    <div className="flex items-baseline justify-between gap-4"><h4 className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">{metric.label}</h4><span className="font-heading text-2xl font-bold tabular-nums">{metric.current}</span></div>
    <div className="mt-3 space-y-2 text-xs text-muted-foreground">
      <div className="grid grid-cols-[4.5rem_1fr_3.5rem] items-center gap-2"><span>Current</span><div className="h-2.5 rounded-full bg-foreground/10"><div className={`h-2.5 rounded-full ${bar}`} style={{ width: `${Math.max(4, metric.currentValue / max * 100)}%` }} /></div><span className="text-right font-semibold tabular-nums text-foreground">{metric.current}</span></div>
      <div className="grid grid-cols-[4.5rem_1fr_3.5rem] items-center gap-2"><span>Previous</span><div className="h-2.5 rounded-full bg-foreground/10"><div className="h-2.5 rounded-full bg-foreground/35" style={{ width: `${metric.previousValue ? Math.max(4, metric.previousValue / max * 100) : 0}%` }} /></div><span className="text-right font-semibold tabular-nums text-foreground">{metric.previous}</span></div>
    </div>
  </div>
}

const contentJsonLd = {
  "@context": "https://schema.org", "@type": "CollectionPage", name: "Content and search portfolio of Tochukwu Nkwocha",
  url: absoluteUrl("/portfolio/content"), description: "Published content examples and verified Search Console comparisons.",
  about: { "@type": "Person", name: "Tochukwu Nkwocha", url: absoluteUrl("/about#tochukwu-nkwocha") },
  hasPart: caseStudies.flatMap((study) => study.proof.map((item) => ({ "@type": "CreativeWork", name: item.label, url: item.href })))
}

export default function ContentPortfolioPage() {
  return <main>
    <JsonLd data={[contentJsonLd, breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Portfolio", path: "/portfolio" }, { name: "Content & search", path: "/portfolio/content" }])]} />

    <section className="relative overflow-hidden bg-brand-ink text-white">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:32px_32px]" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-sky/15 blur-[150px]" />
      <div className="site-container relative pb-20 pt-14 lg:pb-28 lg:pt-20">
        <Link href="/portfolio" className="inline-flex items-center gap-2 text-sm font-semibold text-sky-300 no-underline hover:text-white"><ArrowLeft className="h-4 w-4" /> Full portfolio</Link>
        <p className="mt-12 text-xs font-bold uppercase tracking-[0.22em] text-sky-300">Tochukwu Nkwocha / content & search</p>
        <h1 className="mt-6 max-w-5xl font-heading text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">Useful content.<br /><span className="text-sky-300">A measurable path to discovery.</span></h1>
        <p className="mt-8 max-w-3xl text-lg leading-relaxed text-slate-300 sm:text-xl">I work at the point where complex products, audience questions and search behavior meet. I research the decision, shape the editorial answer, connect it to the product journey and use real data to decide what to improve next.</p>
        <div className="mt-10 flex flex-wrap gap-3"><a href="#work" className="btn-inverse inline-flex items-center gap-2 px-5 py-3">See the work <ArrowRight className="h-4 w-4" /></a><a href="#results" className="btn-inverse-secondary inline-flex items-center gap-2 px-5 py-3">See verified results <ChartNoAxesCombined className="h-4 w-4" /></a></div>
      </div>
    </section>

    <section className="border-b border-border bg-card py-9"><div className="site-container grid gap-5 md:grid-cols-3 md:gap-10">{[
      [Search,"Find the question","Search Console, audience needs and the real product journey define the brief."],
      [FileText,"Make the answer useful","Original structure, clear claims, examples, internal links and a next step that fits the intent."],
      [CircleCheck,"Check the result","Editorial QA, technical SEO, indexing, page behavior and a measured follow-up cycle."]
    ].map(([Icon,title,detail])=>{const IconComponent=Icon as typeof Search;return <div key={title as string} className="flex gap-3"><span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"><IconComponent className="h-5 w-5" /></span><div><h2 className="font-heading text-base font-bold">{title as string}</h2><p className="mt-1 text-sm leading-relaxed text-muted-foreground">{detail as string}</p></div></div>})}</div></section>

    <section id="work" className="scroll-mt-24 bg-background py-20 lg:py-28"><div className="site-container">
      <div className="max-w-3xl"><p className="eyebrow">Published work</p><h2 className="mt-4 font-heading text-4xl font-bold tracking-tight sm:text-5xl">The problem, the editorial decision and the live example.</h2><p className="mt-5 text-lg leading-relaxed text-muted-foreground">These are different content jobs. Each example is linked to a published page or product journey so you can assess the work directly.</p></div>
      <div className="mt-12 grid gap-6 lg:grid-cols-2">{caseStudies.map((study)=><article key={study.number} className="flex flex-col rounded-3xl border border-border bg-card p-7 shadow-sm sm:p-9"><p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-primary"><span className="font-mono text-muted-foreground">{study.number}</span>{study.label}</p><h3 className="mt-5 font-heading text-2xl font-bold tracking-tight sm:text-3xl">{study.title}</h3><p className="mt-5 text-sm leading-relaxed text-muted-foreground"><strong className="text-foreground">The reader problem. </strong>{study.challenge}</p><p className="mt-4 text-sm leading-relaxed text-muted-foreground"><strong className="text-foreground">My work. </strong>{study.work}</p><div className="mt-auto flex flex-wrap gap-x-5 gap-y-3 border-t border-border pt-6">{study.proof.map((item) => { const href = item.href.startsWith("https://www.tochukwunkwocha.com/") ? item.href.replace("https://www.tochukwunkwocha.com", "") : item.href; return <Link key={item.href} href={href} className="brand-focus inline-flex items-center gap-1.5 text-sm font-bold text-primary underline decoration-primary/30 underline-offset-4 hover:text-foreground">{item.label}<ArrowRight className="h-4 w-4" /></Link> })}</div></article>)}</div>
    </div></section>

    <section id="results" className="scroll-mt-24 bg-[#f5f7fb] py-20 dark:bg-[#0c1426] lg:py-28"><div className="site-container">
      <div className="max-w-4xl"><p className="eyebrow">Google Search Console · Web search</p><h2 className="mt-4 font-heading text-4xl font-bold tracking-tight sm:text-5xl">What the last 28 days actually show.</h2><p className="mt-5 text-lg leading-relaxed text-muted-foreground">8 November–5 December 2026 compared with 11 October–7 November 2026, read from the verified domain properties on 7 December 2026. These are site-level observations, not a claim that one article caused the change. The work timelines shown below are approximate, based on when I began or resumed content work; they are not site launch dates. New sites have small baselines, so changes in a few clicks need careful interpretation.</p></div>
      <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">{results.map((site)=><article key={site.domain} className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-7"><div className={`pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-br ${site.tint}`} aria-hidden="true" /><div className="relative"><div className="flex items-start justify-between gap-3"><div><p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground"><span className={`h-2 w-2 rounded-full ${site.dot}`} />{site.stage}</p><h3 className="mt-3 font-heading text-2xl font-bold">{site.site}</h3><p className="mt-1 text-sm text-muted-foreground">{site.domain}</p>{site.timeline && <p className="mt-3 max-w-xs rounded-lg border border-border/80 bg-background/70 px-3 py-2 text-xs font-medium leading-relaxed text-foreground">{site.timeline}</p>}</div><ChartNoAxesCombined className="mt-1 h-5 w-5 text-muted-foreground" aria-hidden="true" /></div><div className="mt-7 space-y-7"><MetricBars metric={site.clicks} bar={site.bar} /><MetricBars metric={site.impressions} bar={site.bar} /></div><div className="mt-7 border-t border-border pt-5"><p className="text-xs leading-relaxed text-muted-foreground">{site.note}</p></div></div></article>)}</div>
      <p className="mt-7 max-w-4xl text-xs leading-relaxed text-muted-foreground">Figures are rounded as displayed by Search Console. “Previous” refers to the immediately preceding 28 days.</p>
    </div></section>

    <section className="bg-background py-20 lg:py-24"><div className="site-container grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-20"><div><p className="eyebrow">How I use AI</p><h2 className="mt-4 font-heading text-3xl font-bold tracking-tight sm:text-4xl">Speed, with an editorial standard.</h2><p className="mt-5 text-base leading-relaxed text-muted-foreground">AI helps me explore angles, structure research, prototype content and visuals, and check technical implementation. The published point of view, factual claims, audience fit and final quality stay under my review. I compare the result against search and product evidence instead of treating generated copy as finished work.</p></div><div className="rounded-3xl border border-border bg-card p-8 shadow-sm"><div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary"><Sparkles className="h-6 w-6" /></div><h3 className="mt-5 font-heading text-2xl font-bold">The improvement loop</h3><ol className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground"><li><strong className="text-foreground">1. Research:</strong> find the audience question and where the existing site does not answer it.</li><li><strong className="text-foreground">2. Assign intent:</strong> give each page one clear job and connect related pages without duplicated targets.</li><li><strong className="text-foreground">3. Publish carefully:</strong> verify the claim, page structure, links, images and next step.</li><li><strong className="text-foreground">4. Measure:</strong> compare queries, pages, clicks, impressions and indexing; improve what the evidence supports.</li></ol></div></div></section>

    <section className="bg-[#111d35] py-20 text-white"><div className="site-container flex flex-col gap-8 md:flex-row md:items-end md:justify-between"><div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-300">More than a writing sample</p><h2 className="mt-4 font-heading text-3xl font-bold text-white sm:text-4xl">Content works best when the product, search intent and reader's next step agree.</h2><p className="mt-5 text-base leading-relaxed text-slate-300">The full portfolio shows the platforms and engineering work behind these journeys.</p></div><Link href="/portfolio" className="btn-inverse inline-flex shrink-0 items-center justify-center gap-2 px-5 py-3">Explore the full portfolio <ArrowRight className="h-4 w-4" /></Link></div></section>
  </main>
}
