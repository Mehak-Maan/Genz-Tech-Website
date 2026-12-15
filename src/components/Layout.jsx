import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import Robot from './Robot';

export default function Layout({ children, showIntro = false, trailEnabled = false, partyExternalRef }) {
  const [vibe, setVibeState] = useState(() => {
    try {
      const v = localStorage.getItem('gz-vibe');
      if (v === 'cyber' || v === 'candy' || v === 'sunset') return v;
    } catch (_) {}
    return 'sunset';
  });

  const [party, setParty] = useState(false);
  const partyRef = useRef(false);
  const piRef = useRef(null);
  const rootRef = useRef(null);
  const ltRef = useRef([-99, -99]);

  const setVibe = useCallback((v) => {
    setVibeState(v);
    try {
      localStorage.setItem('gz-vibe', v);
    } catch (_) {}
  }, []);

  const triggerParty = useCallback(() => {
    if (partyRef.current) {
      clearInterval(piRef.current);
      partyRef.current = false;
      setParty(false);
      return;
    }
    const burst = () => {
      try {
        const el = rootRef.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const s = (el.offsetWidth ? r.width / el.offsetWidth : 1) || 1;
        const top = Math.max(0, -r.top / s);
        const vh = window.innerHeight / s;
        const cols = ['var(--c1)', 'var(--c2)', 'var(--c3)', 'var(--c4)', 'var(--c5)', 'var(--c6)'];
        for (let i = 0; i < 120; i++) {
          const c = document.createElement('span');
          c.className = 'confet';
          c.style.left = Math.random() * el.offsetWidth + 'px';
          c.style.top = top - 20 + 'px';
          c.style.background = cols[i % 6];
          c.style.setProperty('--cx', Math.random() * 200 - 100 + 'px');
          c.style.setProperty('--fy', vh + 60 + 'px');
          c.style.animationDelay = Math.random() * 1.6 + 's';
          el.appendChild(c);
          setTimeout(() => c.remove(), 5200);
        }
      } catch (_) {}
    };
    burst();
    clearInterval(piRef.current);
    piRef.current = setInterval(burst, 2600);
    partyRef.current = true;
    setParty(true);
  }, []);

  useEffect(() => {
    if (partyExternalRef) {
      partyExternalRef.current = { triggerParty, party };
    }
  }, [partyExternalRef, triggerParty, party]);

  // Konami code
  useEffect(() => {
    const code = [
      'ArrowUp',
      'ArrowUp',
      'ArrowDown',
      'ArrowDown',
      'ArrowLeft',
      'ArrowRight',
      'ArrowLeft',
      'ArrowRight',
      'b',
      'a',
    ];
    let kb = [];
    const onKeyDown = (e) => {
      kb.push(e.key.length === 1 ? e.key.toLowerCase() : e.key);
      kb = kb.slice(-10);
      if (kb.join() === code.join()) triggerParty();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      clearInterval(piRef.current);
    };
  }, [triggerParty]);

  // Global effects.js (3D tilt cards, glare, magnetic buttons, logo coin follow)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    const fine = window.matchMedia('(pointer:fine)').matches;
    let card = null;
    let mag = null;

    function rel(el) {
      el.classList.remove('z3on');
      el.style.transition = 'transform .5s cubic-bezier(.2,.8,.2,1)';
      el.style.transform = '';
    }
    function relMag(el) {
      el.style.transition = 'transform .4s cubic-bezier(.2,.8,.2,1)';
      el.style.transform = '';
    }

    const onPointerMove = (e) => {
      try {
        if (!fine) return;
        const x = e.clientX / window.innerWidth - 0.5;
        const y = e.clientY / window.innerHeight - 0.5;
        const coin = document.querySelector('.coin');
        if (coin && coin.parentElement) {
          const pe = coin.parentElement;
          pe.style.transition = 'transform .2s ease-out';
          pe.style.transform = `rotateY(${x * 18}deg) rotateX(${-y * 14}deg)`;
        }
        const t = e.target.closest ? e.target.closest('.lift') : null;
        if (card && card !== t) {
          rel(card);
          card = null;
        }
        if (t) {
          const r = t.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          const m = Math.min(9, Math.max(4, 900 / r.width));
          if (getComputedStyle(t).position === 'static') t.style.position = 'relative';
          t.classList.add('z3on');
          t.style.setProperty('--gx', px * 100 + '%');
          t.style.setProperty('--gy', py * 100 + '%');
          t.style.transition = 'transform .12s ease-out';
          t.style.transform = `perspective(900px) rotateX(${(0.5 - py) * m}deg) rotateY(${(px - 0.5) * m * 1.2}deg) translateZ(10px)`;
          card = t;
        }
        const b = e.target.closest ? e.target.closest('.btn') : null;
        if (mag && mag !== b) {
          relMag(mag);
          mag = null;
        }
        if (b) {
          const s = b.getBoundingClientRect();
          b.style.transition = 'transform .15s ease-out';
          b.style.transform = `translate(${(e.clientX - s.left - s.width / 2) * 0.22}px,${(e.clientY - s.top - s.height / 2) * 0.35}px)`;
          mag = b;
        }
      } catch (_) {}
    };

    const onMouseLeave = () => {
      if (card) {
        rel(card);
        card = null;
      }
      if (mag) {
        relMag(mag);
        mag = null;
      }
    };

    document.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    return () => {
      document.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  const handleMouseMove = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const s = (el.offsetWidth ? r.width / el.offsetWidth : 1) || 1;
    const x = (e.clientX - r.left) / s;
    const y = (e.clientY - r.top) / s;
    el.style.setProperty('--mx', x + 'px');
    el.style.setProperty('--my', y + 'px');

    if (trailEnabled) {
      const l = ltRef.current;
      if (Math.hypot(x - l[0], y - l[1]) < 46) return;
      ltRef.current = [x, y];
      const t = document.createElement('span');
      t.className = 'trail';
      t.textContent = ['✨', '💜', '⚡', '🔥', '🫶'][Math.floor(Math.random() * 5)];
      t.style.left = x + 'px';
      t.style.top = y + 'px';
      t.style.setProperty('--tx2', Math.random() * 60 - 30 + 'px');
      el.appendChild(t);
      setTimeout(() => t.remove(), 950);
    }
  };

  return (
    <div
      ref={rootRef}
      className="gz"
      data-vibe={vibe}
      data-party={party ? 'on' : 'off'}
      onMouseMove={handleMouseMove}
      style={{
        position: 'relative',
        isolation: 'isolate',
        overflowX: 'clip',
        background: '#05050B',
        color: '#ffffff',
        fontFamily: "'Inter',system-ui,sans-serif",
      }}
    >
      <div className="cur" aria-hidden="true" />
      <div className="cur2" aria-hidden="true" />
      <Link to="/contact" className="fab ping" aria-label="Chat with us">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#05050B"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
        </svg>
        Chat with us
      </Link>
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: -1,
          pointerEvents: 'none',
          background:
            'radial-gradient(640px circle at var(--mx,72%) var(--my,16%),color-mix(in srgb,var(--c4) 17%,transparent),color-mix(in srgb,var(--c6) 5%,transparent) 45%,transparent 70%)',
        }}
      />

      {showIntro && (
        <div className="intro" aria-hidden="true">
          <img
            className="il"
            src="/assets/logo-d076aff3.jpg"
            alt=""
            style={{
              width: 'min(380px,72vw)',
              height: 'auto',
              mixBlendMode: 'screen',
            }}
          />
          <div
            style={{
              width: 'min(300px,60vw)',
              height: '3px',
              borderRadius: '2px',
              background: '#1c1c30',
              overflow: 'hidden',
            }}
          >
            <div
              className="ib"
              style={{
                height: '100%',
                background:
                  'linear-gradient(90deg,#FFC93C,#FF4D8D,#B44CFF,#4C7CFF,#12D8F2)',
              }}
            />
          </div>
        </div>
      )}

      <Link
        to="/contact"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '4px 10px',
          padding: '9px 16px',
          background: 'var(--grad)',
          color: '#05050B',
          fontWeight: 600,
          fontSize: '14px',
          textAlign: 'center',
        }}
      >
        <span
          className="dot"
          style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            background: '#05050B',
          }}
        />
        Open for new projects. Tell us your idea →
      </Link>

      <Navbar vibe={vibe} setVibe={setVibe} />
      {children}
      <Footer />
      <Robot />
    </div>
  );
}
