import { useState } from "react";
import Layout from "../components/Layout";

export default function Contact() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [type, setType] = useState("Concert");
  const [message, setMessage] = useState("");

  function onSubmit(e) {
    e.preventDefault();
    const text = encodeURIComponent(`Inquiry\nName: ${name}\nPhone: ${phone}\nEvent Type: ${type}\nMessage: ${message}`);
    window.location.href = `https://wa.me/918116650626?text=${text}`;
  }

  return (
    <Layout>
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="kicker">Contact</div>
            <h1 className="section-title">Let's Plan Your Event</h1>
            <p className="section-sub">We usually respond within a few hours on WhatsApp.</p>
          </div>

          <div className="contact-grid">
            <form onSubmit={onSubmit} className="form card">
              <input className="input" placeholder="Your Name" value={name} onChange={(e) => setName(e.target.value)} required />
              <input className="input" placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} required />
              <select className="select" value={type} onChange={(e) => setType(e.target.value)}>
                <option>Concert</option>
                <option>Corporate Event</option>
                <option>College Fest</option>
                <option>Private Event</option>
              </select>
              <textarea className="textarea" placeholder="Message" value={message} onChange={(e) => setMessage(e.target.value)} />
              <button className="btn" type="submit">Send to WhatsApp</button>
            </form>

            <div className="card">
              <h3>Direct Contact</h3>
              <p><strong>Phone:</strong> +91 81166 50626 / +91 94747 15196</p>
              <p><strong>Email:</strong> <a href="mailto:contact.urbanspark@gmail.com">contact.urbanspark@gmail.com</a></p>
              <p><strong>Address:</strong> Puri Gates, IIT Kharagpur</p>
              <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
                <a className="btn" href="https://wa.me/918116650626" target="_blank" rel="noopener noreferrer">WhatsApp</a>
                <a className="btn secondary" href="mailto:contact.urbanspark@gmail.com">Email</a>
                <a className="btn outline" href="tel:+918116650626">Call</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}



