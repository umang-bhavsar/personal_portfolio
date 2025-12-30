import React, { useEffect, useRef } from "react";

type GlowAnimation = "instant" | "ease" | "spring";
type MouseGravity = "attract" | "repel";
type StarsInteractionType = "bounce" | "merge";

export interface GravityStarsBackgroundProps
  extends React.ComponentProps<"div"> {
  starsCount?: number;
  starsSize?: number;
  starsOpacity?: number;
  glowIntensity?: number;
  glowAnimation?: GlowAnimation;
  movementSpeed?: number;
  mouseInfluence?: number;
  mouseGravity?: MouseGravity;
  gravityStrength?: number;
  starsInteraction?: boolean;
  starsInteractionType?: StarsInteractionType;
}

export const GravityStarsBackground: React.FC<GravityStarsBackgroundProps> = ({
  className = "",
  starsCount = 75,
  starsSize = 2,
  starsOpacity = 0.75,
  glowIntensity = 15,
  glowAnimation = "ease",
  movementSpeed = 0.3,
  mouseInfluence = 100,
  mouseGravity = "attract",
  gravityStrength = 75,
  starsInteraction = false,
  starsInteractionType = "bounce",
  ...props
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: -9999, y: -9999, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let stars: Star[] = [];
    let viewportWidth = 0;
    let viewportHeight = 0;

    const glowEase = glowAnimation === "instant" ? 1 : glowAnimation === "spring" ? 0.35 : 0.2;
    const gravityDirection = mouseGravity === "repel" ? -1 : 1;

    class Star {
      x = 0;
      y = 0;
      vx = 0;
      vy = 0;
      size = 0;
      opacity = 0;
      glow = 0;

      constructor() {
        this.reset(true);
      }

      reset(randomVelocity = false) {
        this.x = Math.random() * viewportWidth;
        this.y = Math.random() * viewportHeight;
        this.size = Math.random() * starsSize + 1;
        this.opacity = Math.random() * starsOpacity + 0.2;
        if (randomVelocity) {
          this.vx = (Math.random() - 0.5) * 0.6;
          this.vy = (Math.random() - 0.5) * 0.6;
        }
      }

      update() {
        if (mouse.current.active) {
          const dx = mouse.current.x - this.x;
          const dy = mouse.current.y - this.y;
          const distance = Math.sqrt(dx * dx + dy * dy) || 1;
          const influence = Math.max(0, 1 - distance / mouseInfluence);
          const force = influence * gravityStrength * 0.0008 * gravityDirection;

          this.vx += (dx / distance) * force;
          this.vy += (dy / distance) * force;

          const targetGlow = influence;
          this.glow += (targetGlow - this.glow) * glowEase;
        } else {
          this.glow += (0 - this.glow) * glowEase;
        }

        this.vx += (Math.random() - 0.5) * 0.02 * movementSpeed;
        this.vy += (Math.random() - 0.5) * 0.02 * movementSpeed;

        this.vx *= 0.98;
        this.vy *= 0.98;

        this.x += this.vx * (movementSpeed * 2);
        this.y += this.vy * (movementSpeed * 2);

        if (this.x < 0) {
          this.x = 0;
          this.vx *= -0.6;
        }
        if (this.x > viewportWidth) {
          this.x = viewportWidth;
          this.vx *= -0.6;
        }
        if (this.y < 0) {
          this.y = 0;
          this.vy *= -0.6;
        }
        if (this.y > viewportHeight) {
          this.y = viewportHeight;
          this.vy *= -0.6;
        }
      }

      draw() {
        const alpha = Math.min(1, this.opacity + this.glow * 0.7);
        const radius = this.size + this.glow * 2;

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = "#111827";
        ctx.shadowBlur = glowIntensity * this.glow;
        ctx.shadowColor = "#111827";
        ctx.beginPath();
        ctx.arc(this.x, this.y, radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    const init = () => {
      stars = Array.from({ length: starsCount }, () => new Star());
    };

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      viewportWidth = window.innerWidth;
      viewportHeight = window.innerHeight;
      canvas.width = viewportWidth * dpr;
      canvas.height = viewportHeight * dpr;
      canvas.style.width = `${viewportWidth}px`;
      canvas.style.height = `${viewportHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      init();
    };

    const handleInteractions = () => {
      if (!starsInteraction) return;
      for (let i = 0; i < stars.length; i++) {
        for (let j = i + 1; j < stars.length; j++) {
          const a = stars[i];
          const b = stars[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const distance = Math.sqrt(dx * dx + dy * dy) || 1;
          const minDistance = a.size + b.size;

          if (distance < minDistance) {
            if (starsInteractionType === "merge") {
              if (a.size >= b.size) {
                a.size = Math.min(a.size + b.size * 0.15, starsSize * 3);
                b.reset();
              } else {
                b.size = Math.min(b.size + a.size * 0.15, starsSize * 3);
                a.reset();
              }
            } else {
              const angle = Math.atan2(dy, dx);
              const targetX = a.x + Math.cos(angle) * minDistance;
              const targetY = a.y + Math.sin(angle) * minDistance;
              const ax = (targetX - b.x) * 0.02;
              const ay = (targetY - b.y) * 0.02;

              a.vx -= ax;
              a.vy -= ay;
              b.vx += ax;
              b.vy += ay;
            }
          }
        }
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      stars.forEach((star) => star.update());
      handleInteractions();
      stars.forEach((star) => star.draw());
      animationFrameId = window.requestAnimationFrame(animate);
    };

    const onMouseMove = (event: MouseEvent) => {
      mouse.current = { x: event.clientX, y: event.clientY, active: true };
    };

    const onMouseLeave = () => {
      mouse.current.active = false;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseleave", onMouseLeave);

    resize();
    animate();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
      window.cancelAnimationFrame(animationFrameId);
    };
  }, [
    starsCount,
    starsSize,
    starsOpacity,
    glowIntensity,
    glowAnimation,
    movementSpeed,
    mouseInfluence,
    mouseGravity,
    gravityStrength,
    starsInteraction,
    starsInteractionType,
  ]);

  return (
    <div
      {...props}
      className={`pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
};
