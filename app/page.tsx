import Image from 'next/image';

const EMAIL = 'garret.rebagoda@gmail.com';
const LINKEDIN = 'https://www.linkedin.com/in/garretrebagoda/';
const GITHUB = 'https://github.com/rbgdgar';
const CV = '/Garret-Rebagoda-CV.pdf';
const NEXUS_DEMO = 'https://nexus-command-center-demo.onrender.com/';
const NEXUS_REPO = 'https://github.com/rbgdgar/nexus-command-center-showcase';

const features = [
  ['Multi-cloud platform architecture', 'AWS, Microsoft Azure, Google Cloud, Oracle Cloud'],
  ['Enterprise integration', 'REST, SOAP and batch flows with mapping, validation, and idempotent recovery'],
  ['Delivery automation', 'CI/CD, containers, Kubernetes, Infrastructure as Code'],
  ['Applied AI systems', 'Model routing, MCP tools, and approval-gated agents, proven in NEXUS'],
  ['Backend and frontend', 'Python and FastAPI, Node.js, C#, React and TypeScript'],
  ['Operator mindset', 'Health checks, logs, metrics, and designed failure modes'],
];

const applications = [
  'Platform, cloud and DevOps engineering',
  'Full-stack software engineering',
  'AI and LLM systems engineering',
  'Enterprise integration engineering',
];

const blocks = [
  { id: 'client', name: 'Web client', detail: 'React · Vite · installable PWA', note: 'Chat-first interface with streaming replies, a searchable model picker, and an approvals drawer.' },
  { id: 'api', name: 'API', detail: 'FastAPI · auth · audit log', note: 'Authenticated routes, request tracing, readiness checks, and an audit trail for every tool call.' },
  { id: 'router', name: 'Model router', detail: 'cloud · gateway · local models', note: 'Routes across cloud, gateway, and local models with fallback and a hard monthly spend cap.' },
  { id: 'gate', name: 'Approval gate', detail: 'reads run · writes wait', note: 'Read-only tools run automatically; writes need explicit approval; destructive actions stay blocked.' },
  { id: 'memory', name: 'Memory', detail: 'SQLite · PostgreSQL', note: 'Persistent conversations, long-term memory, and retrieval over approved project roots.' },
  { id: 'tools', name: 'Tools & runner', detail: 'MCP · files · Git · local runner', note: 'Allow-listed MCP tools and an outbound-only local runner that accepts fixed action IDs, never paths.' },
];

const operatingModes = [
  ['Read-only tools', 'Run automatically'],
  ['Writes and privileged actions', 'Wait for explicit approval'],
  ['Destructive operations', 'Blocked'],
  ['Local runner jobs', 'Allow-listed action IDs over an outbound-only connection'],
  ['Paid models', 'Gated, under a hard monthly spend cap'],
  ['Public guest mode', 'Chat only: no tools, no long-term memory, daily quotas'],
];

const cases = [
  {
    id: 'multi-cloud',
    title: 'Scalable multi-cloud production platforms',
    body: 'Grounded in AWS production platform work, with equivalent architecture patterns mapped across Microsoft Azure, Google Cloud, and Oracle Cloud. The focus is secure traffic management, dependable delivery, managed data, observability, and day-two operations, not provider lock-in.',
    chain: ['Users', 'Edge & security', 'Load balancing', 'Application runtime', 'Managed data & storage'],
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
  ['Microsoft Azure', 'Front Door / WAF', 'App Gateway', 'AKS / App Service / VMs', 'Azure SQL / Cosmos DB / Blob'],
  ['Google Cloud', 'Cloud CDN / Armor', 'Cloud Load Balancing', 'GKE / Cloud Run / Compute Engine', 'Cloud SQL / Firestore / Cloud Storage'],
  ['Oracle Cloud', 'OCI CDN / WAF', 'OCI Load Balancer', 'OKE / Compute', 'Autonomous Database / Object Storage'],
];

const pins = [
  { n: 1, name: 'CLOUD', items: 'AWS, Microsoft Azure, Google Cloud, Oracle Cloud, Render; multi-cloud architecture, IAM and security, cost-aware design' },
  { n: 2, name: 'PLATFORM', items: 'Kubernetes, Linux, service reliability, platform operations' },
  { n: 3, name: 'BACKEND', items: 'Python, FastAPI, REST APIs, Node.js, C#' },
  { n: 4, name: 'FRONTEND', items: 'React, Vite, TypeScript, responsive UI' },
  { n: 5, name: 'DEVOPS', items: 'CI/CD, Docker, Infrastructure as Code, Git workflows' },
  { n: 6, name: 'DATA', items: 'PostgreSQL and Neon, SQLite, data mapping, schema design' },
  { n: 7, name: 'AI', items: 'Ollama, Gemini, OpenAI-compatible APIs, MCP and bounded agents' },
  { n: 8, name: 'OBSERVE', items: 'Metrics, logs, health checks, operational feedback' },
];

const conditions = [
  ['Reliability first', 'Failures are designed for: health checks, sensible recovery paths, and clear operational signals.'],
  ['Secure by default', 'Least privilege, allow-listed actions, approval gates, and bounded interfaces reduce avoidable risk.'],
  ['Delivery as a system', 'CI/CD, infrastructure, test gates, and release discipline are part of the product.'],
  ['AI with accountability', 'AI-assisted code is reviewed, tested, debugged, and refactored before it is trusted.'],
];

const experience = [
  ['Production platforms', 'Cloud architecture, infrastructure operations, security, observability, and reliable service delivery.'],
  ['Enterprise systems', 'Integration design, system interfaces, data flows, error handling, and cross-team coordination.'],
  ['Automation and DevOps', 'Repeatable environments, delivery pipelines, operational tooling, and disciplined releases.'],
  ['Applied software', 'APIs, web interfaces, persistence, local AI integration, testing, and production hardening.'],
];

const revisions = [
  ['V2.35', 'Public deployment', 'Separate public service with its own database and keys; privacy and terms pages'],
  ['V2.33', 'Public guest mode', 'Anonymous chat with signed guest tokens, quotas, and guardrails; operator routes return 404'],
  ['V2.31', 'Chat-first interface', 'Streaming markdown replies and a searchable model picker across ready, frontier, free, gateway, and local models'],
  ['V2.5', 'Provider connections', 'Keys verified by a read-only call, never echoed, and encrypted at rest'],
  ['V2.4', 'Offline wake word', 'Opt-in openWakeWord companion with no audio retention or upload'],
  ['V2.3', 'Safe local speech', 'Approval-gated offline system speech'],
  ['V2.2', 'Operational hardening', 'Operations Matrix, capacity diagnostics, and recovery testing'],
  ['V2.1', 'Real-world client', 'Installable PWA and an outbound-only, approval-gated local runner'],
  ['V2.0', 'Remote MCP runtime', 'Allow-listed Streamable HTTP MCP tools and bounded specialists'],
  ['V1.9', 'Multimodal media', 'Protected image understanding plus image and video workflows'],
  ['V1.8', 'Secure multi-model gateway', 'Gemini, Ollama, OpenRouter, Groq, and OpenAI-compatible routing with fallback and a paid-model policy'],
  ['V1.7', 'Production foundation', 'CI, readiness checks, request tracing, and security headers'],
];

const orders = [
  { code: 'GR-1-MAIL', channel: 'Email', value: EMAIL, href: `mailto:${EMAIL}` },
  { code: 'GR-1-IN', channel: 'LinkedIn', value: 'linkedin.com/in/garretrebagoda', href: LINKEDIN, external: true },
  { code: 'GR-1-GH', channel: 'GitHub', value: 'github.com/rbgdgar', href: GITHUB, external: true },
  { code: 'GR-1-CV', channel: 'Résumé', value: 'Download PDF', href: CV, download: true },
];

function Arrow() {
  return (
    <svg className="glyph" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
      <path d="M5 11 11 5M6 5h5v5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function DownloadGlyph() {
  return (
    <svg className="glyph" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
      <path d="M8 2.5v8M4.5 7 8 10.5 11.5 7M3 13.5h10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SheetHead({ title }: { title: string }) {
  return (
    <header className="sheet-head">
      <span className="part">GR-1</span>
      <h2>{title}</h2>
      <span className="sheet-meta">Garret Rebagoda · Datasheet</span>
    </header>
  );
}

function BlockDiagram() {
  const box = (id: string, x: number, y: number) => {
    const block = blocks.find((item) => item.id === id)!;
    return (
      <g className="node" data-node={id}>
        <rect x={x} y={y} width="196" height="62" rx="2" />
        <text x={x + 14} y={y + 26} className="node-name">{block.name}</text>
        <text x={x + 14} y={y + 46} className="node-detail">{block.detail}</text>
      </g>
    );
  };
  return (
    <svg className="diagram" viewBox="0 0 560 420" aria-labelledby="diagram-title">
      <title id="diagram-title">NEXUS functional block diagram: web client to API; API to model router, approval gate, and memory; approval gate to tools and local runner.</title>
      <g className="traces" aria-hidden="true">
        <path data-edge="client api" d="M118 84V178" />
        <path data-edge="api router" d="M216 192H282V51H344" />
        <path data-edge="api gate" d="M216 222H344" />
        <path data-edge="gate tools" d="M442 240V336" />
        <path data-edge="api memory" d="M118 240V336" />
        <text x="126" y="136" className="trace-label">HTTPS · SSE</text>
        <text x="290" y="120" className="trace-label">route</text>
        <text x="240" y="214" className="trace-label">tool call</text>
        <text x="450" y="292" className="trace-label">approved</text>
        <text x="126" y="292" className="trace-label">context</text>
        <circle cx="282" cy="192" r="3" />
      </g>
      {box('client', 20, 22)}
      {box('api', 20, 178)}
      {box('router', 344, 22)}
      {box('gate', 344, 178)}
      {box('memory', 20, 336)}
      {box('tools', 344, 336)}
    </svg>
  );
}

function Pinout() {
  const left = pins.slice(0, 4);
  const right = pins.slice(4).reverse();
  const ys = [70, 130, 190, 250];
  return (
    <svg className="pinout" viewBox="0 0 460 320" aria-labelledby="pinout-title">
      <title id="pinout-title">GR-1 pin configuration: eight skill groups, listed in Table 3.</title>
      <rect className="chip" x="150" y="30" width="160" height="260" rx="4" />
      <path className="notch" d="M215 30a15 15 0 0 0 30 0" />
      <text x="230" y="158" className="chip-name">GR-1</text>
      <text x="230" y="180" className="chip-sub">DIP-8 · top view</text>
      {left.map((pin, index) => (
        <g key={pin.n} className="pin" data-pin={pin.n}>
          <path d={`M112 ${ys[index]}H150`} />
          <text x="162" y={ys[index] + 4} className="pin-num">{pin.n}</text>
          <text x="104" y={ys[index] + 4} textAnchor="end" className="pin-name">{pin.name}</text>
        </g>
      ))}
      {right.map((pin, index) => (
        <g key={pin.n} className="pin" data-pin={pin.n}>
          <path d={`M310 ${ys[index]}H348`} />
          <text x="298" y={ys[index] + 4} textAnchor="end" className="pin-num">{pin.n}</text>
          <text x="356" y={ys[index] + 4} className="pin-name">{pin.name}</text>
        </g>
      ))}
    </svg>
  );
}

export default function Home() {
  return (
    <div id="top" className="desk">
      <a className="skip-link" href="#overview">Skip to content</a>
      <nav aria-label="Primary" className="topbar">
        <div className="topbar-inner">
          <a href="#top" className="brand" aria-label="Garret Rebagoda, back to top">
            <span className="part-badge">GR-1</span>
            <span className="brand-name">Garret Rebagoda</span>
          </a>
          <div className="nav-links">
            <a href="#nexus">NEXUS</a>
            <a href="#applications">Work</a>
            <a href="#pins">Toolkit</a>
            <a href="#revisions">Releases</a>
            <a href="#contact">Contact</a>
          </div>
          <a href={CV} download="Garret-Rebagoda-CV.pdf" className="btn btn-primary btn-small">
            <DownloadGlyph /> CV
          </a>
        </div>
      </nav>

      <main>
        <section id="overview" className="sheet sheet-first" aria-labelledby="title">
          <SheetHead title="Overview" />
          <div className="overview">
            <div className="overview-copy">
              <h1 id="title">
                <span className="part-number">GR-1</span>
                <span className="part-title">Platform &amp; Software Engineer</span>
              </h1>
              <p className="lede">
                Garret Rebagoda builds cloud platforms, reliable integrations, delivery automation, and practical AI
                systems, with the guardrails to operate them responsibly.
              </p>
              <div className="actions">
                <a href={`mailto:${EMAIL}`} className="btn btn-primary">Email Garret</a>
                <a href={CV} download="Garret-Rebagoda-CV.pdf" className="btn">Download CV <DownloadGlyph /></a>
                <a href={LINKEDIN} target="_blank" rel="noreferrer" className="text-link">LinkedIn <Arrow /></a>
                <a href={GITHUB} target="_blank" rel="noreferrer" className="text-link">GitHub <Arrow /></a>
              </div>
              <div className="spec-columns">
                <div>
                  <h3 className="spec-label">Features</h3>
                  <ul className="feature-list">
                    {features.map(([name, detail]) => (
                      <li key={name}>
                        <strong>{name}</strong>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="spec-label">Applications</h3>
                  <ul className="app-list">
                    {applications.map((item) => <li key={item}>{item}</li>)}
                  </ul>

                </div>
              </div>
            </div>
            <figure className="figure diagram-figure">
              <BlockDiagram />
              <figcaption>
                <span>Figure 1.</span> NEXUS functional block diagram. Hover a block to trace its signal path.
              </figcaption>
              <dl className="node-notes">
                {blocks.map((block) => (
                  <div key={block.id} data-note={block.id}>
                    <dt>{block.name}</dt>
                    <dd>{block.note}</dd>
                  </div>
                ))}
              </dl>
            </figure>
          </div>
        </section>

        <section className="sheet" aria-labelledby="description-title">
          <SheetHead title="Detailed description" />
          <div className="two-col">
            <div className="prose">
              <h3 id="description-title" className="section-heading">Where software meets infrastructure</h3>
              <p>
                I turn cloud, integration, automation, and AI capabilities into dependable systems. My experience spans
                production infrastructure, enterprise integration, delivery automation, and hands-on software
                development.
              </p>
              <p>
                I bring an operator&apos;s eye to architecture: observability, security, failure modes, maintainability,
                and a clean path from commit to production. The through-line is simple: make complex systems easier to
                deliver, safer to change, and clearer to operate.
              </p>
            </div>
            <dl className="experience-list">
              {experience.map(([name, body]) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="nexus" className="sheet" aria-labelledby="nexus-title">
          <SheetHead title="Typical application: NEXUS" />
          <div className="nexus-intro">
            <div className="prose">
              <h3 id="nexus-title" className="section-heading section-heading-large">NEXUS</h3>
              <p>
                A local-first personal AI command center: one chat over cloud and local models, persistent memory and
                project retrieval, and tools that act only after a human approves them. Built with FastAPI, React,
                SQLite or PostgreSQL, and OpenAI-compatible model routing.
              </p>
              <div className="actions">
                <a href={NEXUS_DEMO} target="_blank" rel="noreferrer" className="btn btn-primary">Try the live demo <Arrow /></a>
                <a href={NEXUS_REPO} target="_blank" rel="noreferrer" className="btn">Showcase repository <Arrow /></a>
              </div>
            </div>
            <table className="spec-table">
              <caption>Table 1. Operating modes</caption>
              <thead>
                <tr><th scope="col">Action class</th><th scope="col">Behaviour</th></tr>
              </thead>
              <tbody>
                {operatingModes.map(([kind, behaviour]) => (
                  <tr key={kind}><th scope="row">{kind}</th><td>{behaviour}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="screens">
            <figure className="figure screen">
              <Image src="/work/nexus-thread.webp" width={2160} height={1350} sizes="(max-width: 720px) 100vw, 560px" unoptimized alt="NEXUS chat screen: dark sidebar of conversations filed under date tabs, and a reply on light card stock with the message composer below." />
              <figcaption><span>Figure 2.</span> Chat, light theme. Conversations are filed under date tabs.</figcaption>
            </figure>
            <figure className="figure screen">
              <Image src="/work/nexus-ops-dark.webp" width={2160} height={1350} sizes="(max-width: 720px) 100vw, 560px" unoptimized alt="NEXUS Operations Matrix in the dark theme: system metrics and a grid of services marked ready or setup required." />
              <figcaption><span>Figure 3.</span> Operations Matrix, dark theme. Each service reports ready, blocked, or needs setup.</figcaption>
            </figure>
          </div>
        </section>

        <section id="applications" className="sheet" aria-labelledby="applications-title">
          <SheetHead title="Application circuits" />
          <div className="prose prose-intro">
            <h3 id="applications-title" className="section-heading">Selected work</h3>
            <p>
              Architecture shaped by real operational constraints. These are sanitized patterns: no client or employer
              names, credentials, production data, or unverified metrics.
            </p>
          </div>
          {cases.map((item) => (
            <article key={item.id} className="circuit">
              <div className="circuit-body">
                <h4>{item.title}</h4>
                <p>{item.body}</p>
                <ol className="chain" aria-label="Signal chain">
                  {item.chain.map((stage) => <li key={stage}><span className="stage">{stage}</span></li>)}
                </ol>
                {item.id === 'multi-cloud' && (
                  <div className="table-scroll">
                    <table className="spec-table compact">
                      <caption>Table 2. Equivalent services by provider</caption>
                      <thead>
                        <tr><th scope="col">Provider</th><th scope="col">Edge &amp; security</th><th scope="col">Load balancing</th><th scope="col">Runtime</th><th scope="col">Data &amp; storage</th></tr>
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
        </section>

        <section id="pins" className="sheet" aria-labelledby="pins-title">
          <SheetHead title="Pin configuration and functions" />
          <div className="pins-layout">
            <figure className="figure">
              <Pinout />
              <figcaption><span>Figure 4.</span> Working toolkit as pin groups. Deepest in cloud, platform operations, integration, and automation.</figcaption>
            </figure>
            <table className="spec-table pin-table">
              <caption id="pins-title">Table 3. Pin functions</caption>
              <thead>
                <tr><th scope="col">Pin</th><th scope="col">Name</th><th scope="col">Function</th></tr>
              </thead>
              <tbody>
                {pins.map((pin) => (
                  <tr key={pin.n} data-pin={pin.n} tabIndex={0}>
                    <td className="num">{pin.n}</td>
                    <th scope="row">{pin.name}</th>
                    <td>{pin.items}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="sheet" aria-labelledby="conditions-title">
          <SheetHead title="Recommended operating conditions" />
          <table className="spec-table conditions">
            <caption id="conditions-title">Table 4. How I engineer</caption>
            <thead>
              <tr><th scope="col">Condition</th><th scope="col">Practice</th></tr>
            </thead>
            <tbody>
              {conditions.map(([name, body]) => (
                <tr key={name}><th scope="row">{name}</th><td>{body}</td></tr>
              ))}
            </tbody>
          </table>
        </section>

        <section id="revisions" className="sheet" aria-labelledby="revisions-title">
          <SheetHead title="Revision history" />
          <div className="table-scroll">
            <table className="spec-table revisions">
              <caption id="revisions-title">Table 5. Selected NEXUS releases, newest first. Each row lists only what that release added.</caption>
              <thead>
                <tr><th scope="col">Rev</th><th scope="col">Milestone</th><th scope="col">Added</th></tr>
              </thead>
              <tbody>
                {revisions.map(([rev, milestone, added], index) => (
                  <tr key={rev} className={index === 0 ? 'current' : undefined}>
                    <td className="num">{rev}</td>
                    <th scope="row">{milestone}</th>
                    <td>{added}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="contact" className="sheet sheet-contact" aria-labelledby="contact-title">
          <SheetHead title="Ordering information" />
          <div className="contact">
            <h3 id="contact-title" className="closing">Let&apos;s turn complexity into a system that works.</h3>
            <table className="spec-table order-table">
              <caption>Table 6. Ordering information</caption>
              <thead>
                <tr><th scope="col">Order code</th><th scope="col">Channel</th><th scope="col">Contact</th></tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.code}>
                    <td className="num">{order.code}</td>
                    <th scope="row">{order.channel}</th>
                    <td>
                      <a
                        href={order.href}
                        {...(order.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                        {...(order.download ? { download: 'Garret-Rebagoda-CV.pdf' } : {})}
                      >
                        {order.value} {order.download ? <DownloadGlyph /> : <Arrow />}
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>© 2026 Garret Rebagoda</span>
        <span>Information on this sheet is sanitized: no client names, credentials, or unverified metrics.</span>
      </footer>
    </div>
  );
}
