import { ArrowUpRight, MessageCircle } from "lucide-react";
import "./ContactCTA.css";

export default function ContactCTA() {
  return (
    <section className="contact-cta">
      <div className="container">
        <div className="contact-cta-panel">
          <div className="contact-cta-decoration contact-cta-decoration-one"></div>
          <div className="contact-cta-decoration contact-cta-decoration-two"></div>

          <div className="contact-cta-content">
            <span className="section-eyebrow">LET'S CREATE SOMETHING MEANINGFUL</span>

            <h2>
              Have an idea?
              <span>Let's make it happen.</span>
            </h2>

            <p>
              Whether you're looking to build a digital product, improve
              your business operations or explore what's possible with
              technology, we'd love to hear from you.
            </p>

            <div className="contact-cta-actions">
              <a href="/contact" className="contact-cta-primary">
                <MessageCircle size={18} />
                Start a conversation
                <ArrowUpRight size={17} />
              </a>

              <a href="/services" className="contact-cta-secondary">
                Explore our services
                <ArrowUpRight size={17} />
              </a>
            </div>
          </div>

          <div className="contact-cta-mark" aria-hidden="true">
            <span>W</span>
            <small>IMAGINE. BUILD. TRANSFORM.</small>
          </div>
        </div>
      </div>
    </section>
  );
}
