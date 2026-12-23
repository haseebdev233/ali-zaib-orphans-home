import { useEffect, useState } from "react";

function TopBar() {
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setVisible(false);
      } else {
        setVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const socialIcons = [
    { icon: "bi bi-facebook", url: "https://www.facebook.com/profile.php?id=61586826886946" },
    { icon: "bi bi-instagram", url: "https://www.instagram.com/alizaiborphanhomeaashian/" },
    { icon: "bi bi-twitter-x", url: "https://x.com/Alizaiboorphan" },
    { icon: "bi bi-youtube", url: "https://www.youtube.com/@AliZaibOrphanHome" },
    { icon: "bi bi-linkedin", url: "https://www.linkedin.com/in/ali-zaib-orphan-home-undefined-1602a03aa/" },
    { icon: "bi bi-tiktok", url: "https://www.tiktok.com/@alizaiborphanhome" }
  ];

  return (
    <div
      className="bg-dark text-white"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1060,
        height: "50px",
        transform: visible ? "translateY(0)" : "translateY(-100%)",
        transition: "transform 0.3s ease",
      }}
    >
      <div className="container h-100 px-2 px-sm-3 d-flex justify-content-between align-items-center gap-2">
        <div className="small d-none d-lg-block text-nowrap">
          <a
            href="https://wa.me/923219920015"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white text-decoration-none"
            style={{ transition: 'color 0.3s' }}
            onMouseEnter={(e) => e.currentTarget.style.color = '#28a745'}
            onMouseLeave={(e) => e.currentTarget.style.color = 'white'}
          >
            <i className="bi bi-telephone me-2 text-success"></i>
            +92 321 9920015
          </a>
          <span className="mx-3">|</span>
          <a
            href="mailto:pmalizaib@gmail.com"
            className="text-white text-decoration-none"
            style={{ transition: 'color 0.3s' }}
            onMouseEnter={(e) => e.currentTarget.style.color = '#28a745'}
            onMouseLeave={(e) => e.currentTarget.style.color = 'white'}
          >
            <i className="bi bi-envelope me-2 text-success"></i>
            pmalizaib@gmail.com
          </a>
        </div>

        <div className="text-nowrap" style={{ textAlign: 'center', fontSize: 'clamp(0.7rem, 2.8vw, 0.875rem)' }}>
          <span className="text-white-50 me-1" style={{ textAlign: 'center' }}>A project by</span>
          <a
            href="https://www.alizaibfoundation.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="fw-semibold text-decoration-none"
            style={{ color: '#20c997', transition: 'opacity 0.2s' }}
            onMouseEnter={(e) => e.currentTarget.style.opacity = '0.8'}
            onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
          >
            alizaibfoundation.org
            <i className="bi bi-box-arrow-up-right ms-1" style={{ fontSize: '0.68rem' }} aria-hidden="true"></i>
          </a>
        </div>

        <div className="d-flex align-items-center gap-2 gap-md-3 flex-shrink-0" style={{ fontSize: 'clamp(0.8rem, 3vw, 1rem)' }}>
          {socialIcons.map((social, index) => (
            <a
              key={index}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white text-decoration-none"
              style={{ transition: 'color 0.3s' }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#28a745'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'white'}
            >
              <i className={social.icon}></i>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TopBar;
