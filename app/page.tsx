import Image from 'next/image';

const EMAIL = 'garret.rebagoda@gmail.com';
const LINKEDIN = 'https://www.linkedin.com/in/garretrebagoda/';
const GITHUB = 'https://github.com/rbgdgar';
const CV = '/Garret-Rebagoda-CV.pdf';
const NEXUS_DEMO = 'https://nexus-command-center-demo.onrender.com/';
const NEXUS_REPO = 'https://github.com/rbgdgar/nexus-command-center-showcase';

const stack = ['AWS', 'Azure', 'Google Cloud', 'Oracle Cloud', 'Kubernetes', 'Docker', 'Infrastructure as Code', 'Python', 'FastAPI', 'React', 'TypeScript', 'PostgreSQL'];

const modes = [
  { label: 'Read-only tools', value: 'Run automatically', tone: 'ok' },
  { label: 'Writes and privileged actions', value: 'Wait for approval', tone: 'warn' },
  { label: 'Destructive operations', value: 'Blocked', tone: 'danger' },
  { label: 'Local runner', value: 'Allow-listed IDs only', tone: 'ok' },
  { label: 'Paid models', value: 'Hard monthly cap', tone: 'warn' },
];

const providers = ['Gemini', 'OpenRouter', 'Groq', 'OpenAI-compatible', 'Ollama', 'OmniRoute', 'FreeLLMAPI', 'AirLLM'];

const cases = [
  {
    id: 'ai-native-platform',
    deck: '/Garret-Rebagoda-AI-Native-Platform-Blueprint.pdf',
    title: 'AI-native integration and API platform blueprint',
    body: 'A target-state design exercise for a fictional airline moving off a tightly coupled ESB. Agent-ready APIs, governed events on the existing brokers, zero-trust identity for users, services, and agents, and one Kubernetes contract on-premises and in two clouds. Presented as a 15-slide architecture review built around one disrupted morning, ending in a 90-day pilot and a rule for when to scale.',
    chain: ['Delay event', 'Scoped agent', 'Token exchange', 'Agent gateway', 'Rebook API', 'One trace'],
    outcomes: ['Contract-first OpenAPI with agent metadata', 'OAuth 2.0 token exchange and policy as code', 'Outbox, replay, and dead-letter handling', 'Strangler-fig migration with dual run and rollback'],
  },
  {
    id: 'multi-cloud',
    title: 'Multi-cloud production platforms',
    body: 'Grounded in AWS production platform work, with equivalent patterns mapped across Azure, Google Cloud, and Oracle Cloud: secure traffic management, dependable delivery, managed data, observability, and day-two operations, without provider lock-in.',
    chain: ['Users', 'Edge & security', 'Load balancing', 'Runtime', 'Managed data'],
    outcomes: ['Multi-cloud architecture and migration', 'IAM and security hardening', 'Monitoring, automation, cost awareness', 'Reliability and portability'],
  },
  {
    id: 'integration',
    title: 'Enterprise integration architecture',
    body: 'Dependable flows between procurement, HRIS, finance, and downstream business systems using Coupa and Workday-style integration concepts.',
    chain: ['Source systems', 'API / middleware', 'Validation & mapping', 'Enterprise targets'],
    outcomes: ['REST, SOAP, and batch patterns', 'Mapping and validation', 'Idempotency and recovery', 'Operational traceability'],
  },
  {
    id: 'devops',
    title: 'Kubernetes and DevOps platform',
    body: 'A repeatable path from source control to observable workloads, with consistent environments, automated delivery, and controlled change.',
    chain: ['Commit', 'Quality gates', 'Container', 'Kubernetes', 'Observe'],
    outcomes: ['CI/CD pipelines', 'Containers and orchestration', 'Infrastructure as Code', 'Logs, metrics, and health'],
  },
];

const clouds = [
  ['AWS', 'CloudFront / WAF', 'ALB', 'ECS / EKS / EC2', 'RDS / DynamoDB / S3'],
  ['Azure', 'Front Door / WAF', 'App Gateway', 'AKS / App Service / VMs', 'Azure SQL / Cosmos DB / Blob'],
  ['Google Cloud', 'Cloud CDN / Armor', 'Cloud Load Balancing', 'GKE / Cloud Run / GCE', 'Cloud SQL / Firestore / GCS'],
  ['Oracle Cloud', 'OCI CDN / WAF', 'OCI Load Balancer', 'OKE / Compute', 'Autonomous DB / Object Storage'],
];

const toolkit = [
  { name: 'Cloud', items: ['AWS', 'Azure', 'Google Cloud', 'Oracle Cloud', 'Render', 'IAM & security', 'Cost-aware design'] },
  { name: 'Platform', items: ['Kubernetes', 'Linux', 'Service reliability', 'Platform operations'] },
  { name: 'DevOps', items: ['CI/CD', 'Docker', 'Infrastructure as Code', 'Git workflows'] },
  { name: 'Backend', items: ['Python', 'FastAPI', 'REST APIs', 'Node.js', 'C#'] },
  { name: 'Frontend', items: ['React', 'Vite', 'TypeScript', 'Responsive UI'] },
  { name: 'Data', items: ['PostgreSQL', 'Neon', 'SQLite', 'Data mapping', 'Schema design'] },
  { name: 'AI systems', items: ['Ollama', 'Gemini', 'OpenAI-compatible APIs', 'MCP', 'Bounded agents'] },
  { name: 'Observability', items: ['Metrics', 'Logs', 'Health checks', 'Operational feedback'] },
];

const principles = [
  ['Reliability first', 'Failures are designed for: health checks, sensible recovery paths, and clear operational signals.'],
  ['Secure by default', 'Least privilege, allow-listed actions, approval gates, and bounded interfaces reduce avoidable risk.'],
  ['Delivery as a system', 'CI/CD, infrastructure, test gates, and release discipline are part of the product.'],
  ['AI with accountability', 'AI-assisted code is reviewed, tested, debugged, and refactored before it is trusted.'],
];

const releases = [
  ['V2.35', 'Public deployment', 'Separate public service, privacy and terms'],
  ['V2.33', 'Public guest mode', 'Anonymous chat with quotas and guardrails'],
  ['V2.31', 'Chat-first interface', 'Streaming replies, searchable model picker'],
  ['V2.5', 'Provider connections', 'Keys verified read-only, encrypted at rest'],
  ['V2.1', 'Real-world client', 'Installable PWA, outbound-only local runner'],
  ['V2.0', 'Remote MCP runtime', 'Allow-listed MCP tools, bounded specialists'],
  ['V1.8', 'Multi-model gateway', 'Routing with fallback and paid-model policy'],
  ['V1.7', 'Production foundation', 'CI, readiness, tracing, security headers'],
];

function Arrow() {
  return (
    <svg className="glyph" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
      <path d="M5 11 11 5M6 5h5v5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function DownloadGlyph() {
  return (
    <svg className="glyph" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
      <path d="M8 2.5v8M4.5 7 8 10.5 11.5 7M3 13.5h10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Mark() {
  return (
    <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
      <defs>
        <linearGradient id="mark" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#8b7bff" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="8" fill="url(#mark)" />
      <text x="16" y="21" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0b0b0f" fontFamily="var(--font-geist), sans-serif">GR</text>
    </svg>
  );
}

function Architecture() {
  const node = (x: number, y: number, name: string, detail: string, accent = false) => (
    <g className={accent ? 'arch-node accent' : 'arch-node'}>
      <rect x={x} y={y} width="168" height="54" rx="10" />
      <text x={x + 14} y={y + 23} className="arch-name">{name}</text>
      <text x={x + 14} y={y + 41} className="arch-detail">{detail}</text>
    </g>
  );
  return (
    <svg className="arch" viewBox="0 0 480 300" aria-labelledby="arch-title">
      <title id="arch-title">NEXUS architecture: web client to API; API to model router, approval gate, and memory; approval gate to tools and local runner.</title>
      <g className="arch-wires" aria-hidden="true">
        <path d="M100 66V122" />
        <path d="M184 140H238V39H292" />
        <path d="M184 156H292" />
        <path d="M376 176V232" />
        <path d="M100 176V232" />
      </g>
      {node(16, 12, 'Web client', 'React · PWA')}
      {node(16, 122, 'API', 'FastAPI · auth · audit')}
      {node(292, 12, 'Model router', 'cloud · gateway · local')}
      {node(292, 122, 'Approval gate', 'writes wait for you', true)}
      {node(16, 232, 'Memory', 'SQLite · PostgreSQL')}
      {node(292, 232, 'Tools & runner', 'MCP · Git · runner')}
    </svg>
  );
}

export default function Home() {
  return (
    <div id="top" className="site">
      <a className="skip-link" href="#main">Skip to content</a>
      <nav aria-label="Primary" className="nav">
        <div className="nav-inner">
          <a href="#top" className="brand" aria-label="Garret Rebagoda, back to top">
            <Mark />
            <span>Garret Rebagoda</span>
          </a>
          <div className="nav-links">
            <a href="#nexus">NEXUS</a>
            <a href="#work">Work</a>
            <a href="#toolkit">Toolkit</a>
            <a href="#releases">Releases</a>
          </div>
          <a href={`mailto:${EMAIL}`} className="btn btn-light btn-sm">Get in touch</a>
        </div>
      </nav>

      <main id="main">
        <header className="hero">
          <div className="hero-glow" aria-hidden="true" />
          <div className="container hero-copy">
            <h1>
              I build the systems{' '}
              <br />
              <span className="hero-accent">that keep software running.</span>
            </h1>
            <p className="hero-sub">
              Garret Rebagoda, platform and software engineer. Cloud platforms, enterprise integration, delivery
              automation, and applied AI, built with the guardrails to run them in production.
            </p>
            <div className="actions">
              <a href={`mailto:${EMAIL}`} className="btn btn-light">Email me</a>
              <a href={CV} download="Garret-Rebagoda-CV.pdf" className="btn btn-ghost">Download CV <DownloadGlyph /></a>
              <a href={LINKEDIN} target="_blank" rel="noreferrer" className="link">LinkedIn <Arrow /></a>
              <a href={GITHUB} target="_blank" rel="noreferrer" className="link">GitHub <Arrow /></a>
            </div>
            <p className="availability"><span className="pulse" aria-hidden="true" /> Open to platform, full-stack, AI, and integration engineering roles</p>
          </div>
          <div className="container">
            <figure className="hero-shot">
              <Image src="/work/nexus-thread.webp" width={2160} height={1350} priority unoptimized alt="NEXUS, Garret's local-first AI command center, showing a conversation in its dark interface." />
            </figure>
          </div>
        </header>

        <section className="stack-strip" aria-label="Technologies">
          <div className="container">
            <ul>
              {stack.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </section>

        <section id="nexus" className="section">
          <div className="container">
            <div className="section-head">
              <h2>NEXUS</h2>
              <p>
                A local-first personal AI command center: one chat over cloud and local models, persistent memory and
                project retrieval, and tools that act only after a human approves them.
              </p>
              <div className="actions">
                <a href={NEXUS_DEMO} target="_blank" rel="noreferrer" className="btn btn-accent">Try the live demo <Arrow /></a>
                <a href={NEXUS_REPO} target="_blank" rel="noreferrer" className="btn btn-ghost">Showcase repository <Arrow /></a>
              </div>
            </div>

            <div className="bento">
              <article className="tile tile-arch">
                <h3>Architecture</h3>
                <p>Every tool call crosses an approval gate before it touches files, Git, or the paired machine.</p>
                <Architecture />
              </article>

              <article className="tile tile-modes">
                <h3>Operating modes</h3>
                <ul className="modes">
                  {modes.map((mode) => (
                    <li key={mode.label}>
                      <span>{mode.label}</span>
                      <span className={`pill pill-${mode.tone}`}>{mode.value}</span>
                    </li>
                  ))}
                </ul>
              </article>

              <article className="tile tile-shot">
                <h3>Operations Matrix</h3>
                <p>Every service reports ready, blocked by policy, or needs setup.</p>
                <div className="tile-image">
                  <Image src="/work/nexus-ops.webp" width={2160} height={1350} sizes="(max-width: 900px) 100vw, 640px" unoptimized alt="NEXUS Operations Matrix: system metrics and service cards with ready and setup-required status pills." />
                </div>
              </article>

              <article className="tile tile-models">
                <h3>Model routing</h3>
                <p>Cloud, gateway, and local models behind one picker, with fallback and a hard monthly spend cap.</p>
                <ul className="chips">
                  {providers.map((provider) => <li key={provider}>{provider}</li>)}
                </ul>
              </article>

              <article className="tile tile-stack">
                <h3>Built with</h3>
                <p className="mono">FastAPI · React 19 · Vite · SQLite / PostgreSQL · TanStack Query · MCP · PWA</p>
                <p>Every milestone ships through a validation gate: 175 backend tests, lint, and a production build.</p>
              </article>
            </div>
          </div>
        </section>

        <section id="work" className="section">
          <div className="container">
            <div className="section-head">
              <h2>Selected work</h2>
              <p>
                Architecture shaped by real operational constraints. Sanitized patterns: no client or employer names,
                credentials, production data, or unverified metrics.
              </p>
            </div>
            <div className="cases">
              {cases.map((item) => (
                <article key={item.id} className="case">
                  <div className="case-main">
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                    <ol className="flow" aria-label="Flow">
                      {item.chain.map((stage) => <li key={stage}>{stage}</li>)}
                    </ol>
                    {'deck' in item && (
                      <p className="case-actions">
                        <a href={item.deck} download className="btn btn-ghost btn-sm">Download the deck (PDF, 15 slides) <DownloadGlyph /></a>
                      </p>
                    )}
                    {item.id === 'multi-cloud' && (
                      <div className="table-scroll">
                        <table className="cloud-table">
                          <caption>Equivalent services by provider</caption>
                          <thead>
                            <tr><th scope="col">Provider</th><th scope="col">Edge &amp; security</th><th scope="col">Load balancing</th><th scope="col">Runtime</th><th scope="col">Data</th></tr>
                          </thead>
                          <tbody>
                            {clouds.map(([name, ...cells]) => (
                              <tr key={name}><th scope="row">{name}</th>{cells.map((cell) => <td key={cell}>{cell}</td>)}</tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                  <ul className="outcomes" aria-label="Outcomes">
                    {item.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="toolkit" className="section">
          <div className="container">
            <div className="section-head">
              <h2>Toolkit</h2>
              <p>Broad enough to connect the whole system; deepest in cloud, platform operations, integration, and automation.</p>
            </div>
            <div className="toolkit">
              {toolkit.map((group) => (
                <div key={group.name} className="tool-group">
                  <h3>{group.name}</h3>
                  <ul>
                    {group.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-head">
              <h2>How I engineer</h2>
            </div>
            <div className="principles">
              {principles.map(([title, body]) => (
                <div key={title} className="principle">
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="releases" className="section">
          <div className="container">
            <div className="section-head">
              <h2>Shipping NEXUS</h2>
              <p>Milestone-gated releases, each validated and committed on its own. Selected milestones, newest first.</p>
            </div>
            <ol className="timeline">
              {releases.map(([version, title, body], index) => (
                <li key={version} className={index === 0 ? 'latest' : undefined}>
                  <span className="version">{version}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="container">
            <div className="cta">
              <div className="cta-glow" aria-hidden="true" />
              <h2>Let&apos;s build something dependable.</h2>
              <p>Platform, full-stack, AI, or integration work. The fastest way to reach me is email.</p>
              <div className="actions cta-actions">
                <a href={`mailto:${EMAIL}`} className="btn btn-light">{EMAIL}</a>
                <a href={CV} download="Garret-Rebagoda-CV.pdf" className="btn btn-ghost">Download CV <DownloadGlyph /></a>
                <a href={LINKEDIN} target="_blank" rel="noreferrer" className="link">LinkedIn <Arrow /></a>
                <a href={GITHUB} target="_blank" rel="noreferrer" className="link">GitHub <Arrow /></a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>© 2026 Garret Rebagoda</span>
          <span>Case studies are sanitized: no client names, credentials, or unverified metrics.</span>
        </div>
      </footer>
    </div>
  );
}
