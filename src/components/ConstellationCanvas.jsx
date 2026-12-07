import { useEffect, useRef } from 'react';

export default function ConstellationCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    const ripples = [];
    const mouse = { x: null, y: null, active: false };
    let animId = 0;

    function getPalette() {
      const isLight = document.body.classList.contains('light');
      return isLight
        ? {
            dots: ['#6ab500', '#0284c7', '#6366f1'],
            webRgb: '106, 181, 0',
            linkRgb: '99, 102, 241',
            cursorRgb: '106, 181, 0',
            dotAlpha: 0.75,
            linkAlpha: 0.24,
            cursorAlpha: 0.55,
          }
        : {
            dots: ['#c8f135', '#22d3ee', '#a78bfa'],
            webRgb: '200, 241, 53',
            linkRgb: '56, 189, 248',
            cursorRgb: '200, 241, 53',
            dotAlpha: 0.88,
            linkAlpha: 0.28,
            cursorAlpha: 0.68,
          };
    }

    function createParticle() {
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.25 + Math.random() * 0.55;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        baseVx: Math.cos(angle) * speed,
        baseVy: Math.sin(angle) * speed,
        r: 1.7 + Math.random() * 1.7,
        colorIdx: Math.floor(Math.random() * 3),
      };
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = Math.min(115, Math.max(48, Math.floor((width * height) / 14500)));
      while (particles.length < targetCount) {
        particles.push(createParticle());
      }
      if (particles.length > targetCount) {
        particles.length = targetCount;
      }
    }

    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const onMouseLeave = () => {
      mouse.active = false;
    };

    const onClick = (e) => {
      const cx = e.clientX;
      const cy = e.clientY;
      ripples.push({ x: cx, y: cy, r: 6, alpha: 0.7 });
      if (ripples.length > 4) ripples.shift();

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const dx = p.x - cx;
        const dy = p.y - cy;
        const dist = Math.hypot(dx, dy);
        if (dist > 0 && dist < 190) {
          const force = (1 - dist / 190) * 4.2;
          p.vx += (dx / dist) * force;
          p.vy += (dy / dist) * force;
        }
      }
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('click', onClick);

    function animate() {
      animId = requestAnimationFrame(animate);
      ctx.clearRect(0, 0, width, height);

      const pal = getPalette();
      const linkDist = 140;
      const cursorDist = 195;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (mouse.active && mouse.x !== null) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 45 && dist < cursorDist) {
            const pull = (1 - dist / cursorDist) * 0.045;
            p.vx += (dx / dist) * pull;
            p.vy += (dy / dist) * pull;
          }
        }

        p.vx += (p.baseVx - p.vx) * 0.02;
        p.vy += (p.baseVy - p.vy) * 0.02;
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -10) p.x = width + 10;
        else if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        else if (p.y > height + 10) p.y = -10;

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < linkDist * linkDist) {
            const dist = Math.sqrt(distSq);
            const alpha = (1 - dist / linkDist) * pal.linkAlpha;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${pal.linkRgb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        if (mouse.active && mouse.x !== null) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < cursorDist * cursorDist) {
            const dist = Math.sqrt(distSq);
            const alpha = (1 - dist / cursorDist) * pal.cursorAlpha;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${pal.cursorRgb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.25;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        ctx.beginPath();
        ctx.globalAlpha = pal.dotAlpha;
        ctx.fillStyle = pal.dots[p.colorIdx];
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (mouse.active && mouse.x !== null) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(${pal.webRgb}, 0.28)`;
        ctx.lineWidth = 1.2;
        ctx.arc(mouse.x, mouse.y, 12, 0, Math.PI * 2);
        ctx.stroke();
      }

      for (let r = ripples.length - 1; r >= 0; r--) {
        const rp = ripples[r];
        rp.r += 4.5;
        rp.alpha *= 0.94;
        ctx.beginPath();
        ctx.strokeStyle = `rgba(${pal.webRgb}, ${rp.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.6;
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.stroke();
        if (rp.alpha < 0.03) ripples.splice(r, 1);
      }
    }

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('click', onClick);
    };
  }, []);

  return <canvas id="bg3dCanvas" ref={canvasRef} />;
}
