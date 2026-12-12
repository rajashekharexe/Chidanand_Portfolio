import { useRef, type ButtonHTMLAttributes, type AnchorHTMLAttributes, type ReactNode } from 'react';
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

export function MagneticButton(props: ButtonProps | AnchorProps) {
  const outerRef = useRef<HTMLElement | null>(null);
  const innerRef = useRef<HTMLSpanElement | null>(null);

  const strength = props.strength ?? 0.28;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = outerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;

    gsap.to(el, {
      x: relX * strength,
      y: relY * strength,
      duration: 0.45,
      ease: 'power3.out',
    });

    if (innerRef.current) {
      gsap.to(innerRef.current, {
        x: relX * (strength * 0.45),
        y: relY * (strength * 0.45),
        duration: 0.45,
        ease: 'power3.out',
      });
    }
  };

  const handleMouseEnter = () => {
    soundEngine.playTick();
  };

  const handleMouseLeave = () => {
    if (outerRef.current) {
      gsap.to(outerRef.current, {
        x: 0,
        y: 0,
        duration: 0.65,
        ease: 'elastic.out(1, 0.45)',
      });
    }
    if (innerRef.current) {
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
