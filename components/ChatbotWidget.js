import { useState } from "react";

export default function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  function sendToWhatsApp() {
    const text = encodeURIComponent(`Lead Inquiry\nName: ${name}\nPhone: ${phone}\nMessage: ${message}`);
    window.open(`https://wa.me/918116650626?text=${text}`, "_blank");
  }

  return (
    <div className="chat-widget">
      {open && (
        <div className="chat-panel">
          <div className="chat-header">
            <strong>Chat with Urban Spark</strong>
            <button className="btn outline" onClick={() => setOpen(false)}>Close</button>
          </div>
          <div className="muted" style={{ marginBottom: 8 }}>We reply on WhatsApp</div>
          <div className="form">
            <input className="input" placeholder="Your Name" value={name} onChange={(e) => setName(e.target.value)} />
            <input className="input" placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
            <textarea className="textarea" placeholder="Message" value={message} onChange={(e) => setMessage(e.target.value)} />
            <button className="btn" onClick={sendToWhatsApp}>Send on WhatsApp</button>
          </div>
        </div>
      )}
      {!open && (
        <button className="btn secondary" onClick={() => setOpen(true)}>Chat</button>
      )}
    </div>
  );
}



