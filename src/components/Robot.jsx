import React, { useEffect, useRef } from 'react';

const LINES = [
  'Hi! I\u2019m Gen-Z Bot \uD83D\uDC4B',
  'Got an idea? Let\u2019s build it.',
  'Beep boop. Websites, apps, AI.',
  'Hover the cards, they tilt!',
  'Tap me again, I dare you.',
];

function Box({ w, h, d, c }) {
  return (
    <div
      className={'rb ' + (c || '')}
      style={{ '--w': `${w}px`, '--h': `${h}px`, '--d': `${d}px` }}
    >
      <i />
      <i />
      <i />
      <i />
      <i />
      <i />
    </div>
  );
}

export default function Robot() {
  const rRef = useRef(null);
  const bRef = useRef(null);

  useEffect(() => {
    const r = rRef.current;
    const b = bRef.current;
    if (!r || !b) return;

    const R = document.documentElement;
    const syncColors = () => {
      const g = document.querySelector('.gz');
      if (!g) return;
      const cs = getComputedStyle(g);
      ['--c1', '--c3', '--c4', '--c6'].forEach((k) => {
        const v = cs.getPropertyValue(k);
        if (v) R.style.setProperty(k, v.trim());
      });
    };
    syncColors();
    const colorIv = setInterval(syncColors, 700);

    let n = 0;
    let tm;
    let cur = { x: 0, y: 0, w: 170 };

    function rects(y0) {
      const out = [];
      const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
      const rg = document.createRange();
      const sx = window.scrollX;
      const sy = window.scrollY;
      let node;
      while ((node = tw.nextNode())) {
        if (!node.nodeValue.trim()) continue;
        const p = node.parentElement;
        if (!p || r.contains(p) || /^(SCRIPT|STYLE|NOSCRIPT|TITLE)$/.test(p.tagName)) continue;
        rg.selectNodeContents(node);
        const rs = rg.getClientRects();
        for (let i = 0; i < rs.length; i++) {
          const q = rs[i];
          if (q.width > 1 && q.height > 1 && q.bottom + sy > y0) {
            out.push({ left: q.left + sx, right: q.right + sx, top: q.top + sy, bottom: q.bottom + sy });
          }
        }
      }
      document.querySelectorAll('img,input,textarea,select,button').forEach((e) => {
        if (r.contains(e)) return;
        const q = e.getBoundingClientRect();
        if (q.width > 1 && q.height > 1 && q.bottom + sy > y0 && getComputedStyle(e).pointerEvents !== 'none') {
          out.push({ left: q.left + sx, right: q.right + sx, top: q.top + sy, bottom: q.bottom + sy });
        }
      });
      return out;
    }

    function hit(rs, x, y, w, h) {
      for (let i = 0; i < rs.length; i++) {
        const q = rs[i];
        if (q.left < x + w - 18 && q.right > x + 18 && q.top < y + h && q.bottom > y + 8) return true;
      }
      return false;
    }

    function docH() {
      return Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);
    }

    function bblk() {
      const x = r.classList.contains('zlb') ? cur.x : cur.x + cur.w - 240;
      return hit(rects(cur.y - 60), x, cur.y - 50, 240, 44);
    }

    function say(t, w) {
      if (r.classList.contains('zd') || bblk()) return;
      clearTimeout(tm);
      b.textContent = t;
      r.classList.add('sp');
      if (w) r.classList.add('hi');
      tm = setTimeout(() => {
        r.classList.remove('sp', 'hi');
      }, 2600);
    }

    const onClick = () => say(LINES[n++ % LINES.length], 1);
    r.addEventListener('click', onClick);

    const initSayTm = setTimeout(() => say(LINES[0], 1), 1400);
    const sayIv = setInterval(() => {
      if (!r.classList.contains('sp')) say(LINES[1 + Math.floor(Math.random() * 4)], 1);
    }, 14000);

    const onPointerMove = (e) => {
      const cx = r.getBoundingClientRect();
      const dx = (e.clientX - (cx.left + cx.width / 2)) / window.innerWidth;
      const dy = (e.clientY - (cx.top + 60)) / window.innerHeight;
      r.style.setProperty('--hy', Math.max(-42, Math.min(42, dx * 70)) + 'deg');
      r.style.setProperty('--hx', Math.max(-22, Math.min(22, -dy * 40)) + 'deg');
      r.style.setProperty('--ry', Math.max(-20, Math.min(20, dx * 30)) + 'deg');
      r.style.setProperty('--rx', Math.max(-8, Math.min(8, -dy * 14)) + 'deg');
    };
    document.addEventListener('pointermove', onPointerMove, { passive: true });

    function place() {
      const S = window.innerWidth < 700 ? 0.7 : 1;
      const w = 170 * S;
      const W = document.documentElement.clientWidth;
      const top = docH() - 260;
      const y = top + 250 - 250 * S;
      const rs = rects(y - 10);
      let best = 14;
      for (let dx = 14; dx < W - w - 10; dx += 46) {
        if (!hit(rs, W - dx - w, y, w, 250 * S)) {
          best = dx;
          break;
        }
      }
      r.style.setProperty('--zt', top + 'px');
      r.style.setProperty('--zx', best + 'px');
      r.classList.toggle('zlb', W - best - w < 80);
      cur = { x: W - best - w, y, w };
    }

    const placeIv = setInterval(place, 1500);
    window.addEventListener('resize', place);
    const placeTm1 = setTimeout(place, 300);
    const placeTm2 = setTimeout(place, 1500);

    return () => {
      clearInterval(colorIv);
      clearTimeout(tm);
      clearTimeout(initSayTm);
      clearInterval(sayIv);
      clearInterval(placeIv);
      clearTimeout(placeTm1);
      clearTimeout(placeTm2);
      r.removeEventListener('click', onClick);
      document.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', place);
    };
  }, []);

  return (
    <div ref={rRef} className="zr" aria-label="Gen-Z bot" role="img">
      <div className="zs">
        <div className="zi">
          {/* torso */}
          <div className="zp" style={{ transform: 'translate3d(0,22px,0)' }}>
            <Box w={54} h={60} d={36} />
          </div>
          {/* chest */}
          <div className="zp" style={{ transform: 'translate3d(0,18px,19px)' }}>
            <Box w={18} h={18} d={3} c="g" />
          </div>
          {/* left arm */}
          <div
            className="zp za zal"
            style={{ transform: 'translate3d(-38px,-4px,0)', animationDelay: '-1.5s' }}
          >
            <div className="zp" style={{ transform: 'translate3d(0,24px,0)' }}>
              <Box w={13} h={48} d={16} />
            </div>
          </div>
          {/* right arm */}
          <div className="zp za zar" style={{ transform: 'translate3d(38px,-4px,0)' }}>
            <div className="zp" style={{ transform: 'translate3d(0,24px,0)' }}>
              <Box w={13} h={48} d={16} />
            </div>
          </div>
          {/* head */}
          <div className="zp zh">
            <Box w={64} h={52} d={50} />
            <div className="zp" style={{ transform: 'translate3d(-15px,-4px,26px)' }}>
              <div className="ze" />
            </div>
            <div className="zp" style={{ transform: 'translate3d(15px,-4px,26px)' }}>
              <div className="ze" />
            </div>
            <div className="zp" style={{ transform: 'translate3d(0,14px,26px)' }}>
              <div className="zm" />
            </div>
            <div className="zp" style={{ transform: 'translate3d(0,-36px,0)' }}>
              <Box w={4} h={18} d={4} />
            </div>
            <div className="zp" style={{ transform: 'translate3d(0,-50px,0)' }}>
              <Box w={10} h={10} d={10} c="g" />
            </div>
            <div className="zp" style={{ transform: 'translate3d(-35px,0,0)' }}>
              <Box w={7} h={20} d={20} />
            </div>
            <div className="zp" style={{ transform: 'translate3d(35px,0,0)' }}>
              <Box w={7} h={20} d={20} />
            </div>
          </div>
        </div>
        <div className="zj" />
      </div>
      <div ref={bRef} className="zb" />
    </div>
  );
}
