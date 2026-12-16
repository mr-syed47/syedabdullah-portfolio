import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { profile, socials, about, experience, KEYS, SKILL_GROUPS, projects, capabilities, education, certifications, showcase, contact, nav } from "./data/portfolio.js";
import HeroBackground from "./components/HeroBackground.jsx";
import Icon from "./components/Icon.jsx";
import Reveal from "./components/Reveal.jsx";
import Marquee from "./components/Marquee.jsx";

const SkillsKeyboard = lazy(() => import("./keyboard/SkillsKeyboard.jsx"));
const SKILL_KEYS = KEYS.filter((k) => !k.decorative);

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav">
      <div className="nav-pill">
        <a className="nav-brand" href="#top"><img src={profile.photo} alt="" width="30" height="30" />{profile.name}</a>
        <nav className="nav-links" aria-label="Primary">{nav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}</nav>
        <div className="nav-actions">
          <a className="icon-btn" href={socials.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="github" size={17} /></a>
          <a className="btn btn-light btn-sm" href="#contact">Get In Touch</a>
          <button className="nav-burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /></button>
        </div>
      </div>
      {open && <nav className="nav-sheet" onClick={() => setOpen(false)}>{nav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}</nav>}
    </header>
  );
}

function SectionHead({ title, text, center, kicker }) {
  return (
    <Reveal className={`sec-head ${center ? "center" : ""}`}>
      {kicker && <span className="kicker">{kicker}</span>}
      <h2 className="h2">{title}</h2>
      {text && <p className="lead">{text}</p>}
    </Reveal>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <HeroBackground />
      <div className="hero-glow" aria-hidden />
      <div className="container hero-grid">
        <div className="hero-copy">
          <Reveal><span className="badge"><span className="pulse" />{profile.badge}</span></Reveal>
          <Reveal delay={80}><h1 className="h1">{profile.name}</h1></Reveal>
          <Reveal delay={140}><p className="hero-title mono">{"<"}<span>{profile.title}</span>{" />"}</p></Reveal>
          <Reveal delay={200}><p className="hero-tagline">{profile.tagline}</p></Reveal>
          <Reveal delay={260}><p className="hero-sub">{profile.intro}</p></Reveal>
          <Reveal delay={320} className="hero-cta">
            <a className="btn btn-light" href="#projects">View Projects <Icon name="arrow" size={16} /></a>
            <a className="btn btn-dark" href="#contact">Contact Me</a>
            <span className="hero-socials">
              <a className="icon-btn" href={socials.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="github" /></a>
              <a className="icon-btn" href={socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /></a>
            </span>
          </Reveal>
        </div>
        <Reveal delay={150} className="hero-visual">
          <div className="orbit o1" aria-hidden /><div className="orbit o2" aria-hidden />
          <div className="portrait"><img src={profile.photo} alt={profile.photoAlt} width="600" height="600" /></div>
          <div className="float-card fc1 mono"><span className="dot g" /> agent.status: <b>online</b></div>
          <div className="float-card fc2 mono">{"{ }"} ASP.NET Core · React</div>
          <div className="float-card fc3 mono">✦ Generative AI</div>
        </Reveal>
      </div>
      <a className="scroll-cue" href="#about" aria-label="Scroll to About"><span /></a>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHead title="About Me" kicker="01 — about" />
        <div className="about-grid">
          <Reveal className="about-text">{about.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
            <p className="brand-msg">{profile.brandMessage}</p>
          </Reveal>
          <div className="stats">
            {about.stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 90} className="card stat"><span className="stat-n">{s.value}</span><span className="stat-l">{s.label}</span></Reveal>
            ))}
            <Reveal delay={280} className="card stat org">
              <span className="stat-l">Currently at</span>
              <a href={profile.org.url} target="_blank" rel="noreferrer" className="org-link">{profile.org.name} <Icon name="external" size={15} /></a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHead title="Experience" text="Where I've been building — organisational roles and independent work." kicker="02 — experience" />
        <ol className="timeline">
          {experience.map((e, i) => (
            <Reveal as="li" key={e.org} delay={i * 80} className={`tl-item ${e.current ? "is-current" : ""}`}>
              <span className="tl-node" aria-hidden />
              <div className="card tl-card">
                <div className="tl-top">
                  <div>
                    <h3 className="tl-role">{e.role}</h3>
                    <p className="tl-org">{e.url ? <a href={e.url} target="_blank" rel="noreferrer">{e.org} <Icon name="external" size={13} /></a> : e.org}</p>
                  </div>
                  <div className="tl-meta">
                    <span className={`tl-period ${e.current ? "now" : ""}`}>{e.current && <span className="pulse" />}{e.period}</span>
                    <span className="tl-type mono">{e.type}</span>
                  </div>
                </div>
                <ul className="tl-points">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
                <div className="tags">{e.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function useClickCounter() {
  const [count, setCount] = useState(() => { try { return Number(localStorage.getItem("kb-clicks")) || 0; } catch { return 0; } });
  const [tick, setTick] = useState(false);
  const timer = useRef(0);
  const bump = useCallback(() => {
    setCount((c) => { const n = c + 1; try { localStorage.setItem("kb-clicks", String(n)); } catch { /* private mode */ } return n; });
    setTick(true); clearTimeout(timer.current); timer.current = setTimeout(() => setTick(false), 160);
  }, []);
  return { count, tick, bump };
}

function Skills() {
  const [selected, setSelected] = useState(null);
  const onSelect = useCallback((s) => setSelected(s && !s.decorative ? s : null), []);
  const { count, tick, bump } = useClickCounter();
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHead title="Skills & Technologies" text="26 technologies I build with. Hover, click, or type on the keyboard." kicker="03 — skills" />
        <Reveal className="term kb-term">
          <div className="term-bar">
            <span className="dot r" /><span className="dot y" /><span className="dot g" />
            <span className="term-title">skills.keyboard</span>
            <span className={`kb-counter mono ${tick ? "tick" : ""}`} aria-live="off" title="Key presses this session">
              <span className="kc-label">keys pressed</span><span className="kc-num">{String(count).padStart(4, "0")}</span>
            </span>
          </div>
          <div className="kb-readout" aria-live="polite">
            <span className="prompt">$</span>
            <span className="cmd">{selected ? `skill --info ${selected.name}` : "skills --interactive"}</span>
            <div className="kb-skill" key={selected?.name ?? "default"}>
              {selected && <span className="kb-swatch" style={{ background: selected.color }} />}
              <span className="kb-skill-name">{selected ? selected.label : "Explore my skills"}</span>
            </div>
            <span className="kb-desc">{selected ? selected.shortDescription : "Hover, click, or press a key on your keyboard"}</span>
          </div>
          <Suspense fallback={<div className="kb-canvas kb-loading">loading keyboard…</div>}>
            <SkillsKeyboard skills={KEYS} columns={7} onSelect={onSelect} onPress={bump} />
          </Suspense>
          <div className="kb-groups">
            {SKILL_GROUPS.map((g) => (
              <div key={g.title} className="kb-group">
                <span className="kb-group-title">{g.title}</span>
                <ul className="chips">
                  {g.items.map((label) => {
                    const k = SKILL_KEYS.find((s) => s.label === label);
                    return <li key={label} className={`chip ${selected?.label === label ? "is-on" : ""}`}><span className="chip-dot" style={{ background: k ? k.color : "#555" }} />{label}</li>;
                  })}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHead title="Featured Projects" text="Software I've built and the creative AI work I produce." kicker="04 — projects" />
        <div className="projects">
          {projects.map((p, i) => (
            <Reveal as="article" key={p.title} delay={(i % 2) * 90} className={`card project ${p.wide ? "wide" : ""}`}>
              <div className="project-shot">
                <img src={p.image} alt={`${p.title} preview`} loading="lazy" />
                {p.imageNote && <span className="shot-note mono">{p.imageNote}</span>}
              </div>
              <div className="project-body">
                <span className="project-cat mono">{p.category}</span>
                <h3 className="project-title">{p.title}{p.subtitle && <span> — {p.subtitle}</span>}</h3>
                <p className="project-desc">{p.description}</p>
                <div className="tags">{p.tech.map((t) => <span key={t} className="tag">{t}</span>)}</div>
                <div className="project-links">
                  {p.live && <a className="btn btn-light btn-sm" href={p.live} target="_blank" rel="noreferrer">Live site <Icon name="external" size={14} /></a>}
                  {p.github && <a className="btn btn-dark btn-sm" href={p.github} target="_blank" rel="noreferrer"><Icon name="github" size={14} /> Code</a>}
                  {p.link && <a className="btn btn-dark btn-sm" href={p.link}>{p.linkLabel} <Icon name="arrow" size={14} /></a>}
                  {p.liveNote && <span className="soon mono">{p.liveNote}</span>}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Capabilities() {
  return (
    <section id="ai" className="section">
      <div className="container">
        <SectionHead title="AI Capabilities" text="Technical and creative AI services I design and build." kicker="05 — ai" />
        <div className="caps">
          {capabilities.map((c, i) => (
            <Reveal key={c.key} delay={(i % 2) * 90} className={`card cap cap-${c.key}`} style={{ "--acc": c.accent }}>
              <div className="cap-art" aria-hidden><CapArt kind={c.key} /></div>
              <div className="cap-head"><span className="cap-icon"><Icon name={c.icon} size={22} /></span><span className="cap-cmd mono">{c.command}</span></div>
              <h3 className="cap-title">{c.title}</h3>
              <ul className="cap-list">{c.items.map((it) => <li key={it}>{it}</li>)}</ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function CapArt({ kind }) {
  if (kind === "agents") return (<svg viewBox="0 0 200 120">{[[30,30],[100,20],[170,40],[60,90],[140,95]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="5" />)}<path d="M30 30L100 20L170 40M30 30L60 90L140 95L170 40M100 20L60 90M100 20L140 95" /></svg>);
  if (kind === "voice") return (<svg viewBox="0 0 200 120">{Array.from({length:28},(_,i)=>{const h=10+Math.abs(Math.sin(i*0.7))*55+((i*37)%17);return <rect key={i} x={8+i*6.6} y={60-h/2} width="3" height={h} rx="1.5" />;})}</svg>);
  if (kind === "avatars") return (<svg viewBox="0 0 200 120"><circle cx="100" cy="48" r="22" /><path d="M58 112c4-26 22-38 42-38s38 12 42 38" /><circle cx="100" cy="60" r="50" className="ring" /><circle cx="100" cy="60" r="62" className="ring2" /></svg>);
  return (<svg viewBox="0 0 200 120"><rect x="20" y="22" width="160" height="76" rx="6" />{[0,1,2,3,4,5,6].map(i=><rect key={i} x={26+i*22} y="27" width="12" height="7" rx="1.5" className="perf" />)}{[0,1,2,3,4,5,6].map(i=><rect key={"b"+i} x={26+i*22} y="86" width="12" height="7" rx="1.5" className="perf" />)}<path d="M88 46l26 14-26 14z" className="play" /></svg>);
}

function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <SectionHead title="Education & Certifications" kicker="06 — learning" />
        <div className="edu-grid">
          <Reveal className="card edu">
            <span className="edu-icon"><Icon name="cap" size={24} /></span>
            <span className="edu-status"><span className="pulse" />{education.status}</span>
            <h3 className="edu-title">{education.degree}</h3>
            <p className="edu-sub">{education.institute}</p>
          </Reveal>
          {certifications.map((c) => (
            <Reveal key={c.title} delay={90} className="card cert">
              <div className="cert-slot">
                {c.image ? <img src={c.image} alt={`${c.title} certificate`} /> : (
                  <div className="cert-empty"><Icon name="image" size={26} /><span className="mono">certificate image — coming soon</span></div>
                )}
              </div>
              <div className="cert-body">
                <span className="edu-icon"><Icon name="award" size={22} /></span>
                <div><h3 className="edu-title">{c.title}</h3><p className="edu-sub">{c.issuer} · <span className="ok">{c.status}</span></p></div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Showcase() {
  return (
    <section id="showcase" className="section">
      <div className="container">
        <SectionHead title="Creative Showcase" text="AI-generated videos, advertisements, cinematic films, animations and avatar content." kicker="07 — showcase" />
        <div className="gallery">
          {showcase.map((s, i) => (
            <Reveal as="a" key={s.title} delay={(i % 3) * 80} href={s.href} className={`shot ${i === 0 ? "big" : ""}`} {...(s.href && s.href !== "#" ? { target: "_blank", rel: "noreferrer" } : {})}>
              <img src={s.thumb} alt="" loading="lazy" />
              <span className="shot-play"><Icon name="play" size={20} /></span>
              <span className="shot-info"><span className="shot-type mono">{s.type}</span><span className="shot-title">{s.title}</span></span>
            </Reveal>
          ))}
        </div>
        <p className="gallery-note mono">// placeholder thumbnails — video links coming soon</p>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [to, setTo] = useState(socials.emails[0]);
  const submit = (e) => {
    e.preventDefault();
    const body = `${form.message}\n\n— ${form.name} (${form.email})`;
    window.location.href = `mailto:${to}?subject=${encodeURIComponent("Portfolio enquiry from " + (form.name || "a visitor"))}&body=${encodeURIComponent(body)}`;
  };
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <Reveal className="contact-head">
          <div className="contact-photo"><img src={profile.photo} alt="" width="120" height="120" /></div>
          <h2 className="h2 center">{contact.heading}</h2>
          <p className="lead center">{contact.text}</p>
        </Reveal>
        <div className="contact-grid">
          <Reveal className="term">
            <div className="term-bar"><span className="dot r" /><span className="dot y" /><span className="dot g" /><span className="term-title">contact.sh</span></div>
            <div className="term-body mono">
              {socials.emails.map((m) => <a key={m} className="term-line" href={`mailto:${m}`}><Icon name="mail" size={15} /><span className="dim">$ open</span> {m}</a>)}
              <a className="term-line" href={socials.linkedin} target="_blank" rel="noreferrer"><Icon name="linkedin" size={15} /><span className="dim">$ open</span> linkedin.com/in/syedata-abdullah</a>
              <a className="term-line" href={socials.github} target="_blank" rel="noreferrer"><Icon name="github" size={15} /><span className="dim">$ open</span> github.com/mr-syed47</a>
              <a className="term-line" href={socials.youtube} target="_blank" rel="noreferrer"><Icon name="youtube" size={15} /><span className="dim">$ open</span> youtube.com/@aibdullah</a>
              <p className="term-line">$ <span className="caret" /></p>
            </div>
          </Reveal>
          <Reveal as="form" delay={90} className="card form" onSubmit={submit}>
            <h3 className="form-title">Send a message</h3>
            <label>Name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" /></label>
            <label>Email<input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@company.com" /></label>
            <label>Send to<select value={to} onChange={(e) => setTo(e.target.value)}>{socials.emails.map((m) => <option key={m}>{m}</option>)}</select></label>
            <label>Message<textarea required rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell me about your project or role…" /></label>
            <button className="btn btn-light" type="submit">Send via email <Icon name="arrow" size={16} /></button>
            <p className="form-note">Opens your email app — no data is stored on this site.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-in">
        <span>© {new Date().getFullYear()} {profile.name} · {profile.title}</span>
        <span className="footer-links">
          <a href={socials.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="github" /></a>
          <a href={socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /></a>
          <a href={socials.youtube} target="_blank" rel="noreferrer" aria-label="YouTube"><Icon name="youtube" /></a>
        </span>
      </div>
    </footer>
  );
}

export default function App() {
  useEffect(() => { document.documentElement.classList.add("js"); }, []);
  return (
    <div className="page">
      <a className="skip" href="#about">Skip to content</a>
      <div className="bg-grid" aria-hidden />
      <Nav />
      <main>
        <Hero />
        <Marquee items={SKILL_KEYS.map((k) => ({ label: k.label, color: k.color }))} />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Capabilities />
        <Education />
        <Showcase />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
