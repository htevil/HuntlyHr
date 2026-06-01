import React from 'react';
import { Mail } from 'lucide-react';

export default function CareersModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(15, 23, 42, 0.7)',
      backdropFilter: 'blur(4px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 10000
    }} onClick={onClose}>
      <div className="glass-card" style={{
        maxWidth: '400px',
        width: '90%',
        textAlign: 'center',
        padding: '3rem 2rem',
        backgroundColor: 'var(--c-white)',
        position: 'relative'
      }} onClick={e => e.stopPropagation()}>
        <button onClick={onClose} style={{
          position: 'absolute', top: '15px', right: '15px',
          background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: 'var(--t-muted)'
        }}>&times;</button>
        <Mail size={48} className="magenta-icon" style={{ margin: '0 auto 1.5rem' }} />
        <h3 style={{ marginBottom: '1rem' }}>Join Our Team</h3>
        <p style={{ marginBottom: '1.5rem' }}>Send your email to <br /><strong>hello@huntlyhr.com</strong></p>
        <a href="mailto:hello@huntlyhr.com" className="btn btn-primary" style={{ width: '100%' }}>Send Email</a>
      </div>
    </div>
  );
}
