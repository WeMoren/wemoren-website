import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  X,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  LayoutDashboard,
  ShieldCheck,
  Users,
  Wallet,
  Workflow,
} from "lucide-react";
import "./EduSuitePage.css";

const capabilities = [
  {
    icon: Users,
    number: "01",
    title: "Student Management",
    description:
      "Keep student information organised and accessible. Support essential student record management and the administrative processes surrounding enrolment.",
    points: [
      "Organised student records",
      "Accessible student information",
      "Support for administrative workflows",
    ],
  },
  {
    icon: BookOpen,
    number: "02",
    title: "Academic Management",
    description:
      "Bring important academic activities together, from class and subject organisation to assessments, results and academic records.",
    points: [
      "Class and subject management",
      "Assessment and result management",
      "Academic record organisation",
    ],
  },
  {
    icon: ShieldCheck,
    number: "03",
    title: "School Administration",
    description:
      "Coordinate essential school operations through a connected platform that helps administrative teams manage their responsibilities.",
    points: [
      "Centralised administrative workflows",
      "Structured school information",
      "Support for day-to-day coordination",
    ],
  },
  {
    icon: Wallet,
    number: "04",
    title: "School Fees & Finance",
    description:
      "Bring school fee administration and financial records together. Track student fee obligations, payments and outstanding balances with clearer financial visibility.",
    points: [
      "School fee structure management",
      "Student fee records and payment tracking",
      "Outstanding balances and financial reporting",
    ],
  },
  {
    icon: BarChart3,
    number: "05",
    title: "School Analytics",
    description:
      "Make school information more useful with clearer visibility into academic and operational data that supports informed decisions.",
    points: [
      "School performance visibility",
      "Academic data insights",
      "Better-informed decisions",
    ],
  },
];

const audiences = [
  {
    icon: GraduationCap,
    title: "School Leadership",
    description:
      "Gain a clearer view of school activities and the information needed to guide institutional decisions.",
  },
  {
    icon: Users,
    title: "Administrative Teams",
    description:
      "Organise essential records and coordinate important school administration responsibilities.",
  },
  {
    icon: BookOpen,
    title: "Teachers",
    description:
      "Work with academic information, assessments and results through a structured school platform.",
  },
];

const workflow = [
  "Organise student information",
  "Coordinate academic activities",
  "Manage school operations",
  "Review useful insights",
];

const showcaseImages = [
  {
    title: "Primary Dashboard",
    description: "A central overview of key school information and activity.",
    src: "/images/edusuite/dashboard-dark.png",
    alt: "WWS-EduSuite primary dashboard showing an overview of school operations",
    className: "edusuite-showcase-feature",
  },
  {
    title: "Results",
    description: "Academic results and performance records.",
    src: "/images/edusuite/results-dark.png",
    alt: "WWS-EduSuite results management interface",
    className: "edusuite-showcase-card",
  },
  {
    title: "Academic Analytics",
    description: "Insights that help schools review academic performance.",
    src: "/images/edusuite/academic-analytics-dark.png",
    alt: "WWS-EduSuite academic analytics interface",
    className: "edusuite-showcase-card",
  },
  {
    title: "Accountant",
    description: "Financial tools for school administration.",
    src: "/images/edusuite/accountant-dark.png",
    alt: "WWS-EduSuite accountant interface",
    className: "edusuite-showcase-card",
  },
  {
    title: "School Fees",
    description: "Fee records and payment management.",
    src: "/images/edusuite/school-fees-dark.png",
    alt: "WWS-EduSuite school fees management interface",
    className: "edusuite-showcase-card",
  },
];

export default function EduSuitePage() {
  const [activeShowcaseImage, setActiveShowcaseImage] = useState(null);

  useEffect(() => {
    if (activeShowcaseImage === null) return undefined;

    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveShowcaseImage(null);
      } else if (event.key === "ArrowRight") {
        setActiveShowcaseImage((current) => (current + 1) % showcaseImages.length);
      } else if (event.key === "ArrowLeft") {
        setActiveShowcaseImage(
          (current) => (current - 1 + showcaseImages.length) % showcaseImages.length
        );
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeShowcaseImage]);

  const selectedShowcaseImage =
    activeShowcaseImage === null ? null : showcaseImages[activeShowcaseImage];

  return (
    <div className="edusuite-page">
      <section className="edusuite-hero">
        <div className="container edusuite-hero-grid">
          <div className="edusuite-hero-content">
            <span className="section-eyebrow">
              <span className="edusuite-eyebrow-dot" />
              WE MOREN EDUCATION TECHNOLOGY
            </span>

            <div className="edusuite-brand">
              <span className="edusuite-brand-icon">
                <GraduationCap size={25} strokeWidth={1.8} />
              </span>
              <span>WWS-EduSuite</span>
            </div>

            <h1>
              School management,
              <span> brought together.</span>
            </h1>

            <p>
              An integrated school management platform designed to help
              educational institutions organise student information, coordinate
              academic activities, manage administration and make
              better-informed decisions.
            </p>

            <div className="edusuite-hero-actions">
              <a href="/products/wws-edusuite/demo" className="edusuite-button edusuite-button-primary">
                Request a demo
                <ArrowUpRight size={18} />
              </a>
              <a href="#platform-capabilities" className="edusuite-text-link">
                Explore platform capabilities
                <ArrowRight size={17} />
              </a>
            </div>

            <div className="edusuite-hero-note">
              <CheckCircle2 size={17} />
              <span>Developed by WeMoren Web Services</span>
            </div>
          </div>

          <div className="edusuite-hero-visual" aria-label="Illustration of the WWS-EduSuite platform capabilities">
            <div className="edusuite-visual-glow" />
            <div className="edusuite-visual-card">
              <div className="edusuite-visual-top">
                <div className="edusuite-visual-product">
                  <span className="edusuite-mini-icon">
                    <GraduationCap size={19} />
                  </span>
                  <div>
                    <strong>WWS-EduSuite</strong>
                    <span>School management platform</span>
                  </div>
                </div>
                <span className="edusuite-visual-menu">
                  <span />
                  <span />
                  <span />
                </span>
              </div>

              <div className="edusuite-visual-welcome">
                <span>CONNECTED SCHOOL OPERATIONS</span>
                <h2>One platform.</h2>
                <p>Essential school activities, working together.</p>
              </div>

              <div className="edusuite-visual-modules">
                <div className="edusuite-module edusuite-module-blue">
                  <span><Users size={20} /></span>
                  <strong>Students</strong>
                  <small>Student Management</small>
                </div>
                <div className="edusuite-module edusuite-module-purple">
                  <span><BookOpen size={20} /></span>
                  <strong>Academics</strong>
                  <small>Academic Management</small>
                </div>
                <div className="edusuite-module edusuite-module-cyan">
                  <span><ShieldCheck size={20} /></span>
                  <strong>Administration</strong>
                  <small>School Administration</small>
                </div>
                <div className="edusuite-module edusuite-module-emerald">
                  <span><Wallet size={20} /></span>
                  <strong>Fees & Finance</strong>
                  <small>School Fees & Finance</small>
                </div>
                <div className="edusuite-module edusuite-module-indigo">
                  <span><BarChart3 size={20} /></span>
                  <strong>Analytics</strong>
                  <small>School Analytics</small>
                </div>
              </div>

              <div className="edusuite-visual-bottom">
                <span />
                <span>Designed for connected school operations</span>
              </div>
            </div>

            <div className="edusuite-floating-note">
              <span><Workflow size={19} /></span>
              <div>
                <strong>Connected workflows</strong>
                <small>Built around school operations</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="edusuite-showcase section" aria-labelledby="edusuite-showcase-title">
        <div className="container">
          <div className="edusuite-section-heading">
            <span className="section-eyebrow">A CLOSER LOOK</span>
            <h2 id="edusuite-showcase-title">
              Inside <span>WWS-EduSuite.</span>
            </h2>
            <p>
              Explore the platform interface across the dashboards and tools
              that support everyday school operations.
            </p>
          </div>

          <div className="edusuite-showcase-grid">
            <div className="edusuite-showcase-feature">
              {showcaseImages.slice(0, 1).map((item, index) => (
                <figure className={item.className} key={item.src}>
                  <button
                    type="button"
                    className="edusuite-showcase-trigger"
                    onClick={() => setActiveShowcaseImage(index)}
                    aria-label={`Enlarge ${item.title} screenshot`}
                  >
                    <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
                    <span className="edusuite-showcase-zoom">View screenshot</span>
                  </button>
                  <figcaption>
                    <strong>{item.title}</strong>
                    <span>{item.description}</span>
                  </figcaption>
                </figure>
              ))}
            </div>

            <div className="edusuite-showcase-supporting">
              {showcaseImages.slice(1).map((item, index) => (
                <figure className={item.className} key={item.src}>
                  <button
                    type="button"
                    className="edusuite-showcase-trigger"
                    onClick={() => setActiveShowcaseImage(index + 1)}
                    aria-label={`Enlarge ${item.title} screenshot`}
                  >
                    <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
                    <span className="edusuite-showcase-zoom">View screenshot</span>
                  </button>
                  <figcaption>
                    <strong>{item.title}</strong>
                    <span>{item.description}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {selectedShowcaseImage && (
        <div
          className="edusuite-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedShowcaseImage.title} screenshot preview`}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setActiveShowcaseImage(null);
            }
          }}
        >
          <div className="edusuite-lightbox-panel">
            <div className="edusuite-lightbox-toolbar">
              <div className="edusuite-lightbox-heading">
                <strong>{selectedShowcaseImage.title}</strong>
                <span>{activeShowcaseImage + 1} of {showcaseImages.length}</span>
              </div>
              <div className="edusuite-lightbox-actions">
                <a
                  className="edusuite-lightbox-control"
                  href={selectedShowcaseImage.src}
                  download={selectedShowcaseImage.src.split("/").pop()}
                  aria-label={`Download ${selectedShowcaseImage.title} screenshot`}
                  title="Download screenshot"
                >
                  <Download size={19} />
                </a>
                <button
                  type="button"
                  className="edusuite-lightbox-control"
                  onClick={() => setActiveShowcaseImage(null)}
                  aria-label="Close screenshot preview"
                  title="Close"
                >
                  <X size={21} />
                </button>
              </div>
            </div>

            <div className="edusuite-lightbox-viewer">
              <button
                type="button"
                className="edusuite-lightbox-nav"
                onClick={() =>
                  setActiveShowcaseImage(
                    (current) => (current - 1 + showcaseImages.length) % showcaseImages.length
                  )
                }
                aria-label="Previous screenshot"
                title="Previous screenshot"
              >
                <ChevronLeft size={25} />
              </button>

              <img
                src={selectedShowcaseImage.src}
                alt={selectedShowcaseImage.alt}
              />

              <button
                type="button"
                className="edusuite-lightbox-nav"
                onClick={() =>
                  setActiveShowcaseImage((current) => (current + 1) % showcaseImages.length)
                }
                aria-label="Next screenshot"
                title="Next screenshot"
              >
                <ChevronRight size={25} />
              </button>
            </div>

            <p className="edusuite-lightbox-description">
              {selectedShowcaseImage.description}
            </p>
          </div>
        </div>
      )}

      <section className="edusuite-intro section">
        <div className="container edusuite-intro-grid">
          <div>
            <span className="section-eyebrow">A MORE CONNECTED APPROACH</span>
            <h2>
              School operations deserve
              <span> more than disconnected processes.</span>
            </h2>
          </div>
          <div className="edusuite-intro-copy">
            <p>
              Managing a school involves many connected responsibilities.
              Student records, academic activities, administration and
              performance information all contribute to how an institution
              operates.
            </p>
            <p>
              WWS-EduSuite brings these essential areas into one platform,
              providing a more organised foundation for managing school
              activities.
            </p>
          </div>
        </div>
      </section>

      <section
        className="edusuite-capabilities section section--light"
        id="platform-capabilities"
      >
        <div className="container">
          <div className="edusuite-section-heading">
            <span className="section-eyebrow">PLATFORM CAPABILITIES</span>
            <h2>
              Essential school functions.
              <span> One connected platform.</span>
            </h2>
            <p>
              Four important areas working together to support the day-to-day
              responsibilities of educational institutions.
            </p>
          </div>

          <div className="edusuite-capability-grid">
            {capabilities.map(({ icon: Icon, number, title, description, points }) => (
              <article className="edusuite-capability-card" key={number}>
                <div className="edusuite-capability-top">
                  <span className="edusuite-capability-icon">
                    <Icon size={23} strokeWidth={1.8} />
                  </span>
                  <span className="edusuite-capability-number">{number}</span>
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
                <ul>
                  {points.map((point) => (
                    <li key={point}>
                      <CheckCircle2 size={16} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="edusuite-connected section">
        <div className="container edusuite-connected-grid">
          <div className="edusuite-connected-visual">
            <div className="edusuite-connected-orbit edusuite-orbit-one" />
            <div className="edusuite-connected-orbit edusuite-orbit-two" />
            <div className="edusuite-connected-center">
              <span><LayoutDashboard size={30} /></span>
              <strong>WWS-EduSuite</strong>
              <small>Connected school operations</small>
            </div>
            <span className="edusuite-orbit-node edusuite-node-one"><Users size={20} /></span>
            <span className="edusuite-orbit-node edusuite-node-two"><BookOpen size={20} /></span>
            <span className="edusuite-orbit-node edusuite-node-three"><ShieldCheck size={20} /></span>
            <span className="edusuite-orbit-node edusuite-node-four"><BarChart3 size={20} /></span>
          </div>

          <div className="edusuite-connected-content">
            <span className="section-eyebrow">HOW IT COMES TOGETHER</span>
            <h2>
              From individual tasks
              <span> to connected operations.</span>
            </h2>
            <p>
              School management is not a collection of unrelated tasks.
              Information from one area can be important to another. WWS-EduSuite
              is designed around these connected responsibilities.
            </p>
            <div className="edusuite-workflow">
              {workflow.map((item, index) => (
                <div className="edusuite-workflow-item" key={item}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{item}</strong>
                  {index !== workflow.length - 1 && <ArrowRight size={16} />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="edusuite-audience section section--light">
        <div className="container">
          <div className="edusuite-section-heading">
            <span className="section-eyebrow">BUILT AROUND SCHOOL TEAMS</span>
            <h2>
              Supporting the people
              <span> who keep schools moving.</span>
            </h2>
            <p>
              Different school roles have different responsibilities. A
              connected platform helps bring their essential work into a more
              organised environment.
            </p>
          </div>

          <div className="edusuite-audience-grid">
            {audiences.map(({ icon: Icon, title, description }) => (
              <article className="edusuite-audience-card" key={title}>
                <span className="edusuite-audience-icon">
                  <Icon size={23} />
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="edusuite-final-cta">
        <div className="container edusuite-final-cta-inner">
          <div>
            <span className="section-eyebrow">EXPLORE WWS-EDUSUITE</span>
            <h2>
              Let's explore a better way
              <span> to manage school operations.</span>
            </h2>
            <p>
              Discover how WWS-EduSuite can support your institution's
              administrative and academic activities.
            </p>
          </div>
          <a href="/products/wws-edusuite/demo" className="edusuite-button edusuite-button-light">
            Request a demo
            <ArrowUpRight size={18} />
          </a>
        </div>
      </section>
    </div>
  );
}
