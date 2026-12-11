import {
  ArrowUpRight,
  GraduationCap,
  Users,
  BookOpen,
  BarChart3,
  ShieldCheck,
} from "lucide-react";
import "./FeaturedProduct.css";

const features = [
  {
    icon: Users,
    title: "Student Management",
    description: "Keep student records and essential information organised.",
  },
  {
    icon: BookOpen,
    title: "Academic Management",
    description: "Manage classes, subjects, assessments and results.",
  },
  {
    icon: BarChart3,
    title: "School Analytics",
    description: "Turn school data into clearer operational insights.",
  },
  {
    icon: ShieldCheck,
    title: "School Administration",
    description: "Bring important administrative workflows together.",
  },
];

export default function FeaturedProduct() {
  return (
    <section className="featured-product section">
      <div className="container">
        <div className="featured-product-panel">
          <div className="featured-product-content">
            <span className="section-eyebrow">OUR FLAGSHIP PRODUCT</span>

            <div className="featured-product-brand">
              <span className="featured-product-icon">
                <GraduationCap size={25} strokeWidth={1.8} />
              </span>
              <span>WWS-EduSuite</span>
            </div>

            <h2>
              Smarter school management.
              <span> Better possibilities.</span>
            </h2>

            <p className="featured-product-description">
              WWS-EduSuite is an integrated school management platform
              designed to help educational institutions simplify
              administration, manage academic activities and make
              better-informed decisions.
            </p>

            <div className="featured-product-actions">
              <a href="/products/wws-edusuite" className="featured-product-primary">
                Discover WWS-EduSuite
                <ArrowUpRight size={18} />
              </a>

              <a href="/products/wws-edusuite/demo" className="featured-product-secondary">
                Request a demo
              </a>
            </div>
          </div>

          <div className="featured-product-visual" aria-label="WWS-EduSuite product feature overview">
            <div className="product-visual-header">
              <div>
                <span className="product-visual-label">BUILT FOR EDUCATION</span>
                <h3>One platform. Connected operations.</h3>
              </div>
              <GraduationCap size={27} />
            </div>

            <div className="product-feature-grid">
              {features.map(({ icon: Icon, title, description }) => (
                <article className="product-feature" key={title}>
                  <span className="product-feature-icon">
                    <Icon size={21} strokeWidth={1.8} />
                  </span>
                  <div>
                    <h4>{title}</h4>
                    <p>{description}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="product-visual-footer">
              <span>Designed by WeMoren Web Services</span>
              <span className="product-status">
                <span />
                Built for schools
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
