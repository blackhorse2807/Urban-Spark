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
    <>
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

      <style jsx>{`
        .chat-widget {
          position: fixed;
          bottom: 20px;
          right: 20px;
          z-index: 998;
          max-width: calc(100vw - 40px);
        }

        .chat-panel {
          background: var(--bg, #fff);
          border: 1px solid var(--border, #ddd);
          border-radius: 12px;
          padding: 20px;
          width: 350px;
          max-width: 100%;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
          margin-bottom: 12px;
        }

        .chat-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
          gap: 12px;
        }

        .chat-header strong {
          font-size: 16px;
        }

        .chat-header .btn {
          padding: 6px 12px;
          font-size: 13px;
          height: auto;
          white-space: nowrap;
        }

        .form {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .input,
        .textarea {
          width: 100%;
          padding: 10px;
          border: 1px solid var(--border, #ddd);
          border-radius: 6px;
          font-size: 14px;
          box-sizing: border-box;
        }

        .textarea {
          min-height: 80px;
          resize: vertical;
        }

        .btn.secondary {
          padding: 12px 24px;
          font-size: 15px;
          white-space: nowrap;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }

        @media (max-width: 768px) {
          .chat-widget {
            bottom: 16px;
            right: 16px;
            max-width: calc(100vw - 32px);
          }

          .chat-panel {
            width: calc(100vw - 32px);
            max-width: 350px;
            padding: 16px;
          }

          .chat-header strong {
            font-size: 14px;
          }

          .chat-header .btn {
            padding: 4px 10px;
            font-size: 12px;
          }

          .btn.secondary {
            padding: 10px 20px;
            font-size: 14px;
          }
        }

        @media (max-width: 480px) {
          .chat-widget {
            bottom: 12px;
            right: 12px;
            max-width: calc(100vw - 24px);
          }

          .chat-panel {
            width: calc(100vw - 24px);
            padding: 14px;
          }

          .chat-header {
            flex-wrap: wrap;
          }

          .chat-header strong {
            font-size: 13px;
            flex: 1;
          }

          .btn.secondary {
            padding: 8px 16px;
            font-size: 13px;
          }

          .input,
          .textarea {
            font-size: 13px;
            padding: 8px;
          }
        }
      `}</style>
    </>
  );
}