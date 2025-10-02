import { useEffect, useState, useCallback } from "react";

const testimonials = [
  { quote: "Urban Spark delivered a flawless sound and light experience at Spring Fest.", cite: "Student Coordinator, IIT Kharagpur", avatar: "/pronite%203.jpg" },
  { quote: "Professional, timely, and technically sound. Our product launch was seamless.", cite: "Corporate Events Manager", avatar: "/indoor.jpg" },
  { quote: "Stage presence elevated. Artists loved the monitor clarity and show lighting.", cite: "Artist Manager", avatar: "/Arena%202.jpg" },
  { quote: "Clear communication, tidy setup and great energy. Highly recommended!", cite: "Fest Core Team", avatar: "/pronite%202.jpg" }
];

export default function Testimonials() {
  const [idx, setIdx] = useState(0);

  const next = useCallback(() => setIdx((i) => (i + 1) % testimonials.length), []);
  const prev = useCallback(() => setIdx((i) => (i - 1 + testimonials.length) % testimonials.length), []);

  useEffect(() => {
    const t = setInterval(next, 5000);
    return () => clearInterval(t);
  }, [next]);

  return (
    <div className="tsl">
      <div className="tsl-track" style={{ transform: `translateX(-${idx * 100}%)` }}>
        {testimonials.map((t, i) => (
          <div className="tsl-item" key={i}>
            <div className="testimonial">
              <div className="testimonial-header">
                <span className="avatar"><img src={t.avatar} alt="Avatar" /></span>
                <div>
                  <div className="stars">★★★★★</div>
                  <div className="cite">{t.cite}</div>
                </div>
              </div>
              <div className="quote">“{t.quote}”</div>
            </div>
          </div>
        ))}
      </div>
      <button className="tsl-btn tsl-prev" onClick={prev} aria-label="Previous">‹</button>
      <button className="tsl-btn tsl-next" onClick={next} aria-label="Next">›</button>
      <div className="tsl-dots">
        {testimonials.map((_, i) => (
          <div key={i} className={`tsl-dot ${i === idx ? 'active' : ''}`} onClick={() => setIdx(i)} />
        ))}
      </div>
    </div>
  );
}


