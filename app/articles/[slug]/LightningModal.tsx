'use client'

import { useState } from 'react'

export default function LightningModal() {
  const [lightning, setLightning] = useState(false)

  return (
    <>
      <div style={{
        margin: '3rem',
        background: 'var(--bg2)',
        border: '1px solid var(--border)',
        borderRadius: '4px',
        padding: '2rem',
        textAlign: 'center',
      }}>
        <p style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>⚡</p>
        <p style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.2rem', fontWeight: 700, color: 'var(--white)', marginBottom: '0.5rem' }}>
          Found this valuable?
        </p>
        <p style={{ color: 'var(--muted)', fontSize: '0.9rem', marginBottom: '1.5rem', fontWeight: 300 }}>
          Support independent Bitcoin writing with a Lightning tip.
        </p>
        <button
          onClick={() => setLightning(true)}
          style={{
            background: 'var(--gold)', border: 'none', borderRadius: '2px',
            color: '#000', fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '0.9rem', fontWeight: 600,
            padding: '0.75rem 2rem', cursor: 'pointer',
          }}
        >⚡ Send a tip</button>
        <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.7rem', color: 'var(--muted)', marginTop: '0.75rem' }}>
          soakedtoenail74@walletofsatoshi.com
        </p>
      </div>

      {lightning && (
        <div
          onClick={e => { if (e.target === e.currentTarget) setLightning(false) }}
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <div style={{ background: 'var(--bg2)', border: '1px solid var(--gold)', borderRadius: '4px', padding: '2rem', maxWidth: '320px', width: '90%', textAlign: 'center', position: 'relative' }}>
            <button onClick={() => setLightning(false)} style={{ position: 'absolute', top: '0.75rem', right: '0.75rem', background: 'none', border: '1px solid var(--border)', color: 'var(--muted)', width: '2rem', height: '2rem', borderRadius: '2px', cursor: 'pointer', fontSize: '1rem' }}>✕</button>
            <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.65rem', color: 'var(--gold)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '1rem' }}>⚡ Lightning Tip</div>
            <img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=lightning:soakedtoenail74@walletofsatoshi.com" style={{ width: '200px', height: '200px', borderRadius: '4px', marginBottom: '1rem' }} alt="Lightning QR" />
            <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.7rem', color: 'var(--white)', marginBottom: '0.5rem' }}>soakedtoenail74@walletofsatoshi.com</div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.8rem', color: 'var(--muted)' }}>Scan with any Lightning wallet</div>
          </div>
        </div>
      )}
    </>
  )
}