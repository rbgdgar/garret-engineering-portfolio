import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Blocks,
  Braces,
  CheckCircle2,
  Cloud,
  Code2,
  Container,
  Database,
  Download,
  GitBranch,
  Gauge,
  Mail,
  Leaf,
  Network,
  Orbit,
  Server,
  ShieldCheck,
  TerminalSquare,
  Workflow,
} from 'lucide-react';
import Image from 'next/image';

const skillGroups = [
  { name: 'Cloud', icon: Cloud, items: ['AWS', 'Microsoft Azure', 'Google Cloud', 'Oracle Cloud', 'Render', 'Multi-cloud architecture', 'IAM & security', 'Cost-aware design'] },
  { name: 'Platform', icon: Blocks, items: ['Kubernetes', 'Linux', 'Service reliability', 'Platform operations'] },
  { name: 'Backend', icon: Braces, items: ['Python', 'FastAPI', 'REST APIs', 'Node.js', 'C#'] },
  { name: 'Frontend', icon: Code2, items: ['React', 'Vite', 'TypeScript', 'Responsive UI'] },
  { name: 'DevOps', icon: GitBranch, items: ['CI/CD', 'Docker', 'Infrastructure as Code', 'Git workflows'] },
  { name: 'Data', icon: Database, items: ['PostgreSQL', 'Neon / PostgreSQL', 'SQLite', 'Data mapping', 'Schema design'] },
  { name: 'AI systems', icon: Orbit, items: ['Ollama', 'Gemini 3.7 Flash', 'OpenAI-compatible APIs', 'MCP & bounded agents'] },
  { name: 'Observability', icon: Gauge, items: ['Metrics', 'Logs', 'Health checks', 'Operational feedback'] },
];

const cloudProviders = [
  { name: 'AWS', services: 'CloudFront / WAF · ALB · ECS / EKS / EC2 · RDS / DynamoDB / S3', context: 'Production platform foundation' },
  { name: 'Microsoft Azure', services: 'Front Door / WAF · App Gateway · AKS / App Service / VMs · Azure SQL / Cosmos DB / Blob', context: 'Comparable enterprise cloud pattern' },
  { name: 'Google Cloud', services: 'Cloud CDN / Armor · Cloud Load Balancing · GKE / Cloud Run / Compute Engine · Cloud SQL / Firestore / Cloud Storage', context: 'Comparable cloud-native pattern' },
  { name: 'Oracle Cloud', services: 'OCI CDN / WAF · OCI Load Balancer · OKE / Compute · Autonomous Database / Object Storage', context: 'Comparable enterprise platform pattern' },
];

const principles = [
  ['Reliability first', 'Failures are designed for: health checks, sensible recovery paths, and clear operational signals.'],
  ['Secure by default', 'Least privilege, allow-listed actions, approval gates, and bounded interfaces reduce avoidable risk.'],
  ['Delivery as a system', 'CI/CD, infrastructure, test gates, and release discipline are part of the product—not an afterthought.'],
  ['AI with accountability', 'AI-assisted code is reviewed, tested, debugged, and refactored before it is trusted.'],
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-accent"><span className="h-px w-7 bg-accent" />{children}</p>;
}

function Placeholder({ children }: { children: React.ReactNode }) {
  return <span className="inline-flex rounded-full border border-dashed border-amber-300/40 bg-amber-200/[.06] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-amber-200/75">{children}</span>;
}

export default function Home() {
  return (
    <main id="top" className="min-h-screen overflow-hidden bg-background text-foreground selection:bg-accent selection:text-accent-foreground">
      <nav aria-label="Primary navigation" className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
          <a href="#top" className="flex items-center gap-3 font-mono text-xs font-semibold tracking-[0.14em] sm:text-sm">
            <span className="grid h-9 w-9 place-items-center rounded-full border border-accent/40 bg-accent/10 text-accent">GR</span>
            <span className="hidden sm:inline">GARRET REBAGODA</span>
          </a>
          <div className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
            <a href="#nexus" className="transition hover:text-foreground">NEXUS</a>
            <a href="#golden-leaf" className="transition hover:text-foreground">Golden Leaf AI</a>
            <a href="#work" className="transition hover:text-foreground">Work</a>
            <a href="#skills" className="transition hover:text-foreground">Skills</a>
          </div>
          <a href="#contact" className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium transition hover:border-accent/50 hover:text-accent">Let&apos;s connect</a>
        </div>
      </nav>

      <section className="relative mx-auto min-h-[calc(100vh-74px)] max-w-7xl px-5 pb-20 pt-8 sm:px-8 lg:px-12 lg:py-12">
        <div className="pointer-events-none absolute right-0 top-10 h-[520px] w-[520px] rounded-full bg-accent/10 blur-[150px]" />
        <div className="relative overflow-hidden rounded-[2rem] border border-border bg-[#071414]/90 shadow-2xl shadow-black/30">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-card/60 px-5 py-3 font-mono text-[10px] uppercase tracking-[.16em] text-muted-foreground">
            <span className="flex items-center gap-2"><span className="h-2 w-2 animate-pulse rounded-full bg-accent" /> NEXUS // PORTFOLIO INTERFACE</span>
            <span>Operator: Garret Rebagoda · Session active</span>
          </div>
          <div className="grid min-h-[650px] lg:grid-cols-[210px_minmax(0,1fr)]">
            <aside className="hidden border-r border-border bg-black/10 p-5 lg:block">
              <p className="font-mono text-[10px] uppercase tracking-[.2em] text-accent">Command Center</p>
              <div className="mt-8 space-y-2 text-sm">
                {['Profile', 'NEXUS', 'Golden Leaf AI', 'Selected work', 'Skills', 'Contact'].map((item, index) => <a key={item} href={index === 0 ? '#about' : index === 1 ? '#nexus' : index === 2 ? '#golden-leaf' : index === 3 ? '#work' : index === 4 ? '#skills' : '#contact'} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 ${index === 1 ? 'border border-accent/25 bg-accent/10 text-accent' : 'text-muted-foreground hover:bg-white/[.03] hover:text-foreground'}`}><span className="font-mono text-[10px] opacity-60">0{index + 1}</span>{item}</a>)}
              </div>
              <div className="mt-10 border-t border-border pt-5 font-mono text-[9px] uppercase leading-6 tracking-[.12em] text-muted-foreground"><p>System: operational</p><p>Mode: recruiter view</p><p>Billing: zero-first</p></div>
            </aside>
            <div className="p-6 sm:p-10 lg:p-12">
              <div className="grid gap-10 xl:grid-cols-[1.15fr_.85fr] xl:items-center">
                <div>
                  <SectionLabel>Platform &amp; Software Engineer</SectionLabel>
                  <h1 className="max-w-4xl text-balance text-[clamp(3.3rem,7vw,6.8rem)] font-semibold leading-[.9] tracking-[-0.06em]">Systems thinking.<br /><span className="text-accent">Production intent.</span></h1>
                  <p className="mt-7 max-w-2xl text-lg leading-8 text-muted-foreground">I build cloud platforms, reliable integrations, delivery automation, and practical AI systems—with the guardrails to operate them responsibly.</p>
                  <div className="mt-9 flex flex-wrap gap-3"><a href="#nexus" className="group inline-flex items-center gap-3 rounded-xl bg-accent px-5 py-3 font-semibold text-accent-foreground transition hover:-translate-y-0.5">Open NEXUS case study <ArrowDownRight className="h-4 w-4" /></a><a href="#golden-leaf" className="inline-flex items-center gap-3 rounded-xl border border-border bg-white/[.03] px-5 py-3 font-medium transition hover:border-accent/40">Golden Leaf AI <ArrowUpRight className="h-4 w-4" /></a></div>
                </div>
                <div className="space-y-3 font-mono text-xs">
                  <div className="flex items-center justify-between rounded-2xl border border-accent/25 bg-accent/[.06] p-4"><span className="flex items-center gap-3 text-accent"><Orbit className="h-5 w-5" /> NEXUS</span><span className="text-[9px] uppercase tracking-[.14em] text-muted-foreground">Active build</span></div>
                  <div className="grid grid-cols-2 gap-3"><div className="rounded-2xl border border-border bg-white/[.025] p-4"><Database className="mb-8 h-5 w-5 text-accent" /><strong className="block text-foreground">Durable context</strong><span className="mt-1 block text-[10px] text-muted-foreground">SQLite · APIs · memory</span></div><div className="rounded-2xl border border-border bg-white/[.025] p-4"><ShieldCheck className="mb-8 h-5 w-5 text-accent" /><strong className="block text-foreground">Bounded actions</strong><span className="mt-1 block text-[10px] text-muted-foreground">Allow-lists · approvals</span></div></div>
                  <div className="rounded-2xl border border-border bg-black/20 p-4 leading-6 text-muted-foreground"><p><span className="text-accent">$</span> load_operator_profile</p><p><span className="text-accent">✓</span> platform + cloud + integration</p><p><span className="text-accent">✓</span> automation + responsible AI</p><p className="animate-pulse"><span className="text-accent">_</span> ready for collaboration</p></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="border-y border-border bg-card/35">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[.55fr_1.45fr] lg:px-12 lg:py-32">
          <div><SectionLabel>Profile</SectionLabel><p className="max-w-xs font-mono text-xs leading-6 text-muted-foreground">THE THROUGH-LINE IS SIMPLE: MAKE COMPLEX SYSTEMS EASIER TO DELIVER, SAFER TO CHANGE, AND CLEARER TO OPERATE.</p></div>
          <div>
            <h2 className="max-w-4xl text-balance text-3xl font-semibold leading-tight tracking-[-0.035em] sm:text-5xl">I work where software meets infrastructure—turning cloud, integration, automation, and AI capabilities into dependable systems.</h2>
            <p className="mt-8 max-w-3xl text-lg leading-8 text-muted-foreground">My experience spans production infrastructure, enterprise integration, delivery automation, and hands-on software development. I bring an operator&apos;s eye to architecture: observability, security, failure modes, maintainability, and a clean path from commit to production.</p>
          </div>
        </div>
      </section>

      <section id="nexus" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div><SectionLabel>Featured case study · 01</SectionLabel><h2 className="text-6xl font-semibold tracking-[-0.06em] sm:text-8xl">NEXUS</h2></div>
          <div className="max-w-xl"><p className="text-xl leading-8 text-muted-foreground">A local-first AI assistant built to explore the hard parts of applied AI: orchestration, durable context, bounded execution, integrations, and responsible operations.</p><div className="mt-5 flex flex-wrap gap-2"><a href="https://rbgdgar.github.io/nexus-command-center-showcase/" target="_blank" rel="noreferrer" className="inline-flex rounded-full border border-accent/40 bg-accent/[.08] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-accent transition hover:bg-accent/15">Live demo ↗</a><a href="https://github.com/rbgdgar/nexus-command-center-showcase" target="_blank" rel="noreferrer" className="inline-flex rounded-full border border-border bg-white/[.03] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground transition hover:border-accent/40 hover:text-accent">Showcase repository ↗</a></div></div>
        </div>

        <div className="overflow-hidden rounded-[2rem] border border-border bg-card/65">
          <div className="grid gap-px bg-border lg:grid-cols-[1.05fr_.95fr]">
            <div className="bg-card p-6 sm:p-10">
              <div className="mb-8 flex items-center justify-between"><span className="font-mono text-[11px] tracking-[.2em] text-accent">SYSTEM MAP</span><Network className="h-5 w-5 text-accent" /></div>
              <div className="space-y-3">
                <div className="arch-row"><span className="arch-icon"><Code2 /></span><div><strong>Experience layer</strong><small>React · Vite · Responsive web interface</small></div></div>
                <span className="arch-line" />
                <div className="arch-row"><span className="arch-icon"><Server /></span><div><strong>Application &amp; API layer</strong><small>Python · FastAPI · REST APIs · auth boundaries</small></div></div>
                <span className="arch-line" />
                <div className="arch-row"><span className="arch-icon"><Orbit /></span><div><strong>Intelligence &amp; orchestration</strong><small>Gemini 3.7 Flash · Ollama · OpenAI-compatible APIs · MCP / agents</small></div></div>
                <span className="arch-line" />
                <div className="grid gap-3 sm:grid-cols-2"><div className="arch-row"><span className="arch-icon"><Database /></span><div><strong>Durable state</strong><small>SQLite conversation memory</small></div></div><div className="arch-row"><span className="arch-icon"><TerminalSquare /></span><div><strong>Bounded tools</strong><small>System · files · Git · Docker</small></div></div></div>
              </div>
            </div>
            <div className="bg-background p-6 sm:p-10">
              <div className="mb-8 flex items-center justify-between"><span className="font-mono text-[11px] tracking-[.2em] text-accent">ENGINEERING FOCUS</span><ShieldCheck className="h-5 w-5 text-accent" /></div>
              <div className="space-y-6">
                {[['Local-first by design', 'Keep useful inference and data workflows close to the user while supporting deliberate online integrations.'], ['Action boundaries', 'Read-only operations can be automatic; safe writes require approval; destructive or arbitrary shell actions stay blocked.'], ['Production hardening', 'Validation, CI gates, service health, deployment checks, provider normalization, and failure handling evolve with each milestone.'], ['Responsible assistance', 'AI coding accelerates the workflow, but generated changes are inspected, tested, debugged, and refactored before integration.']].map(([title, body]) => <div key={title} className="flex gap-4 border-b border-border pb-6 last:border-0 last:pb-0"><CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-accent" /><div><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{body}</p></div></div>)}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-4">
          {[['01', 'Foundation', 'React/Vite, FastAPI, SQLite/PostgreSQL, and multi-model provider routing.'], ['02', 'Operational depth', 'Observability, deployment, provider routing, media, and PWA delivery.'], ['03', 'Bounded agents', 'MCP connectivity, specialized workflows, outbound runner, and approval-gated tools.'], ['NEXT', 'Structured discovery', 'Search and news adapters, then deeper agentic workflows with the same safety model.']].map(([step, title, body], index) => <div key={title} className={`rounded-2xl border p-6 ${index === 3 ? 'border-accent/40 bg-accent/[.07]' : 'border-border bg-card/45'}`}><span className="font-mono text-[10px] tracking-[.18em] text-accent">{step}</span><h3 className="mt-8 text-lg font-semibold">{title}</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">{body}</p></div>)}
        </div>
        <p className="mt-4 text-right font-mono text-[10px] uppercase tracking-[.12em] text-muted-foreground">Roadmap reflects current project direction; delivery remains milestone-gated.</p>
      </section>

      <section id="golden-leaf" className="border-y border-border bg-[#0a1713]">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
          <div className="grid gap-10 lg:grid-cols-[.82fr_1.18fr] lg:items-stretch">
            <div className="flex flex-col justify-between rounded-[2rem] border border-[#c8a94f]/25 bg-[linear-gradient(145deg,rgba(200,169,79,.09),rgba(6,22,18,.9))] p-7 sm:p-10">
              <div>
                <div className="flex items-center justify-between"><span className="grid h-14 w-14 place-items-center rounded-2xl border border-[#d2b85c]/30 bg-[#d2b85c]/10 text-[#dfc96f]"><Leaf className="h-7 w-7" /></span><span className="font-mono text-[10px] uppercase tracking-[.18em] text-[#dfc96f]">Company node · 02</span></div>
                <h2 className="mt-14 text-balance text-5xl font-semibold leading-[.95] tracking-[-0.05em] sm:text-7xl">Golden Leaf<br /><span className="text-[#dfc96f]">AI Company</span></h2>
                <p className="mt-7 max-w-xl text-lg leading-8 text-muted-foreground">Garret&apos;s AI company, now integrated into this portfolio as a distinct venture alongside NEXUS and his platform engineering work.</p>
              </div>
              <div className="mt-12 flex flex-wrap gap-2"><Placeholder>Company website — add URL</Placeholder><Placeholder>Logo asset — add when ready</Placeholder></div>
            </div>

            <div className="overflow-hidden rounded-[2rem] border border-border bg-card/55">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-6 py-4 font-mono text-[10px] uppercase tracking-[.16em] text-muted-foreground"><span>venture_profile.json</span><span className="flex items-center gap-2 text-[#dfc96f]"><span className="h-1.5 w-1.5 rounded-full bg-[#dfc96f]" /> Public profile in progress</span></div>
              <div className="grid gap-px bg-border sm:grid-cols-2">
                <div className="bg-background/80 p-6 sm:p-8"><span className="font-mono text-[10px] uppercase tracking-[.16em] text-accent">Verified now</span><ul className="mt-7 space-y-4 text-sm leading-6 text-muted-foreground"><li className="flex gap-3"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> Company name: Golden Leaf AI Company</li><li className="flex gap-3"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> Integrated with Garret&apos;s engineering portfolio</li><li className="flex gap-3"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> Positioned separately from the NEXUS project</li></ul></div>
                <div className="bg-background/80 p-6 sm:p-8"><span className="font-mono text-[10px] uppercase tracking-[.16em] text-[#dfc96f]">Add before launch</span><ul className="mt-7 space-y-4 text-sm leading-6 text-muted-foreground"><li>01 · One-sentence company mission</li><li>02 · Confirmed products or services</li><li>03 · Public website and contact</li><li>04 · Logo, screenshots, and proof</li></ul></div>
              </div>
              <div className="border-t border-border p-6 sm:p-8"><h3 className="text-xl font-semibold">No invented company claims.</h3><p className="mt-3 max-w-2xl leading-7 text-muted-foreground">The section is deliberately production-ready in structure but conservative in content. It can grow into a full company case study as verified details become public.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="border-y border-border bg-card/30">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
          <div className="mb-16 max-w-3xl"><SectionLabel>Selected work</SectionLabel><h2 className="text-balance text-4xl font-semibold tracking-[-0.04em] sm:text-6xl">Architecture shaped by real operational constraints.</h2><p className="mt-6 text-lg leading-8 text-muted-foreground">Sanitized case studies protect client and employer details. No private names, credentials, production data, or unverified metrics are shown.</p></div>
          <div className="space-y-6">
            <article className="case-card">
              <div className="case-number">03</div><div className="case-main"><div className="case-icon"><Cloud /></div><h3>Scalable multi-cloud production platforms</h3><p>Grounded in AWS production platform work, with equivalent architecture patterns mapped across Microsoft Azure, Google Cloud, and Oracle Cloud. The focus stays on secure traffic management, dependable application delivery, managed data, observability, and day-two operations—not provider lock-in.</p><div className="case-flow"><span>Users</span><ArrowRight /><span>Edge &amp; security</span><ArrowRight /><span>Load balancing</span><ArrowRight /><span>Application runtime</span><ArrowRight /><span>Managed data &amp; storage</span></div><div className="mt-7 grid gap-3 md:grid-cols-2">{cloudProviders.map(provider => <div key={provider.name} className="rounded-2xl border border-border bg-card/55 p-4"><div className="flex items-center justify-between gap-3"><strong className="text-sm text-foreground">{provider.name}</strong><span className="text-right font-mono text-[8px] uppercase tracking-[.1em] text-accent">{provider.context}</span></div><p className="mt-3 text-xs leading-5 text-muted-foreground">{provider.services}</p></div>)}</div><p className="mt-5 font-mono text-[9px] uppercase tracking-[.1em] text-muted-foreground">Provider-aware reference patterns · service selection varies by workload, constraints, and verified hands-on scope</p></div><div className="case-outcomes"><span>Multi-cloud architecture &amp; migration</span><span>IAM &amp; security hardening</span><span>Monitoring, automation &amp; cost awareness</span><span>Reliability &amp; portability</span></div>
            </article>
            <article className="case-card">
              <div className="case-number">04</div><div className="case-main"><div className="case-icon"><Workflow /></div><h3>Enterprise integration architecture</h3><p>Designing dependable flows between procurement, HRIS, finance, and downstream business systems using Coupa/Workday-style integration concepts.</p><div className="case-flow"><span>Source systems</span><ArrowRight /><span>API / middleware</span><ArrowRight /><span>Validation &amp; mapping</span><ArrowRight /><span>Enterprise targets</span></div><p className="mt-5 font-mono text-[10px] uppercase tracking-[.12em] text-muted-foreground">Representative sanitized pattern · client-specific details intentionally withheld</p></div><div className="case-outcomes"><span>REST / SOAP / batch patterns</span><span>Mapping &amp; validation</span><span>Idempotency &amp; recovery</span><span>Operational traceability</span></div>
            </article>
            <article className="case-card">
              <div className="case-number">05</div><div className="case-main"><div className="case-icon"><Container /></div><h3>Kubernetes &amp; DevOps platform</h3><p>Building a repeatable path from source control to observable workloads, with consistent environments, automated delivery, and controlled change.</p><div className="case-flow"><span>Commit</span><ArrowRight /><span>Quality gates</span><ArrowRight /><span>Container</span><ArrowRight /><span>Kubernetes</span><ArrowRight /><span>Observe</span></div></div><div className="case-outcomes"><span>CI/CD pipelines</span><span>Containers &amp; orchestration</span><span>Infrastructure as Code</span><span>Logs, metrics &amp; health</span></div>
            </article>
          </div>
        </div>
      </section>

      <section id="skills" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="grid gap-14 lg:grid-cols-[.75fr_1.25fr]">
          <div><SectionLabel>Working toolkit</SectionLabel><h2 className="text-4xl font-semibold tracking-[-0.04em] sm:text-6xl">Broad enough to connect the system. Deep where it matters.</h2><p className="mt-6 max-w-lg text-lg leading-8 text-muted-foreground">The strongest concentration is cloud, platform operations, integration, and automation—supported by hands-on backend and frontend development.</p></div>
          <div className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2">{skillGroups.map(({ name, icon: Icon, items }) => <div key={name} className="bg-card p-6 sm:p-7"><div className="flex items-center gap-3"><Icon className="h-5 w-5 text-accent" /><h3 className="font-semibold">{name}</h3></div><ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-muted-foreground">{items.map(item => <li key={item}>{item}</li>)}</ul></div>)}</div>
        </div>
      </section>

      <section className="border-y border-border bg-card/30">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
          <SectionLabel>How I engineer</SectionLabel>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{principles.map(([title, body], index) => <div key={title} className="rounded-2xl border border-border bg-background/60 p-6"><span className="font-mono text-[10px] tracking-[.18em] text-accent">0{index + 1}</span><h3 className="mt-9 text-xl font-semibold">{title}</h3><p className="mt-4 text-sm leading-6 text-muted-foreground">{body}</p></div>)}</div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-[.55fr_1.45fr]"><div><SectionLabel>Experience</SectionLabel><p className="font-mono text-xs leading-6 text-muted-foreground">PLATFORM · CLOUD · INTEGRATION · SOFTWARE DELIVERY</p></div><div><h2 className="text-balance text-3xl font-semibold leading-tight tracking-[-0.035em] sm:text-5xl">A career built around making technology usable, supportable, and resilient.</h2><div className="mt-10 grid gap-5 sm:grid-cols-2"><div className="rounded-2xl border border-border bg-card/50 p-6"><h3 className="font-semibold">Production platforms</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">Cloud architecture, infrastructure operations, security, observability, and reliable service delivery.</p></div><div className="rounded-2xl border border-border bg-card/50 p-6"><h3 className="font-semibold">Enterprise systems</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">Integration design, system interfaces, data flows, error handling, and cross-team coordination.</p></div><div className="rounded-2xl border border-border bg-card/50 p-6"><h3 className="font-semibold">Automation &amp; DevOps</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">Repeatable environments, delivery pipelines, operational tooling, and disciplined releases.</p></div><div className="rounded-2xl border border-border bg-card/50 p-6"><h3 className="font-semibold">Applied software</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">APIs, web interfaces, persistence, local AI integration, testing, and production hardening.</p></div></div></div></div>
      </section>

      <section id="contact" className="border-t border-border bg-accent text-accent-foreground">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end"><div><p className="mb-5 font-mono text-[11px] uppercase tracking-[.22em] opacity-70">Ready to build something dependable?</p><h2 className="max-w-4xl text-balance text-5xl font-semibold leading-[.95] tracking-[-0.055em] sm:text-7xl">Let&apos;s turn complexity into a system that works.</h2></div><a href="mailto:garret.rebagoda@gmail.com" className="group flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-accent-foreground text-accent transition hover:scale-105" aria-label="Email Garret Rebagoda"><ArrowUpRight className="h-7 w-7 transition group-hover:translate-x-1 group-hover:-translate-y-1" /></a></div>
          <div className="mt-16 grid gap-4 border-t border-accent-foreground/25 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            <a href="mailto:garret.rebagoda@gmail.com" className="contact-link"><span><Mail /> Email</span><span className="font-mono text-[10px] opacity-70">garret.rebagoda@gmail.com</span></a>
            <a href="https://www.linkedin.com/in/garretrebagoda/" target="_blank" rel="noreferrer" className="contact-link"><span><Image src="/linkedin-in.png" width={22} height={22} alt="" className="rounded-[3px] object-contain" /> LinkedIn</span><ArrowUpRight className="opacity-70" /></a>
            <a href="https://github.com/rbgdgar" target="_blank" rel="noreferrer" className="contact-link"><span><Code2 /> GitHub</span><ArrowUpRight className="opacity-70" /></a>
            <a href="/Garret-Rebagoda-CV.pdf" download="Garret-Rebagoda-CV.pdf" className="contact-link"><span><Download /> Resume</span><span className="font-mono text-[10px] opacity-70">Download PDF</span></a>
          </div>
        </div>
      </section>

      <footer className="bg-background"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-5 py-8 text-xs text-muted-foreground sm:flex-row sm:px-8 lg:px-12"><span>© 2026 Garret Rebagoda</span><span>Platform &amp; Software Engineer · Cloud · Integration · Automation · AI</span></div></footer>
    </main>
  );
}
