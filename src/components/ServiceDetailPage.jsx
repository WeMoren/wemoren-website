import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Globe,
  Workflow,
  GraduationCap,
  Layers,
  Lightbulb,
  ShieldCheck,
  Store,
  Users,
  Target,
} from "lucide-react";
import "./ServiceDetailPage.css";

const serviceIcons = {
  software: Code2,
  web: Globe,
  automation: Workflow,
  education: GraduationCap,
  businessProfile: Store,
};

const ServiceDetailPage = ({ service }) => {
  const Icon = serviceIcons[service.icon] || Layers;

  return (
    <div className="service-detail-page">
      <section className="service-detail-hero">
        <div className="service-detail-hero-glow" />

        <div className="service-detail-hero-inner">
          <div className="service-detail-hero-content">
            <a className="service-detail-back" href="/services">
              <ArrowRight size={15} />
              All services
            </a>

            <span className="service-detail-eyebrow">
              {service.eyebrow}
            </span>

            <h1>
              {service.title} <span>{service.highlight}</span>
            </h1>

            <p>{service.intro}</p>

            <a className="service-detail-primary-button" href="/contact">
              Discuss your project
              <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="service-detail-hero-visual" aria-hidden="true">
            <div className="service-detail-visual-ring service-detail-visual-ring-one" />
            <div className="service-detail-visual-ring service-detail-visual-ring-two" />

            <div className="service-detail-visual-core">
              <Icon size={55} strokeWidth={1.35} />
              <span>{service.visualLabel}</span>
            </div>

            <div className="service-detail-visual-tag service-detail-visual-tag-one">
              <CheckCircle2 size={16} />
              Purposeful
            </div>

            <div className="service-detail-visual-tag service-detail-visual-tag-two">
              <ShieldCheck size={16} />
              Built to work
            </div>
          </div>
        </div>
      </section>

      <section className="service-detail-overview">
        <div className="service-detail-overview-copy">
          <span className="service-detail-eyebrow-light">THE OPPORTUNITY</span>
          <h2>{service.overviewTitle}</h2>
          <p>{service.overview}</p>
        </div>

        <div className="service-detail-overview-points">
          {service.benefits.map((benefit, index) => (
            <div className="service-detail-benefit" key={benefit}>
              <span>0{index + 1}</span>
              <div>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="service-detail-capabilities">
        <div className="service-detail-section-heading">
          <span className="service-detail-eyebrow-light">WHAT WE CAN DO</span>
          <h2>{service.capabilitiesTitle}</h2>
          <p>{service.capabilitiesIntro}</p>
        </div>

        <div className="service-detail-capability-grid">
          {service.capabilities.map((capability, index) => (
            <article className="service-detail-capability-card" key={capability.title}>
              <span className="service-detail-capability-number">
                0{index + 1}
              </span>
              <div className="service-detail-capability-icon">
                <Layers size={21} strokeWidth={1.7} />
              </div>
              <h3>{capability.title}</h3>
              <p>{capability.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="service-detail-approach">
        <div className="service-detail-section-heading">
          <span className="service-detail-eyebrow-light">OUR APPROACH</span>
          <h2>A thoughtful process. A solution with purpose.</h2>
          <p>
            We keep the work focused on your goals, your users and the outcome
            the solution needs to deliver.
          </p>
        </div>

        <div className="service-detail-steps">
          {service.steps.map((step, index) => (
            <article className="service-detail-step" key={step.title}>
              <span className="service-detail-step-number">0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="service-detail-audience">
        <div className="service-detail-audience-copy">
          <span className="service-detail-eyebrow-light">WHO IT HELPS</span>
          <h2>{service.audienceTitle}</h2>
          <p>{service.audienceIntro}</p>
        </div>

        <div className="service-detail-audience-list">
          {service.audiences.map((audience) => (
            <div key={audience}>
              <Users size={17} />
              <span>{audience}</span>
            </div>
          ))}
        </div>
      </section>

      {service.featuredProduct && (
        <section className="service-detail-featured">
          <div className="service-detail-featured-icon">
            <GraduationCap size={30} />
          </div>
          <div>
            <span className="service-detail-eyebrow-light">
              OUR FLAGSHIP PRODUCT
            </span>
            <h2>{service.featuredProduct.title}</h2>
            <p>{service.featuredProduct.description}</p>
            <a href="/products/wws-edusuite">
              Discover WWS-EduSuite
              <ArrowUpRight size={16} />
            </a>
          </div>
        </section>
      )}

      <section className="service-detail-cta">
        <div className="service-detail-cta-icon">
          <Target size={25} />
        </div>
        <span className="service-detail-eyebrow">LET'S MAKE IT HAPPEN</span>
        <h2>{service.ctaTitle}</h2>
        <p>{service.ctaDescription}</p>
        <a href="/contact">
          Start a conversation
          <ArrowUpRight size={18} />
        </a>
      </section>
    </div>
  );
};

export default ServiceDetailPage;
