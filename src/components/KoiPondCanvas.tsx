'use client';

import { useEffect, useRef } from 'react';

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

interface KoiFish {
  x: number;
  y: number;
  angle: number;
  targetAngle: number;
  speed: number;
  baseSpeed: number;
  size: number;
  phase: number;
  turnTimer: number;
  variant: 'kohaku' | 'tancho' | 'sanke' | 'showa';
  trail: { x: number; y: number }[];
}

interface Minnow {
  x: number;
  y: number;
  angle: number;
  speed: number;
  size: number;
  phase: number;
}

export interface PondRippleTrigger {
  id: number;
  x?: number;
  y?: number;
}

interface KoiPondCanvasProps {
  rippleTrigger?: PondRippleTrigger | null;
}

const SEGMENTS = 12;

export default function KoiPondCanvas({ rippleTrigger }: KoiPondCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const ripplesRef = useRef<Ripple[]>([]);

  useEffect(() => {
    if (!rippleTrigger) return;
    const w = typeof window !== 'undefined' ? window.innerWidth : 1200;
    const h = typeof window !== 'undefined' ? window.innerHeight : 800;
    const cx = rippleTrigger.x ?? w * 0.42;
    const cy = rippleTrigger.y ?? h * 0.28;
    ripplesRef.current.push(
      { x: cx, y: cy, radius: 10, maxRadius: 190, alpha: 0.34 },
      { x: cx, y: cy, radius: 2, maxRadius: 120, alpha: 0.24 }
    );
  }, [rippleTrigger]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const makeKoi = (
      xFrac: number,
      yFrac: number,
      angle: number,
      size: number,
      variant: KoiFish['variant'],
      speed: number
    ): KoiFish => {
      const x = width * xFrac;
      const y = height * yFrac;
      const trail = Array.from({ length: SEGMENTS }, (_, i) => ({
        x: x - Math.cos(angle) * i * (size * 0.18),
        y: y - Math.sin(angle) * i * (size * 0.18),
      }));
      return {
        x,
        y,
        angle,
        targetAngle: angle,
        speed,
        baseSpeed: speed,
        size,
        phase: Math.random() * Math.PI * 2,
        turnTimer: 90 + Math.random() * 140,
        variant,
        trail,
      };
    };

    const kois: KoiFish[] = [
      makeKoi(0.16, 0.64, -0.35, 58, 'tancho', 0.68),
      makeKoi(0.79, 0.56, -2.25, 62, 'kohaku', 0.62),
      makeKoi(0.64, 0.44, 1.9, 50, 'sanke', 0.56),
      makeKoi(0.42, 0.48, -0.78, 54, 'showa', 0.58),
    ];

    const schoolCenter = { x: width * 0.16, y: height * 0.25, angle: 0.4 };
    const minnows: Minnow[] = Array.from({ length: 11 }, (_, i) => ({
      x: schoolCenter.x + (Math.random() - 0.5) * 90,
      y: schoolCenter.y + (Math.random() - 0.5) * 75,
      angle: -0.6 + (Math.random() - 0.5) * 0.8,
      speed: 0.85 + (i % 4) * 0.12,
      size: 6.5 + (i % 3) * 1.4,
      phase: Math.random() * Math.PI * 2,
    }));

    const onPointerDown = (e: PointerEvent) => {
      ripplesRef.current.push({
        x: e.clientX,
        y: e.clientY,
        radius: 6,
        maxRadius: 150,
        alpha: 0.26,
      });
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointerdown', onPointerDown, { passive: true });

    const drawKoi = (koi: KoiFish, shadowOffset = false) => {
      const pts = koi.trail;
      const s = koi.size;

      ctx.save();
      if (shadowOffset) {
        ctx.translate(10, 18);
      }

      // Caudal (tail) fin
      const tailBase = pts[pts.length - 3];
      const tailTip = pts[pts.length - 1];
      const tailAngle = Math.atan2(tailTip.y - tailBase.y, tailTip.x - tailBase.x);
      const sway = Math.sin(koi.phase * 1.4) * 0.26;

      ctx.save();
      ctx.translate(tailTip.x, tailTip.y);
      ctx.rotate(tailAngle + sway);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(s * 0.24, -s * 0.24, s * 0.42, -s * 0.18);
      ctx.quadraticCurveTo(s * 0.28, 0, s * 0.42, s * 0.18);
      ctx.quadraticCurveTo(s * 0.24, s * 0.24, 0, 0);
      ctx.closePath();
      ctx.fillStyle = shadowOffset ? 'rgba(0, 0, 0, 0.32)' : 'rgba(206, 213, 222, 0.34)';
      ctx.fill();
      ctx.restore();

      // Pectoral fins
      const shoulder = pts[2];
      const neck = pts[1];
      const headAngle = Math.atan2(neck.y - shoulder.y, neck.x - shoulder.x);
      const finFlutter = Math.sin(koi.phase * 0.9) * 0.14;

      for (const side of [-1, 1]) {
        ctx.save();
        ctx.translate(shoulder.x, shoulder.y);
        ctx.rotate(headAngle + side * (1.05 + finFlutter));
        ctx.beginPath();
        ctx.ellipse(s * 0.14, 0, s * 0.22, s * 0.085, 0, 0, Math.PI * 2);
        ctx.fillStyle = shadowOffset ? 'rgba(0, 0, 0, 0.28)' : 'rgba(216, 222, 230, 0.28)';
        ctx.fill();
        ctx.restore();
      }

      // Build organic body silhouette from spine segments
      const leftPts: { x: number; y: number }[] = [];
      const rightPts: { x: number; y: number }[] = [];
      const profile = [0.16, 0.23, 0.26, 0.25, 0.22, 0.19, 0.155, 0.12, 0.09, 0.065, 0.045, 0.025];

      for (let i = 0; i < pts.length; i++) {
        const curr = pts[i];
        const prev = pts[Math.max(0, i - 1)];
        const next = pts[Math.min(pts.length - 1, i + 1)];
        const tangent = Math.atan2(next.y - prev.y, next.x - prev.x);
        const normal = tangent + Math.PI / 2;
        const halfW = s * profile[i];
        leftPts.push({ x: curr.x + Math.cos(normal) * halfW, y: curr.y + Math.sin(normal) * halfW });
        rightPts.push({ x: curr.x - Math.cos(normal) * halfW, y: curr.y - Math.sin(normal) * halfW });
      }

      const noseX = pts[0].x + Math.cos(koi.angle) * (s * 0.16);
      const noseY = pts[0].y + Math.sin(koi.angle) * (s * 0.16);

      ctx.beginPath();
      ctx.moveTo(noseX, noseY);
      for (let i = 0; i < leftPts.length; i++) {
        ctx.lineTo(leftPts[i].x, leftPts[i].y);
      }
      for (let i = rightPts.length - 1; i >= 0; i--) {
        ctx.lineTo(rightPts[i].x, rightPts[i].y);
      }
      ctx.closePath();

      if (shadowOffset) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
        ctx.fill();
        ctx.restore();
        return;
      }

      // Base pearl/ivory body fill with gentle depth gradient
      const bodyGrad = ctx.createLinearGradient(pts[0].x, pts[0].y, tailTip.x, tailTip.y);
      if (koi.variant === 'showa') {
        bodyGrad.addColorStop(0, '#c8ccd2');
        bodyGrad.addColorStop(0.5, '#9ea4ad');
        bodyGrad.addColorStop(1, '#585e68');
      } else {
        bodyGrad.addColorStop(0, '#dcdfe4');
        bodyGrad.addColorStop(0.55, '#b6bcc5');
        bodyGrad.addColorStop(1, '#79818c');
      }
      ctx.fillStyle = bodyGrad;
      ctx.fill();

      // Clip markings inside body silhouette
      ctx.save();
      ctx.clip();

      if (koi.variant === 'tancho') {
        // Iconic crimson crown circle on head
        ctx.beginPath();
        ctx.arc(pts[1].x, pts[1].y, s * 0.145, 0, Math.PI * 2);
        ctx.fillStyle = '#c4452b';
        ctx.fill();
      } else if (koi.variant === 'kohaku') {
        // Warm vermilion dorsal patches
        ctx.fillStyle = '#c86026';
        ctx.beginPath();
        ctx.ellipse(pts[2].x, pts[2].y, s * 0.29, s * 0.22, koi.angle, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(pts[6].x, pts[6].y, s * 0.22, s * 0.16, koi.angle + 0.2, 0, Math.PI * 2);
        ctx.fill();
      } else if (koi.variant === 'sanke') {
        // Vermilion + sumi charcoal spots
        ctx.fillStyle = '#bd5824';
        ctx.beginPath();
        ctx.ellipse(pts[2].x, pts[2].y, s * 0.26, s * 0.2, koi.angle, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1b1f25';
        ctx.beginPath();
        ctx.arc(pts[5].x, pts[5].y + s * 0.04, s * 0.085, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(pts[8].x, pts[8].y - s * 0.03, s * 0.06, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Showa: deep vermilion saddle + ink markings
        ctx.fillStyle = '#b95322';
        ctx.beginPath();
        ctx.ellipse(pts[3].x, pts[3].y, s * 0.34, s * 0.22, koi.angle, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#181b20';
        ctx.beginPath();
        ctx.ellipse(pts[7].x, pts[7].y, s * 0.18, s * 0.11, koi.angle, 0, Math.PI * 2);
        ctx.fill();
      }

      // Dorsal subtle sheen
      ctx.beginPath();
      ctx.moveTo(pts[1].x, pts[1].y);
      for (let i = 2; i < pts.length - 2; i++) {
        ctx.lineTo(pts[i].x, pts[i].y);
      }
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
      ctx.lineWidth = s * 0.055;
      ctx.lineCap = 'round';
      ctx.stroke();
      ctx.restore();

      // Subtle dark eyes near snout
      const eyeBase = pts[0];
      const perp = koi.angle + Math.PI / 2;
      for (const side of [-1, 1]) {
        const ex = eyeBase.x + Math.cos(perp) * (s * 0.13) * side;
        const ey = eyeBase.y + Math.sin(perp) * (s * 0.13) * side;
        ctx.beginPath();
        ctx.arc(ex, ey, Math.max(1.6, s * 0.032), 0, Math.PI * 2);
        ctx.fillStyle = '#0d1014';
        ctx.fill();
      }

      ctx.restore();
    };

    const drawMinnow = (m: Minnow) => {
      ctx.save();
      ctx.translate(m.x, m.y);
      ctx.rotate(m.angle);
      const wag = Math.sin(m.phase) * 2.2;
      ctx.beginPath();
      ctx.ellipse(0, 0, m.size, m.size * 0.28, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(176, 184, 196, 0.42)';
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-m.size, 0);
      ctx.lineTo(-m.size * 1.65, -m.size * 0.34 + wag);
      ctx.lineTo(-m.size * 1.65, m.size * 0.34 + wag);
      ctx.closePath();
      ctx.fillStyle = 'rgba(150, 158, 170, 0.3)';
      ctx.fill();
      ctx.restore();
    };

    let rafId = 0;

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      // Update & draw gentle school of minnows
      schoolCenter.angle += 0.004;
      const sx = width * 0.15 + Math.cos(schoolCenter.angle * 0.7) * 70;
      const sy = height * 0.28 + Math.sin(schoolCenter.angle * 0.9) * 55;

      for (const m of minnows) {
        if (!reducedMotion) {
          m.phase += 0.16;
          const dx = sx - m.x;
          const dy = sy - m.y;
          const desired = Math.atan2(dy, dx) + Math.sin(m.phase * 0.2) * 0.45;
          let diff = desired - m.angle;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          m.angle += diff * 0.035;
          m.x += Math.cos(m.angle) * m.speed;
          m.y += Math.sin(m.angle) * m.speed;
        }
        drawMinnow(m);
      }

      // Update & draw koi (shadows first, then bodies)
      for (const koi of kois) {
        if (!reducedMotion) {
          koi.phase += 0.075;
          koi.turnTimer -= 1;
          if (koi.turnTimer <= 0) {
            koi.targetAngle = koi.angle + (Math.random() - 0.5) * 1.3;
            koi.turnTimer = 110 + Math.random() * 170;
          }

          // Gently steer back inside the pond margin
          const margin = 110;
          if (koi.x < margin || koi.x > width - margin || koi.y < margin || koi.y > height - margin) {
            const toCenter = Math.atan2(height * 0.52 - koi.y, width * 0.5 - koi.x);
            koi.targetAngle = toCenter + (Math.random() - 0.5) * 0.5;
          }

          let diff = koi.targetAngle - koi.angle;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          koi.angle += diff * 0.016;

          koi.x += Math.cos(koi.angle) * koi.speed;
          koi.y += Math.sin(koi.angle) * koi.speed;

          // Update articulated spine chain
          koi.trail[0] = { x: koi.x, y: koi.y };
          const segLen = koi.size * 0.175;
          for (let i = 1; i < koi.trail.length; i++) {
            const prev = koi.trail[i - 1];
            const curr = koi.trail[i];
            const dx = curr.x - prev.x;
            const dy = curr.y - prev.y;
            const dist = Math.hypot(dx, dy) || 0.001;
            const sway = Math.sin(koi.phase - i * 0.52) * (i * 0.22);
            const perpX = -dy / dist;
            const perpY = dx / dist;
            koi.trail[i] = {
              x: prev.x + (dx / dist) * segLen + perpX * sway * 0.18,
              y: prev.y + (dy / dist) * segLen + perpY * sway * 0.18,
            };
          }
        }
        drawKoi(koi, true);
      }

      for (const koi of kois) {
        drawKoi(koi, false);
      }

      // Draw expanding concentric pond ripples
      const nextRipples: Ripple[] = [];
      for (const r of ripplesRef.current) {
        r.radius += 2.2;
        r.alpha *= 0.968;
        if (r.radius < r.maxRadius && r.alpha > 0.01) {
          ctx.beginPath();
          ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(216, 224, 236, ${r.alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
          nextRipples.push(r);
        }
      }
      ripplesRef.current = nextRipples;

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none opacity-80"
    />
  );
}
