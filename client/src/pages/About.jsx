import React from "react";

export default function About() {
  return (
    <div className="container" style={{ padding: '60px 0' }}>
      <div style={{
        background: 'white',
        border: '1px solid var(--border)',
        borderRadius: '20px',
        padding: '60px',
        maxWidth: '800px',
        margin: '0 auto',
        boxShadow: 'var(--shadow-lg)'
      }}>
        <h1 style={{ margin: '0 0 24px', fontSize: '40px', fontWeight: '900', textAlign: 'center' }}>
          About Daraz
        </h1>

        <div style={{ display: 'grid', gap: '24px', fontSize: '16px', lineHeight: '1.8', color: 'var(--text)' }}>
          <p>
            Welcome to <strong style={{ color: 'var(--daraz-primary)' }}>Daraz</strong>, Pakistan's leading online shopping platform.
            This is a complete e-commerce replica built as part of WAF Assignment 2.
          </p>

          <div style={{ padding: '24px', background: 'var(--gray-50)', borderRadius: '12px' }}>
            <h3 style={{ margin: '0 0 16px', fontSize: '20px', fontWeight: '700' }}>
              🛠️ Tech Stack
            </h3>
            <ul style={{ margin: 0, paddingLeft: '20px' }}>
              <li><strong>Frontend:</strong> ReactJS with React Router</li>
              <li><strong>Backend:</strong> Node.js with Express</li>
              <li><strong>Database:</strong> MongoDB with Mongoose</li>
              <li><strong>Authentication:</strong> JWT with social login simulation</li>
            </ul>
          </div>

          <div style={{ padding: '24px', background: 'var(--gray-50)', borderRadius: '12px' }}>
            <h3 style={{ margin: '0 0 16px', fontSize: '20px', fontWeight: '700' }}>
              ✨ Features
            </h3>
            <ul style={{ margin: 0, paddingLeft: '20px' }}>
              <li>User authentication with Login/Signup</li>
              <li>Product browsing by categories</li>
              <li>Shopping cart management</li>
              <li>Order placement and history</li>
              <li>Admin dashboard for product management</li>
              <li>Search functionality</li>
              <li>Responsive design</li>
            </ul>
          </div>

          <div style={{
            marginTop: '24px',
            padding: '24px',
            background: 'linear-gradient(135deg, rgba(248, 86, 6, 0.1) 0%, rgba(0, 188, 212, 0.1) 100%)',
            borderRadius: '12px',
            textAlign: 'center'
          }}>
            <p style={{ margin: 0, fontWeight: '600', fontSize: '14px' }}>
              Developed by: <strong>Wajeeha Kamran & Taha Fayyaz</strong>
            </p>
            <p style={{ margin: '8px 0 0', color: 'var(--text-muted)', fontSize: '14px' }}>
              Web Application Frame Works - Assignment 2
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
