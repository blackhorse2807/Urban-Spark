import { useEffect, useMemo, useState, useCallback } from "react";
import Layout from "../components/Layout";

const categories = [
  { key: "arena", label: "Arena Shows" },
  { key: "indoor", label: "Indoor Events" },
  { key: "concert", label: "Concerts" }
];

const images = [
  { src: "/Arena%202.jpg", cat: "arena" },
  { src: "/arena.jpg", cat: "arena" },
  { src: "/pronite%201.jpg", cat: "concert" },
  { src: "/pronite%202.jpg", cat: "concert" },
  { src: "/pronite%203.jpg", cat: "concert" },
  { src: "/indoor.jpg", cat: "indoor" },
  { src: "/indoor%202.jpg", cat: "indoor" },
  { src: "/Miscellenous.jpg", cat: "indoor" },
  { src: "/miscellenous%202.jpg", cat: "indoor" }
];

export default function Portfolio() {
  const [active, setActive] = useState("arena");
  const [lightboxIdx, setLightboxIdx] = useState(-1);

  const filtered = useMemo(() => images.filter((i) => i.cat === active), [active]);

  const openAt = useCallback((idx) => setLightboxIdx(idx), []);
  const close = useCallback(() => setLightboxIdx(-1), []);
  const prev = useCallback(() => setLightboxIdx((i) => (i > 0 ? i - 1 : filtered.length - 1)), [filtered.length]);
  const next = useCallback(() => setLightboxIdx((i) => (i + 1) % filtered.length), [filtered.length]);

  useEffect(() => {
    function onKey(e) {
      if (lightboxIdx < 0) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, close, prev, next]);

  return (
    <Layout>
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="kicker">Portfolio</div>
            <h1 className="section-title">Highlights & Galleries</h1>
            <p className="section-sub">Explore stages we've powered across concerts and events.</p>
          </div>

          <div className="tabs">
            {categories.map((c) => (
              <button key={c.key} className={`tab ${active === c.key ? 'active' : ''}`} onClick={() => setActive(c.key)}>
                {c.label}
              </button>
            ))}
          </div>

          <div className="gallery">
            {filtered.map((i, idx) => (
              <div key={idx} className="gallery-item" onClick={() => openAt(idx)}>
                <img className="gallery-img" loading="lazy" src={i.src} alt="Gallery item" />
                <div className="gallery-overlay">
                  <div className="gallery-caption">{categories.find(c => c.key === i.cat)?.label}</div>
                  <div className="icon-btn">View</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {lightboxIdx >= 0 && (
        <div className="modal-backdrop" onClick={close}>
          <div className="modal lightbox" onClick={(e) => e.stopPropagation()}>
            <img src={filtered[lightboxIdx].src} alt="Preview" />
            <button className="lb-btn lb-prev" onClick={prev} aria-label="Previous">‹</button>
            <button className="lb-btn lb-next" onClick={next} aria-label="Next">›</button>
            <button className="lb-btn lb-close" onClick={close} aria-label="Close">✕</button>
          </div>
        </div>
      )}
    </Layout>
  );
}


