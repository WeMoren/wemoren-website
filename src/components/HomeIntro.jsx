import { ArrowUpRight, Lightbulb, Code2, Rocket } from "lucide-react";
import "./HomeIntro.css";

const principles = [
  {
    icon: Lightbulb,
    title: "Ideas",
    description: "Every meaningful solution starts with understanding an idea and the problem it can solve.",
  },
  {
    icon: Code2,
    title: "Technology",
    description: "We turn ideas into practical digital products, software and technology solutions.",
  },
  {
    icon: Rocket,
    title: "Possibilities",
    description: "We help businesses and organisations unlock new opportunities through technology.",
  },
];

export default function HomeIntro() {
  return (
    <section className="home-intro section">
      <div className="container home-intro-container">
        <div className="home-intro-heading">
          <span className="section-eyebrow">GET TO KNOW WeMoren</span>

          <h2>
            Technology should create
            <span> possibilities.</span>
          </h2>

          <p className="home-intro-description">
            At WeMoren Web Services, we believe technology is more than
            writing code or building digital products. It is about turning
            ideas into practical solutions that help people, businesses and
            organisations achieve more.
          </p>

          <a href="/about" className="home-intro-link">
            Discover WeMoren
            <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="home-intro-principles">
          {principles.map(({ icon: Icon, title, description }, index) => (
            <article className="intro-principle" key={title}>
              <div className="intro-principle-number">
                0{index + 1}
              </div>

              <div className="intro-principle-icon">
                <Icon size={23} strokeWidth={1.8} />
              </div>

              <div className="intro-principle-content">
                <h3>{title}</h3>
                <p>{description}</p>
              </div>

              <span className="intro-principle-line"></span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
