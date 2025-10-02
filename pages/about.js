import Layout from "../components/Layout";

export default function About() {
  return (
    <Layout>
      <section className="hero" style={{ position: 'relative', paddingBottom: 64 }}>
        <div className="hero-banner" style={{ backgroundImage: "url('/arena.jpg')" }} />
        <div className="container">
          <div className="chip">About Urban Spark</div>
          <h1>For 27 Years, We've Been the Spark Behind the Show</h1>
          <p style={{ maxWidth: 820 }}>
            From campus fests to arena tours, Urban Spark has delivered premium sound and lighting that
            audiences feel and remember. We lead with engineering discipline, safety-first execution
            and a deep respect for artists and audiences.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container">
          <div className="grid" style={{ gridTemplateColumns: '1.2fr .8fr', gap: 20 }}>
            <div className="card">
              <div className="kicker">Our Story</div>
              <h2 style={{ marginTop: 6 }}>Legacy, Trust and Relentless Craft</h2>
              <p>
                We started as passionate engineers and show-runners. Over decades, we've grown into a
                full-service production partner trusted by leading campuses, corporates and touring acts. Our
                edge comes from rigorous planning, reliable gear and teams who care.
              </p>
              <p>
                Whether it's a 200-seater hall or a 20,000-seat arena, our process scales: site recce, power
                and RF planning, stage logistics, sound design and lighting programming—delivered on time.
              </p>
              <div className="grid cols-3" style={{ marginTop: 12 }}>
                <div className="card" style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 28, fontWeight: 800 }}>27+</div>
                  <div className="muted">Years</div>
                </div>
                <div className="card" style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 28, fontWeight: 800 }}>1000+</div>
                  <div className="muted">Shows</div>
                </div>
                <div className="card" style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 28, fontWeight: 800 }}>150+</div>
                  <div className="muted">Campuses</div>
                </div>
              </div>
            </div>
            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
              <img src="/pronite%202.jpg" alt="Team at work" style={{ width: '100%', height: 420, objectFit: 'cover' }} />
            </div>
          </div>

          <div className="grid cols-3" style={{ marginTop: 20 }}>
            <div className="card">
              <div className="kicker">Excellence</div>
              <h3>Engineering-First</h3>
              <p>Line arrays tuned to the last row, RF mapped and monitored, safe rigging and reliable power.</p>
            </div>
            <div className="card">
              <div className="kicker">People</div>
              <h3>Artist & Audience Centric</h3>
              <p>Backline support and clear comms for artists; impactful, comfortable experiences for the audience.</p>
            </div>
            <div className="card">
              <div className="kicker">Process</div>
              <h3>On-Time Delivery</h3>
              <p>Transparent planning, contingency-ready logistics and disciplined show-calling from load-in to load-out.</p>
            </div>
          </div>

          <div className="card" style={{ marginTop: 20, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
            <div>
              <h3>Celebrating 27 Years</h3>
              <p className="section-sub">Grateful for the trust of campuses, brands and artists across India.</p>
            </div>
            <a href="/portfolio" className="btn">View Portfolio</a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="kicker">Leadership</div>
            <h2 className="section-title">Meet the Driving Force</h2>
            <p className="section-sub">Our success is built on experience and a relentless passion for perfection. Meet the leaders who guide our team and ensure every event is a masterpiece.</p>
          </div>

          <div className="grid cols-3" style={{ alignItems: 'stretch' }}>
            <div className="card" style={{ gridColumn: 'span 3' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '140px 1fr', gap: 16, alignItems: 'center' }}>
                <img src="/about/sikandar.png" alt="Arvind Sonkar" style={{ width: 140, height: 140, objectFit: 'cover', borderRadius: 12, border: '1px solid var(--border)' }} />
                <div>
                  <div className="kicker">Director</div>
                  <h3 style={{ margin: '6px 0' }}>Arvind Sonkar</h3>
                  <p>As the visionary behind Urban Spark, Arvind has been a pivotal force in the event technology landscape of Kharagpur for 27 years. His philosophy is simple: build lasting relationships with clients through unwavering trust and flawless execution. He oversees every project to ensure the Urban Spark standard of excellence is always met.</p>
                </div>
              </div>
            </div>

            <div className="card" style={{ gridColumn: 'span 3' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '140px 1fr', gap: 16, alignItems: 'center' }}>
                <img src="/about/sachin.png" alt="Sachin Kumar Repswal" style={{ width: 140, height: 140, objectFit: 'cover', borderRadius: 12, border: '1px solid var(--border)' }} />
                <div>
                  <div className="kicker">Execution Lead</div>
                  <h3 style={{ margin: '6px 0' }}>Sachin Kumar Repswal</h3>
                  <p>As Co-Founder & Execution Lead, Sachin is the commander on the ground who turns ambitious plans into spectacular realities. His expertise is forged from a history of holding the most significant leadership positions at IIT Kharagpur, where he directed the massive Spring Fest cultural festival and was elected as the highest student representative for all social and cultural activities. Having managed everything from a multi-institutional Inter-IIT Cultural Meet to the intricate logistics for thousands of festival attendees, Sachin brings a level of professionalism that guarantees absolute peace of mind. He ensures every detail is handled with precision, allowing clients to focus on the success of their event.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}


