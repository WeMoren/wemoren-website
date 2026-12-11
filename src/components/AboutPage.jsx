import {
  ArrowUpRight,
  Lightbulb,
  Target,
  Eye,
  Compass,
  Code2,
  Layers3,
  Rocket,
} from "lucide-react";
import "./AboutPage.css";

const approach = [
  {
    icon: Lightbulb,
    number: "01",
    title: "Imagine",
    description:
      "We begin by understanding ideas, identifying challenges and exploring what technology can make possible.",
  },
  {
    icon: Code2,
    number: "02",
    title: "Build",
    description:
      "We turn clear ideas into practical digital products and solutions, with purpose, quality and usability in mind.",
  },
  {
    icon: Rocket,
    number: "03",
    title: "Transform",
    description:
      "We help people and organisations put technology to work, improve how they operate and create new possibilities.",
  },
];

export default function AboutPage() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="container about-hero-inner">
          <span className="section-eyebrow">ABOUT WeMoren</span>

          <h1>
            We turn ideas into
            <span> meaningful digital solutions.</span>
          </h1>

          <p>
            WeMoren Web Services is a technology solutions company focused on
            creating practical digital experiences, software and systems that
            help people, businesses and organisations move forward.
          </p>

          <a href="/services" className="about-hero-link">
            Explore what we do
            <ArrowUpRight size={18} />
          </a>

          <div className="about-hero-mark" aria-hidden="true">
            W
          </div>
        </div>
      </section>

      <section className="about-story section">
        <div className="container about-story-grid">
          <div className="about-section-heading">
            <span className="section-eyebrow">WHO WE ARE</span>
            <h2>
              Technology with
              <span> purpose.</span>
            </h2>
          </div>

          <div className="about-story-content">
            <p className="about-story-lead">
              We believe technology matters most when it makes a meaningful
              difference.
            </p>

            <p>
              At WeMoren Web Services, our focus goes beyond writing code or
              delivering digital products. We look at the needs behind every
              idea and the opportunities technology can create.
            </p>

            <p>
              From web experiences and custom software to business automation
              and education technology, we work towards solutions that are
              useful, accessible and built around real needs.
            </p>

            <p>
              We are building a company driven by curiosity, thoughtful
              problem-solving and the belief that the right technology can
              open doors to better possibilities.
            </p>
          </div>
        </div>
      </section>

      <section className="about-purpose section section--light">
        <div className="container">
          <div className="about-purpose-heading">
            <span className="section-eyebrow">OUR DIRECTION</span>
            <h2>What guides our work.</h2>
            <p>
              A clear sense of purpose shapes the solutions we pursue and the
              value we aim to create.
            </p>
          </div>

          <div className="about-purpose-grid">
            <article className="about-purpose-card">
              <div className="about-purpose-icon">
                <Target size={25} strokeWidth={1.8} />
              </div>
              <span className="about-card-label">OUR MISSION</span>
              <h3>Make technology useful.</h3>
              <p>
                To create practical and thoughtful digital solutions that
                address real challenges, improve experiences and help people
                and organisations achieve more.
              </p>
            </article>

            <article className="about-purpose-card about-purpose-card--vision">
              <div className="about-purpose-icon">
                <Eye size={25} strokeWidth={1.8} />
              </div>
              <span className="about-card-label">OUR VISION</span>
              <h3>Create a world of possibilities.</h3>
              <p>
                To become a trusted technology partner known for transforming
                ideas into meaningful digital impact and helping shape a more
                connected, capable future.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="about-philosophy section">
        <div className="container">
          <div className="about-philosophy-heading">
            <span className="section-eyebrow">OUR PHILOSOPHY</span>
            <h2>
              Imagine. Build.
              <span> Transform.</span>
            </h2>
            <p>
              Three simple ideas express how we think about technology and
              the role it can play in creating meaningful change.
            </p>
          </div>

          <div className="about-approach-grid">
            {approach.map(({ icon: Icon, number, title, description }) => (
              <article className="about-approach-card" key={number}>
                <div className="about-approach-top">
                  <span>{number}</span>
                  <Icon size={25} strokeWidth={1.8} />
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-values section section--dark">
        <div className="container about-values-inner">
          <div>
            <span className="section-eyebrow">OUR APPROACH</span>
            <h2>
              Thoughtful solutions.
              <span> Lasting value.</span>
            </h2>
          </div>

          <div className="about-values-content">
            <p>
              Good technology starts with listening, understanding and asking
              the right questions. We value clear thinking, purposeful design
              and quality execution.
            </p>
            <p>
              Every project is an opportunity to solve a problem, improve an
              experience or make a new idea possible. Our goal is to create
              solutions that are not only functional today but can support
              growth tomorrow.
            </p>
            <a href="/contact" className="about-values-link">
              Let's start a conversation
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
