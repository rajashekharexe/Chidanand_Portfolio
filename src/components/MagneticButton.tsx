import { useEffect, useRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from 'react';
import gsap from 'gsap';
import { soundEngine } from '../utils/soundEngine';

interface BaseProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  cursorLabel?: string;
}

type ButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    as?: 'button';
  };

type AnchorProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    as: 'a';
  };

/**
 * Tactile spring-physics magnetic button using pre-allocated gsap.quickTo
 * (zero tween churn on mousemove) with crisp letterpress detent on press.
 */
export function MagneticButton(props: ButtonProps | AnchorProps) {
  const outerRef = useRef<HTMLElement | null>(null);
  const innerRef = useRef<HTMLSpanElement | null>(null);

  const qOuterX = useRef<gsap.QuickToFunc | null>(null);
  const qOuterY = useRef<gsap.QuickToFunc | null>(null);
  const qInnerX = useRef<gsap.QuickToFunc | null>(null);
  const qInnerY = useRef<gsap.QuickToFunc | null>(null);

  const strength = props.strength ?? 0.28;

  useEffect(() => {
    const el = outerRef.current;
    const inner = innerRef.current;
    if (!el) return;
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;

    qOuterX.current = gsap.quickTo(el, 'x', { duration: 0.42, ease: 'power3.out' });
    qOuterY.current = gsap.quickTo(el, 'y', { duration: 0.42, ease: 'power3.out' });
    if (inner) {
      qInnerX.current = gsap.quickTo(inner, 'x', { duration: 0.42, ease: 'power3.out' });
      qInnerY.current = gsap.quickTo(inner, 'y', { duration: 0.42, ease: 'power3.out' });
    }
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = outerRef.current;
    if (!el || !qOuterX.current || !qOuterY.current) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;

    qOuterX.current(relX * strength);
    qOuterY.current(relY * strength);
    qInnerX.current?.(relX * (strength * 0.45));
    qInnerY.current?.(relY * (strength * 0.45));
  };

  const handleMouseEnter = () => {
    soundEngine.playTick();
  };

  const handlePointerDown = () => {
    soundEngine.playPress();
    if (outerRef.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.to(outerRef.current, { scale: 0.96, duration: 0.12, ease: 'power2.out' });
    }
  };

  const handlePointerUp = () => {
    if (outerRef.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.to(outerRef.current, { scale: 1, duration: 0.4, ease: 'elastic.out(1, 0.5)' });
    }
  };

  const handleMouseLeave = () => {
    if (outerRef.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.to(outerRef.current, {
        x: 0,
        y: 0,
        scale: 1,
        duration: 0.65,
        ease: 'elastic.out(1, 0.45)',
      });
    }
    if (innerRef.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.to(innerRef.current, {
        x: 0,
        y: 0,
        duration: 0.65,
        ease: 'elastic.out(1, 0.45)',
      });
    }
  };

  if (props.as === 'a') {
    const { as: _as, children, className = '', strength: _s, cursorLabel, ...rest } = props;
    return (
      <a
        ref={(node) => {
          outerRef.current = node;
        }}
        data-cursor={cursorLabel}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onMouseLeave={handleMouseLeave}
        className={`inline-flex items-center justify-center cursor-pointer transition-colors duration-300 ${className}`}
        {...rest}
      >
        <span ref={innerRef} className="inline-flex items-center justify-center gap-2.5">
          {children}
        </span>
      </a>
    );
  }

  const { as: _as, children, className = '', strength: _s, cursorLabel, type = 'button', ...rest } = props;
  return (
    <button
      ref={(node) => {
        outerRef.current = node;
      }}
      type={type}
      data-cursor={cursorLabel}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onMouseLeave={handleMouseLeave}
      className={`inline-flex items-center justify-center cursor-pointer transition-colors duration-300 ${className}`}
      {...rest}
    >
      <span ref={innerRef} className="inline-flex items-center justify-center gap-2.5">
        {children}
      </span>
    </button>
  );
}
