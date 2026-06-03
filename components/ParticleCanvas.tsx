"use client";
import { useEffect, useRef } from "react";

export function ParticleCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const c2d = canvas.getContext("2d") as CanvasRenderingContext2D;

    let W = 0, H = 0;
    let animId: number;
    let mouse = { x: 0, y: 0 };
    let t = 0;

    const resize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
      mouse.x = W / 2;
      mouse.y = H / 2;
    };
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", e => { mouse.x = e.clientX; mouse.y = e.clientY; });

    // Stars
    const STARS = Array.from({ length: 160 }, () => ({
      x: Math.random() * 2 - 1, // normalized -1..1
      y: Math.random() * 2 - 1,
      z: Math.random(),
      r: Math.random() * 1.2 + 0.2,
      a: Math.random() * 0.6 + 0.2,
      hue: [150, 200, 260, 170][Math.floor(Math.random() * 4)],
    }));

    // Floating orbs
    const ORBS = Array.from({ length: 5 }, (_, i) => ({
      x: (i / 5 + 0.1) * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.2,
      r: 60 + Math.random() * 120,
      hue: [150, 200, 260, 280, 170][i],
    }));

    function drawPerspectiveGrid() {
      const cx = W / 2 + (mouse.x - W / 2) * 0.02;
      const vy = H * 0.55 + (mouse.y - H / 2) * 0.01;
      const COLS = 16, ROWS = 12;
      const gw = W * 2.5, gh = H * 2.2;
      const fov = 480;

      const proj = (xw: number, zw: number) => {
        const s = fov / (fov + Math.max(zw, 1));
        return { x: cx + xw * s, y: vy + (zw - gh * 0.48) * s * 0.52 };
      };

      const scroll = (t * 0.5) % (gh / ROWS);

      for (let i = 0; i <= COLS; i++) {
        const xw = (i / COLS - 0.5) * gw;
        const z0 = scroll;
        const z1 = scroll + gh;
        const p0 = proj(xw, z0), p1 = proj(xw, z1);
        const grad = c2d.createLinearGradient(p0.x, p0.y, p1.x, p1.y);
        grad.addColorStop(0, "rgba(0,255,136,0)");
        grad.addColorStop(0.3, "rgba(0,255,136,0.1)");
        grad.addColorStop(0.65, "rgba(0,255,136,0.07)");
        grad.addColorStop(1, "rgba(0,255,136,0)");
        c2d.strokeStyle = grad;
        c2d.lineWidth = 0.6;
        c2d.beginPath();
        c2d.moveTo(p0.x, p0.y);
        c2d.lineTo(p1.x, p1.y);
        c2d.stroke();
      }

      for (let j = 0; j <= ROWS; j++) {
        const zw = j / ROWS * gh + scroll;
        const s = fov / (fov + Math.max(zw, 1));
        const alpha = Math.max(0, Math.min(0.13, s * 0.45 - 0.02));
        const lx0 = proj(-gw / 2, zw);
        const lx1 = proj(gw / 2, zw);
        c2d.strokeStyle = `rgba(0,255,136,${alpha})`;
        c2d.lineWidth = 0.5;
        c2d.beginPath();
        c2d.moveTo(lx0.x, lx0.y);
        c2d.lineTo(lx1.x, lx1.y);
        c2d.stroke();
      }
    }

    function tick() {
      c2d.clearRect(0, 0, W, H);
      t++;

      // Deep space background
      const bg = c2d.createRadialGradient(W / 2, H * 0.35, 0, W / 2, H * 0.35, W * 0.9);
      bg.addColorStop(0, "#050d1e");
      bg.addColorStop(0.4, "#030910");
      bg.addColorStop(1, "#010306");
      c2d.fillStyle = bg;
      c2d.fillRect(0, 0, W, H);

      // Floating nebula orbs
      for (const orb of ORBS) {
        orb.x += orb.vx + (mouse.x - W / 2) * 0.00006;
        orb.y += orb.vy + (mouse.y - H / 2) * 0.00006;
        if (orb.x < -orb.r) orb.x = W + orb.r;
        if (orb.x > W + orb.r) orb.x = -orb.r;
        if (orb.y < -orb.r) orb.y = H + orb.r;
        if (orb.y > H + orb.r) orb.y = -orb.r;
        const g = c2d.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.r);
        g.addColorStop(0, `hsla(${orb.hue}, 100%, 60%, 0.04)`);
        g.addColorStop(1, "transparent");
        c2d.fillStyle = g;
        c2d.beginPath();
        c2d.arc(orb.x, orb.y, orb.r, 0, Math.PI * 2);
        c2d.fill();
      }

      // Grid
      drawPerspectiveGrid();

      // Stars / particles
      for (const s of STARS) {
        const px = (s.x + 1) / 2 * W + (mouse.x - W / 2) * 0.004 * (1 - s.z);
        const py = (s.y + 1) / 2 * H + (mouse.y - H / 2) * 0.004 * (1 - s.z);
        const sz = s.r * (0.3 + s.z * 0.7);
        c2d.beginPath();
        c2d.arc(px, py, sz, 0, Math.PI * 2);
        c2d.fillStyle = `hsla(${s.hue}, 90%, 75%, ${s.a * (0.5 + s.z * 0.5)})`;
        c2d.fill();
      }

      // Connections
      for (let i = 0; i < STARS.length; i++) {
        for (let j = i + 1; j < STARS.length; j++) {
          const ai = STARS[i], bi = STARS[j];
          const px1 = (ai.x + 1) / 2 * W, py1 = (ai.y + 1) / 2 * H;
          const px2 = (bi.x + 1) / 2 * W, py2 = (bi.y + 1) / 2 * H;
          const d = Math.hypot(px1 - px2, py1 - py2);
          if (d < 90) {
            c2d.strokeStyle = `rgba(0,255,136,${(1 - d / 90) * 0.055})`;
            c2d.lineWidth = 0.5;
            c2d.beginPath();
            c2d.moveTo(px1, py1);
            c2d.lineTo(px2, py2);
            c2d.stroke();
          }
        }
      }

      animId = requestAnimationFrame(tick);
    }
    tick();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas ref={ref} style={{
      position: "fixed", inset: 0, zIndex: 0, display: "block", pointerEvents: "none",
    }} />
  );
}
