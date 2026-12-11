import {
  Target,
  Lightbulb,
  ShieldCheck,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";
import "./WhyChooseSection.css";

const reasons = [
  {
    number: "01",
    icon: Target,
    title: "Purpose-driven solutions",
    description:
      "We take time to understand the people, challenges and goals behind every project before shaping the right technology solution.",
  },
  {
    number: "02",
    icon: Lightbulb,
    title: "Practical innovation",
    description:
      "We believe good technology should do more than look impressive. It should solve real problems and make everyday work better.",
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "Quality in every detail",
    description:
      "We value thoughtful design, usability, performance and maintainability in the digital solutions we create.",
  },
  {
    number: "04",
    icon: TrendingUp,
    title: "Built with growth in mind",
    description:
      "We consider the bigger picture, creating solutions that can adapt as needs evolve and new opportunities emerge.",
  },
];

export default function WhyChooseSection() {
  return (
    <section className="why-choose-section section section--light">
      <div className="container">
        <div className="why-choose-heading">
          <div>
            <span className="section-eyebrow">WHY WeMoren</span>
            <h2>
              More than technology.
              <span> A thoughtful approach.</span>
            </h2>
          </div>

          <p>
            Every organisation has its own challenges and ambitions.
            We bring together clear thinking, purposeful design and
            technology to create solutions that make a meaningful difference.
          </p>
        </div>

        <div className="why-choose-grid">
          {reasons.map(({ number, icon: Icon, title, description }) => (
            <article className="why-choose-card" key={number}>
              <div className="why-choose-card-top">
                <span className="why-choose-number">{number}</span>
                <span className="why-choose-icon">
                  <Icon size={24} strokeWidth={1.8} />
                </span>
              </div>

              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>

        <div className="why-choose-footer">
          <p>
            Have an idea or a challenge you'd like to solve?
          </p>
          <a href="/contact">
            Let's build something meaningful
            <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}
