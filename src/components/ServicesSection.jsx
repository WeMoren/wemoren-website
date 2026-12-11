import {
  Code2,
  Globe,
  Workflow,
  GraduationCap,
  Store,
  ArrowUpRight,
} from "lucide-react";
import "./ServicesSection.css";

const services = [
  {
    number: "01",
    icon: Code2,
    title: "Software Development",
    description:
      "Purpose-built software and digital applications designed around real business needs, workflows and challenges.",
    href: "/services/software-development",
  },
  {
    number: "02",
    icon: Globe,
    title: "Web Development",
    description:
      "Modern, responsive and high-performing websites and web applications that help brands establish a strong digital presence.",
    href: "/services/web-development",
  },
  {
    number: "03",
    icon: Workflow,
    title: "Business Automation",
    description:
      "We help businesses simplify operations through intelligent digital workflows, system integrations and custom automation solutions that reduce repetitive tasks, improve efficiency and create room for growth.",
    href: "/services/business-automation",
  },
  {
    number: "04",
    icon: GraduationCap,
    title: "Education Technology",
    description:
      "Technology solutions that help educational institutions improve administration, streamline operations and support learning.",
    href: "/services/education-technology",
  },
  {
    number: "05",
    icon: Store,
    title: "Google Business Profile Management",
    description:
      "Get your business set up and presented professionally on Google Search and Maps, with or without a website.",
    href: "/services/google-business-profile-management",
  },
];

export default function ServicesSection() {
  return (
    <section className="services-section section section--light">
      <div className="container">
        <div className="services-heading">
          <div>
            <span className="section-eyebrow">WHAT WE DO</span>
            <h2>
              Technology solutions for
              <span> real-world needs.</span>
            </h2>
          </div>

          <p>
            From custom software to intelligent automation, we build
            digital solutions that help businesses and organisations
            work smarter and move forward.
          </p>
        </div>

        <div className="services-grid">
          {services.map(({ number, icon: Icon, title, description, href }) => (
            <article className="service-card" key={number}>
              <div className="service-card-top">
                <span className="service-number">{number}</span>
                <div className="service-icon">
                  <Icon size={25} strokeWidth={1.8} />
                </div>
              </div>

              <h3>{title}</h3>
              <p>{description}</p>

              <a href={href} className="service-link" aria-label={`Explore ${title}`}>
                Explore service
                <ArrowUpRight size={17} />
              </a>
            </article>
          ))}
        </div>

        <div className="services-footer">
          <p>
            Have a unique challenge or an idea you'd like to explore?
          </p>
          <a href="/contact">
            Let's discuss your project
            <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}
