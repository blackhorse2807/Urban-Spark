import Layout from "../components/Layout";

const services = [
  {
    title: "College & School Events",
    emoji: "🎓",
    desc: "Fests, convocations, orientations with robust PA, stage lighting and backline.",
    image: "/indoor%202.jpg"
  },
  {
    title: "Corporate & Private Events",
    emoji: "🏢",
    desc: "Keynotes, launches, weddings—polished AV, seamless staging, reliable power.",
    image: "/Miscellenous.jpg"
  },
  {
    title: "Live Concerts & Artist Shows",
    emoji: "🎤",
    desc: "Tour-grade rigs, RF management and lighting design for impactful performances.",
    image: "/pronite%204.jpg"
  }
];

export default function Services() {
  return (
    <Layout>
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="kicker">Sound & Light</div>
            <h1 className="section-title">Perfectly Tuned to Your Event</h1>
            <p className="section-sub">From smart planning to crisp execution, we manage the entire AV experience.</p>
          </div>
          <div className="grid cols-3">
            {services.map((s) => (
              <div className="card" key={s.title}>
                <div className="chip">{s.emoji} {s.title}</div>
                <img src={s.image} alt={s.title} style={{ width: '100%', borderRadius: 12, marginTop: 12, border: '1px solid var(--border)' }} />
                <p style={{ marginTop: 12 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}


