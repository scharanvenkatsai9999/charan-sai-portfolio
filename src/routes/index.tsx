import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Code2,
  Database,
  GraduationCap,
  Layers3,
  Mail,
  Menu,
  Monitor,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
];

const learningAreas = [
  { label: "Programming foundations", icon: Code2 },
  { label: "Web technologies", icon: Monitor },
  { label: "Database concepts", icon: Database },
  { label: "Computer applications", icon: Layers3 },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Charan Sai Venkata S | BCA Student Portfolio" },
      {
        name: "description",
        content:
          "Meet Charan Sai Venkata S, a final-year Bachelor of Computer Applications student at REVA University.",
      },
      { property: "og:title", content: "Charan Sai Venkata S | BCA Student Portfolio" },
      {
        property: "og:description",
        content:
          "A portfolio introducing Charan Sai Venkata S and his BCA journey at REVA University.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PortfolioHome,
});

function PortfolioHome() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio-page">
      <header className="site-header">
        <div className="header-inner">
          <a className="brand-mark" href="#home" onClick={closeMenu}>
            <span className="brand-symbol" aria-hidden="true">CS</span>
            <span>Charan S.</span>
          </a>

          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map((item) => (
              <a className="nav-link" href={item.href} key={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <Button
            className="mobile-menu-trigger"
            variant="ghost"
            size="icon"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
        {menuOpen && (
          <nav className="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation">
            {navigation.map((item) => (
              <a className="nav-link" href={item.href} key={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="section-shell hero-grid">
            <div className="hero-copy fade-up">
              <div className="hero-kicker eyebrow">BCA student · REVA University</div>
              <h1 className="hero-title">
                Hello, I’m <em>Charan</em>
                <span className="hero-full-name">Sai Venkata S</span>
              </h1>
              <p className="hero-subtitle">
                Final-year Bachelor of Computer Applications student at REVA University, building a
                strong foundation for what comes next.
              </p>
              <div className="hero-actions">
                <Button asChild variant="hero" size="lg" className="button">
                  <a href="#about">
                    Explore my portfolio <ArrowRight aria-hidden="true" />
                  </a>
                </Button>
                <Button asChild variant="soft" size="lg" className="button">
                  <a href="#contact">Let’s connect</a>
                </Button>
              </div>
            </div>

            <div className="hero-art" aria-label="Charan Sai Venkata S monogram">
              <div className="hero-art-frame" aria-hidden="true" />
              <div className="hero-art-panel" aria-hidden="true">
                <span className="hero-initials">CS</span>
              </div>
              <div className="hero-art-caption">
                <strong>Curious by nature</strong>
                <span>BCA · Final year</span>
              </div>
            </div>
          </div>
          <div className="scroll-cue" aria-hidden="true">
            Scroll to explore <ArrowDown size={14} />
          </div>
        </section>

        <section className="portfolio-section section-white" id="about">
          <div className="section-shell">
            <div className="section-heading-row">
              <span className="section-index">01</span>
              <h2 className="section-title">About me</h2>
            </div>
            <div className="about-grid">
              <h3 className="about-statement">
                Learning with curiosity. <em>Growing through technology.</em>
              </h3>
              <div className="about-copy">
                <p>
                  I’m Charan Sai Venkata S, currently completing my Bachelor of Computer
                  Applications at REVA University.
                </p>
                <p>
                  My focus is on building a solid understanding of computer applications and
                  preparing for the next step in my career.
                </p>
                <div className="about-note">
                  <BookOpen size={17} aria-hidden="true" />
                  <span>Learning · Building · Growing</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="portfolio-section section-soft" id="education">
          <div className="section-shell">
            <div className="section-heading-row">
              <span className="section-index">02</span>
              <h2 className="section-title">Education</h2>
            </div>
            <div className="education-timeline">
              <div className="education-date">CURRENT</div>
              <article className="education-entry">
                <h3>Bachelor of Computer Applications</h3>
                <p>REVA University</p>
                <div className="education-meta">
                  <span><GraduationCap size={14} aria-hidden="true" /> Final year</span>
                  <span><BookOpen size={14} aria-hidden="true" /> Undergraduate degree</span>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="portfolio-section section-dark" id="skills">
          <div className="section-shell">
            <div className="section-heading-row">
              <span className="section-index">03</span>
              <h2 className="section-title">Skills &amp; study areas</h2>
            </div>
            <div className="skills-layout">
              <div className="skills-group">
                <p className="skills-caption">BCA foundation</p>
                <h3><Code2 size={20} aria-hidden="true" /> Core computing</h3>
                <div className="skill-list">
                  {learningAreas.map(({ label, icon: Icon }) => (
                    <span className="skill-chip" key={label}>
                      <Icon size={14} aria-hidden="true" /> {label}
                    </span>
                  ))}
                </div>
              </div>
              <div className="skills-group">
                <p className="skills-caption">A student’s perspective</p>
                <h3><Layers3 size={20} aria-hidden="true" /> In progress</h3>
                <p className="contact-copy">
                  Technical strengths and tools will be represented accurately as Charan’s skills
                  are confirmed.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="portfolio-section section-soft" id="projects">
          <div className="section-shell">
            <div className="section-heading-row">
              <span className="section-index">04</span>
              <h2 className="section-title">Selected projects</h2>
            </div>
            <p className="section-intro">
              A space for academic work and personal projects as they’re ready to share.
            </p>
            <div className="work-grid">
              <article className="work-card">
                <span className="work-card-icon"><Monitor size={18} aria-hidden="true" /></span>
                <span className="work-number">01</span>
                <p className="work-category eyebrow">Personal website</p>
                <h3>Student portfolio</h3>
                <p>
                  A focused profile for Charan’s education, learning journey, and future work.
                </p>
              </article>
              <article className="work-card empty-card">
                <span className="work-card-icon"><Code2 size={18} aria-hidden="true" /></span>
                <span className="work-number">02</span>
                <p className="work-category eyebrow">Project archive</p>
                <h3>More work to come</h3>
                <p>Project titles and descriptions can be added as Charan’s work is confirmed.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="portfolio-section section-white" id="certificates">
          <div className="section-shell">
            <div className="section-heading-row">
              <span className="section-index">05</span>
              <h2 className="section-title">Certificates</h2>
            </div>
            <p className="section-intro">
              Learning milestones and formal certifications will be listed here when details are
              available.
            </p>
            <div className="certificate-strip">
              <span className="certificate-icon"><GraduationCap size={18} aria-hidden="true" /></span>
              <p>No certificate details have been provided yet.</p>
            </div>
          </div>
        </section>

        <section className="portfolio-section section-soft" id="contact">
          <div className="section-shell contact-band">
            <div>
              <div className="section-heading-row">
                <span className="section-index">06</span>
                <h2 className="section-title">Let’s connect</h2>
              </div>
              <h3 className="contact-title">Open to what’s next.</h3>
            </div>
            <div className="contact-copy">
              <p>
                Thank you for taking a look at Charan’s portfolio. This is the start of a growing
                collection of academic work and achievements.
              </p>
              <div className="contact-callout">
                <Mail size={18} aria-hidden="true" />
                <span>Email or professional profile details can be added when Charan is ready to
                  share them.</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-shell footer-inner">
          <div>
            <div className="footer-name">Charan Sai Venkata S</div>
            <div className="footer-caption">BCA Student · REVA University</div>
          </div>
          <div className="footer-credit">
            <a className="nav-link" href="#home">Back to top <ArrowUpRight size={13} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}