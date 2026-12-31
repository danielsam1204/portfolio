import React, { useEffect, useRef, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Download,
  Menu,
  X,
  Code2,
  Smartphone,
  Layers3,
  ScanFace,
  Bluetooth,
  QrCode,
  BrainCircuit,
  Database,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  GraduationCap,
  BriefcaseBusiness,
  type LucideIcon,
} from "lucide-react";
import {
  siAngular,
  siFlutter,
  siNextdotjs,
  siReact,
} from "simple-icons";
import type { SimpleIcon } from "simple-icons";
import resumeUrl from "../assets/DANIEL GUNASEKARAN K.pdf";

type ProjectColor = "mint" | "violet" | "blue" | "amber";

interface Project {
  n: string;
  title: string;
  type: string;
  desc: string;
  tags: string[];
  icon: LucideIcon;
  color: ProjectColor;
}

interface ExperienceItem {
  role: string;
  company: string;
  detail: string;
  period: string;
  points: string[];
}

type NavItem = [label: string, href: string];

const EMAIL: string = "danieljerry1204@gmail.com";
const PHONE: string = "+918110956151";
const LINKEDIN_URL: string =
  "https://www.linkedin.com/in/daniel-gunasekaran-55561a22b/";

const technologyIcons: Partial<Record<string, SimpleIcon>> = {
  Angular: siAngular,
  Flutter: siFlutter,
  "Next.js": siNextdotjs,
  React: siReact,
};

const skills: string[][] = [
  ["Frontend", "React.js", "Next.js", "Angular", "JavaScript", "TypeScript", "HTML5", "CSS3", "Tailwind CSS"],
  ["Mobile", "Flutter", "Dart", "React Native", "Android", "iOS", "Windows"],
  ["Backend & Data", "REST APIs", "Firebase", "PostgreSQL", "SQLite", "Prisma", "JSON"],
  ["Tools & Integrations", "Git", "GitHub", "Docker", "Postman", "SVN", "Power BI", "Maps API", "BLE", "QR"],
];

const projects: Project[] = [
  {
    n: "01",
    title: "Twellr",
    type: "AI SKIN, HAIR & WELLNESS",
    desc: "A web and mobile wellness platform with AI analysis journeys, responsive interfaces, onboarding, booking and product experiences.",
    tags: ["Next.js", "React", "Flutter", "REST API"],
    icon: Sparkles,
    color: "mint",
  },
  {
    n: "02",
    title: "BioArt",
    type: "AI & IMAGE RECOGNITION",
    desc: "Web and mobile application work involving face recognition and image-detection experiences.",
    tags: ["Flutter", "Next.js", "Computer Vision"],
    icon: ScanFace,
    color: "violet",
  },
  {
    n: "03",
    title: "Breas BLE",
    type: "BLUETOOTH LOW ENERGY",
    desc: "A connected application experience involving BLE communication and device integration.",
    tags: ["Flutter", "BLE", "Mobile"],
    icon: Bluetooth,
    color: "blue",
  },
  {
    n: "04",
    title: "Vietnam QR",
    type: "QR-BASED APPLICATION",
    desc: "Application development for QR-based workflows and connected user experiences.",
    tags: ["Flutter", "QR", "API"],
    icon: QrCode,
    color: "amber",
  },
  {
    n: "05",
    title: "LLM Application",
    type: "AI-POWERED EXPERIENCE",
    desc: "An application project exploring large language model-powered functionality and user interaction.",
    tags: ["AI", "API", "Frontend"],
    icon: BrainCircuit,
    color: "violet",
  },
  {
    n: "06",
    title: "PIC Water-Level Controller",
    type: "IOT / HARDWARE INTERFACE",
    desc: "A water-level controller project combining application logic with a microcontroller-based system.",
    tags: ["PIC", "Controller", "IoT"],
    icon: Layers3,
    color: "blue",
  },
  {
    n: "07",
    title: "Grow Your Farm",
    type: "AGRICULTURE APPLICATION",
    desc: "A digital application concept focused on useful experiences for the agriculture domain.",
    tags: ["Flutter", "Dart", "Mobile"],
    icon: Smartphone,
    color: "mint",
  },
  {
    n: "08",
    title: "Livia & DMS",
    type: "BUSINESS APPLICATIONS",
    desc: "Additional mobile and business application development across frontend implementation and integration work.",
    tags: ["Flutter", "React", "API"],
    icon: Database,
    color: "amber",
  },
];

const experience: ExperienceItem[] = [
  {
    role: "Frontend / React.js Developer",
    company: "Sterling Software",
    detail: "Client project",
    period: "CURRENT PROJECT",
    points: [
      "Developing new frontend features and application enhancements.",
      "Integrating REST APIs and connecting user interfaces with backend services.",
      "Resolving bugs and supporting UAT feedback and improvements.",
    ],
  },
  {
    role: "Software Developer",
    company: "Equadriga",
    detail: "1.3 years",
    period: "1.3 YEARS",
    points: [
      "Worked across frontend and application development.",
      "Contributed to web and mobile projects using modern development technologies.",
    ],
  },
  {
    role: "Software Associate",
    company: "Iagami Technologies",
    detail: "2.8 years",
    period: "2.8 YEARS",
    points: [
      "Contributed to software development and frontend implementation.",
      "Built practical experience working on application features and project delivery.",
    ],
  },
];

const learning: {
  category: string;
  title: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    category: "FRONTEND",
    title: "Modern frontend craft",
    description:
      "Keep sharpening React and TypeScript patterns with a focus on accessibility, performance and maintainable interfaces.",
    icon: Code2,
  },
  {
    category: "CROSS-PLATFORM",
    title: "Mobile experiences",
    description:
      "Explore Flutter and practical integrations to create cohesive experiences across devices.",
    icon: Smartphone,
  },
  {
    category: "EXPLORATION",
    title: "Useful AI features",
    description:
      "Find thoughtful ways to bring AI into products through clear user workflows and reliable API connections.",
    icon: BrainCircuit,
  },
];

const BrandIcon: React.FC<{ icon: SimpleIcon; className?: string }> = ({
  icon,
  className,
}) => (
  <svg
    aria-hidden="true"
    className={className}
    focusable="false"
    viewBox="0 0 24 24"
  >
    <path d={icon.path} fill={`#${icon.hex}`} />
  </svg>
);

const LinkedInIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    aria-hidden="true"
    className={className}
    focusable="false"
    viewBox="0 0 24 24"
  >
    <path
      fill="#0A66C2"
      d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1-.001-4.123 2.062 2.062 0 0 1 .001 4.123zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
    />
  </svg>
);

const AppBase: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [contactMenuOpen, setContactMenuOpen] = useState<boolean>(false);
  const [activeNav, setActiveNav] = useState<string>("");
  const contactMenuHovered = useRef<boolean>(false);
  const closeMenu = (): void => setMenuOpen(false);
  const closeContactMenu = (): void => setContactMenuOpen(false);
  const scrollToTop = (
    event: React.MouseEvent<HTMLAnchorElement>,
  ): void => {
    event.preventDefault();
    window.history.replaceState(
      window.history.state,
      "",
      window.location.pathname + window.location.search,
    );
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const targets: HTMLElement[] = reducedMotion
      ? []
      : Array.from(
          document.querySelectorAll<HTMLElement>(
            ".hero-copy, .hero-visual, .hero-index, .section-kicker, .about-grid, .stat-row, .section-heading-row, .skill-group, .project-card, .experience-item, .education-card, .learning-card, .contact-inner > *",
          ),
        );
    const contactSection = document.getElementById("contact");
    const navigationSections = [
      "about",
      "skills",
      "work",
      "experience",
      "education",
      "learning",
    ]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    const navigationObserver = new IntersectionObserver(
      () => {
        const activationLine = window.innerHeight * 0.35;
        const activeSection = navigationSections.find((section) => {
          const bounds = section.getBoundingClientRect();
          return bounds.top <= activationLine && bounds.bottom > activationLine;
        });
        setActiveNav(activeSection ? `#${activeSection.id}` : "");
      },
      { rootMargin: "-35% 0px -64% 0px", threshold: 0 },
    );
    navigationSections.forEach((section) =>
      navigationObserver.observe(section),
    );

    if (!reducedMotion) {
      targets.forEach((target) => target.classList.add("motion-reveal"));
      document.documentElement.classList.add("motion-ready");
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.target === contactSection) {
            document.documentElement.classList.toggle(
              "contact-visible",
              entry.isIntersecting,
            );
            if (entry.isIntersecting) {
              closeContactMenu();
            }
          } else if (entry.isIntersecting) {
            entry.target.classList.add("motion-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -24px 0px" },
    );

    targets.forEach((target) => observer.observe(target));
    if (contactSection) {
      observer.observe(contactSection);
    }

    return () => {
      observer.disconnect();
      navigationObserver.disconnect();
      targets.forEach((target) =>
        target.classList.remove("motion-reveal", "motion-visible"),
      );
      document.documentElement.classList.remove(
        "motion-ready",
        "contact-visible",
      );
    };
  }, []);

  const nav: NavItem[] = [
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Work", "#work"],
    ["Experience", "#experience"],
    ["Education", "#education"],
    ["Learning", "#learning"],
  ];

  return (
    <>
      <header className="header">
        <a className="wordmark" href="#top" onClick={scrollToTop}>
          Daniel<span>.</span>
        </a>
        <nav className={menuOpen ? "nav open" : "nav"}>
          {nav.map(([label, href]) => (
            <a
              key={label}
              href={href}
              aria-current={activeNav === href ? "location" : undefined}
              onClick={closeMenu}
            >
              {label}
            </a>
          ))}
          <a className="nav-mobile-contact" href="#contact" onClick={closeMenu}>
            Contact ↗
          </a>
        </nav>
        <div
          className={
            contactMenuOpen ? "header-contact open" : "header-contact"
          }
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse") {
              contactMenuHovered.current = true;
              setContactMenuOpen(true);
            }
          }}
          onPointerLeave={(event) => {
            if (event.pointerType === "mouse") {
              contactMenuHovered.current = false;
              closeContactMenu();
            }
          }}
          onBlur={(event) => {
            const nextTarget = event.relatedTarget;
            if (
              !(nextTarget instanceof Node) ||
              !event.currentTarget.contains(nextTarget)
            ) {
              closeContactMenu();
            }
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              closeContactMenu();
              event.currentTarget
                .querySelector<HTMLButtonElement>(".header-cta")
                ?.focus();
            }
          }}
        >
          <button
            className="header-cta"
            type="button"
            aria-haspopup="true"
            aria-expanded={contactMenuOpen}
            aria-controls="header-contact-menu"
            onClick={() =>
              setContactMenuOpen((isOpen) =>
                contactMenuHovered.current ? true : !isOpen,
              )
            }
          >
            Let's talk <ArrowUpRight size={15} />
          </button>
          <div className="header-contact-menu" id="header-contact-menu">
            <a
              className="header-contact-link"
              href={`mailto:${EMAIL}`}
              onClick={closeContactMenu}
            >
              <Mail size={18} />
              <span>
                <strong>Email</strong>
                <small>{EMAIL}</small>
              </span>
            </a>
            <a
              className="header-contact-link"
              href={`tel:${PHONE}`}
              onClick={closeContactMenu}
            >
              <Phone size={18} />
              <span>
                <strong>Phone</strong>
                <small>+91 81109 56151</small>
              </span>
            </a>
            <a
              className="header-contact-link"
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeContactMenu}
            >
              <LinkedInIcon />
              <span>
                <strong>LinkedIn</strong>
                <small>View my profile</small>
              </span>
              <ArrowUpRight className="header-contact-external" size={14} />
            </a>
          </div>
        </div>
        <button
          className="menu-button"
          type="button"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <div className="availability">
              <i /> SOFTWARE / FRONTEND DEVELOPER <span>·</span> INDIA
            </div>
            <p className="overline">HELLO, I'M DANIEL</p>
            <h1 className="hero-title">
              <span className="typing-line typing-line-one">Turning ideas</span>
              <br />
              <span className="typing-line typing-line-two">into digital</span>
              <br />
              <em className="typing-line typing-line-three">experiences.</em>
            </h1>
            <p className="hero-summary">
              I'm Daniel Gunasekaran, a Software Developer with 4 years of
              experience building modern web and mobile applications. I transform
              ideas into meaningful digital experiences through clean code,
              thoughtful design, and responsive, user-focused solutions.
            </p>
            <div className="hero-actions">
              <a className="button button-lime" href="#work">
                Explore my work <ArrowUpRight size={17} />
              </a>
              <a
                className="text-link"
                href={resumeUrl}
                download="Daniel Gunasekaran Resume.pdf"
                aria-label="Download Daniel Gunasekaran's resume"
              >
                Download resume <Download size={17} />
              </a>
              <a className="text-link" href="#about">
                Get to know me <ArrowDownRight size={17} />
              </a>
            </div>
            <div className="hero-meta">
              <span>
                <MapPin size={14} /> Trichy, Tamil Nadu, India
              </span>
              <span>4 YEARS EXPERIENCE</span>
            </div>
          </div>

          <div className="hero-visual" aria-label="Daniel Gunasekaran monogram">
            <div className="visual-halo" />
            <div className="visual-outline outline-a" />
            <div className="visual-outline outline-b" />
            <div className="identity-card">
              <div className="identity-top">
                <span>PERSONAL PORTFOLIO</span>
                <Sparkles size={16} />
              </div>
              <div className="monogram">
                DG<span>.</span>
              </div>
              <div className="identity-bottom">
                <span>DESIGNING · DEVELOPING · DELIVERING</span>
                <strong>
                  Daniel
                  <br />
                  Gunasekaran
                </strong>
                <small>Software / Frontend Developer</small>
              </div>
            </div>
            <div className="float-label float-react">
              <span className="float-tech-logos" aria-hidden="true">
                <BrandIcon icon={siReact} className="float-tech-icon" />
                <BrandIcon icon={siAngular} className="float-tech-icon" />
                <BrandIcon icon={siFlutter} className="float-tech-icon" />
              </span>
              <span>React · Angular · Flutter</span>
            </div>
            <div className="float-label float-mobile">
              <Smartphone size={16} /> Mobile Apps
            </div>
          </div>
          <div className="hero-index">
            <span>01</span>
            <span>SCROLL TO EXPLORE</span>
            <div />
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="section-kicker">
            <span>01 / ABOUT</span>
            <span>A SHORT INTRODUCTION</span>
          </div>
          <div className="about-grid">
            <h2>
              Curious by nature.
              <br />
              <em>Developer by craft.</em>
            </h2>
            <div className="about-copy">
              <p className="lead">
                I build useful digital experiences across web and mobile — from
                polished interfaces to API-connected application features.
              </p>
              <p>
                My development experience spans React.js, Angular, Next.js, Flutter
                and React Native. I enjoy learning new technologies, solving
                practical problems, improving existing products and working with
                teams to bring ideas into production.
              </p>
              <a className="under-link" href={`mailto:${EMAIL}`}>
                Have a project in mind? Let's connect <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
          <div className="stat-row">
            <div>
              <strong>
                04<span>+</span>
              </strong>
              <small>Years of experience</small>
            </div>
            <div>
              <strong>
                09<span>+</span>
              </strong>
              <small>Projects contributed to</small>
            </div>
            <div>
              <strong>
                05<span>+</span>
              </strong>
              <small>Core frameworks & platforms</small>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-kicker">
            <span>02 / CAPABILITIES</span>
            <span>TOOLS I WORK WITH</span>
          </div>
          <div className="section-heading-row">
            <h2>
              My technical
              <br />
              <em>toolkit.</em>
            </h2>
            <p>
              A practical mix of frontend, mobile, data and development tools used
              to build and ship applications.
            </p>
          </div>
          <div className="skill-groups">
            {skills.map(([group, ...items], i) => (
              <article className="skill-group" key={group}>
                <div className="skill-group-top">
                  <span>0{i + 1}</span>
                  <h3>{group}</h3>
                  <ArrowUpRight size={17} />
                </div>
                <div className="skill-pills">
                  {items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section work-section" id="work">
          <div className="section-kicker">
            <span>03 / SELECTED WORK</span>
            <span>PROJECTS & CONTRIBUTIONS</span>
          </div>
          <div className="section-heading-row">
            <h2>
              Work that
              <br />
              <em>moves ideas.</em>
            </h2>
            <p>
              A selection of projects and technical areas from my development
              experience. Some projects were team contributions.
            </p>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => {
              const Icon = project.icon;
              return (
                <article className="project-card" key={project.n}>
                  <div className={`project-art ${project.color}`}>
                    <div className="art-grid" />
                    <div className="project-symbol">
                      <Icon size={42} strokeWidth={1.35} />
                    </div>
                    <span className="project-number">
                      {`${String(index + 1).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}`}
                    </span>
                    <span className="art-caption">
                      DIGITAL PRODUCT / DEVELOPMENT
                    </span>
                  </div>
                  <div className="project-meta">
                    <span>{project.type}</span>
                    <span>PROJECT</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.desc}</p>
                  <div className="project-tags">
                    {project.tags.map((tag) => {
                      const icon = technologyIcons[tag];
                      return (
                        <span key={tag}>
                          {icon && (
                            <BrandIcon
                              icon={icon}
                              className="project-tech-icon"
                            />
                          )}
                          {tag}
                        </span>
                      );
                    })}
                  </div>
                </article>
              );
            })}
          </div>
          <p className="project-note">
            Project descriptions are intentionally high-level. Add public demo
            links or screenshots when they are available and approved for sharing.
          </p>
        </section>

        <section className="section experience-section" id="experience">
          <div className="section-kicker">
            <span>04 / EXPERIENCE</span>
            <span>PROFESSIONAL JOURNEY</span>
          </div>
          <div className="section-heading-row">
            <h2>
              Experience
              <br />
              <em>in practice.</em>
            </h2>
          </div>
          <div className="experience-list">
            {experience.map((job, i) => (
              <article className="experience-item" key={job.company}>
                <div className="experience-index">0{i + 1}</div>
                <div className="experience-main">
                  <span className="experience-period">{job.period}</span>
                  <h3>{job.role}</h3>
                  <div className="company-line">
                    {job.company} <span>· {job.detail}</span>
                  </div>
                  <ul>
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
                <BriefcaseBusiness className="experience-icon" size={22} />
              </article>
            ))}
          </div>
          <p className="project-note">
            Sterling Software is listed as the current client project, not as a
            separate employer.
          </p>
        </section>

        <section className="section education-section" id="education">
          <div className="section-kicker">
            <span>05 / EDUCATION</span>
            <span>ACADEMIC BACKGROUND</span>
          </div>
          <div className="education-card">
            <div className="education-icon">
              <GraduationCap size={28} />
            </div>
            <div>
              <span>POSTGRADUATE</span>
              <h3>Master of Science — Information Technology</h3>
              <p>Bishop Heber College · Bharathidasan University</p>
            </div>
          </div>
          <div className="education-card">
            <div className="education-icon">
              <GraduationCap size={28} />
            </div>
            <div>
              <span>UNDERGRADUATE</span>
              <h3>Bachelor of Science — Chemistry</h3>
              <p>Bishop Heber College · Bharathidasan University</p>
            </div>
          </div>
        </section>

        <section className="section learning-section" id="learning">
          <div className="section-kicker">
            <span>06 / LEARNING & DEVELOPMENT</span>
            <span>GROWING WITH INTENTION</span>
          </div>
          <div className="section-heading-row">
            <h2>
              Always learning,
              <br />
              <em>always building.</em>
            </h2>
            <p>
              A few themes guiding my continued growth across frontend, mobile
              and emerging product experiences.
            </p>
          </div>
          <div className="learning-grid">
            {learning.map((item, index) => {
              const Icon = item.icon;
              return (
                <article className="learning-card" key={item.category}>
                  <div className="learning-card-top">
                    <span>0{index + 1}</span>
                    <Icon size={21} strokeWidth={1.5} />
                  </div>
                  <span className="learning-category">{item.category}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className="learning-accent" />
                </article>
              );
            })}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-inner">
            <div className="section-kicker">
              <span>07 / CONTACT</span>
              <span>LET'S BUILD SOMETHING</span>
            </div>
            <div className="contact-grid">
              <div className="contact-copy-block">
                <p className="contact-eyebrow">HAVE AN IDEA OR AN OPPORTUNITY?</p>
                <h2>
                  Let's make
                  <br />
                  <em>it happen.</em>
                </h2>
                <p className="contact-copy">
                  Open to conversations about frontend development, software
                  projects and new opportunities. Tell me what you are building.
                </p>
                <div className="contact-location">
                  <MapPin size={15} />
                  Trichy, Tamil Nadu, India
                </div>
              </div>
              <aside className="contact-card" aria-label="Ways to get in touch">
                <div className="contact-card-head">
                  <span>CONTACT DETAILS</span>
                  <ArrowUpRight size={17} />
                </div>
                <h3>Let’s start a conversation.</h3>
                <p className="contact-card-copy">
                  Choose the easiest way to reach me.
                </p>
                <div className="contact-actions">
                  <a
                    className="contact-method"
                    href={`mailto:${EMAIL}`}
                  >
                    <span className="contact-method-icon">
                      <Mail size={18} />
                    </span>
                    <span className="contact-method-copy">
                      <small>Email</small>
                      <strong>{EMAIL}</strong>
                    </span>
                    <ArrowUpRight size={16} />
                  </a>
                  <a className="contact-method" href={`tel:${PHONE}`}>
                    <span className="contact-method-icon">
                      <Phone size={18} />
                    </span>
                    <span className="contact-method-copy">
                      <small>Phone</small>
                      <strong>+91 81109 56151</strong>
                    </span>
                    <ArrowUpRight size={16} />
                  </a>
                  <a
                    className="contact-method"
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="contact-method-icon">
                      <LinkedInIcon className="contact-linkedin-icon" />
                    </span>
                    <span className="contact-method-copy">
                      <small>LinkedIn</small>
                      <strong>View my profile</strong>
                    </span>
                    <ArrowUpRight size={16} />
                  </a>
                </div>
                <div className="contact-card-foot">
                  <span />
                  LET’S BUILD SOMETHING USEFUL
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="wordmark" href="#top" onClick={scrollToTop}>
          Daniel<span>.</span>
        </a>
        <p>Designed & developed by Daniel Gunasekaran · 2026</p>
        <a href="#top" onClick={scrollToTop}>
          BACK TO TOP ↑
        </a>
      </footer>
    </>
  );
};

export default AppBase;
