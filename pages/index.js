import Layout from "../components/Layout";
import ChatbotWidget from "../components/ChatbotWidget";
import Testimonials from "../components/Testimonials";

export default function Home() {
  return (
    <Layout>
      <section className="hero" style={{ position: 'relative' }}>
        <div className="hero-banner" style={{ backgroundImage: "url('/pronite%201.jpg')" }} />
        <div className="hero-grid" />
        <div className="hero-glow" />
        <div className="hero-glow purple" />
        <div className="spotlight" />
        <div className="container">
          <div className="chip">Focus on the Stage</div>
          <h1>27 Years of Experiences</h1>
          <p>Trusted, premium sound & light solutions for unforgettable events. From campuses to concerts, we deliver clarity, power and precision.</p>
          <div className="btn-row" style={{ display: 'flex', gap: 12 }}>
            <a className="btn" href="/services">View Services</a>
            <a className="btn secondary" href="/contact">Contact Us</a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="kicker">Our Services</div>
            <h2 className="section-title">Built for Every Stage</h2>
            <p className="section-sub">From alumni meets to arena shows—engineered to perform.</p>
          </div>
          <div className="grid cols-3">
            <div className="card">
              <h3>🎓 College & School Events</h3>
              <p>Fests, convocations, orientations with robust PA, stage lighting and backline.</p>
              <a className="btn outline" href="/services">Learn more</a>
            </div>
            <div className="card">
              <h3>🏢 Corporate & Private Events</h3>
              <p>Keynotes, launches, weddings—polished AV, seamless staging, reliable power.</p>
              <a className="btn outline" href="/services">Learn more</a>
            </div>
            <div className="card">
              <h3>🎤 Live Concerts & Artist Shows</h3>
              <p>Tour-grade rigs, RF management and lighting design for impactful performances.</p>
              <a className="btn outline" href="/services">Learn more</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-header">
            <div className="kicker">Portfolio</div>
            <h2 className="section-title">Recent Work</h2>
            <p className="section-sub">A glimpse into our stagecraft.</p>
          </div>
          <div className="grid cols-4">
            {[
              "/pronite%202.jpg",
              "/pronite%203.jpg",
              "/Arena%202.jpg",
              "/indoor.jpg"
            ].map((src, i) => (
              <img key={i} src={src} alt="Portfolio" style={{ width: '100%', borderRadius: 12, border: '1px solid var(--border)' }} />
            ))}
          </div>
          <div style={{ marginTop: 16 }}>
            <a className="btn" href="/portfolio">View more</a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="kicker">Why Urban Spark</div>
            <h2 className="section-title">Built to Perform, Engineered to Deliver</h2>
          </div>
          <div className="grid cols-3">
            <div className="card">
              <div className="feature-icon">🎚️</div>
              <h3>Consistent Sound</h3>
              <p>Design-first approach for even coverage, punch and clarity across the venue.</p>
            </div>
            <div className="card">
              <div className="feature-icon">🎛️</div>
              <h3>Lighting that Moves</h3>
              <p>Looks designed to enhance performances—tight cues, tasteful effects, zero glare.</p>
            </div>
            <div className="card">
              <div className="feature-icon">🧰</div>
              <h3>Reliable Ops</h3>
              <p>Contingency-ready teams, tidy cabling, disciplined power and RF management.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="kicker">Testimonials</div>
            <h2 className="section-title">Trusted by Leading Campuses & Brands</h2>
            <p className="section-sub">What our partners say about working with us.</p>
          </div>
          <Testimonials />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
          <div>
            <h3>Plan your next event with confidence</h3>
            <p className="section-sub">Quick contact on WhatsApp or drop us a line</p>
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <a className="btn" href="https://wa.me/918116650626" target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a className="btn secondary" href="mailto:contact.urbanspark@gmail.com">Email</a>
            <a className="btn outline" href="tel:+918116650626">Call</a>
          </div>
        </div>
      </section>

      <ChatbotWidget />
    </Layout>
  );
}


