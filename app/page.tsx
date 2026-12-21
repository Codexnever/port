import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  Braces,
  Briefcase,
  Database,
  Github,
  GitMerge,
  Layers3,
  Linkedin,
  ListFilter,
  Mail,
  MapPin,
  Plug,
  Search,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react"

const projects = [
  {
    number: "01",
    title: "Rerank Debugger",
    label: "Retrieval evaluation workspace",
    description:
      "A hands-on arena for comparing Exa, Weaviate, fused, and diversified retrieval on the same query. It combines blind relevance judgments, Cohere reranking, and ranking metrics so search decisions become measurable.",
    tags: ["Exa", "Weaviate", "Cohere", "NDCG", "MMR"],
    href: "https://rerank-debugger.vercel.app",
    linkLabel: "Open live project",
    icon: SlidersHorizontal,
    featured: true,
  },
  {
    number: "02",
    title: "Exa Ranking Lab",
    label: "Search ranking observability",
    description:
      "Captures search snapshots and turns them into churn, volatility, anomaly, and semantic-drift signals—helping teams see how retrieval results evolve over time.",
    tags: ["Next.js", "TypeScript", "Appwrite", "Weaviate"],
    href: "https://exa-ranking-lab.vercel.app",
    linkLabel: "Explore the lab",
    icon: Activity,
    featured: false,
  },
  {
    number: "03",
    title: "IssueScout",
    label: "Hybrid retrieval + decision reranking",
    description:
      "Finds the GitHub issues that actually match what you want to work on. Weaviate hybrid search (BM25 + vector) retrieves candidates, then a Gemini decision model scores each one with a calibrated yes/no probability — and an offline evaluation mode measures whether the reranking actually helped.",
    tags: ["Weaviate", "Hybrid search", "Gemini", "NDCG", "Next.js"],
    href: "https://github.com/Codexnever/Issue-Scout",
    linkLabel: "View on GitHub",
    icon: ListFilter,
    featured: false,
  },
  {
    number: "04",
    title: "AI Job Hunter",
    label: "Exa-powered job discovery",
    description:
      "Discovers AI search and retrieval roles with Exa, deduplicates and saves them in Appwrite, and tracks application status. Match scores are transparent keyword heuristics — a triage signal, not a promise of fit.",
    tags: ["Exa", "Appwrite", "Next.js", "TypeScript"],
    href: "https://github.com/Codexnever/ai-job-hunter",
    linkLabel: "View on GitHub",
    icon: Briefcase,
    featured: false,
  },
  {
    number: "05",
    title: "No-Code AI Workflow",
    label: "Visual automation builder",
    description:
      "A drag-and-drop workflow tool for composing AI actions without wiring every step by hand, backed by reusable nodes and persistent workflows.",
    tags: ["Next.js", "Node.js", "Appwrite", "React Flow"],
    href: "https://github.com/Codexnever/No-Code-AI-Workflow",
    linkLabel: "View on GitHub",
    icon: Layers3,
    featured: false,
  },
]

const openSource = [
  {
    repo: "career-ops-hq/career-ops",
    merged: "15",
    label: "15 merged pull requests",
    description:
      "Sustained contribution to an AI career-ops tool: built and registered the Exa search plugin, hardened the plugin system against unbounded memory, hanging DNS lookups and slow response bodies, and fixed batch-run cleanup and prompt-size caps.",
    tags: ["Exa plugin", "Plugin system", "Reliability", "Node.js"],
    href: "https://github.com/career-ops-hq/career-ops/pulls?q=is%3Apr+author%3ACodexnever+is%3Amerged",
    linkLabel: "See merged PRs",
    icon: Plug,
    highlights: [
      { label: "#6310 Exa plugin registry", href: "https://github.com/career-ops-hq/career-ops/pull/6310" },
      { label: "#6366 plugin memory bound", href: "https://github.com/career-ops-hq/career-ops/pull/6366" },
      { label: "#9065 interrupted-run cleanup", href: "https://github.com/career-ops-hq/career-ops/pull/9065" },
      { label: "career-ops-plugin-exa repo", href: "https://github.com/Codexnever/career-ops-plugin-exa" },
    ],
  },
  {
    repo: "open-compass/AgentCompass",
    merged: "5",
    label: "5 merged pull requests",
    description:
      "Evaluation infrastructure for agent benchmarks: the AppWorld benchmark with isolated agent and evaluation images so agent code cannot read ground truth, plus checkpoint recovery, run-info redaction and provenance, and standard errors for metric series.",
    tags: ["Benchmarks", "Evaluation", "Python", "Docker"],
    href: "https://github.com/open-compass/AgentCompass/pulls?q=is%3Apr+author%3ACodexnever+is%3Amerged",
    linkLabel: "See merged PRs",
    icon: GitMerge,
    highlights: [
      { label: "#507 AppWorld benchmark", href: "https://github.com/open-compass/AgentCompass/pull/507" },
      { label: "#473 standard error", href: "https://github.com/open-compass/AgentCompass/pull/473" },
      { label: "#435 checkpoint recovery", href: "https://github.com/open-compass/AgentCompass/pull/435" },
    ],
  },
  {
    repo: "weaviate/typescript-client",
    merged: "5",
    label: "5 merged pull requests",
    description:
      "TypeScript client internals for a vector database: nearMedia search options and the imu clause, sqrt boost modifier mapping, vector decoding without Node's Buffer, and OIDC token-refresh reliability.",
    tags: ["Vector search", "TypeScript", "OIDC", "Client internals"],
    href: "https://github.com/weaviate/typescript-client/pulls?q=is%3Apr+author%3ACodexnever+is%3Amerged",
    linkLabel: "See merged PRs",
    icon: Database,
    highlights: [
      { label: "#502 nearMedia / imu", href: "https://github.com/weaviate/typescript-client/pull/502" },
      { label: "#501 sqrt boost", href: "https://github.com/weaviate/typescript-client/pull/501" },
      { label: "#503 vector decoding", href: "https://github.com/weaviate/typescript-client/pull/503" },
    ],
  },
]

const skillGroups = [
  {
    title: "Retrieval",
    icon: Search,
    items: ["BM25", "Dense search", "Hybrid search", "HNSW", "Reranking", "NDCG / MRR", "Evaluation"],
  },
  {
    title: "Building",
    icon: Braces,
    items: ["Next.js", "TypeScript", "Python", "React", "Node.js", "Docker", "GitHub Actions", "Testing"],
  },
  {
    title: "Data",
    icon: Database,
    items: ["Weaviate", "Appwrite", "Redis", "MySQL", "MongoDB", "Embeddings"],
  },
]

export default function Home() {
  return (
    <main id="top" className="site-shell">
      <a className="skip-link" href="#work">
        Skip to selected work
      </a>

      <header className="nav-wrap">
        <nav className="nav-surface" aria-label="Primary navigation">
          <a className="brand" href="#top" aria-label="Chaitanya Kulthe, home">
            <span className="brand-mark">CK</span>
            <span className="brand-copy">
              <strong>Chaitanya Kulthe</strong>
              <small>Search &amp; retrieval engineer</small>
            </span>
          </a>

          <div className="nav-links">
            <a href="#work">Work</a>
            <a href="#open-source">Open Source</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>

          <a className="mini-button" href="mailto:chaitanyakulthe777@gmail.com">
            Let&apos;s talk
            <ArrowUpRight aria-hidden="true" />
          </a>
        </nav>
      </header>

      <section className="hero section-frame" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="availability-pill">
            <span className="status-light" aria-hidden="true" />
            Building in public from Pune, India · merged PRs in AgentCompass, Weaviate, CareerOps
          </div>

          <p className="eyebrow">Search &amp; retrieval engineer · AI search quality</p>
          <h1 id="hero-title">
            I build tools that make search quality <em>visible.</em>
          </h1>
          <p className="hero-intro">
            I&apos;m Chaitanya—a self-taught developer exploring the layer between retrieval and relevance. My work turns
            ranking changes, semantic drift, and reranking choices into things engineers can inspect and improve.
          </p>

          <div className="hero-actions">
            <a className="raised-button primary-button" href="#work">
              See selected work
              <ArrowDownRight aria-hidden="true" />
            </a>
            <a
              className="raised-button icon-button"
              href="https://github.com/Codexnever"
              target="_blank"
              rel="noreferrer"
              aria-label="Visit Chaitanya's GitHub profile"
            >
              <Github aria-hidden="true" />
              GitHub
            </a>
          </div>
        </div>

        <div className="workbench" aria-label="Illustration of a search quality workbench">
          <div className="workbench-top">
            <div className="screw" aria-hidden="true" />
            <div>
              <span>SEARCH QUALITY</span>
              <strong>Workbench / 01</strong>
            </div>
            <div className="signal-lights" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <div className="screw" aria-hidden="true" />
          </div>

          <div className="screen-panel">
            <span className="screen-label">ACTIVE QUERY</span>
            <p>why did this result move?<span className="screen-caret" aria-hidden="true" /></p>
          </div>

          <div className="pipeline-panel">
            <div className="pipeline-heading">
              <span>Candidate flow</span>
              <span>Top 10</span>
            </div>

            <div className="pipeline-row">
              <span className="source-dot source-dot-orange" aria-hidden="true" />
              <strong>Exa</strong>
              <small>live web</small>
              <div className="meter"><i style={{ width: "82%" }} /></div>
            </div>
            <div className="pipeline-row">
              <span className="source-dot source-dot-blue" aria-hidden="true" />
              <strong>Weaviate</strong>
              <small>memory</small>
              <div className="meter"><i style={{ width: "68%" }} /></div>
            </div>
            <div className="pipeline-row">
              <span className="source-dot source-dot-green" aria-hidden="true" />
              <strong>Cohere</strong>
              <small>rerank</small>
              <div className="meter"><i style={{ width: "91%" }} /></div>
            </div>
          </div>

          <div className="metric-dials">
            <div className="metric-dial">
              <span>NDCG@10</span>
              <strong>.87</strong>
              <i className="dial-line dial-line-one" aria-hidden="true" />
            </div>
            <div className="metric-dial">
              <span>CHURN</span>
              <strong>42%</strong>
              <i className="dial-line dial-line-two" aria-hidden="true" />
            </div>
            <div className="metric-dial">
              <span>DRIFT</span>
              <strong>LOW</strong>
              <i className="dial-line dial-line-three" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="section-frame section-block" aria-labelledby="work-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">01 / Selected work</p>
            <h2 id="work-title">Built to answer real retrieval questions.</h2>
          </div>
          <p>
            Less “AI wrapper,” more instrumentation: projects that expose how retrieval systems behave and where they
            fail.
          </p>
        </div>

        <div className="project-grid">
          {projects.map((project) => {
            const Icon = project.icon

            return (
              <article className={`project-card ${project.featured ? "project-featured" : ""}`} key={project.title}>
                <div className="project-card-top">
                  <span className="project-number">{project.number}</span>
                  <div className="project-icon">
                    <Icon aria-hidden="true" />
                  </div>
                </div>
                <p className="project-label">{project.label}</p>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="tag-row" aria-label={`${project.title} technologies`}>
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <a href={project.href} target="_blank" rel="noreferrer" className="project-link">
                  {project.linkLabel}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </article>
            )
          })}
        </div>
      </section>

      <section id="open-source" className="section-frame section-block" aria-labelledby="oss-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">02 / Open source</p>
            <h2 id="oss-title">Merged work in other people&apos;s codebases.</h2>
          </div>
          <p>
            25 merged pull requests across CareerOps, AgentCompass, and Weaviate&apos;s TypeScript client — plugin
            systems, benchmark infrastructure, and vector-search client internals, all through maintainer review.
          </p>
        </div>

        <div className="oss-grid">
          {openSource.map((item) => {
            const Icon = item.icon

            return (
              <article className="project-card oss-card" key={item.repo}>
                <div className="project-card-top">
                  <span className="project-number">{item.repo}</span>
                  <div className="project-icon">
                    <Icon aria-hidden="true" />
                  </div>
                </div>
                <div className="oss-count" aria-label={item.label}>
                  <strong>{item.merged}</strong>
                  <span>merged PRs</span>
                </div>
                <p className="project-label">{item.label}</p>
                <p className="project-description">{item.description}</p>
                <div className="tag-row" aria-label={`${item.repo} contribution areas`}>
                  {item.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <div className="oss-highlights" aria-label={`${item.repo} highlight pull requests`}>
                  {item.highlights.map((highlight) => (
                    <a key={highlight.href} href={highlight.href} target="_blank" rel="noreferrer">
                      {highlight.label}
                      <ArrowUpRight aria-hidden="true" />
                    </a>
                  ))}
                </div>
                <a href={item.href} target="_blank" rel="noreferrer" className="project-link">
                  {item.linkLabel}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </article>
            )
          })}
        </div>

        <p className="oss-in-progress">
          <strong>Currently open:</strong> the Gaia2 benchmark for AgentCompass (design approved, implementing), 9 open
          PRs across Weaviate&apos;s client and agent-skills, Firecrawl fixes, and a filed bug in Meta&apos;s ARE
          dataset revision handling. Open means open — none of that is merged yet.
        </p>
      </section>

      <section id="about" className="section-frame section-block" aria-labelledby="about-title">
        <div className="about-panel">
          <div className="about-copy">
            <p className="eyebrow">03 / About</p>
            <h2 id="about-title">Learning search by building the missing instruments.</h2>
            <p>
              I started by building web products and kept moving closer to the hard part: deciding which information
              deserves to be returned first. Today I build around hybrid retrieval, vector search, reranking, and
              evaluation—then explain what I learn in public.
            </p>
            <blockquote>
              “Similarity gets candidates. Evaluation tells us whether they were actually useful.”
            </blockquote>
            <div className="location-line">
              <MapPin aria-hidden="true" /> Pune, India
              <span aria-hidden="true">·</span>
              Open to search and applied AI teams
            </div>
          </div>

          <div className="skill-rack">
            {skillGroups.map((group) => {
              const Icon = group.icon

              return (
                <div className="skill-module" key={group.title}>
                  <div className="skill-title">
                    <span><Icon aria-hidden="true" /></span>
                    <strong>{group.title}</strong>
                  </div>
                  <div className="skill-list">
                    {group.items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section id="contact" className="section-frame contact-section" aria-labelledby="contact-title">
        <div className="contact-panel">
          <div className="contact-copy">
            <div className="contact-icon" aria-hidden="true">
              <Sparkles />
            </div>
            <div>
              <p className="eyebrow">04 / Contact</p>
              <h2 id="contact-title">Working on search that deserves a debugger?</h2>
              <p>I&apos;d love to hear what you&apos;re building, what is breaking, and which metric refuses to explain why.</p>
            </div>
          </div>

          <a className="raised-button primary-button contact-button" href="mailto:chaitanyakulthe777@gmail.com">
            <Mail aria-hidden="true" />
            Send me an email
          </a>
        </div>
      </section>

      <footer className="footer section-frame">
        <div>
          <strong>Chaitanya Kulthe</strong>
          <span>Search &amp; retrieval engineer building better ways to inspect relevance.</span>
        </div>
        <div className="footer-links">
          <a href="https://github.com/Codexnever" target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github aria-hidden="true" />
          </a>
          <a
            href="https://www.linkedin.com/in/chaitanya-kulthe/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <Linkedin aria-hidden="true" />
          </a>
          <a href="https://x.com/ChaitanyaK57" target="_blank" rel="noreferrer" aria-label="X profile">
            <span className="x-mark">𝕏</span>
          </a>
        </div>
      </footer>
    </main>
  )
}
