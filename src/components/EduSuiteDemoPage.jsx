import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  GraduationCap,
  MessageCircle,
  Send,
  ShieldCheck,
  Users,
  Wallet,
} from "lucide-react";
import "./EduSuiteDemoPage.css";

const WHATSAPP_URL = "https://wa.me/2349022865280";

const demoFeatures = [
  {
    icon: Users,
    number: "01",
    title: "Student Management",
    description:
      "See how student records and essential enrolment information can be organised in one place.",
  },
  {
    icon: BookOpen,
    number: "02",
    title: "Academic Management",
    description:
      "Explore class and subject organisation, assessments, results and academic records.",
  },
  {
    icon: ShieldCheck,
    number: "03",
    title: "School Administration",
    description:
      "Understand how connected administrative workflows can support your school's daily operations.",
  },
  {
    icon: Wallet,
    number: "04",
    title: "Fees & Finance",
    description:
      "Explore school fee structures, student payment records, outstanding balances and financial reporting.",
  },
  {
    icon: BarChart3,
    number: "05",
    title: "School Analytics",
    description:
      "See how academic and operational information can provide clearer visibility for decision-making.",
  },
];

const demoSteps = [
  {
    number: "01",
    title: "Tell us about your school",
    description:
      "Complete the short request form with your school details and areas of interest.",
  },
  {
    number: "02",
    title: "We connect with you",
    description:
      "Your request opens a WhatsApp conversation so we can discuss a suitable demonstration time.",
  },
  {
    number: "03",
    title: "Experience a guided demo",
    description:
      "Our team walks you through relevant WWS-EduSuite capabilities and answers your questions.",
  },
];

export default function EduSuiteDemoPage() {
  const handleSubmit = (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const formData = new FormData(form);

    const fields = [
      ["Name", formData.get("name")],
      ["School", formData.get("school")],
      ["Email", formData.get("email")],
      ["Phone / WhatsApp", formData.get("phone")],
      ["Position", formData.get("position")],
      ["Estimated student population", formData.get("students")],
      ["Preferred demo date", formData.get("date") || "Flexible"],
      ["Preferred demo time", formData.get("time") || "Flexible"],
      ["Areas of interest", formData.getAll("interests").join(", ") || "General platform overview"],
      ["Additional information", formData.get("message").trim() || "Not provided"],
    ];

    const enquiry = [
      "Hello WeMoren Web Services! I'd like to request a guided WWS-EduSuite demonstration.",
      "",
      ...fields.map(([label, value]) => `${label}: ${value}`),
      "",
      "Please let me know the next steps. Thank you.",
    ].join("\n");

    window.open(
      `${WHATSAPP_URL}?text=${encodeURIComponent(enquiry)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="edusuite-demo-page">
      <section className="ed-demo-hero">
        <div className="ed-demo-hero-glow ed-demo-glow-one" />
        <div className="ed-demo-hero-glow ed-demo-glow-two" />

        <div className="container ed-demo-hero-inner">
          <div className="ed-demo-hero-copy">
            <span className="ed-demo-eyebrow">
              <span />
              WWS-EDUSUITE · GUIDED DEMONSTRATION
            </span>

            <div className="ed-demo-brand">
              <span><GraduationCap size={24} /></span>
              WWS-EduSuite
            </div>

            <h1>
              See a more connected way to
              <span> manage your school.</span>
            </h1>

            <p>
              Discover how WWS-EduSuite brings student information,
              academic activities, school administration, fees and
              operational insights together in one platform.
            </p>

            <div className="ed-demo-hero-actions">
              <a href="#request-demo" className="ed-demo-primary-link">
                Request your demo
                <ArrowUpRight size={18} />
              </a>
              <a href="#what-youll-see" className="ed-demo-secondary-link">
                What you'll see
                <ArrowRight size={17} />
              </a>
            </div>

            <div className="ed-demo-trust-note">
              <CheckCircle2 size={17} />
              <span>A guided walkthrough arranged by our team</span>
            </div>
          </div>

          <div className="ed-demo-hero-art" aria-label="Abstract illustration of connected school management capabilities">
            <div className="ed-demo-art-orbit ed-demo-art-orbit-one" />
            <div className="ed-demo-art-orbit ed-demo-art-orbit-two" />
            <div className="ed-demo-art-core">
              <GraduationCap size={42} strokeWidth={1.5} />
              <strong>WWS</strong>
              <span>EDUSUITE</span>
            </div>
            <div className="ed-demo-art-node ed-demo-node-students">
              <Users size={20} />
              <span>Students</span>
            </div>
            <div className="ed-demo-art-node ed-demo-node-academics">
              <BookOpen size={20} />
              <span>Academics</span>
            </div>
            <div className="ed-demo-art-node ed-demo-node-finance">
              <Wallet size={20} />
              <span>Finance</span>
            </div>
            <div className="ed-demo-art-node ed-demo-node-insights">
              <BarChart3 size={20} />
              <span>Insights</span>
            </div>
            <div className="ed-demo-art-caption">
              <span />
              CONNECTED SCHOOL OPERATIONS
            </div>
          </div>
        </div>

        <div className="ed-demo-hero-bottom">
          <span>STUDENT RECORDS</span>
          <span>ACADEMICS</span>
          <span>ADMINISTRATION</span>
          <span>FEES & FINANCE</span>
          <span>ANALYTICS</span>
        </div>
      </section>

      <section className="ed-demo-features section" id="what-youll-see">
        <div className="container">
          <div className="ed-demo-section-heading">
            <span className="ed-demo-section-eyebrow">INSIDE THE DEMONSTRATION</span>
            <h2>
              Explore the areas that
              <span> keep your school moving.</span>
            </h2>
            <p>
              Get a guided look at the platform capabilities and see how
              different school responsibilities fit into one connected system.
            </p>
          </div>

          <div className="ed-demo-feature-grid">
            {demoFeatures.map(({ icon: Icon, number, title, description }) => (
              <article className="ed-demo-feature-card" key={number}>
                <div className="ed-demo-feature-top">
                  <span className="ed-demo-feature-icon">
                    <Icon size={23} strokeWidth={1.8} />
                  </span>
                  <span className="ed-demo-feature-number">{number}</span>
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ed-demo-process section">
        <div className="container ed-demo-process-inner">
          <div className="ed-demo-process-heading">
            <span className="ed-demo-section-eyebrow">A SIMPLE NEXT STEP</span>
            <h2>
              From your request
              <span> to a guided walkthrough.</span>
            </h2>
            <p>
              We'll work with you to understand your school's needs and
              arrange a demonstration around the areas that matter most.
            </p>
          </div>

          <div className="ed-demo-steps">
            {demoSteps.map((step) => (
              <article className="ed-demo-step" key={step.number}>
                <span className="ed-demo-step-number">{step.number}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ed-demo-form-section section" id="request-demo">
        <div className="container ed-demo-form-layout">
          <div className="ed-demo-form-intro">
            <span className="ed-demo-section-eyebrow">REQUEST A DEMONSTRATION</span>
            <h2>
              Let's understand
              <span> your school's needs.</span>
            </h2>
            <p>
              Share a few details so our team can make the demonstration
              relevant to your school. We'll continue with you on WhatsApp
              to discuss a suitable time.
            </p>

            <div className="ed-demo-form-points">
              <div>
                <CheckCircle2 size={18} />
                <span>Tell us about your institution</span>
              </div>
              <div>
                <CheckCircle2 size={18} />
                <span>Choose the areas you'd like to explore</span>
              </div>
              <div>
                <CheckCircle2 size={18} />
                <span>Suggest a convenient demonstration time</span>
              </div>
            </div>

            <div className="ed-demo-form-contact">
              <MessageCircle size={20} />
              <div>
                <strong>Prefer to speak with us directly?</strong>
                <a
                  href={`${WHATSAPP_URL}?text=${encodeURIComponent("Hello WeMoren Web Services! I'd like to learn more about a WWS-EduSuite demonstration.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Start a WhatsApp conversation
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </div>

          <div className="ed-demo-form-panel">
            <div className="ed-demo-form-heading">
              <span>YOUR SCHOOL, YOUR NEEDS</span>
              <h3>Request your guided demo</h3>
              <p>Fields marked with * are required.</p>
            </div>

            <form className="ed-demo-form" onSubmit={handleSubmit}>
              <div className="ed-demo-form-row">
                <label>
                  Your full name *
                  <input name="name" type="text" placeholder="Your name" autoComplete="name" minLength={2} required />
                </label>
                <label>
                  Your position *
                  <select name="position" defaultValue="" required>
                    <option value="" disabled>Select your role</option>
                    <option>School Proprietor / Owner</option>
                    <option>Principal / Head Teacher</option>
                    <option>School Administrator</option>
                    <option>Bursar / Accountant</option>
                    <option>Teacher</option>
                    <option>Other</option>
                  </select>
                </label>
              </div>

              <label>
                School name *
                <input name="school" type="text" placeholder="Name of your school" autoComplete="organization" required />
              </label>

              <div className="ed-demo-form-row">
                <label>
                  Email address *
                  <input name="email" type="email" placeholder="you@school.com" autoComplete="email" required />
                </label>
                <label>
                  Phone / WhatsApp number *
                  <input name="phone" type="tel" placeholder="+234..." autoComplete="tel" required />
                </label>
              </div>

              <label>
                Approximate number of students *
                <select name="students" defaultValue="" required>
                  <option value="" disabled>Select student population</option>
                  <option>Below 100</option>
                  <option>100–300</option>
                  <option>301–500</option>
                  <option>501–1,000</option>
                  <option>1,001–2,000</option>
                  <option>Above 2,000</option>
                  <option>Still being established</option>
                </select>
              </label>

              <fieldset className="ed-demo-interests">
                <legend>What would you like to explore?</legend>
                <p>Select all that apply.</p>
                <div className="ed-demo-interest-grid">
                  {demoFeatures.map((feature) => (
                    <label key={feature.number}>
                      <input type="checkbox" name="interests" value={feature.title} />
                      <span>{feature.title}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="ed-demo-form-row">
                <label>
                  <span className="ed-demo-label-with-icon">
                    <CalendarDays size={15} />
                    Preferred date
                  </span>
                  <input name="date" type="date" min={new Date().toISOString().slice(0, 10)} />
                </label>
                <label>
                  Preferred time
                  <select name="time" defaultValue="">
                    <option value="">Flexible</option>
                    <option>Morning (9 AM – 12 PM)</option>
                    <option>Afternoon (12 PM – 3 PM)</option>
                    <option>Late afternoon (3 PM – 5 PM)</option>
                  </select>
                </label>
              </div>

              <label>
                Anything else we should know? <span className="ed-demo-optional">(optional)</span>
                <textarea
                  name="message"
                  rows="4"
                  placeholder="Tell us about your school's current processes or what you'd particularly like to see..."
                />
              </label>

              <button type="submit" className="ed-demo-submit">
                <MessageCircle size={18} />
                Continue to WhatsApp
                <Send size={17} />
              </button>

              <p className="ed-demo-form-disclaimer">
                WhatsApp will open with your request pre-filled. You can
                review the details and choose whether to send the message.
                Your preferred time is a request, not a confirmed booking.
              </p>
            </form>
          </div>
        </div>
      </section>

      <section className="ed-demo-bottom-cta">
        <div className="container ed-demo-bottom-inner">
          <div>
            <span className="ed-demo-section-eyebrow">WWS-EDUSUITE BY WEMOREN</span>
            <h2>Bring your school's essential operations together.</h2>
          </div>
          <a href="/products/wws-edusuite">
            Explore WWS-EduSuite
            <ArrowUpRight size={17} />
          </a>
        </div>
      </section>
    </div>
  );
}
