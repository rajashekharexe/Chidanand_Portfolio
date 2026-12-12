import { useEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';

interface TiltFrameProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  glare?: boolean;
}

/**
 * Tactile GPU-accelerated 3D perspective tilt wrapper with subtle daylight specular sheen.
 * Automatically disables on touch devices and prefers-reduced-motion.
 */
export function TiltFrame({
  children,
  className = '',
  maxTilt = 6,
  glare = true,
}: TiltFrameProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const rxRef = useRef<gsap.QuickToFunc | null>(null);
  const ryRef = useRef<gsap.QuickToFunc | null>(null);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;

    rxRef.current = gsap.quickTo(el, 'rotationX', { duration: 0.45, ease: 'power3.out' });
    ryRef.current = gsap.quickTo(el, 'rotationY', { duration: 0.45, ease: 'power3.out' });
  }, []);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = frameRef.current;
    if (!el || !rxRef.current || !ryRef.current) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(rect.width, 1);
    const py = (e.clientY - rect.top) / Math.max(rect.height, 1);

    rxRef.current((0.5 - py) * maxTilt);
    ryRef.current((px - 0.5) * maxTilt);

    if (glare && glareRef.current) {
      glareRef.current.style.opacity = '1';
      glareRef.current.style.background = `radial-gradient(circle at ${px * 100}% ${py * 100}%, oklch(100% 0 0 / 0.24), transparent 58%)`;
    }
  };

  const handleLeave = () => {
    rxRef.current?.(0);
    ryRef.current?.(0);
    if (glareRef.current) {
      glareRef.current.style.opacity = '0';
    }
  };

  return (
    <div style={{ perspective: '1100px' }}>
      <div
        ref={frameRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className={`relative will-change-transform ${className}`}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {children}
        {glare && (
          <div
            ref={glareRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0 transition-opacity duration-300"
          />
        )}
      </div>
    </div>
  );
}
