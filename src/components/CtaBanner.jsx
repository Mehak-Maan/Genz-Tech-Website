import React from 'react';
import { Link } from 'react-router-dom';

export function mag(e) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty('--tx', (e.clientX - (r.left + r.width / 2)) * 0.25 + 'px');
  el.style.setProperty('--ty', (e.clientY - (r.top + r.height / 2)) * 0.35 + 'px');
}

export function magOff(e) {
  e.currentTarget.style.setProperty('--tx', '0px');
  e.currentTarget.style.setProperty('--ty', '0px');
}

export function moveCard(e) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const s = (el.offsetWidth ? r.width / el.offsetWidth : 1) || 1;
  el.style.setProperty('--mx', (e.clientX - r.left) / s + 'px');
  el.style.setProperty('--my', (e.clientY - r.top) / s + 'px');
}

export default function CtaBanner() {
  return (
    <section
      style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '112px 32px 96px',
        boxSizing: 'border-box',
      }}
    >
      <div
        className="rv"
        style={{
          position: 'relative',
          overflow: 'hidden',
          borderRadius: '40px',
          padding: '2px',
        }}
      >
        <div
          aria-hidden="true"
          className="spin"
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: '200%',
            aspectRatio: '1',
            margin: '-100% 0 0 -100%',
            background:
              'conic-gradient(from 0deg,var(--c1),var(--c3),var(--c4),var(--c5),var(--c6),var(--c1))',
          }}
        />
        <div
          style={{
            position: 'relative',
            borderRadius: '38px',
            background: '#07070f',
            padding: '72px 40px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: '24px',
          }}
        >
          <h2
            className="glitch"
            data-text="Got an idea? Let's build it."
            style={{
              margin: 0,
              maxWidth: '760px',
              fontFamily: "'Space Grotesk',sans-serif",
              fontWeight: 700,
              fontSize: 'clamp(34px,5vw,64px)',
              lineHeight: 1.06,
              letterSpacing: '-.02em',
            }}
          >
            Got an idea? <span className="shine">Let's build it.</span>
          </h2>
          <p
            style={{
              margin: 0,
              maxWidth: '560px',
              color: '#A7A9BE',
              fontSize: '18px',
              lineHeight: 1.6,
            }}
          >
            Tell us what you're dreaming up. We'll get back to you fast, with a
            plan and honest advice.
          </p>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '16px',
              marginTop: '8px',
            }}
          >
            <Link
              to="/contact"
              className="btn"
              onMouseMove={mag}
              onMouseLeave={magOff}
              style={{
                padding: '16px 32px',
                borderRadius: '999px',
                background: 'var(--grad)',
                color: '#05050B',
                fontWeight: 600,
                fontSize: '16px',
              }}
            >
              Start a project
            </Link>
            <Link
              to="/work"
              className="btn"
              onMouseMove={mag}
              onMouseLeave={magOff}
              style={{
                padding: '16px 32px',
                borderRadius: '999px',
                border: '1.5px solid #3a3a5c',
                color: '#ffffff',
                fontWeight: 600,
                fontSize: '16px',
              }}
            >
              See our work
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
