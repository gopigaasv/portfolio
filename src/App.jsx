import { useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  Check,
  Code2,
  Database,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Monitor,
  Send,
  Sparkles,
  Terminal,
  Wrench,
  X,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { portfolio, skillGroups } from "./data/portfolio.js";
import oracleCertificate from "../oracle-certificate.png";

const navigation = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Education", "#education"],
  ["Achievements", "#achievements"],
  ["Contact", "#contact"],
];

const categoryIcons = {
  "Programming Languages": Code2,
  "Web Technologies": Monitor,
  "Backend Technologies": Terminal,
  Database,
  Tools: Wrench,
};

const softSpring = { type: "spring", stiffness: 90, damping: 20 };

function SectionHeading({ label, children }) {
  return (
    <div className="section-heading">
      <p className="eyebrow"><span>//</span> {label}</p>
      <h2>{children}</h2>
    </div>
  );
}

function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <a className="brand" href="#home" aria-label={`${portfolio.name}, home`}>
          <span className="brand-mark">{portfolio.initials}</span>
          <span className="brand-name">{portfolio.name}</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <ul id="primary-navigation" className={`nav-links${isOpen ? " is-open" : ""}`}>
          {navigation.map(([label, href]) => (
            <li key={href}>
              <a href={href} onClick={() => setIsOpen(false)}>{label}</a>
            </li>
          ))}
        </ul>
        <a className="nav-hire button button-small" href={`mailto:${portfolio.email}`}>
          Hire Me <ArrowUpRight size={15} />
        </a>
      </nav>
    </header>
  );
}

function Hero({ reducedMotion }) {
  const stats = [
    { value: portfolio.cgpa, label: "CGPA", icon: GraduationCap },
    { value: String(portfolio.projects.length).padStart(2, "0"), label: "Projects", icon: Code2 },
    { value: String(portfolio.technologies.length).padStart(2, "0"), label: "Technologies", icon: Terminal },
    { value: String(portfolio.certifications.length).padStart(2, "0"), label: "Certifications", icon: Award },
  ];

  return (
    <section className="hero-section" id="home">
      <div className="hero-grid-pattern" aria-hidden="true" />
      <div className="hero-shell">
        <motion.div
          className="hero-copy"
          initial={reducedMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...softSpring, delay: 0.1 }}
        >
          <p className="availability"><span className="status-dot" /> OPEN TO OPPORTUNITIES</p>
          <h1>GOPIGAA <span>SV</span></h1>
          <p className="hero-role">{portfolio.heroTitle}<span className="role-divider">/</span>{portfolio.role}</p>
          <p className="hero-description">
            M.Sc. Software Systems student at {portfolio.college}, passionate about
            software development, thoughtful web experiences and technology that solves real problems.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">View My Work <ArrowUpRight size={16} /></a>
            <a className="button button-quiet" href="#contact">Get In Touch <ArrowDown size={15} /></a>
          </div>
          <div className="hero-stats" aria-label="Portfolio statistics">
            {stats.map(({ value, label, icon: Icon }) => (
              <div className="stat-card" key={label}>
                <span className="stat-icon"><Icon size={16} strokeWidth={1.7} /></span>
                <div><strong>{value}</strong><span>{label}</span></div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="hero-art"
          initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ ...softSpring, delay: 0.25 }}
          aria-label="Developer profile illustration"
        >
          <div className="art-glow" />
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="profile-window">
            <div className="window-titlebar">
              <span className="window-dots"><i /><i /><i /></span>
              <span>gopigaa.dev</span>
              <span className="window-lock">● SECURE</span>
            </div>
            <div className="terminal-content">
              <p><span className="terminal-muted">const</span> developer = {"{"}</p>
              <p className="terminal-indent"><span className="terminal-key">name:</span> <span className="terminal-green">"{portfolio.name}"</span>,</p>
              <p className="terminal-indent"><span className="terminal-key">focus:</span> <span className="terminal-green">"Web development"</span>,</p>
              <p className="terminal-indent"><span className="terminal-key">learning:</span> <span className="terminal-green">"Every day"</span></p>
              <p>{"};"}</p>
              <p className="terminal-prompt"><span>›</span> building something useful<span className="cursor">_</span></p>
            </div>
            <div className="window-footer"><span><span className="status-dot" /> Available to connect</span><span>TN, IN</span></div>
          </div>
          <div className="float-chip float-chip-top"><Sparkles size={15} /> Curious by nature</div>
          <div className="float-chip float-chip-bottom"><Code2 size={15} /> Learn · Build · Grow</div>
          <div className="art-scanline" />
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  const profileRows = [
    ["role", portfolio.role],
    ["course", portfolio.course],
    ["college", portfolio.college],
    ["location", portfolio.location],
  ];

  return (
    <motion.section
      className="content-section"
      id="about"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.16 }}
      variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: softSpring } }}
    >
      <SectionHeading label="ABOUT ME">A curious mind.<br /><span>A builder at heart.</span></SectionHeading>
      <div className="about-grid">
        <div className="about-copy">
          <p>
            I’m a Software Systems student at Kongu Engineering College, Tamil Nadu,
            with a strong interest in web development and the broader world of technology.
          </p>
          <p>
            I enjoy learning how ideas move from a simple problem to a useful product.
            Through coursework and project work, I’m developing my skills in programming,
            full-stack technologies and problem-solving.
          </p>
          <p>
            I’m working toward a career where I can contribute to thoughtful software,
            keep learning from real-world challenges and build solutions that make a difference.
          </p>
          <div className="about-location"><MapPin size={16} /> {portfolio.location}</div>
        </div>
        <div className="profile-code-card">
          <div className="code-card-heading"><span><i /> profile.config</span><span>•••</span></div>
          <div className="code-card-body">
            <p className="code-comment">// a little about me</p>
            <p><span className="code-purple">const</span> profile = {"{"}</p>
            {profileRows.map(([key, value], index) => (
              <p className="code-indent" key={key}>
                <span className="code-cyan">{key}</span>: <span className="code-green">"{value}"</span>{index < profileRows.length - 1 ? "," : ""}
              </p>
            ))}
            <p>{"};"}</p>
            <p className="code-comment">// always learning, always building</p>
          </div>
          <div className="code-card-footer"><span className="status-dot" /> OPEN TO LEARNING &amp; OPPORTUNITIES</div>
        </div>
      </div>
    </motion.section>
  );
}

function SkillCard({ group, items, index }) {
  const Icon = categoryIcons[group];

  return (
    <motion.article
      className="skill-card"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ ...softSpring, delay: index * 0.06 }}
    >
      <div className="skill-card-heading">
        <span className="skill-category-icon"><Icon size={17} /></span>
        <h3>{group}</h3>
      </div>
      <div className="skill-list">
        {items.map((skill) => {
          const level = portfolio.skillLevels[skill.name];
          const hasLevel = Number.isFinite(level) && level >= 0 && level <= 100;

          return (
            <div className="skill-row" key={skill.name}>
              <div className="skill-label">
                <span className="tech-mark">{skill.mark}</span>
                <span>{skill.name}</span>
                <span className="skill-level">{hasLevel ? `${level}%` : "Level not set"}</span>
              </div>
              <div
                className={`skill-track${hasLevel ? "" : " skill-track-unset"}`}
                role="meter"
                aria-label={`${skill.name} proficiency`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={hasLevel ? level : undefined}
                aria-valuetext={hasLevel ? `${level}%` : "Proficiency not provided"}
              >
                {hasLevel && (
                  <motion.div
                    className="skill-progress"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, ease: "easeOut", delay: index * 0.06 }}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </motion.article>
  );
}

function Skills() {
  return (
    <section className="content-section section-soft" id="skills">
      <SectionHeading label="TECHNICAL TOOLKIT">Skills &amp; <span>technologies.</span></SectionHeading>
      <p className="section-lead">
        Technologies I’m learning and working with. Proficiency levels are left editable until you provide your ratings.
      </p>
      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <SkillCard
            group={group}
            index={index}
            items={portfolio.technologies.filter((skill) => skill.group === group)}
            key={group}
          />
        ))}
      </div>
    </section>
  );
}

function ProjectAction({ href, label }) {
  if (!href) {
    return <span className="project-link project-link-unset" aria-label={`${label} link not provided`}>
      {label} link not added
    </span>;
  }

  return <a className="project-link" href={href} target="_blank" rel="noreferrer">
    {label} <ExternalLink size={13} />
  </a>;
}

function Projects({ reducedMotion }) {
  return (
    <section className="content-section" id="projects">
      <SectionHeading label="SELECTED WORK">Projects with <span>purpose.</span></SectionHeading>
      <p className="section-lead">A selection of ideas focused on making learning and everyday tasks a little easier.</p>
      <div className="projects-grid">
        {portfolio.projects.map((project, index) => (
          <motion.article
            className="project-card"
            key={project.name}
            initial={reducedMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ ...softSpring, delay: index * 0.08 }}
          >
            <div className={`project-visual project-visual-${index + 1}`}>
              <div className="project-visual-grid" />
              <span className="project-number">0{index + 1} / FEATURED PROJECT</span>
              {index === 0
                ? <div className="hub-illustration"><MessageCircle /><div><i /><i /><i /></div><Code2 /></div>
                : <div className="parking-illustration"><span>P</span><div className="parking-slots"><i /><i /><i /><i /><i /><i /></div><MapPin /></div>}
              <span className="visual-caption">{index === 0 ? "LEARN TOGETHER" : "PARK SMARTER"}</span>
            </div>
            <div className="project-content">
              <div className="project-title-line">
                <span className="project-index">0{index + 1}</span>
                <h3>{project.name}</h3>
              </div>
              <p>{project.summary}</p>
              {project.implementationNote && <p className="implementation-note">{project.implementationNote}</p>}
              <div className="technology-tags">
                {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
              </div>
              <div className="project-actions">
                <ProjectAction href={project.github} label={project.githubLabel ?? "GitHub"} />
                <ProjectAction href={project.demo} label="Demo" />
              </div>
            </div>
          </motion.article>
        ))}
        <a className="add-project-card" href="#contact">
          <span className="add-project-icon">+</span>
          <strong>More projects coming</strong>
          <span>Add the next project to portfolio.js when you’re ready.</span>
          <span className="add-project-link">Get in touch <ArrowUpRight size={14} /></span>
        </a>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="content-section section-soft" id="education">
      <SectionHeading label="ACADEMIC BACKGROUND">The path so <span>far.</span></SectionHeading>
      <div className="education-timeline">
        <article className="education-entry">
          <span className="timeline-node"><GraduationCap size={17} /></span>
          <div className="education-card">
            <div className="education-card-top">
              <span className="education-status">CURRENT STUDIES</span>
              <span className="education-year">{portfolio.academicYear}</span>
            </div>
            <h3>{portfolio.college}</h3>
            <p>{portfolio.course}</p>
            <div className="education-result"><span>CGPA</span><strong>{portfolio.cgpa}</strong></div>
          </div>
        </article>
        <article className="education-entry">
          <span className="timeline-node timeline-node-muted"><GraduationCap size={17} /></span>
          <div className="education-card">
            <div className="education-card-top">
              <span className="education-status education-status-muted">HIGHER SECONDARY</span>
              <span className="education-year">Academic year not provided</span>
            </div>
            <h3>{portfolio.higherSecondarySchool}</h3>
            <p>Higher Secondary Certificate</p>
            <div className="education-result"><span>Percentage</span><strong>{portfolio.higherSecondaryPercentage}</strong></div>
          </div>
        </article>
      </div>
    </section>
  );
}

function Achievements() {
  return (
    <section className="content-section" id="achievements">
      <SectionHeading label="RECOGNITION & CREDENTIALS">Earned through <span>learning.</span></SectionHeading>
      <p className="section-lead">Only verified credentials are listed. No awards, hackathons or workshops have been added without details.</p>
      <div className="achievement-layout">
        {portfolio.certifications.map((certification) => (
          <article className="certification-card" key={certification.name}>
            <div className="certification-info">
              <span className="achievement-icon"><Award size={19} /></span>
              <p className="eyebrow">CERTIFICATION</p>
              <h3>{certification.name}</h3>
              <p>{certification.detail}</p>
              <a href={oracleCertificate} target="_blank" rel="noreferrer" className="certificate-link">
                View certificate <ArrowUpRight size={15} />
              </a>
            </div>
            <a className="certificate-preview" href={oracleCertificate} target="_blank" rel="noreferrer" aria-label={`View ${certification.name}`}>
              <img src={oracleCertificate} alt={`${certification.name} awarded to Gopigaa SV`} loading="lazy" />
            </a>
          </article>
        ))}
        <div className="achievement-note">
          <Sparkles size={18} />
          <div><strong>More to come</strong><p>Add verified workshops, hackathons or course completions when you’re ready.</p></div>
        </div>
      </div>
    </section>
  );
}

function ContactForm() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [message, setMessage] = useState("");

  function updateField(event) {
    setFormData((previous) => ({ ...previous, [event.target.name]: event.target.value }));
    setMessage("");
  }

  function handleSubmit(event) {
    event.preventDefault();
    const body = [
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      "",
      formData.message,
    ].join("\n");
    const mailto = `mailto:${portfolio.email}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    setMessage("Your email app should open with your message. If it doesn’t, email me directly using the address shown here.");
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <span className="form-heading-icon"><Send size={17} /></span>
        <div><h3>Send a message</h3><p>I’d be happy to hear from you.</p></div>
      </div>
      <div className="form-row">
        <label>Name<input name="name" autoComplete="name" placeholder="Your name" value={formData.name} onChange={updateField} required maxLength={100} /></label>
        <label>Email<input name="email" type="email" autoComplete="email" placeholder="you@example.com" value={formData.email} onChange={updateField} required maxLength={254} /></label>
      </div>
      <label>Subject<input name="subject" placeholder="What would you like to discuss?" value={formData.subject} onChange={updateField} required maxLength={150} /></label>
      <label>Message<textarea name="message" rows="5" placeholder="Write your message..." value={formData.message} onChange={updateField} required maxLength={5000} /></label>
      <button className="button button-primary form-submit" type="submit">Send Message <Send size={15} /></button>
      {message && <p className="form-status" role="status"><Check size={15} />{message}</p>}
      <p className="form-note">This form opens your default email app. Your message is not stored on this website.</p>
    </form>
  );
}

function Contact() {
  const socialItems = [
    { label: "Email", value: portfolio.email, href: `mailto:${portfolio.email}`, icon: Mail },
    { label: "LinkedIn", value: "Connect with me", href: portfolio.linkedin, icon: Linkedin },
    { label: "GitHub", value: "View my profile", href: portfolio.github, icon: Github },
  ];

  return (
    <section className="content-section section-soft contact-section" id="contact">
      <SectionHeading label="GET IN TOUCH">Let’s make something <span>meaningful.</span></SectionHeading>
      <p className="section-lead">Recruiters, developers and fellow learners are welcome to connect. Let’s talk about opportunities, ideas and building better software.</p>
      <div className="contact-grid">
        <div className="contact-details">
          {socialItems.map(({ label, value, href, icon: Icon }) => (
            <a className="contact-link-card" key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined}>
              <span className="contact-link-icon"><Icon size={18} /></span>
              <span><small>{label}</small><strong>{value}</strong></span>
              <ArrowUpRight className="contact-arrow" size={16} />
            </a>
          ))}
          <div className="contact-location"><MapPin size={15} /> {portfolio.location}</div>
          <a className="button button-quiet direct-email" href={`mailto:${portfolio.email}`}>
            Prefer email? Write to me <ArrowUpRight size={15} />
          </a>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <a href="#home" className="brand footer-brand"><span className="brand-mark">{portfolio.initials}</span><span className="brand-name">{portfolio.name}</span></a>
        <div className="footer-nav" aria-label="Footer navigation">
          {navigation.map(([label, href]) => <a href={href} key={href}>{label}</a>)}
        </div>
        <div className="footer-socials">
          <a href={portfolio.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>
          <a href={portfolio.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>
          <a href={`mailto:${portfolio.email}`} aria-label="Email"><Mail size={17} /></a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} {portfolio.name}. All rights reserved.</p>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}

export default function App() {
  const reducedMotion = useReducedMotion();

  return (
    <>
      <Navigation />
      <main>
        <Hero reducedMotion={reducedMotion} />
        <About />
        <Skills />
        <Projects reducedMotion={reducedMotion} />
        <Education />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
