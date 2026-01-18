
import React, { useRef, useEffect, useState } from 'react';

interface Particle {
  x: number;
  y: number;
  originX: number;
  originY: number;
  color: string;
  size: number;
  vx: number;
  vy: number;
  ease: number;
}

interface ParticleTextProps {
  text: string;
  fontSize?: number;
  className?: string;
  color?: string;
}

const ParticleText: React.FC<ParticleTextProps> = ({ 
  text, 
  fontSize = 120, 
  className = "",
  color = "#10b981"
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const particles = useRef<Particle[]>([]);
  const animationRef = useRef<number>(null);
  const mouse = useRef({ x: 0, y: 0, radius: 100 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const init = () => {
      particles.current = [];
      ctx.fillStyle = 'white';
      ctx.font = `900 ${fontSize}px Outfit`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, rect.width / 2, rect.height / 2);

      const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Higher gap = better performance
      const gap = 4;

      for (let y = 0; y < canvas.height; y += gap * dpr) {
        for (let x = 0; x < canvas.width; x += gap * dpr) {
          const index = (Math.floor(y) * canvas.width + Math.floor(x)) * 4;
          const alpha = pixels[index + 3];

          if (alpha > 128) {
            const posX = x / dpr;
            const posY = y / dpr;
            particles.current.push({
              x: posX,
              y: posY,
              originX: posX,
              originY: posY,
              color: color,
              size: Math.random() * 1.5 + 0.5,
              vx: 0,
              vy: 0,
              ease: 0.05 + Math.random() * 0.1,
            });
          }
        }
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, rect.width, rect.height);
      
      const particleCount = particles.current.length;
      for (let i = 0; i < particleCount; i++) {
        const p = particles.current[i];
        
        if (isHovered) {
          p.vx += (Math.random() - 0.5) * 0.4;
          p.vy += (Math.random() - 0.5) * 0.4;
          
          const dx = mouse.current.x - p.x;
          const dy = mouse.current.y - p.y;
          const distanceSq = dx * dx + dy * dy;
          if (distanceSq < 10000) { // radius^2
            const distance = Math.sqrt(distanceSq);
            const force = (100 - distance) / 100;
            const angle = Math.atan2(dy, dx);
            p.vx -= Math.cos(angle) * force * 4;
            p.vy -= Math.sin(angle) * force * 4;
          }
        } else {
          p.vx += (p.originX - p.x) * p.ease;
          p.vy += (p.originY - p.y) * p.ease;
          p.vx *= 0.8;
          p.vy *= 0.8;
        }

        p.x += p.vx;
        p.y += p.vy;

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    init();
    animate();

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.current.x = e.clientX - rect.left;
      mouse.current.y = e.clientY - rect.top;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [text, fontSize, isHovered, color]);

  return (
    <div 
      className={`relative inline-block ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ width: 'fit-content' }}
    >
      <canvas 
        ref={canvasRef} 
        className="block"
        style={{ width: '600px', height: '180px' }} 
      />
      <span className="sr-only">{text}</span>
    </div>
  );
};

export default ParticleText;
