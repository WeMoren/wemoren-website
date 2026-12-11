import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  GraduationCap,
  Globe,
  Layers,
  Lightbulb,
  PencilRuler,
  Rocket,
  Store,
  Workflow,
} from "lucide-react";
import "./ServicesPage.css";

const services = [
  {
    number: "01",
    icon: Code2,
    iconClass: "services-detail-icon-blue",
    title: "Software Development",
    intro: "Software designed around the way your organisation works.",
    description:
      "We build custom software solutions that help businesses manage information, streamline operations and solve challenges with technology.",
    offerings: [
      "Custom business software",
      "Web applications and portals",
      "Dashboards and management systems",
      "API and system integrations",
    ],
    outcome:
      "Purpose-built tools that support your workflows and business goals.",
    href: "/services/software-development",
    linkLabel: "Explore software development",
  },
  {
    number: "02",
    icon: Globe,
    iconClass: "services-detail-icon-purple",
    title: "Web Development",
    intro: "Thoughtful digital experiences that make your business stand out.",
    description:
      "We create modern websites and web applications that communicate your value, serve your audience and work smoothly across devices.",
    offerings: [
      "Business and corporate websites",
      "Web applications",
      "Landing pages and campaign websites",
      "Responsive and SEO-aware development",
    ],
    outcome:
      "A professional online presence built for usability, clarity and growth.",
    href: "/services/web-development",
    linkLabel: "Explore web development",
  },
  {
    number: "03",
    icon: Workflow,
    iconClass: "services-detail-icon-cyan",
    title: "Business Automation",
    intro: "Less repetitive work. More room for meaningful progress.",
    description:
      "We help organisations digitise routine processes, connect their tools and reduce manual work through practical automation.",
    offerings: [
      "Workflow and process automation",
      "Business process digitisation",
      "System and data integrations",
      "Operational reporting solutions",
    ],
    outcome:
      "More consistent processes and better visibility across your operations.",
    href: "/services/business-automation",
    linkLabel: "Explore business automation",
  },
  {
    number: "04",
    icon: GraduationCap,
    iconClass: "services-detail-icon-emerald",
    title: "Education Technology",
    intro: "Technology that helps educational institutions work smarter.",
    description:
      "We develop digital solutions for education, supporting school administration, academic operations and the management of essential school information.",
    offerings: [
      "School management solutions",
      "Student and academic administration",
      "School fees and finance management",
      "School reporting and analytics",
    ],
    outcome:
      "More organised school operations and better access to useful information.",
    href: "/services/education-technology",
    linkLabel: "Explore education technology",
  },
  {
    number: "05",
    icon: Store,
    iconClass: "services-detail-icon-blue",
    title: "Google Business Profile Management",
    intro: "Help customers find and understand your business on Google.",
    description:
      "We help businesses set up, claim and improve their Google Business Profile so customers can find accurate information about their business on Google Search and Maps.",
    offerings: [
      "Profile setup and claiming assistance",
      "Business information and category optimisation",
      "Photos, products, services and opening hours",
      "Verification and customer review guidance",
      "Website linking where available",
    ],
    outcome:
      "A more complete and useful business presence on Google Search and Maps.",
    href: "/services/google-business-profile-management",
    linkLabel: "Explore Google Business Profile management",
  },
];

const processSteps = [
  {
    number: "01",
    icon: Lightbulb,
    title: "Understand",
    description:
      "We learn about your goals, your users and the challenge you want technology to solve.",
  },
  {
    number: "02",
    icon: PencilRuler,
    title: "Plan & design",
    description:
      "We shape a practical solution, define its direction and plan an experience around real needs.",
  },
  {
    number: "03",
    icon: Code2,
    title: "Build & refine",
    description:
      "We develop the solution, review how it works and refine the details that matter.",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Launch & support",
    description:
      "We help bring the solution into use and provide support as the next needs emerge.",
  },
];

const principles = [
  {
    number: "01",
    title: "Practical by design",
    description:
      "We focus on solving real problems with technology that has a clear purpose.",
  },
  {
    number: "02",
    title: "Built around people",
    description:
      "We consider the people who will use each solution, not just the technology behind it.",
  },
  {
    number: "03",
    title: "Ready to evolve",
    description:
      "We build with changing needs in mind, so solutions can grow alongside the organisations they serve.",
  },
];

const HeroServiceCard = ({ icon: Icon, number, title, className }) => (
  <div className={`services-visual-card ${className}`}>
    <span className="services-visual-card-number">{number}</span>
    <span className="services-visual-card-icon">
      <Icon size={19} strokeWidth={1.8} />
    </span>
    <span className="services-visual-card-title">{title}</span>
  </div>
);

const ServicesPage = () => {
  return (
    <div className="services-page">
      <section className="services-hero">
        <div className="services-hero-glow" />

        <div className="services-hero-inner">
          <div className="services-hero-content">
            <span className="services-eyebrow">OUR SERVICES</span>

            <h1>
              Digital solutions that move your business{" "}
              <span>forward.</span>
            </h1>

            <p>
              WeMoren builds purposeful technology to help organisations solve
              practical challenges, improve operations and create better
              digital experiences.
            </p>

            <div className="services-hero-actions">
              <a className="services-primary-button" href="/contact">
                Discuss a project
                <ArrowUpRight size={18} />
              </a>

              <a className="services-text-button" href="#our-services">
                Explore our services
                <ArrowRight size={17} />
              </a>
            </div>
          </div>

          <div className="services-hero-visual" aria-hidden="true">
            <div className="services-visual-ring services-visual-ring-one" />
            <div className="services-visual-ring services-visual-ring-two" />

            <div className="services-visual-core">
              <Layers size={38} strokeWidth={1.5} />
              <span>Technology</span>
              <strong>with purpose</strong>
            </div>

            <HeroServiceCard
              icon={Code2}
              number="01"
              title="Software"
              className="services-visual-card-one"
            />
            <HeroServiceCard
              icon={Globe}
              number="02"
              title="Web"
              className="services-visual-card-two"
            />
            <HeroServiceCard
              icon={Workflow}
              number="03"
              title="Automation"
              className="services-visual-card-three"
            />
            <HeroServiceCard
              icon={GraduationCap}
              number="04"
              title="Education"
              className="services-visual-card-four"
            />
          </div>
        </div>

        <div className="services-hero-bottom">
          <span>SOFTWARE DEVELOPMENT</span>
          <span>WEB DEVELOPMENT</span>
          <span>BUSINESS AUTOMATION</span>
          <span>EDUCATION TECHNOLOGY</span>
          <span>GOOGLE BUSINESS PROFILE</span>
        </div>
      </section>

      <section className="services-offerings" id="our-services">
        <div className="services-section-heading">
          <span className="services-eyebrow">WHAT WE DO</span>
          <h2>The right technology for your next step.</h2>
          <p>
            From custom software to digital business processes, we bring
            together the right capabilities to help turn your ideas into
            practical solutions.
          </p>
        </div>

        <div className="services-detail-list">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article className="services-detail-card" key={service.number}>
                <div className="services-detail-main">
                  <div className="services-detail-topline">
                    <span>{service.number}</span>
                    <div className={service.iconClass}>
                      <Icon size={25} strokeWidth={1.8} />
                    </div>
                  </div>

                  <h3>{service.title}</h3>
                  <h4 className="services-detail-intro">{service.intro}</h4>
                  <p className="services-detail-description">
                    {service.description}
                  </p>

                  <div className="services-detail-outcome">
                    <CheckCircle2 size={18} />
                    <p>{service.outcome}</p>
                  </div>
                </div>

                <div className="services-detail-offerings">
                  <span>WHAT THIS INCLUDES</span>
                  <ul>
                    {service.offerings.map((offering) => (
                      <li key={offering}>
                        <CheckCircle2 size={16} />
                        {offering}
                      </li>
                    ))}
                  </ul>

                  <a className="services-detail-link" href={service.href}>
                    {service.linkLabel}
                    <ArrowUpRight size={17} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="services-process">
        <div className="services-section-heading">
          <span className="services-eyebrow">HOW WE WORK</span>
          <h2>From a clear idea to a working solution.</h2>
          <p>
            Good technology starts with understanding the problem. Our process
            keeps the work purposeful, collaborative and focused on the result.
          </p>
        </div>

        <div className="services-process-grid">
          {processSteps.map((step) => {
            const Icon = step.icon;

            return (
              <article className="services-process-card" key={step.number}>
                <div className="services-process-card-top">
                  <span>{step.number}</span>
                  <Icon size={25} strokeWidth={1.7} />
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="services-principles">
        <div className="services-principles-heading">
          <span className="services-eyebrow">OUR APPROACH</span>
          <h2>Technology should make a meaningful difference.</h2>
          <p>
            We believe the best solutions are useful, understandable and
            designed with the people who depend on them in mind.
          </p>
        </div>

        <div className="services-principles-grid">
          {principles.map((principle) => (
            <article className="services-principle-card" key={principle.number}>
              <span>{principle.number}</span>
              <h3>{principle.title}</h3>
              <p>{principle.description}</p>
            </article>
          ))}
        </div>

        <div className="services-principles-note">
          <span>Imagine. Build. Transform.</span>
          <p>
            We turn ideas into technology and technology into meaningful
            change.
          </p>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
