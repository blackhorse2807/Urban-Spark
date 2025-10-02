import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import { useState, useEffect } from "react";

export default function Layout({ children }) {
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isActive = (href) => router.pathname === href;
  
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.classList.add('menu-open');
    } else {
      document.body.classList.remove('menu-open');
    }
    return () => document.body.classList.remove('menu-open');
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (mobileMenuOpen && !e.target.closest('.nav') && !e.target.closest('.mobile-menu-toggle')) {
        closeMenu();
      }
    };
    
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [mobileMenuOpen]);

  const closeMenu = () => setMobileMenuOpen(false);
  const toggleMenu = () => setMobileMenuOpen(prev => !prev);
  
  return (
    <>
      <div className="navbar">
        <div className="container navbar-inner">
          <Link href="/" className="brand" style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
            <span className="logo-plate">
              <Image src="/logo%20urbanspark.jpg" alt="Urban Spark" width={160} height={40} />
            </span>
            <span className="brand-name">Urban Spark</span>
          </Link>
          
          {/* Mobile menu toggle */}
          <button 
            className="mobile-menu-toggle"
            onClick={toggleMenu}
            aria-label="Toggle menu"
            type="button"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <nav className={`nav ${mobileMenuOpen ? 'mobile-open' : ''}`} style={{ display: 'flex', alignItems: 'center' }}>
            <span className="nav-group">
              <Link href="/services" className={isActive('/services') ? 'active' : ''} onClick={closeMenu}>Services</Link>
              <Link href="/portfolio" className={isActive('/portfolio') ? 'active' : ''} onClick={closeMenu}>Portfolio</Link>
              <Link href="/about" className={isActive('/about') ? 'active' : ''} onClick={closeMenu}>About</Link>
              <Link href="/contact" className={isActive('/contact') ? 'active' : ''} onClick={closeMenu}>Contact</Link>
            </span>
            <a href="https://wa.me/918116650626" target="_blank" rel="noopener noreferrer" className="btn nav-cta" style={{ height: 36 }}>Get Quote</a>
          </nav>
          <div className="nav-overlay" onClick={closeMenu}></div>
        </div>
        <div className="navbar-accent" />
      </div>

      <main>{children}</main>

      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <div className="brand" style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
              <Image src="/logo%20urbanspark.jpg" alt="Urban Spark" width={24} height={24} style={{ borderRadius: 6, objectFit: 'cover' }} />
              <span>Urban Spark</span>
            </div>
            <p className="section-sub" style={{ marginTop: 8 }}>Premium sound & light for events across India. Celebrating 27 years.</p>
          </div>
          <div>
            <h4>Company</h4>
            <div style={{ display: 'grid', gap: 6 }}>
              <Link href="/about">About</Link>
              <Link href="/portfolio">Portfolio</Link>
              <Link href="/services">Services</Link>
            </div>
          </div>
          <div>
            <h4>Contact</h4>
            <div style={{ display: 'grid', gap: 6 }}>
              <a href="tel:+918116650626">+91 81166 50626</a>
              <a href="tel:+919474715196">+91 94747 15196</a>
              <a href="mailto:contact.urbanspark@gmail.com">contact.urbanspark@gmail.com</a>
              <span>Puri Gates, IIT Kharagpur</span>
            </div>
          </div>
        </div>
        <div className="container footer-bottom">
          <div>© {new Date().getFullYear()} Urban Spark</div>
          <a className="btn outline" href="/contact" style={{ height: 36 }}>Contact</a>
        </div>
      </footer>

      <a className="floating-wa btn" href="https://wa.me/918116650626" target="_blank" rel="noopener noreferrer">WhatsApp</a>

      <style jsx global>{`
        /* Ensure navbar has proper stacking */
        .navbar {
          position: relative;
          z-index: 1000;
        }

        /* Floating WhatsApp button base styles */
        .floating-wa {
          position: fixed !important;
          z-index: 998;
        }

        /* Mobile menu toggle button */
        .mobile-menu-toggle {
          display: none;
          flex-direction: column;
          gap: 4px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 8px;
          z-index: 1002;
          position: relative;
        }

        .mobile-menu-toggle span {
          width: 24px;
          height: 2px;
          background: var(--text, #333);
          transition: all 0.3s ease;
        }

        /* Responsive styles */
        @media (max-width: 768px) {
          .mobile-menu-toggle {
            display: flex;
          }

          .navbar-inner {
            position: relative;
          }

          .brand-name {
            font-size: 18px;
          }

          .logo-plate img {
            width: 120px !important;
            height: 30px !important;
          }

          .nav {
            position: fixed;
            top: 0;
            right: 0;
            width: 280px;
            height: 100vh;
            background: var(--bg, #fff);
            flex-direction: column !important;
            padding: 80px 24px 24px;
            box-shadow: -2px 0 10px rgba(0, 0, 0, 0.1);
            transition: transform 0.3s ease, visibility 0.3s;
            z-index: 1001;
            align-items: flex-start !important;
            overflow-y: auto;
            transform: translateX(100%);
            visibility: hidden;
          }

          .nav.mobile-open {
            transform: translateX(0);
            visibility: visible;
          }

          .nav-group {
            display: flex;
            flex-direction: column;
            gap: 16px;
            width: 100%;
            margin-bottom: 24px;
          }

          .nav-group a {
            font-size: 18px;
            padding: 8px 0;
            border-bottom: 1px solid var(--border, #eee);
          }

          .nav-cta {
            width: 100%;
            text-align: center;
          }

          /* Footer responsive */
          .footer-grid {
            grid-template-columns: 1fr !important;
            gap: 32px;
          }

          .footer-bottom {
            flex-direction: column !important;
            gap: 16px;
            text-align: center;
          }

          .footer-bottom .btn {
            width: 100%;
          }

          /* Floating WhatsApp button */
          .floating-wa {
            position: fixed;
            bottom: 20px;
            right: 20px;
            padding: 12px 20px;
            font-size: 14px;
            z-index: 998;
          }
        }

        @media (max-width: 480px) {
          .container {
            padding-left: 16px !important;
            padding-right: 16px !important;
          }

          .brand {
            gap: 8px !important;
          }

          .brand-name {
            font-size: 16px;
          }

          .logo-plate img {
            width: 100px !important;
            height: 25px !important;
          }

          .floating-wa {
            font-size: 12px;
            padding: 10px 16px;
            bottom: 16px;
            right: 16px;
            position: fixed;
            z-index: 998;
            white-space: nowrap;
          }
        }

        /* Overlay for mobile menu */
        .nav-overlay {
          display: none;
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 999;
          opacity: 0;
          transition: opacity 0.3s ease;
          pointer-events: none;
        }

        @media (max-width: 768px) {
          .nav.mobile-open ~ .nav-overlay {
            display: block;
            opacity: 1;
            pointer-events: all;
          }
        }

        /* Prevent body scroll when menu is open */
        body.menu-open {
          overflow: hidden;
        }
      `}</style>
    </>
  );
}