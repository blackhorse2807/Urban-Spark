import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import { useState } from "react";

export default function Layout({ children }) {
  const router = useRouter();
  const isActive = (href) => router.pathname === href;
  const [open, setOpen] = useState(false);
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
          <nav className="nav" style={{ display: 'flex', alignItems: 'center' }}>
            <span className="nav-group">
              <Link href="/services" className={isActive('/services') ? 'active' : ''}>Services</Link>
              <Link href="/portfolio" className={isActive('/portfolio') ? 'active' : ''}>Portfolio</Link>
              <Link href="/about" className={isActive('/about') ? 'active' : ''}>About</Link>
              <Link href="/contact" className={isActive('/contact') ? 'active' : ''}>Contact</Link>
            </span>
            <a href="https://wa.me/918116650626" target="_blank" rel="noopener noreferrer" className="btn" style={{ height: 36 }}>Get Quote</a>
            <button className="menu-btn" aria-label="Toggle menu" onClick={() => setOpen((v) => !v)}>
              ☰
            </button>
          </nav>
        </div>
        <div className="navbar-accent" />
        {open && (
          <div className="mobile-nav">
            <div className="container" style={{ paddingTop: 10, paddingBottom: 12 }}>
              <div className="mobile-links">
                <Link href="/services" className={isActive('/services') ? 'active' : ''} onClick={() => setOpen(false)}>Services</Link>
                <Link href="/portfolio" className={isActive('/portfolio') ? 'active' : ''} onClick={() => setOpen(false)}>Portfolio</Link>
                <Link href="/about" className={isActive('/about') ? 'active' : ''} onClick={() => setOpen(false)}>About</Link>
                <Link href="/contact" className={isActive('/contact') ? 'active' : ''} onClick={() => setOpen(false)}>Contact</Link>
                <a className="btn" href="https://wa.me/918116650626" target="_blank" rel="noopener noreferrer" style={{ height: 40, justifyContent: 'center' }}>WhatsApp</a>
              </div>
            </div>
          </div>
        )}
      </div>

      <main>{children}</main>

      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <div className="brand" style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
              <span className="logo-plate" style={{ padding: '8px 14px' }}>
                <Image src="/logo%20urbanspark.jpg" alt="Urban Spark" width={180} height={44} />
              </span>
              <span className="brand-name">Urban Spark</span>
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
        <div className="container" style={{ marginTop: 16, borderTop: '1px solid var(--border)', paddingTop: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>© {new Date().getFullYear()} Urban Spark</div>
          <a className="btn outline" href="/contact" style={{ height: 36 }}>Contact</a>
        </div>
      </footer>

      <a className="floating-wa btn" href="https://wa.me/918116650626" target="_blank" rel="noopener noreferrer">WhatsApp</a>
    </>
  );
}


