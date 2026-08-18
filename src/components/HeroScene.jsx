// ============================================================================
// NAVRATRI RAMZAT - TRANSPARENT OVERLAY PARTICLES CANVAS
// Overlays subtle floating warm sparkles on top of the watercolor background image
// ============================================================================

import React, { useRef, useEffect } from 'react';

export default function HeroScene({ isPlaying }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    // Warm golden particles
    const particles = Array.from({ length: 50 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 2.5 + 1.0,
      speedY: -(Math.random() * 0.4 + 0.15),
      alpha: Math.random() * 0.7 + 0.3
    }));

    const render = () => {
      const w = canvas.width;
      const h = canvas.height;
      
      // CLEAR ENTIRE CANVAS TO TRANSPARENT (Do NOT cover background image!)
      ctx.clearRect(0, 0, w, h);

      // Subtle Sweeping Festival Light Beams
      const beamTime = Date.now() * 0.0008;
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      for (let i = -2; i <= 2; i++) {
        const beamAngle = Math.sin(beamTime + i) * 0.2 + (i * 0.25);
        const grad = ctx.createLinearGradient(w / 2, h, w / 2 + Math.tan(beamAngle) * h, 0);
        grad.addColorStop(0, 'transparent');
        grad.addColorStop(0.5, 'rgba(251, 191, 36, 0.08)');
        grad.addColorStop(1, 'transparent');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(w / 2 + i * 60, h);
        ctx.lineTo(w / 2 + Math.tan(beamAngle) * h - 120, 0);
        ctx.lineTo(w / 2 + Math.tan(beamAngle) * h + 120, 0);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // Floating Sparkle Particles
      particles.forEach(p => {
        p.y += p.speedY;
        if (p.y < 0) p.y = h;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(254, 240, 138, ${p.alpha})`;
        ctx.shadowColor = '#fbbf24';
        ctx.shadowBlur = 6;
        ctx.fill();
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [isPlaying]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 2,
        pointerEvents: 'none'
      }}
    />
  );
}
