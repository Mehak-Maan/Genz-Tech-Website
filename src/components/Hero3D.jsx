import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function Hero3D() {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || window.innerWidth < 1180) return;

    let rafId = 0;
    let ren;
    try {
      ren = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      ren.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      ren.outputColorSpace = THREE.SRGBColorSpace;
      ren.toneMapping = THREE.ACESFilmicToneMapping;
      ren.toneMappingExposure = 1.1;

      const W = host.clientWidth;
      const H = host.clientHeight;
      ren.setSize(W, H);
      host.appendChild(ren.domElement);

      const sc = new THREE.Scene();
      const cam = new THREE.PerspectiveCamera(30, W / H, 0.1, 60);
      cam.position.set(0, 0, 14);

      const es = new THREE.Scene();
      es.add(
        new THREE.Mesh(
          new THREE.SphereGeometry(20, 32, 16),
          new THREE.MeshBasicMaterial({ color: 0x14142e, side: THREE.BackSide })
        )
      );
      function pn(x, y, z, c, k, sx, sy) {
        const m = new THREE.Mesh(
          new THREE.PlaneGeometry(sx, sy),
          new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide })
        );
        m.material.color.multiplyScalar(k);
        m.position.set(x, y, z);
        m.lookAt(0, 0, 0);
        es.add(m);
      }
      pn(8, 8, 8, 0xffffff, 3, 8, 5);
      pn(-10, 2, 6, 0xb44cff, 2.5, 5, 9);
      pn(6, -4, -9, 0x12d8f2, 2.5, 9, 4);
      pn(-4, -8, 5, 0xff4d8d, 2, 8, 3);
      sc.environment = new THREE.PMREMGenerator(ren).fromScene(es, 0.04).texture;

      const key = new THREE.DirectionalLight(0xffffff, 1);
      key.position.set(3, 5, 8);
      sc.add(key);
      const L1 = new THREE.PointLight(0x12d8f2, 30, 30);
      L1.position.set(-6, 3, 4);
      sc.add(L1);
      const L2 = new THREE.PointLight(0xb44cff, 30, 30);
      L2.position.set(6, -3, 4);
      sc.add(L2);

      function rr(w, h, r) {
        const s = new THREE.Shape();
        const x = -w / 2;
        const y = -h / 2;
        s.moveTo(x + r, y);
        s.lineTo(x + w - r, y);
        s.quadraticCurveTo(x + w, y, x + w, y + r);
        s.lineTo(x + w, y + h - r);
        s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        s.lineTo(x + r, y + h);
        s.quadraticCurveTo(x, y + h, x, y + h - r);
        s.lineTo(x, y + r);
        s.quadraticCurveTo(x, y, x + r, y);
        return s;
      }
      function slab(w, h, d, r) {
        const g = new THREE.ExtrudeGeometry(rr(w, h, r), {
          depth: d,
          bevelEnabled: true,
          bevelThickness: 0.03,
          bevelSize: 0.03,
          bevelSegments: 4,
          curveSegments: 10,
        });
        g.translate(0, 0, -d / 2);
        return g;
      }
      function scr(w, h, r, tex) {
        const g = new THREE.ShapeGeometry(rr(w, h, r), 8);
        const p = g.attributes.position;
        const u = [];
        for (let i = 0; i < p.count; i++) {
          u.push((p.getX(i) + w / 2) / w, (p.getY(i) + h / 2) / h);
        }
        g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2));
        tex.colorSpace = THREE.SRGBColorSpace;
        return new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
      }
      function cv(w, h, f) {
        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        f(c.getContext('2d'), w, h);
        return new THREE.CanvasTexture(c);
      }
      function grad(x, a, b, w, h) {
        const g = x.createLinearGradient(0, 0, w, h);
        ['#FFC93C', '#FF4D8D', '#B44CFF', '#4C7CFF', '#12D8F2'].forEach((c, i) => {
          g.addColorStop(i / 4, c);
        });
        return g;
      }
      function rect(x, a, b, w, h, r) {
        x.beginPath();
        x.roundRect ? x.roundRect(a, b, w, h, r) : x.rect(a, b, w, h);
        x.fill();
      }

      const neon = new THREE.Color(0xb44cff);
      const neon2 = new THREE.Color(0x12d8f2);
      const acc = [];
      const body = new THREE.MeshPhysicalMaterial({
        color: 0x0c0c1c,
        metalness: 0.85,
        roughness: 0.22,
        clearcoat: 1,
        clearcoatRoughness: 0.1,
      });
      function rim(g, w, h, d, r) {
        const m = new THREE.Mesh(slab(w, h, d, r), new THREE.MeshBasicMaterial({ color: 0xb44cff }));
        acc.push(m.material);
        return m;
      }
      function grp() {
        const g = new THREE.Group();
        sc.add(g);
        return g;
      }

      // PHONE
      const ph = grp();
      ph.add(new THREE.Mesh(slab(1.15, 2.3, 0.14, 0.22), body));
      const pr = rim(0, 1.2, 2.35, 0.1, 0.25);
      pr.position.z = -0.03;
      ph.add(pr);
      const ps = scr(
        1.0,
        2.12,
        0.16,
        cv(256, 540, (x, w, h) => {
          x.fillStyle = '#0b0b1e';
          x.fillRect(0, 0, w, h);
          x.fillStyle = grad(x, 0, 0, w, h);
          rect(x, 18, 40, w - 36, 120, 22);
          x.fillStyle = '#fff';
          x.font = 'bold 34px system-ui';
          x.fillText('GZ', 34, 110);
          for (let i = 0; i < 3; i++) {
            x.fillStyle = '#17172f';
            rect(x, 18, 160 + i * 84, w - 36, 70, 16);
            x.fillStyle = grad(x, 0, 0, w, h);
            rect(x, 32, 178 + i * 84, 60, 34, 10);
            x.fillStyle = '#2b2b50';
            rect(x, 104, 180 + i * 84, 100, 10, 5);
            rect(x, 104, 200 + i * 84, 70, 10, 5);
          }
          x.fillStyle = '#17172f';
          rect(x, 18, h - 70, w - 36, 46, 23);
          x.fillStyle = grad(x, 0, 0, w, h);
          [60, 128, 196].forEach((c) => {
            x.beginPath();
            x.arc(c, h - 47, 9, 0, 7);
            x.fill();
          });
        })
      );
      ps.position.z = 0.1;
      ph.add(ps);

      // BROWSER
      const br = grp();
      br.add(new THREE.Mesh(slab(3.1, 1.95, 0.12, 0.16), body));
      const brr = rim(0, 3.16, 2.01, 0.08, 0.18);
      brr.position.z = -0.03;
      br.add(brr);
      const bs = scr(
        2.94,
        1.78,
        0.12,
        cv(588, 356, (x, w, h) => {
          x.fillStyle = '#0b0b1e';
          x.fillRect(0, 0, w, h);
          x.fillStyle = '#14142c';
          x.fillRect(0, 0, w, 34);
          ['#FF5F57', '#FEBC2E', '#28C840'].forEach((c, i) => {
            x.fillStyle = c;
            x.beginPath();
            x.arc(18 + i * 18, 17, 5, 0, 7);
            x.fill();
          });
          x.fillStyle = '#22224a';
          rect(x, 90, 8, w - 180, 18, 9);
          x.fillStyle = grad(x, 0, 0, w, h);
          rect(x, 24, 56, 250, 96, 14);
          x.fillStyle = '#fff';
          x.font = 'bold 26px system-ui';
          x.fillText('Turning Ideas', 40, 92);
          x.fillText('into Technology', 40, 124);
          ['#FFC93C', '#FF4D8D', '#B44CFF', '#12D8F2'].forEach((c, i) => {
            x.fillStyle = c;
            rect(x, 300, 60 + i * 24, 60 + ((i * 53) % 120), 10, 5);
            x.fillStyle = '#2b2b50';
            rect(x, 300 + 70 + ((i * 53) % 120), 60 + i * 24, 150 - ((i * 53) % 120), 10, 5);
          });
          for (let i = 0; i < 3; i++) {
            x.fillStyle = '#17172f';
            rect(x, 24 + i * 186, 180, 170, 150, 14);
            x.fillStyle = grad(x, 0, 0, w, h);
            rect(x, 40 + i * 186, 196, 40, 40, 10);
            x.fillStyle = '#2b2b50';
            rect(x, 40 + i * 186, 252, 120, 10, 5);
            rect(x, 40 + i * 186, 274, 90, 10, 5);
          }
        })
      );
      bs.position.z = 0.09;
      br.add(bs);

      // AI CHIP
      const ch = grp();
      ch.add(new THREE.Mesh(slab(1.7, 1.7, 0.18, 0.14), body));
      const pm = new THREE.MeshStandardMaterial({ color: 0xc9cde6, metalness: 1, roughness: 0.3 });
      for (let s = 0; s < 4; s++) {
        for (let i = 0; i < 7; i++) {
          const pin = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.26, 0.05), pm);
          const o = -0.66 + i * 0.22;
          if (s === 0) pin.position.set(o, 0.95, 0);
          if (s === 1) {
            pin.rotation.z = Math.PI / 2;
            pin.position.set(0.95, o, 0);
          }
          if (s === 2) pin.position.set(o, -0.95, 0);
          if (s === 3) {
            pin.rotation.z = Math.PI / 2;
            pin.position.set(-0.95, o, 0);
          }
          ch.add(pin);
        }
      }
      const cs = scr(
        1.15,
        1.15,
        0.12,
        cv(256, 256, (x, w, h) => {
          x.fillStyle = '#0b0b1e';
          x.fillRect(0, 0, w, h);
          x.strokeStyle = grad(x, 0, 0, w, h);
          x.lineWidth = 5;
          x.lineCap = 'round';
          [
            [20, 60, 80, 60, 110, 90],
            [236, 60, 176, 60, 146, 90],
            [20, 196, 80, 196, 110, 166],
            [236, 196, 176, 196, 146, 166],
            [128, 12, 128, 60, 128, 80],
            [128, 244, 128, 196, 128, 176],
          ].forEach((p) => {
            x.beginPath();
            x.moveTo(p[0], p[1]);
            x.lineTo(p[2], p[3]);
            x.lineTo(p[4], p[5]);
            x.stroke();
          });
          x.fillStyle = grad(x, 0, 0, w, h);
          x.font = 'bold 96px system-ui';
          x.textAlign = 'center';
          x.textBaseline = 'middle';
          x.fillText('AI', 128, 132);
        })
      );
      cs.position.z = 0.13;
      ch.add(cs);
      const cr = rim(0, 1.76, 1.76, 0.12, 0.17);
      cr.position.z = -0.03;
      ch.add(cr);

      // LENS
      const ln = grp();
      const lm = new THREE.MeshStandardMaterial({ color: 0x1b1b30, metalness: 1, roughness: 0.25 });
      ln.add(new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.2, 24, 64), lm));
      const rg = new THREE.Mesh(
        new THREE.TorusGeometry(0.62, 0.05, 16, 64),
        new THREE.MeshBasicMaterial({ color: 0x12d8f2 })
      );
      rg.position.z = 0.08;
      ln.add(rg);
      acc.push(rg.material);
      const gl = new THREE.Mesh(
        new THREE.SphereGeometry(0.58, 48, 32),
        new THREE.MeshPhysicalMaterial({ color: 0x05050f, metalness: 1, roughness: 0.04, clearcoat: 1 })
      );
      gl.scale.z = 0.55;
      ln.add(gl);
      const ir = new THREE.Mesh(
        new THREE.TorusGeometry(0.3, 0.035, 12, 48),
        new THREE.MeshBasicMaterial({ color: 0xb44cff })
      );
      ir.position.z = 0.3;
      ln.add(ir);
      acc.push(ir.material);
      const ct = new THREE.Mesh(
        new THREE.SphereGeometry(0.09, 16, 12),
        new THREE.MeshBasicMaterial({ color: 0xffc93c })
      );
      ct.position.z = 0.32;
      ln.add(ct);

      const items = [
        [br, -0.79, 0.42, 0.62, 0.5],
        [ph, 0.82, 0.4, 0.82, 2],
        [ln, -0.7, -0.5, 0.85, 4],
        [ch, 0.68, -0.5, 0.78, 5.5],
      ];

      // dust
      const N = 90;
      const pa = new Float32Array(N * 3);
      for (let i = 0; i < N; i++) {
        pa[i * 3] = (Math.random() - 0.5) * 16;
        pa[i * 3 + 1] = (Math.random() - 0.5) * 8;
        pa[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1;
      }
      const pg = new THREE.BufferGeometry();
      pg.setAttribute('position', new THREE.BufferAttribute(pa, 3));
      const pts = new THREE.Points(
        pg,
        new THREE.PointsMaterial({
          color: 0xffffff,
          size: 0.06,
          transparent: true,
          opacity: 0.55,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        })
      );
      sc.add(pts);

      const hw = Math.tan((15 * Math.PI) / 180) * 14 * (W / H);
      const hh = 3.9;
      items.forEach((it) => {
        it[0].scale.setScalar(it[3]);
        it[0].userData.bx = it[1] * hw;
        it[0].userData.by = it[2] * hh;
        it[0].userData.ph = it[4];
      });

      let mx = 0;
      let my = 0;
      const onPointerMove = (e) => {
        mx = (e.clientX / window.innerWidth) * 2 - 1;
        my = (e.clientY / window.innerHeight) * 2 - 1;
      };
      window.addEventListener('pointermove', onPointerMove, { passive: true });

      const onResize = () => {
        host.style.display = window.innerWidth < 1180 ? 'none' : '';
      };
      window.addEventListener('resize', onResize);

      const t0 = performance.now();
      let n = 0;
      const fr = () => {
        rafId = requestAnimationFrame(fr);
        const sy = window.scrollY;
        const op = Math.max(0, 1 - sy / 560);
        host.style.opacity = op;
        if (document.hidden || op <= 0) return;
        const t = (performance.now() - t0) / 1000;
        items.forEach((it) => {
          const g = it[0];
          const u = g.userData;
          const p = u.ph;
          g.position.set(
            u.bx + mx * 0.35 * Math.sign(u.bx) * -1,
            u.by + Math.sin(t * 1.1 + p) * 0.2 + sy * 0.004,
            0
          );
          g.rotation.y = -mx * 0.45 + Math.sin(t * 0.6 + p) * 0.18 + (u.bx < 0 ? 0.35 : -0.35) + sy * 0.003;
          g.rotation.x = my * 0.25 + Math.sin(t * 0.8 + p) * 0.07;
          g.rotation.z = Math.sin(t * 0.5 + p) * 0.04;
        });
        ir.rotation.z = t * 0.8;
        rg.rotation.z = -t * 0.4;
        ct.scale.setScalar(1 + Math.sin(t * 3) * 0.25);
        pts.rotation.y = t * 0.02;
        pts.position.y = sy * 0.002;
        if (++n % 40 === 0) {
          try {
            const cs2 = getComputedStyle(document.documentElement);
            const a = cs2.getPropertyValue('--c4').trim();
            const b = cs2.getPropertyValue('--c6').trim();
            const c = cs2.getPropertyValue('--c1').trim();
            if (a) {
              neon.set(a);
              L2.color.set(a);
            }
            if (b) {
              neon2.set(b);
              L1.color.set(b);
            }
            if (c) ct.material.color.set(c);
            acc.forEach((m, i) => m.color.copy(i % 2 ? neon2 : neon));
            pts.material.color.set(b || '#ffffff');
          } catch (_) {}
        }
        ren.render(sc, cam);
      };
      fr();

      return () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('resize', onResize);
        ren.dispose();
        if (ren.domElement && ren.domElement.parentNode === host) {
          host.removeChild(ren.domElement);
        }
      };
    } catch (_) {}
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: '112px',
        height: '820px',
        pointerEvents: 'none',
        zIndex: 6,
        transition: 'opacity .2s',
      }}
    />
  );
}
