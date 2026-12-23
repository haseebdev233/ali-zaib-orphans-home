import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from '../assets/images/Ali-zaib-Logo.webp';

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();
  const isHomePage = pathname.replace(/\/$/, '') === '';
  const isTransparent = isHomePage && !scrolled && !isOpen;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { path: "/", text: "Home" },
    { path: "/about", text: "About Us" },
    { path: "/programs", text: "Services" },
    { path: "/gallery", text: "Gallery" },
    { path: "/contact", text: "Contact" },
    { path: "/support-us", text: "Support Us" }
  ];

  return (
    <nav
      className={`navbar navbar-expand-lg fixed-top ${isTransparent ? "navbar-dark az-navbar-transparent" : "navbar-light"}`}
      style={{
        top: scrolled ? "40px" : "90px",
        zIndex: 1050,
        backgroundColor: isTransparent ? "transparent" : "rgba(240, 255, 240, 0.96)",
        backdropFilter: isTransparent ? "none" : "blur(10px)",
        borderBottom: isTransparent ? "none" : "1px solid #d3ead6",
        boxShadow: isTransparent
          ? "none"
          : scrolled
            ? "0 4px 15px rgba(24, 59, 50, 0.1)"
            : "0 1px 5px rgba(24, 59, 50, 0.05)",
        transition: "top 0.3s ease, background-color 0.3s ease, box-shadow 0.3s ease"
      }}
    >
      <div className="container">

        <Link
          className="navbar-brand fw-bold d-flex align-items-center"
          to="/"
          onClick={() => setIsOpen(false)}
          style={{
            color: isTransparent ? "#ffffff" : "#212529",
            textShadow: isTransparent ? "0 1px 8px rgba(0,0,0,0.45)" : "none",
            transition: "color 0.3s ease"
          }}
        >
          <span
            className="d-inline-flex align-items-center justify-content-center"
            style={{
              marginRight: '10px',
              padding: isTransparent ? '4px 10px' : '0',
              borderRadius: '10px',
              backgroundColor: isTransparent ? 'rgba(240, 255, 240, 0.95)' : 'transparent',
              boxShadow: isTransparent ? '0 4px 14px rgba(0, 0, 0, 0.22)' : 'none',
              transition: 'background-color 0.3s ease, padding 0.3s ease, box-shadow 0.3s ease',
            }}
          >
            <img
              src={logo}
              alt="Ali Zaib Orphan Home Logo"
              style={{
                height: isTransparent ? '36px' : '42px',
                width: 'auto',
                objectFit: 'contain',
                display: 'block',
                transition: 'height 0.3s ease',
              }}
              decoding="async"
              loading="eager"
            />
          </span>
          <span className="d-none d-lg-inline">ALI ZAIB ORPHAN HOME (Aashiana)</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          aria-label="Toggle navigation"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}>
          <div className="d-flex flex-column align-items-center">
            <ul className="navbar-nav">
              {navItems.map((item, index) => (
                <li key={index} className="nav-item">
                  <Link
                    className="nav-link fw-bold"
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    style={{
                      color: isTransparent ? "#ffffff" : "#212529",
                      textShadow: isTransparent ? "0 1px 6px rgba(0,0,0,0.45)" : "none"
                    }}
                  >
                    {item.text}
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              to="/donate"
              className="btn btn-success rounded-pill px-4 d-lg-none mt-3"
              onClick={() => setIsOpen(false)}
            >
              Donate Now
            </Link>
          </div>
        </div>

        <Link
          to="/donate"
          className="btn btn-success rounded-pill px-4 d-none d-lg-inline-block"
          onClick={() => setIsOpen(false)}
        >
          Donate Now
        </Link>

      </div>
    </nav>
  );
}

const style = `
  .navbar .nav-link:hover {
    color: #198754 !important;
    text-decoration: underline !important;
    transition: all 0.3s ease;
  }
  .az-navbar-transparent .nav-link:hover {
    color: #20c997 !important;
  }
`;

const NavbarStyle = () => (
  <style dangerouslySetInnerHTML={{ __html: style }} />
);

export default function NavbarWithStyle() {
  return (
    <>
      <NavbarStyle />
      <Navbar />
    </>
  );
}
