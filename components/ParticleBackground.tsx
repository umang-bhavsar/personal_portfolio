
import React, { useEffect, useRef } from 'react';

interface GravityStarsProps {
  starsCount?: number;
  starsSize?: number;
  starsOpacity?: number;
  glowIntensity?: number;
  mouseInfluence?: number;
  gravityStrength?: number;
  orbitalVelocity?: number;
}

const GravityStarsBackground: React.FC<GravityStarsProps> = ({
  starsCount = 250,
  starsSize = 3,
  starsOpacity = 0.5,
  glowIntensity = 25,
  mouseInfluence = 350,
  gravityStrength = 0.4, // Higher pull
  orbitalVelocity = 0.15, // Swirling speed
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: -1000, y: -1000, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let stars: Star[] = [];
    let animationFrameId: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      init();
    };

    class Star {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
      baseOpacity: number;

      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.size = Math.random() * starsSize + 1;
        this.baseOpacity = Math.random() * starsOpacity + 0.2;
        
        const colors = ['#0f172a', '#1e1b4b', '#312e81', '#4338ca', '#6366f1'];
        this.color = colors[Math.floor(Math.random() * colors.length)];
      }

      update() {
        if (mouse.current.active) {
          const dx = mouse.current.x - this.x;
          const dy = mouse.current.y - this.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < mouseInfluence) {
            // Normalize direction
            const nx = dx / distance;
            const ny = dy / distance;
            
            // Influence factor (stronger when closer)
            const influence = (1 - distance / mouseInfluence);
            
            // 1. Gravity (Pull toward center)
            this.vx += nx * influence * gravityStrength;
            this.vy += ny * influence * gravityStrength;

            // 2. Swirl/Vortex (Perpendicular movement)
            // This creates the "rotating" effect around the cursor
            this.vx += -ny * influence * orbitalVelocity * 15;
            this.vy += nx * influence * orbitalVelocity * 15;
          }
        }

        // Apply friction/damping to prevent infinite acceleration
        this.vx *= 0.95;
        this.vy *= 0.95;

        // Apply constant slight drift
        this.vx += (Math.random() - 0.5) * 0.02;
        this.vy += (Math.random() - 0.5) * 0.02;

        this.x += this.vx;
        this.y += this.vy;

        // Boundary bounce with damping
        if (this.x < 0) { this.x = 0; this.vx *= -0.5; }
        if (this.x > canvas.width) { this.x = canvas.width; this.vx *= -0.5; }
        if (this.y < 0) { this.y = 0; this.vy *= -0.5; }
        if (this.y > canvas.height) { this.y = canvas.height; this.vy *= -0.5; }
      }

      draw() {
        if (!ctx) return;

        const dx = mouse.current.x - this.x;
        const dy = mouse.current.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const influence = Math.max(0, 1 - distance / (mouseInfluence * 0.8));

        // Interaction styles
        const currentSize = this.size + (influence * 4);
        const currentOpacity = Math.min(1, this.baseOpacity + influence * 0.7);

        ctx.save();
        ctx.translate(this.x, this.y);
        
        if (influence > 0.2) {
          ctx.shadowBlur = influence * glowIntensity;
          ctx.shadowColor = this.color;
        }

        ctx.globalAlpha = currentOpacity;
        ctx.fillStyle = influence > 0.4 ? '#000000' : this.color;
        
        ctx.beginPath();
        ctx.arc(0, 0, currentSize, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    const init = () => {
      stars = [];
      for (let i = 0; i < starsCount; i++) {
        stars.push(new Star());
      }
    };

    const animate = () => {
      // Very slight trail for fluid motion
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      stars.forEach(s => {
        s.update();
        s.draw();
      });
      animationFrameId = requestAnimationFrame(animate);
    };

    const onMouseMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY, active: true };
    };

    const onMouseLeave = () => {
      mouse.current.active = false;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseleave', onMouseLeave);
    
    resize();
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [starsCount, starsSize, starsOpacity, glowIntensity, mouseInfluence, gravityStrength, orbitalVelocity]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[-1]"
      style={{ background: '#ffffff' }}
    />
  );
};

export default GravityStarsBackground;
