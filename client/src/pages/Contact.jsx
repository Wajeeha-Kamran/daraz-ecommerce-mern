import React, { useState, useContext } from "react";
import { ToastContext } from "../contexts/ToastContext";

export default function Contact() {
  const toast = useContext(ToastContext);
  const [msg, setMsg] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [sending, setSending] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      toast.success("Message sent successfully! We'll get back to you soon.");
      setMsg("");
      setName("");
      setEmail("");
      setSending(false);
    }, 1000);
  };

  return (
    <div className="container" style={{ padding: '60px 0' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', maxWidth: '1000px', margin: '0 auto' }}>
        {/* Left Side - Info */}
        <div>
          <h1 style={{ margin: '0 0 16px', fontSize: '40px', fontWeight: '900' }}>
            Get in Touch
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '16px', lineHeight: '1.8', marginBottom: '32px' }}>
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>

          <div style={{ display: 'grid', gap: '24px' }}>
            <div style={{
              padding: '20px',
              background: 'white',
              border: '1px solid var(--border)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              boxShadow: 'var(--shadow-sm)'
            }}>
              <div style={{ fontSize: '32px' }}>📧</div>
              <div>
                <div style={{ fontWeight: '700', marginBottom: '4px' }}>Email</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '14px' }}>support@daraz.pk</div>
              </div>
            </div>

            <div style={{
              padding: '20px',
              background: 'white',
              border: '1px solid var(--border)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              boxShadow: 'var(--shadow-sm)'
            }}>
              <div style={{ fontSize: '32px' }}>📞</div>
              <div>
                <div style={{ fontWeight: '700', marginBottom: '4px' }}>Phone</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '14px' }}>+92-333-5965010</div>
              </div>
            </div>

            <div style={{
              padding: '20px',
              background: 'white',
              border: '1px solid var(--border)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              boxShadow: 'var(--shadow-sm)'
            }}>
              <div style={{ fontSize: '32px' }}>📍</div>
              <div>
                <div style={{ fontWeight: '700', marginBottom: '4px' }}>Address</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Islamabad, Pakistan</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div style={{
          background: 'white',
          border: '1px solid var(--border)',
          borderRadius: '20px',
          padding: '36px',
          boxShadow: 'var(--shadow-lg)'
        }}>
          <h3 style={{ margin: '0 0 24px', fontSize: '24px', fontWeight: '800' }}>
            Send us a message
          </h3>

          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '16px' }}>
            <div className="formGroup">
              <label>Your Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Muhammad Hamad"
                required
                style={{
                  height: '48px',
                  border: '2px solid var(--border)',
                  borderRadius: '12px',
                  padding: '0 16px',
                  fontSize: '15px'
                }}
              />
            </div>

            <div className="formGroup">
              <label>Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="hamad@gmail.com"
                required
                style={{
                  height: '48px',
                  border: '2px solid var(--border)',
                  borderRadius: '12px',
                  padding: '0 16px',
                  fontSize: '15px'
                }}
              />
            </div>

            <div className="formGroup">
              <label>Message</label>
              <textarea
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                placeholder="Write your message here..."
                required
                style={{
                  minHeight: '150px',
                  border: '2px solid var(--border)',
                  borderRadius: '12px',
                  padding: '12px 16px',
                  fontSize: '15px',
                  resize: 'vertical',
                  fontFamily: 'inherit'
                }}
              />
            </div>

            <button className="primaryBtn" type="submit" disabled={sending} style={{ height: '52px' }}>
              {sending ? (
                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                  <span className="spinner"></span>
                  Sending...
                </span>
              ) : (
                "📨 Send Message"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
