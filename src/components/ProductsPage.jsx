import {
  ArrowUpRight,
  Code2,
  Globe2,
  Workflow,
  GraduationCap,
  Lightbulb,
  Layers3,
  Settings2,
  CheckCircle2,
} from "lucide-react";
import "./ProductsPage.css";

const solutions = [
  {
    icon: Code2,
    number: "01",
    title: "Custom Software Solutions",
    description:
      "Purpose-built software designed around specific business needs, workflows and operational challenges.",
    tags: ["Custom applications", "Business systems", "Digital tools"],
  },
  {
    icon: Globe2,
    number: "02",
    title: "Web Solutions",
    description:
      "Modern websites and web applications that help organisations establish their digital presence and serve their audiences.",
    tags: ["Business websites", "Web applications", "Digital experiences"],
  },
  {
    icon: Workflow,
    number: "03",
    title: "Business Automation",
    description:
      "Connected workflows and system integrations that reduce repetitive tasks and help businesses operate more efficiently.",
    tags: ["Workflow automation", "System integration", "Process improvement"],
  },
  {
    icon: GraduationCap,
    number: "04",
    title: "Education Technology",
    description:
      "Digital solutions that support educational institutions in managing operations and improving how they work.",
    tags: ["School management", "Academic operations", "Education systems"],
  },
];

const capabilities = [
  {
    icon: Lightbulb,
    title: "Understand the need",
    description:
      "We start by understanding the challenge, the people involved and the outcome a solution needs to deliver.",
  },
  {
    icon: Layers3,
    title: "Design with purpose",
    description:
      "We shape practical solutions around usability, functionality and the realities of the organisation.",
  },
  {
    icon: Settings2,
    title: "Build for real use",
    description:
      "We focus on thoughtful implementation and solutions that can support changing needs over time.",
  },
];

export default function ProductsPage() {
  return (
    <div className="products-page">
      <section className="products-hero">
        <div className="container products-hero-inner">
          <span className="section-eyebrow">PRODUCTS &amp; SOLUTIONS</span>

          <h1>
            Technology solutions
            <span> built around possibilities.</span>
          </h1>

          <p>
            From purpose-built software to connected digital experiences,
            we create technology solutions that help people, businesses
            and organisations solve problems and move forward.
          </p>

          <a href="#our-solutions" className="products-hero-link">
            Explore our solutions
            <ArrowUpRight size={18} />
          </a>

          <div className="products-hero-decoration" aria-hidden="true">
            <span className="products-decoration-orbit products-orbit-one" />
            <span className="products-decoration-orbit products-orbit-two" />
            <span className="products-decoration-core" />
          </div>
        </div>
      </section>

      <section className="products-solutions section" id="our-solutions">
        <div className="container">
          <div className="products-section-heading">
            <span className="section-eyebrow">WHAT WE OFFER</span>
            <h2>
              Solutions for the way
              <span> you work.</span>
            </h2>
            <p>
              Different challenges call for different approaches. We bring
              together software, web and automation capabilities to address
              practical needs across different sectors.
            </p>
          </div>

          <div className="products-solutions-grid">
            {solutions.map(({ icon: Icon, number, title, description, tags }) => (
              <article className="products-solution-card" key={number}>
                <div className="products-solution-top">
                  <span className="products-solution-number">{number}</span>
                  <span className="products-solution-icon">
                    <Icon size={24} strokeWidth={1.8} />
                  </span>
                </div>

                <h3>{title}</h3>
                <p>{description}</p>

                <div className="products-solution-tags">
                  {tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="products-flagship section section--light">
        <div className="container">
          <div className="products-flagship-panel">
            <div className="products-flagship-content">
              <span className="products-flagship-label">
                <span />
                OUR FLAGSHIP PRODUCT
              </span>

              <div className="products-flagship-brand">
                <span className="products-flagship-icon">
                  <GraduationCap size={27} strokeWidth={1.8} />
                </span>
                <span>WWS-EduSuite</span>
              </div>

              <h2>
                School management,
                <span> brought together.</span>
              </h2>

              <p>
                WWS-EduSuite is our integrated school management platform,
                designed to help educational institutions organise student
                records, manage academic activities, simplify administration
                and gain clearer operational insights.
              </p>

              <ul className="products-flagship-features">
                <li>
                  <CheckCircle2 size={17} />
                  Student and staff management
                </li>
                <li>
                  <CheckCircle2 size={17} />
                  Academic management and results
                </li>
                <li>
                  <CheckCircle2 size={17} />
                  School fee managenent and finance
                </li>
                <li>
                  <CheckCircle2 size={17} />
                  School administration and analytics
                </li>
              </ul>

              <div className="products-flagship-actions">
                <a
                  href="/products/wws-edusuite"
                  className="products-flagship-primary"
                >
                  Discover WWS-EduSuite
                  <ArrowUpRight size={18} />
                </a>
                <a
                  href="/products/wws-edusuite/demo"
                  className="products-flagship-secondary"
                >
                  Request a demo
                </a>
              </div>
            </div>

            <div className="products-flagship-visual">
              <div className="products-visual-top">
                <div>
                  <span>WeMoren Web Services</span>
                  <h3>WWS-EduSuite</h3>
                </div>
                <GraduationCap size={28} />
              </div>

              <div className="products-visual-main">
                <span className="products-visual-overline">
                  SCHOOL OPERATIONS
                </span>
                <div className="products-visual-heading">
                  One connected platform.
                </div>

                <div className="products-visual-modules">
                  <div>
                    <UsersIcon />
                    <span>Students</span>
                  </div>
                  <div>
                    <BookIcon />
                    <span>Academics</span>
                  </div>
                  <div>
                    <Workflow size={21} />
                    <span>Administration</span>
                  </div>
                  <div>
                    <Layers3 size={21} />
                    <span>Analytics</span>
                  </div>
                </div>
              </div>

              <div className="products-visual-bottom">
                <span>DESIGNED FOR EDUCATION</span>
                <span>BY WEMOREN</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="products-capabilities section">
        <div className="container">
          <div className="products-section-heading">
            <span className="section-eyebrow">HOW WE APPROACH SOLUTIONS</span>
            <h2>
              Start with the problem.
              <span> Build with purpose.</span>
            </h2>
            <p>
              We believe useful technology comes from understanding what
              people need and building with those needs in mind.
            </p>
          </div>

          <div className="products-capabilities-grid">
            {capabilities.map(({ icon: Icon, title, description }, index) => (
              <article className="products-capability" key={title}>
                <span className="products-capability-number">
                  0{index + 1}
                </span>
                <span className="products-capability-icon">
                  <Icon size={23} strokeWidth={1.8} />
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="products-bottom-cta">
        <div className="container products-bottom-cta-inner">
          <div>
            <span className="section-eyebrow">LET'S BUILD SOMETHING USEFUL</span>
            <h2>
              Have a challenge
              <span> worth solving?</span>
            </h2>
            <p>
              Tell us what you're working on. Let's explore how technology
              can help move it forward.
            </p>
          </div>

          <a href="/contact" className="products-bottom-cta-link">
            Talk to our team
            <ArrowUpRight size={18} />
          </a>
        </div>
      </section>
    </div>
  );
}

function UsersIcon() {
  return <Code2 size={21} />;
}

function BookIcon() {
  return <Layers3 size={21} />;
}
