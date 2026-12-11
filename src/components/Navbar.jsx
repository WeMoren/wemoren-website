import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import "./Navbar.css";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products & Solutions", href: "/products" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Main navigation">
        <a className="navbar-brand" href="/" onClick={closeMenu}>
          <img
            className="navbar-brand-image"
            src="/brand/logo-dark.png"
            alt="WeMoren Web Services"
            width="680"
            height="160"
          />
        </a>

        <button
          className="navbar-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((current) => !current)}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

        <div
          id="primary-navigation"
          className={`navbar-menu ${menuOpen ? "is-open" : ""}`}
        >
          <div className="navbar-links">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
              >
                {link.label}
              </a>
            ))}
          </div>

          <a
            className="navbar-cta"
            href="/products/wws-edusuite/demo"
            onClick={closeMenu}
          >
            Get a Demo
            <ArrowUpRight size={17} />
          </a>
        </div>
      </nav>
    </header>
  );
}
