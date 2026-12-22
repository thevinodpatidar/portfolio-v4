import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Clock3, Github, Linkedin, Mail, Rss } from "lucide-react";

const explorations = ["Agent architecture", "MCP & skills", "AI infrastructure", "Human-in-the-loop systems"];

const notes = [
  {
    number: "01",
    kind: "FIELD NOTE / AGENTS",
    title: "Where should an AI agent stop and ask for help?",
    description: "Thinking through delegation, uncertainty, and the moments where a human should stay in the loop.",
    status: "IN PROGRESS",
    read: "Working note",
  },
  {
    number: "02",
    kind: "FIELD NOTE / MCP",
    title: "MCP is a protocol. The interesting part is what we build around it.",
    description: "Exploring tool boundaries, context, permissions, and the design of useful agent capabilities.",
    status: "EXPLORING",
    read: "Research thread",
  },
  {
    number: "03",
    kind: "FIELD NOTE / INFRA",
    title: "What does it take to run agents reliably?",
    description: "A running collection of questions around execution, retries, observability, and cost.",
    status: "EXPLORING",
    read: "Research thread",
  },
];

function AgentSketch() {
  return (
    <div className="sketch-wrap" aria-label="A sketch showing skills and MCP connecting to an agent, which uses tools and workflows">
      <div className="sketch-topline"><span /> A SYSTEMS NOTEBOOK <span>NO. 001 / 2026</span></div>
      <svg viewBox="0 0 560 370" role="img" aria-hidden="true" className="agent-sketch">
        <defs>
          <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="currentColor" strokeOpacity=".10" strokeWidth="1" />
          </pattern>
          <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6" fill="none" stroke="currentColor" strokeWidth="1.2" />
          </marker>
        </defs>
        <rect width="560" height="370" fill="url(#grid)" />
        <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M280 82 L280 133" markerEnd="url(#arrow)" />
          <path d="M137 190 L205 190" markerEnd="url(#arrow)" />
          <path d="M355 190 L425 190" markerEnd="url(#arrow)" />
          <path d="M280 240 L280 293" markerEnd="url(#arrow)" />
          <rect x="210" y="25" width="140" height="56" rx="9" transform="rotate(-2 280 53)" />
          <rect x="28" y="162" width="110" height="56" rx="9" transform="rotate(1 83 190)" />
          <rect x="205" y="136" width="150" height="105" rx="14" fill="#e7edb6" fillOpacity=".76" transform="rotate(-1 280 188)" />
          <rect x="425" y="162" width="110" height="56" rx="9" transform="rotate(-1 480 190)" />
          <rect x="210" y="294" width="140" height="54" rx="9" transform="rotate(1 280 321)" />
        </g>
        <g fill="currentColor" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="15" letterSpacing="1">
          <text x="280" y="58">SKILLS</text>
          <text x="83" y="195">MCP</text>
          <text x="280" y="196" fontSize="23" fontWeight="700">AGENT</text>
          <text x="480" y="195">TOOLS</text>
          <text x="280" y="327">WORKFLOWS</text>
        </g>
        <g fill="currentColor" fontFamily="Georgia, serif" fontStyle="italic" fontSize="15">
          <text x="386" y="286" transform="rotate(-8 386 286)">the interesting bit →</text>
          <text x="32" y="333">context / tools / runtime</text>
        </g>
      </svg>
      <div className="sketch-caption"><span className="green-dot" /> A map of what I’m trying to understand</div>
    </div>
  );
}

function SectionHeading({ eyebrow, title, note }: { eyebrow: string; title: string; note?: string }) {
  return (
    <div className="section-heading">
      <div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div>
      {note ? <p className="section-note">{note}</p> : null}
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header shell">
        <Link href="/" className="wordmark">Vinod Patidar<span>®</span></Link>
        <nav aria-label="Main navigation">
          <Link href="#notes">Field notes</Link>
          <Link href="#workbench">Workbench</Link>
          <Link href="#built">Things I’ve built</Link>
          <Link href="#about">About</Link>
        </nav>
        <a className="header-github" href="https://github.com/thevinodpatidar" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={19} /></a>
      </header>

      <section className="hero shell" id="top">
        <div className="hero-copy">
          <p className="eyebrow role-line"><span className="accent-rule" /> SOFTWARE ENGINEER · INDEPENDENT BUILDER</p>
          <h1>I build software,<br />explore AI systems,<br /><em>and write down</em><br />what I learn.</h1>
          <p className="hero-subtitle">Notes from building software, exploring ideas, and figuring things out.</p>
          <div className="hero-links">
            <Link href="#notes" className="text-link">Explore field notes <ArrowUpRight size={15} /></Link>
            <Link href="#built" className="text-link">Things I’ve built <ArrowUpRight size={15} /></Link>
          </div>
        </div>
        <AgentSketch />
      </section>

      <section className="explore-strip shell" aria-label="Current areas of exploration">
        <p className="eyebrow">CURRENTLY<br />EXPLORING</p>
        <div className="explore-tags">{explorations.map((item) => <span key={item}><i />{item}</span>)}</div>
      </section>

      <section className="notes-section shell" id="notes">
        <SectionHeading eyebrow="A RUNNING LOG / 01" title="Field notes" note="Ideas, experiments, questions, and things I’m still figuring out." />
        <div className="notes-layout">
          <div className="note-list">
            {notes.map((note) => (
              <article className="note-row" key={note.number}>
                <div className="note-index"><span>{note.number}</span><small>{note.kind}</small></div>
                <div className="note-body"><h3>{note.title}</h3><p>{note.description}</p><span className="note-status"><i />{note.status}</span></div>
                <div className="note-meta"><span>{note.read}</span><ArrowUpRight size={17} /></div>
              </article>
            ))}
            <p className="notes-footnote">These are active research threads, not published essays. I’ll turn the useful ones into notes as the work develops.</p>
          </div>
          <aside className="workbench" id="workbench">
            <p className="eyebrow">ON THE WORKBENCH</p>
            <article className="bench-item">
              <div className="bench-meta"><span className="green-dot" /> BUILDING / EXPLORING</div>
              <h3>Joyform</h3>
              <p>Human-input infrastructure for AI-powered workflows. Exploring how agents collect, verify, and review business information.</p>
              <a href="https://github.com/thevinodpatidar/grove" target="_blank" rel="noreferrer" className="text-link">Explore the project <ArrowUpRight size={14} /></a>
            </article>
            <article className="bench-item">
              <div className="bench-meta"><span className="muted-dot" /> INDEPENDENT PRODUCT</div>
              <h3>Startup Listing</h3>
              <p>A directory helping startups and software products get discovered.</p>
              <a href="https://startuplist.ing" target="_blank" rel="noreferrer" className="text-link">Visit the site <ArrowUpRight size={14} /></a>
            </article>
          </aside>
        </div>
      </section>

      <section className="built-section shell" id="built">
        <SectionHeading eyebrow="SELECTED WORK / 02" title="Built through curiosity" note="A few things I’ve worked on, shaped by real problems and experiments." />
        <div className="built-grid">
          <a className="built-card" href="https://startuplist.ing" target="_blank" rel="noreferrer">
            <span className="built-number">01 / PRODUCT</span><div className="built-title-row"><h3>Startup Listing</h3><ArrowUpRight size={18} /></div>
            <p>A discovery platform for startups and software tools. Built around the idea that distribution and discoverability matter from day one.</p><span className="built-link">startuplist.ing ↗</span>
          </a>
          <a className="built-card" href="https://github.com/thevinodpatidar/grove" target="_blank" rel="noreferrer">
            <span className="built-number">02 / EXPERIMENT</span><div className="built-title-row"><h3>Joyform</h3><ArrowUpRight size={18} /></div>
            <p>Exploring a new layer for human input in AI workflows: structured information, evidence, verification, and review.</p><span className="built-link">View on GitHub ↗</span>
          </a>
        </div>
      </section>

      <section className="about-section shell" id="about">
        <div className="about-label"><p className="eyebrow">A LITTLE CONTEXT / 03</p><h2>About<br />the person<br /><em>behind the notes.</em></h2></div>
        <div className="about-copy">
          <p>I’m Vinod, a software engineer and independent builder interested in the systems behind useful software.</p>
          <p>My work has moved between backend engineering, cloud infrastructure, product development, and now the fast-changing world of AI agents. I’m interested in what happens beyond the demo: reliability, context, human judgement, and the infrastructure that makes these systems useful.</p>
          <p>This site is where I collect the questions, experiments, and lessons along the way. Some ideas will become projects. Some will remain notes. Both are part of the process.</p>
          <a href="https://www.linkedin.com/in/thevinodpatidar/" target="_blank" rel="noreferrer" className="text-link">More about my work <ArrowUpRight size={15} /></a>
        </div>
      </section>

      <footer className="site-footer shell">
        <div><Link href="/" className="wordmark">Vinod Patidar<span>®</span></Link><p>Built with curiosity. Updated as I learn.</p></div>
        <div className="footer-links">
          <a href="https://github.com/thevinodpatidar" target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>
          <a href="https://www.linkedin.com/in/thevinodpatidar/" target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a>
          <a href="mailto:hello@thevinodpatidar.com"><Mail size={16} /> Email</a>
          <Link href="/blog"><Rss size={16} /> Archive</Link>
        </div>
        <a href="#top" className="back-top">BACK TO TOP <ArrowDownRight size={14} /></a>
        <small className="copyright">© {new Date().getFullYear()} Vinod Patidar</small>
      </footer>
    </main>
  );
}
