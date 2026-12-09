import { useState, useEffect } from "react";
import {
  Shield,
  Code2,
  GraduationCap,
  Mail,
  MapPin,
  ArrowUpRight,
  Menu,
  X,
  Terminal,
  Cpu,
  Globe,
  Award,
  Send,
  ArrowUp,
  Copy,
  Check,
  Lock,
  Layers,
} from "lucide-react";

interface Project {
  number: string;
  title: string;
  description: string;
  tags: string[];
  icon: typeof Globe;
}

const projects: Project[] = [
  {
    number: "01",
    title: "AI-Based Early Warning and Landslide Risk Monitoring System",
    description:
      "An academic project focused on exploring artificial intelligence and monitoring technologies to support landslide risk awareness and early warning.",
    tags: ["Artificial Intelligence", "Risk Monitoring", "Early Warning Systems"],
    icon: Globe,
  },
  {
    number: "02",
    title: "A Smart Wearable for Real-Time Health Monitoring and Emergency Response",
    description:
      "A technology-focused project exploring smart wearable solutions for real-time health monitoring and emergency response.",
    tags: ["Smart Wearables", "Health Monitoring", "Real-Time Technology", "Emergency Response"],
    icon: Cpu,
  },
];

const certifications = [
  { title: "Figma Certificate", category: "Design Tools" },
  { title: "Automation Certificate", category: "Technology & Workflow" },
  { title: "UI/UX Design Certificate", category: "Product Design" },
  { title: "Basics of Cybersecurity Certificate", category: "Cybersecurity" },
];

const navLinks = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Certifications",
  "Education",
  "Contact",
];

function Navbar({ activeSection }: { activeSection: string }) {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar" aria-label="Primary navigation">
      <a href="#home" className="logo">
        GK<span>.</span>
      </a>

      <div className={`nav-links ${open ? "show" : ""}`}>
        {navLinks.map((link) => {
          const id = link.toLowerCase();
          return (
            <a
              key={link}
              href={`#${id}`}
              className={activeSection === id ? "active" : ""}
              onClick={() => setOpen(false)}
            >
              {link}
            </a>
          );
        })}
        <a href="#contact" className="nav-cta" onClick={() => setOpen(false)}>
          Let's Connect ↗
        </a>
      </div>

      <button
        className="menu-btn"
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation"
        aria-expanded={open}
      >
        {open ? <X /> : <Menu />}
      </button>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="hero-content">
        <div className="hero-badges">
          <div className="availability">
            <span className="status-dot" />
            CYBERSECURITY STUDENT
          </div>
          <div className="availability secondary-badge">
            Open to Learning Opportunities
          </div>
        </div>

        <h1>
          Hello, I'm <br />
          <span className="name-gradient">Gautham Krishna P.</span>
        </h1>

        <h2>Exploring Technology. Building Skills. Securing the Future.</h2>

        <p>
          I'm a first-semester cybersecurity student at Amal Jyothi College of
          Engineering, passionate about programming, technology, and exploring the
          world of digital security. I'm currently building my technical
          foundation and continuously learning new concepts.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn primary">
            Explore My Work <ArrowUpRight size={18} />
          </a>
          <a href="#contact" className="btn secondary">
            Get In Touch
          </a>
        </div>

        <div className="location">
          <MapPin size={16} /> Changanacherry, Kerala, India
        </div>
      </div>

      <div className="hero-visual" aria-hidden="true">
        <div className="visual-circle circle-one" />
        <div className="visual-circle circle-two" />

        <div className="profile-card">
          <div className="profile-icon">
            <Shield size={54} />
          </div>
          <div className="initials">GK</div>
          <p>CYBERSECURITY</p>
          <span>Learning • Building • Exploring</span>
        </div>

        <div className="floating-card code-card">
          <Code2 size={20} />
          <span>Python &amp; C</span>
        </div>

        <div className="floating-card security-card">
          <Shield size={20} />
          <span>Digital Security</span>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section" id="about">
      <div className="section-heading">
        <span className="eyebrow">INTRODUCTION</span>
        <h2>
          About <span>Me.</span>
        </h2>
        <p>A little about who I am.</p>
      </div>

      <div className="about-grid">
        <div className="about-text">
          <h3>Curious mind. Growing ambitions.</h3>
          <p>
            I'm Gautham Krishna P, a cybersecurity student at Amal Jyothi College
            of Engineering. I'm at the beginning of my journey in the technology
            world, developing my programming knowledge and exploring the
            fundamentals of cybersecurity.
          </p>
          <p>
            I enjoy understanding technology, exploring new ideas, and learning
            how digital systems work. Through academic projects and continuous
            learning, I'm working towards developing my skills and building a
            future in cybersecurity.
          </p>
          <p>Outside academics, I enjoy gaming and travelling.</p>
        </div>

        <div className="info-grid">
          <div className="info-card">
            <GraduationCap />
            <span>Education</span>
            <strong>Amal Jyothi College of Engineering</strong>
          </div>
          <div className="info-card">
            <MapPin />
            <span>Location</span>
            <strong>Changanacherry, Kerala</strong>
          </div>
          <div className="info-card">
            <Code2 />
            <span>Experience</span>
            <strong>Fresher</strong>
          </div>
          <div className="info-card">
            <Shield />
            <span>Interest</span>
            <strong>Cybersecurity and Technology</strong>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const skills = [
    { name: "Python", icon: Code2, description: "Programming Language" },
    { name: "C", icon: Terminal, description: "Programming Language" },
    {
      name: "Cybersecurity Fundamentals",
      icon: Shield,
      description: "Currently Exploring",
    },
    {
      name: "Programming Concepts",
      icon: Layers,
      description: "Currently Exploring",
    },
    {
      name: "Information Security",
      icon: Lock,
      description: "Currently Exploring",
    },
    {
      name: "Digital Technology",
      icon: Cpu,
      description: "Currently Exploring",
    },
  ];

  return (
    <section className="section soft-section" id="skills">
      <div className="section-heading">
        <span className="eyebrow">LEARNING &amp; FOUNDATION</span>
        <h2>
          My Technical <span>Skills.</span>
        </h2>
        <p>Building a foundation through curiosity and continuous learning.</p>
      </div>

      <div className="skills-grid">
        {skills.map(({ name, icon: Icon, description }) => (
          <div className="skill-card" key={name}>
            <div className="skill-icon">
              <Icon size={27} />
            </div>
            <h3>{name}</h3>
            <p>{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Projects({ onSelect }: { onSelect: (project: Project) => void }) {
  return (
    <section className="section" id="projects">
      <div className="section-heading">
        <span className="eyebrow">SELECTED WORK</span>
        <h2>
          Featured <span>Projects.</span>
        </h2>
        <p>Exploring ideas and building technology-driven solutions.</p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => {
          const { number, title, description, tags, icon: Icon } = project;
          return (
            <article className="project-card" key={number}>
              <div className="project-top">
                <span className="project-number">{number} / PROJECT</span>
                <div className="project-icon">
                  <Icon size={32} />
                </div>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              <div className="tags">
                {tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <button
                type="button"
                className="project-detail-btn"
                onClick={() => onSelect(project)}
              >
                View Project Overview <ArrowUpRight size={15} />
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Certifications() {
  return (
    <section className="section soft-section" id="certifications">
      <div className="section-heading">
        <span className="eyebrow">LEARNING JOURNEY</span>
        <h2>
          Certifications &amp; <span>Achievements.</span>
        </h2>
      </div>

      <div className="cert-grid">
        {certifications.map((cert, index) => (
          <div className="cert-card" key={cert.title}>
            <div className="cert-icon">
              <Award size={27} />
            </div>
            <div>
              <span>
                0{index + 1} / {cert.category.toUpperCase()}
              </span>
              <h3>{cert.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="section" id="education">
      <div className="section-heading">
        <span className="eyebrow">ACADEMIC BACKGROUND</span>
        <h2>
          My <span>Education.</span>
        </h2>
      </div>

      <div className="education-card">
        <div className="education-icon">
          <GraduationCap size={32} />
        </div>
        <div>
          <span className="eyebrow">CURRENTLY STUDYING</span>
          <h3>Amal Jyothi College of Engineering</h3>
          <p>Cybersecurity · Semester 1</p>
          <span className="education-location">Kerala, India</span>
        </div>
      </div>
    </section>
  );
}

function Interests() {
  return (
    <section className="section soft-section" id="interests">
      <div className="section-heading">
        <span className="eyebrow">PERSONAL INTERESTS</span>
        <h2>
          Beyond <span>Technology.</span>
        </h2>
      </div>

      <div className="interest-grid">
        <div className="interest-card">
          <span className="interest-emoji" role="img" aria-label="Gaming">
            🎮
          </span>
          <h3>Gaming</h3>
          <p>
            I enjoy gaming and exploring interactive digital experiences,
            challenges, and virtual environments.
          </p>
        </div>
        <div className="interest-card">
          <span className="interest-emoji" role="img" aria-label="Travelling">
            ✈️
          </span>
          <h3>Travelling</h3>
          <p>
            I love discovering new places, experiencing different environments,
            and exploring the world around me.
          </p>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  function copyEmail() {
    navigator.clipboard.writeText("gauthampkgg@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      setError("Please fill in all fields before sending.");
      return;
    }
    setError("");
    const subject = encodeURIComponent(form.subject.trim());
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    window.location.href = `mailto:gauthampkgg@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="section-heading">
        <span className="eyebrow">GET IN TOUCH</span>
        <h2>
          Let's <span>Connect.</span>
        </h2>
        <p>
          Interested in technology, cybersecurity, or simply connecting? I'd love
          to hear from you.
        </p>
      </div>

      <div className="contact-grid">
        <div className="contact-info">
          <h3>Have something in mind?</h3>
          <p>
            Feel free to reach out. Let's connect and explore opportunities to
            learn and grow.
          </p>
          <div className="email-actions">
            <a href="mailto:gauthampkgg@gmail.com" className="email-link">
              <Mail size={20} /> gauthampkgg@gmail.com <ArrowUpRight size={17} />
            </a>
            <button
              type="button"
              className="copy-btn"
              onClick={copyEmail}
              aria-label="Copy email address"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? "Copied" : "Copy Email"}
            </button>
          </div>
        </div>

        <form className="contact-form" onSubmit={submit} noValidate>
          <input
            required
            placeholder="Your name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            required
            type="email"
            placeholder="Your email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <input
            required
            placeholder="Subject"
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
          />
          <textarea
            required
            placeholder="Your message"
            rows={5}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />
          {error && <p className="form-error">{error}</p>}
          <button className="btn primary" type="submit">
            Open in Email App <Send size={17} />
          </button>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div>
        <a href="#home" className="logo">
          GK<span>.</span>
        </a>
        <p className="footer-tagline">Learning. Building. Exploring.</p>
      </div>

      <div className="footer-links">
        {navLinks.map((link) => (
          <a key={link} href={`#${link.toLowerCase()}`}>
            {link}
          </a>
        ))}
      </div>

      <span>© {new Date().getFullYear()} Gautham Krishna P. All rights reserved.</span>
    </footer>
  );
}

export default function App() {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
      setShowTop(window.scrollY > 500);

      const sections = navLinks.map((l) => l.toLowerCase());
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 140) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <>
      <div className="scroll-progress" style={{ width: `${progress}%` }} />
      <Navbar activeSection={activeSection} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects onSelect={setSelectedProject} />
        <Certifications />
        <Education />
        <Interests />
        <Contact />
      </main>
      <Footer />

      {showTop && (
        <button
          className="back-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
        >
          <ArrowUp />
        </button>
      )}

      {selectedProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <span className="project-number">
                {selectedProject.number} / PROJECT OVERVIEW
              </span>
              <button
                type="button"
                className="modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project overview"
              >
                <X size={20} />
              </button>
            </div>
            <h3 id="modal-title">{selectedProject.title}</h3>
            <p>{selectedProject.description}</p>
            <div className="tags">
              {selectedProject.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
