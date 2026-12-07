import Image from "next/image"
import Link from "next/link"
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Code2,
  Compass,
  GraduationCap,
  Layers3,
  MessageCircle,
  Search,
  ShieldCheck,
  ShoppingBag
} from "lucide-react"

import { JsonLd } from "@/components/JsonLd"
import { absoluteUrl, buildMetadata, breadcrumbJsonLd } from "@/lib/site-seo"

export const metadata = buildMetadata({
  title: "Portfolio | Tochukwu Nkwocha — Products, Content & Search",
  description:
    "Explore digital products built by Tochukwu Nkwocha across cross-border commerce, education, consumer retail and community tools, alongside his content and search work.",
  path: "/portfolio"
})

const projects = [
  {
    number: "01",
    name: "Sure Imports",
    domain: "sureimports.com",
    category: "Cross-border commerce",
    color: "from-indigo-500/25 via-violet-500/10 to-transparent",
    dot: "bg-indigo-400",
    icon: Compass,
    summary: "A platform that helps customers source, buy and ship products from China with clearer decisions at each step.",
    built: "Procurement and sourcing journeys, supplier intelligence, gadget and car catalogues, customer dashboards, support flows, and an editorial system that connects search questions to the service that answers them.",
    stack: ["Next.js", "React", "TypeScript", "Prisma", "MySQL", "Cloudinary"],
    href: "https://www.sureimports.com"
  },
  {
    number: "02",
    name: "FAYA",
    domain: "myfaya.co.uk · myfaya.ng",
    category: "Two-market product commerce",
    color: "from-orange-500/25 via-rose-500/10 to-transparent",
    dot: "bg-orange-400",
    icon: ShoppingBag,
    summary: "A consumer charging brand with distinct UK and Nigerian storefronts built around one clear product story.",
    built: "Product education, localized storefronts, customer accounts, cart and checkout journeys, warranty and support, and an editorial CMS with revision-aware publishing.",
    stack: ["Next.js", "React", "TypeScript", "MySQL", "Cloudinary"],
    href: "https://myfaya.co.uk"
  },
  {
    number: "03",
    name: "Effikos",
    domain: "effikos.com",
    category: "Student tools and discovery",
    color: "from-emerald-500/25 via-teal-500/10 to-transparent",
    dot: "bg-emerald-400",
    icon: GraduationCap,
    summary: "A student platform that turns academic calculations and opportunities into usable decisions.",
    built: "GPA, CGPA and grade calculators, a student planner, scholarship discovery, account journeys, and explanatory content that shows the methodology behind the tools.",
    stack: ["Next.js", "React", "TypeScript", "Prisma", "MySQL"],
    href: "https://www.effikos.com"
  },
  {
    number: "04",
    name: "UnsaidBox",
    domain: "unsaidbox.com",
    category: "Audience and feedback product",
    color: "from-fuchsia-500/25 via-pink-500/10 to-transparent",
    dot: "bg-fuchsia-400",
    icon: MessageCircle,
    summary: "A private-first way for creators and communities to hear what people have not said publicly.",
    built: "Anonymous question and feedback flows, opt-in private follow-ups, creator workspaces, moderation controls, and shareable response cards with explicit privacy boundaries.",
    stack: ["Next.js", "React", "TypeScript", "Prisma", "MySQL", "Cloudinary"],
    href: "https://unsaidbox.com"
  },
  {
    number: "05",
    name: "Tochukwu Tech",
    domain: "tochukwunkwocha.com",
    category: "AI education and applied learning",
    color: "from-sky-500/25 via-cyan-500/10 to-transparent",
    dot: "bg-sky-400",
    icon: BookOpen,
    summary: "An education platform where learners move from understanding AI to building useful work with it.",
    built: "Course and student journeys, project portfolios, resources, a shop, editorial publishing, and practical guides for schools, teams, founders and individuals.",
    stack: ["Next.js", "React", "TypeScript", "Prisma", "MySQL"],
    href: "https://www.tochukwunkwocha.com"
  }
]

const capabilities = [
  { icon: Layers3, title: "Product strategy", detail: "Map the decision, the user journey and the operational work behind it." },
  { icon: Code2, title: "Engineering", detail: "Build the interface, data model, account flow, tools and editorial system." },
  { icon: Search, title: "Discovery", detail: "Use search evidence and real questions to make products understandable and findable." },
  { icon: ShieldCheck, title: "Verification", detail: "Check claims, accessibility, page behavior, privacy and the result in production." }
]

const portfolioJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Portfolio of Tochukwu Nkwocha",
  url: absoluteUrl("/portfolio"),
  description: "Digital product, content and search work by Tochukwu Nkwocha.",
  about: { "@type": "Person", name: "Tochukwu Nkwocha", url: absoluteUrl("/about#tochukwu-nkwocha") },
  hasPart: projects.map((project) => ({ "@type": "WebSite", name: project.name, url: project.href }))
}

export default function PortfolioPage() {
  return (
    <main>
      <JsonLd data={[portfolioJsonLd, breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Portfolio", path: "/portfolio" }])]} />

      <section className="relative overflow-hidden bg-brand-ink text-white">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:32px_32px]" />
        <div className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-sky/15 blur-[150px]" />
        <div className="site-container relative grid gap-12 pb-20 pt-16 lg:grid-cols-[minmax(0,1fr)_19rem] lg:items-end lg:gap-20 lg:pb-28 lg:pt-24">
          <div className="max-w-4xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-sky-300">Tochukwu Nkwocha · Selected work</p>
            <h1 className="mt-7 font-heading text-4xl font-bold leading-[1.07] tracking-tight text-white sm:text-6xl xl:text-7xl">
              I build the product.<br /><span className="text-sky-300">Then help people find it.</span>
            </h1>
            <p className="mt-8 max-w-3xl text-lg leading-relaxed text-slate-300 sm:text-xl">
              I have built platforms for sourcing, retail, learning, student decisions and honest feedback from the ground up. My work connects product design and engineering with clear content, search visibility and measurable user journeys.
            </p>
            <div className="mt-10 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
              <a href="#projects" aria-label="Explore the platforms" className="btn-inverse inline-flex items-center justify-center gap-2 px-3 py-3 text-sm sm:px-5 sm:text-base"><span className="sm:hidden">Projects</span><span className="hidden sm:inline">Explore the platforms</span><ArrowDown className="h-4 w-4 shrink-0" /></a>
              <Link href="/portfolio/content" aria-label="Content and search portfolio" className="btn-inverse-secondary inline-flex items-center justify-center gap-2 px-3 py-3 text-sm sm:px-5 sm:text-base"><span className="sm:hidden">Content</span><span className="hidden sm:inline">Content &amp; search portfolio</span><ArrowUpRight className="h-4 w-4 shrink-0" /></Link>
            </div>
          </div>
          <div className="relative hidden w-full lg:block">
            <div className="absolute -inset-3 rounded-[2rem] border border-white/15" />
            <Image src="/brand/tochukwu-portrait.webp" alt="Tochukwu Nkwocha" width={620} height={760} priority className="relative aspect-[4/5] w-full rounded-[1.5rem] object-cover" />
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-card py-9">
        <div className="site-container grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {capabilities.map((item) => {
            const Icon = item.icon
            return <div key={item.title} className="flex gap-3"><span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"><Icon className="h-5 w-5" /></span><div><h2 className="font-heading text-base font-bold">{item.title}</h2><p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.detail}</p></div></div>
          })}
        </div>
      </section>

      <section id="projects" className="scroll-mt-24 bg-background py-20 lg:py-28">
        <div className="site-container">
          <div className="max-w-3xl">
            <p className="eyebrow">Platforms built from the ground up</p>
            <h2 className="mt-4 font-heading text-4xl font-bold tracking-tight sm:text-5xl">Different problems. Working products.</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">Each project required its own product model, customer journey and way of explaining the value. The technology labels reflect the current repositories.</p>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {projects.map((project) => {
              const Icon = project.icon
              return <article key={project.name} className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-shadow hover:shadow-xl">
                <div className={`absolute inset-x-0 top-0 h-48 bg-gradient-to-br ${project.color}`} aria-hidden="true" />
                <div className="relative flex h-full flex-col p-7 sm:p-9">
                  <div className="flex items-start justify-between gap-4">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-background/80 text-foreground shadow-sm"><Icon className="h-6 w-6" aria-hidden="true" /></div>
                    <span className="font-mono text-xs font-semibold text-muted-foreground">{project.number} / 05</span>
                  </div>
                  <p className="mt-9 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.17em] text-muted-foreground"><span className={`h-2 w-2 rounded-full ${project.dot}`} />{project.category}</p>
                  <h3 className="mt-3 font-heading text-3xl font-bold tracking-tight sm:text-4xl">{project.name}</h3>
                  <p className="mt-1 text-sm font-semibold text-muted-foreground">{project.domain}</p>
                  <p className="mt-6 text-lg font-semibold leading-relaxed">{project.summary}</p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{project.built}</p>
                  <div className="mt-auto pt-8">
                    <div className="flex flex-wrap gap-2">{project.stack.map((tech) => <span key={tech} className="rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold text-muted-foreground">{tech}</span>)}</div>
                    <a href={project.href} target="_blank" rel="noopener noreferrer" className="brand-focus mt-7 inline-flex items-center gap-2 text-sm font-bold text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:text-foreground">Visit the live site <ArrowUpRight className="h-4 w-4" /></a>
                  </div>
                </div>
              </article>
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#111d35] py-20 text-white lg:py-24">
        <div className="site-container grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-300">A practical AI workflow</p>
            <h2 className="mt-4 font-heading text-3xl font-bold leading-tight text-white sm:text-4xl">AI helps me move faster. Judgment keeps the work useful.</h2>
            <p className="mt-6 text-base leading-relaxed text-slate-300">I use AI to explore approaches, accelerate prototypes, organize research, test content angles and produce visual concepts. I still define the problem, inspect the evidence, review the code and claims, and test the finished experience.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["01", "Find the real question", "Use customer needs, search data and product evidence to choose the problem worth solving."],
              ["02", "Build and explain", "Develop the working journey and the content that helps a person use it well."],
              ["03", "Check the output", "Review accuracy, privacy, accessibility, links, performance and the live result."],
              ["04", "Learn from use", "Read Search Console and product signals, then improve the next version."]
            ].map(([n, title, detail]) => <div key={n} className="rounded-2xl border border-white/15 bg-white/[0.05] p-6"><span className="font-mono text-xs font-bold text-sky-300">{n}</span><h3 className="mt-4 font-heading text-xl font-bold text-white">{title}</h3><p className="mt-3 text-sm leading-relaxed text-slate-300">{detail}</p></div>)}
          </div>
        </div>
      </section>

      <section className="bg-background py-20 lg:py-24">
        <div className="site-container grid gap-10 rounded-3xl border border-border bg-card p-8 shadow-sm md:grid-cols-[minmax(0,1fr)_auto] md:items-end sm:p-12">
          <div className="max-w-3xl"><p className="eyebrow">The content and search work</p><h2 className="mt-4 font-heading text-3xl font-bold tracking-tight sm:text-4xl">The words are part of the product.</h2><p className="mt-5 text-base leading-relaxed text-muted-foreground">The dedicated content portfolio shows published examples, the decisions behind them, and 28-day Search Console comparisons for the sites where data is available. It separates new-site growth from longer-running platforms and includes results that still need work.</p></div>
          <Link href="/portfolio/content" className="btn-primary inline-flex items-center justify-center gap-2 px-6 py-3">Explore content portfolio <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>
    </main>
  )
}
