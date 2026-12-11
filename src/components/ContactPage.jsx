import {
  ArrowUpRight,
  AtSign,
  CheckCircle2,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";
import "./ContactPage.css";

const WHATSAPP_URL = "https://wa.me/2349022865280";

const serviceOptions = [
  "Software Development",
  "Web Development",
  "Business Automation",
  "Education Technology",
  "Google Business Profile Management",
  "WWS-EduSuite",
  "Other / Not sure yet",
];

export default function ContactPage() {
  const handleSubmit = (event) => {
    event.preventDefault();

    const form = event.currentTarget;

    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    const name = formData.get("name").trim();
    const email = formData.get("email").trim();
    const organisation = formData.get("organisation").trim();
    const service = formData.get("service");
    const message = formData.get("message").trim();

    const enquiry = [
      "Hello WeMoren Web Services! I'd like to make an enquiry.",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Organisation: ${organisation || "Not provided"}`,
      `Service of interest: ${service}`,
      "",
      "Project details:",
      message,
    ].join("\n");

    window.open(
      `${WHATSAPP_URL}?text=${encodeURIComponent(enquiry)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="contact-page">
      <section className="contact-hero">
        <div className="contact-hero-glow contact-hero-glow-one" />
        <div className="contact-hero-glow contact-hero-glow-two" />

        <div className="contact-hero-inner">
          <span className="contact-eyebrow">
            <span />
            LET'S START A CONVERSATION
          </span>

          <h1>
            Let's build
            <span> something meaningful.</span>
          </h1>

          <p>
            Have an idea, a challenge to solve or a project in mind?
            Tell us what you're working towards. We'd love to explore
            how technology can help you get there.
          </p>

          <a className="contact-hero-link" href="#contact-options">
            Find the best way to reach us
            <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="contact-hero-bottom">
          <span>SOFTWARE</span>
          <span>WEB</span>
          <span>AUTOMATION</span>
          <span>EDUCATION TECHNOLOGY</span>
        </div>
      </section>

      <section className="contact-main" id="contact-options">
        <div className="contact-main-inner">
          <div className="contact-intro">
            <span className="contact-section-eyebrow">GET IN TOUCH</span>
            <h2>Every good solution starts with a conversation.</h2>
            <p>
              Whether you know exactly what you need or you're still
              exploring possibilities, we're ready to listen and help
              you take the next step.
            </p>

            <div className="contact-direct-options">
              <a
                className="contact-direct-card contact-whatsapp-card"
                href={`${WHATSAPP_URL}?text=${encodeURIComponent(
                  "Hello WeMoren Web Services! I'd like to make an enquiry."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with WeMoren Web Services on WhatsApp"
              >
                <span className="contact-direct-icon">
                  <MessageCircle size={22} />
                </span>
                <span className="contact-direct-copy">
                  <small>QUICK RESPONSE</small>
                  <strong>Chat on WhatsApp</strong>
                  <span>Start a direct conversation</span>
                </span>
                <ArrowUpRight size={19} className="contact-direct-arrow" />
              </a>

              <a
                className="contact-direct-card"
                href="mailto:wemoren@gmail.com"
              >
                <span className="contact-direct-icon">
                  <Mail size={22} />
                </span>
                <span className="contact-direct-copy">
                  <small>EMAIL US</small>
                  <strong>wemoren@gmail.com</strong>
                  <span>Send us a detailed message</span>
                </span>
                <ArrowUpRight size={19} className="contact-direct-arrow" />
              </a>

              <a
                className="contact-direct-card"
                href="https://twitter.com/WeMoren"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact-direct-icon">
                  <AtSign size={22} />
                </span>
                <span className="contact-direct-copy">
                  <small>FOLLOW / CONNECT</small>
                  <strong>@WeMoren</strong>
                  <span>Find us on X</span>
                </span>
                <ArrowUpRight size={19} className="contact-direct-arrow" />
              </a>
            </div>

            <div className="contact-response-note">
              <CheckCircle2 size={18} />
              <p>
                No pressure, no complicated process. Just tell us what
                you have in mind and we'll take it from there.
              </p>
            </div>
          </div>

          <div className="contact-form-panel">
            <div className="contact-form-heading">
              <span className="contact-section-eyebrow">TELL US ABOUT IT</span>
              <h2>What are you looking to build?</h2>
              <p>
                Share a few details and continue the conversation with
                us on WhatsApp.
              </p>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form-row">
                <label>
                  Your name
                  <input
                    type="text"
                    name="name"
                    placeholder="e.g. Alex Morgan"
                    autoComplete="name"
                    required
                    minLength={2}
                  />
                </label>

                <label>
                  Email address
                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                  />
                </label>
              </div>

              <label>
                Organisation <span className="contact-optional">(optional)</span>
                <input
                  type="text"
                  name="organisation"
                  placeholder="Your company or organisation"
                  autoComplete="organization"
                />
              </label>

              <label>
                What do you need help with?
                <select name="service" defaultValue="" required>
                  <option value="" disabled>
                    Select a service
                  </option>
                  {serviceOptions.map((service) => (
                    <option value={service} key={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Tell us about your project
                <textarea
                  name="message"
                  rows="5"
                  placeholder="What are you trying to achieve? Tell us a little about your idea, goals or challenges..."
                  required
                  minLength={10}
                />
              </label>

              <button className="contact-submit-button" type="submit">
                <MessageCircle size={18} />
                Continue to WhatsApp
                <Send size={17} />
              </button>

              <p className="contact-form-disclaimer">
                WhatsApp will open with your enquiry pre-filled. You can
                review the message and choose whether to send it.
              </p>
            </form>
          </div>
        </div>
      </section>

      <section className="contact-bottom-cta">
        <div className="contact-bottom-cta-inner">
          <div>
            <span className="contact-section-eyebrow">IMAGINE. BUILD. TRANSFORM.</span>
            <h2>Your next idea could be the start of something great.</h2>
          </div>
          <a
            href={`${WHATSAPP_URL}?text=${encodeURIComponent(
              "Hello WeMoren Web Services! I'd like to discuss a project."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={18} />
            Talk to us
            <ArrowUpRight size={17} />
          </a>
        </div>
      </section>
    </div>
  );
}
