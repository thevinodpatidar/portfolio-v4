import Link from "next/link";

const explorations = [
  { number: "01", title: "AI agents", detail: "Tool use, memory, orchestration, planning, and the systems that make agents dependable.", tags: ["agent architecture", "tool calling", "evaluation"] },
  { number: "02", title: "Skills & MCP", detail: "Giving models useful capabilities through reusable skills, tools, and well-designed context.", tags: ["MCP servers", "agent skills", "context"] },
  { number: "03", title: "AI infrastructure", detail: "The runtime underneath the experience: execution, queues, state, observability, and security.", tags: ["runtime", "reliability", "scaling"] },
  { number: "04", title: "AI workflows", detail: "Connecting models, software, and people into workflows that solve actual problems.", tags: ["automation", "human review", "integrations"] },
];

const notes = [
  { type: "A question", title: "What should an agent remember, and what should it retrieve?", detail: "Thinking about memory boundaries, context windows, and durable state.", topic: "Agents · Memory" },
  { type: "A direction", title: "Skills and MCP solve different parts of the same problem", detail: "Exploring the boundary between instructions, capabilities, and connected tools.", topic: "Skills · MCP" },
  { type: "An engineering concern", title: "An agent is only as useful as the system around it", detail: "Execution limits, retries, observability, and safe failure matter as much as the model.", topic: "Infrastructure" },
];

export default function Home() {
  return (
    <main className="site-shell">
      <header className="site-header">
        <Link href="/" className="wordmark" aria-label="Vinod Patidar home">vp<span>.</span></Link>
        <nav aria-label="Main navigation">
          <a href="#explorations">Explorations</a>
          <a href="#field-notes">Field notes</a>
          <a href="#workbench">Workbench</a>
          <a href="#about">About</a>
        </nav>
        <a className="header-link" href="https://github.com/thevinodpatidar" target="_blank" rel="noreferrer">GitHub <span>↗</span></a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> SOFTWARE ENGINEER · INDEPENDENT BUILDER · WRITER</p>
          <h1>Making sense of<br /><em>intelligent systems.</em></h1>
          <p className="hero-intro">I’m Vinod Patidar. I build software, explore how AI systems work, and write down what I learn along the way.</p>
          <p className="hero-support">Currently spending time with AI agents, skills, MCP, infrastructure, and the workflows that connect them to real work.</p>
          <div className="hero-actions">
            <a className="button-primary" href="#field-notes">Explore the notes <span>↓</span></a>
            <a className="text-link" href="mailto:hello@thevinodpatidar.com">Get in touch <span>↗</span></a>
          </div>
        </div>

        <div className="system-card" aria-label="A conceptual map of an AI system">
          <div className="system-card-top"><span>FIELD MAP / 001</span><span>THE AI SYSTEM</span></div>
          <div className="system-map">
            <div className="map-node node-model"><span className="node-index">01 / REASONING</span><strong>Model</strong><small>understands · generates</small></div>
            <div className="map-line line-one" />
            <div className="map-node node-tools"><span className="node-index">02 / CAPABILITIES</span><strong>Tools + skills</strong><small>acts · connects</small></div>
            <div className="map-line line-two" />
            <div className="map-node node-runtime"><span className="node-index">03 / EXECUTION</span><strong>Runtime</strong><small>runs · observes</small></div>
            <div className="map-node node-human"><span className="node-index">04 / FEEDBACK</span><strong>Human</strong><small>reviews · guides</small></div>
            <div className="map-loop">↗ feedback loop</div>
          </div>
          <div className="system-card-bottom"><span>NOTES FROM THE WORKBENCH</span><span>FIG. 01</span></div>
        </div>
        <div className="hero-foot"><span>BASED IN INDIA</span><span>AN OPEN NOTEBOOK, UPDATED AS I LEARN</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section className="intro-band">
        <p className="section-kicker">A WORKING NOTEBOOK</p>
        <p className="intro-statement">Not a catalogue of things I know. A record of <em>things I’m figuring out</em> — through building, breaking, reading, and trying again.</p>
      </section>

      <section className="content-section explorations" id="explorations">
        <div className="section-heading">
          <div><p className="section-kicker">01 — AREAS OF CURIOSITY</p><h2>What I’m exploring<span>.</span></h2></div>
          <p className="section-aside">A few connected threads. They’ll change as the work changes.</p>
        </div>
        <div className="exploration-grid">
          {explorations.map((item) => (
            <article className="exploration-item" key={item.number}>
              <div className="exploration-top"><span>{item.number}</span><span className="tiny-cross">＋</span></div>
              <h3>{item.title}</h3><p>{item.detail}</p>
              <div className="tag-row">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section notes-section" id="field-notes">
        <div className="section-heading">
          <div><p className="section-kicker">02 — IDEAS IN PROGRESS</p><h2>Field notes<span>.</span></h2></div>
          <p className="section-aside">Questions, observations, and rough edges worth thinking about. These are current prompts, not published articles.</p>
        </div>
        <div className="notes-list">
          {notes.map((note, index) => (
            <article className="note-row" key={note.title}>
              <span className="note-number">0{index + 1}</span>
              <div className="note-main"><span className="note-type">{note.type}</span><h3>{note.title}</h3><p>{note.detail}</p></div>
              <span className="note-topic">{note.topic}</span>
              <span className="note-arrow">↗</span>
            </article>
          ))}
        </div>
        <p className="notes-footnote"><span className="status-dot" /> This section will grow as experiments turn into documented learnings.</p>
      </section>

      <section className="workbench-section" id="workbench">
        <div className="workbench-inner">
          <div className="section-heading">
            <div><p className="section-kicker">03 — THINGS I’VE PUT INTO THE WORLD</p><h2>Workbench<span>.</span></h2></div>
            <p className="section-aside">A selection of products and ideas I’ve worked on. Some are active, some are still evolving.</p>
          </div>
          <div className="project-list">
            <article className="project-row">
              <div className="project-meta"><span>PRODUCT / 001</span><span>INDEPENDENT BUILD</span></div>
              <div className="project-content"><div><h3>Startup Listing</h3><p>A directory for discovering startups and software products. An ongoing exercise in building, distribution, SEO, and creating value for makers.</p><div className="project-tags"><span>Product building</span><span>SEO</span><span>Next.js</span></div></div><a href="https://startuplist.ing" target="_blank" rel="noreferrer" aria-label="Visit Startup Listing">↗</a></div>
            </article>
            <article className="project-row">
              <div className="project-meta"><span>EXPLORATION / 002</span><span>HUMAN-INPUT SYSTEMS</span></div>
              <div className="project-content"><div><h3>Joyform <span className="project-status">Evolving idea</span></h3><p>Exploring how AI agents can collect structured information from people, then verify and review it — starting with procurement and vendor onboarding.</p><div className="project-tags"><span>AI workflows</span><span>Human-in-the-loop</span><span>Trust layer</span></div></div><a href="https://github.com/thevinodpatidar/grove" target="_blank" rel="noreferrer" aria-label="View Grove repository">↗</a></div>
            </article>
          </div>
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="about-label"><p className="section-kicker">04 — A LITTLE CONTEXT</p><span>VINOD PATIDAR / 2026</span></div>
        <div className="about-copy"><h2>Engineer by trade.<br /><em>Builder by curiosity.</em></h2><p>My work sits somewhere between software engineering and product building. I’m interested in the details that make systems useful: thoughtful architecture, reliable infrastructure, good developer tools, and interfaces that help people get things done.</p><p>This site is where I collect the useful bits — not as definitive answers, but as notes from the process.</p><a className="text-link" href="https://github.com/thevinodpatidar" target="_blank" rel="noreferrer">Find me on GitHub <span>↗</span></a></div>
      </section>

      <footer className="site-footer"><Link href="/" className="wordmark">vp<span>.</span></Link><p>Notes from building software, exploring ideas, and figuring things out.</p><div><a href="mailto:hello@thevinodpatidar.com">Email</a><a href="https://github.com/thevinodpatidar" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://thevinodpatidar.com/blog">Writing archive ↗</a></div><span className="copyright">© 2026 VINOD PATIDAR</span></footer>
    </main>
  );
}
