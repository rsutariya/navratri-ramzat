// ============================================================================
// NAVRATRI RAMZAT - START JOURNEY OVERLAY MODAL
// ============================================================================

import React from 'react';
import { Music } from 'lucide-react';

export default function StartModal({ onStart }) {
  return (
    <div className="intro-overlay">
      <div className="intro-content">
        <div className="intro-logo-icon">🪔</div>

        <h1 className="intro-title">NAVRATRI RAMZAT</h1>
        <div className="intro-tagline-gu">
          “રંગ, રાસ અને રામઝટ — નવ રાત, એક જ જુસ્સો.”
        </div>

        <button
          className="btn-primary"
          style={{ fontSize: '1.2rem', padding: '0.9rem 2.2rem', marginTop: '1.5rem' }}
          onClick={onStart}
        >
          <Music size={22} /> START JOURNEY — ENTER THE RAMZAT
        </button>

        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
          ✨ Turn on sound for full high-fidelity audio & visual experience
        </div>
      </div>
    </div>
  );
}
