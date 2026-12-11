import {
  ArrowUpRight,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";
import "./Footer.css";

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Our Services", href: "/services" },
  { label: "Products & Solutions", href: "/products" },
  { label: "Contact Us", href: "/contact" },
];

const serviceLinks = [
  { label: "Software Development", href: "/services/software-development" },
  { label: "Web Development", href: "/services/web-development" },
  { label: "Business Automation", href: "/services/business-automation" },
  { label: "Education Technology", href: "/services/education-technology" },
  { label: "Google Business Profile Management", href: "/services/google-business-profile-management" },
];

const whatsappUrl =
  "https://wa.me/2349022865280?text=Hello%20WeMoren%20Web%20Services!%20I'd%20like%20to%20make%20an%20enquiry.";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="/" className="footer-logo" aria-label="WeMoren Web Services home">
              <img
                className="footer-logo-image"
                src="/brand/logo-light.png"
                alt="WeMoren Web Services"
                width="680"
                height="160"
              />
            </a>

            <p>
              We turn ideas into technology and technology into
              possibilities. Building digital solutions that help
              businesses and organisations move forward.
            </p>

            <a href="/contact" className="footer-contact-link">
              Let's work together
              <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="footer-column">
            <h3>Company</h3>
            <ul>
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-column">
            <h3>Our Services</h3>
            <ul>
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-column footer-contact">
            <h3>Our Product</h3>
            <a href="/products/wws-edusuite" className="footer-product-link">
              WWS-EduSuite
              <ArrowUpRight size={15} />
            </a>

            <h3 className="footer-contact-heading">Get in Touch</h3>

            <a
              href={whatsappUrl}
              className="footer-contact-item footer-whatsapp-link"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with WeMoren Web Services on WhatsApp"
            >
              <MessageCircle size={17} />
              <span>Chat with us on WhatsApp</span>
              <ArrowUpRight size={14} />
            </a>

            <a href="mailto:wemoren@gmail.com" className="footer-contact-item">
              <Mail size={17} />
              <span>wemoren@gmail.com</span>
            </a>

            <a href="/contact" className="footer-contact-item">
              <Globe size={17} />
              <span>Contact our team</span>
            </a>

            <span className="footer-contact-item footer-location">
              <MapPin size={17} />
              <span>Serving clients through digital solutions</span>
            </span>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {currentYear} WeMoren Web Services. All rights reserved.
          </p>

          <p className="footer-slogan">
            Imagine. <span>Build.</span> Transform.
          </p>
        </div>
      </div>
    </footer>
  );
}
