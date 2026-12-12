import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const visibleRef = useRef(false);
  const lastLabelRef = useRef('');
  const [cursorLabel, setCursorLabel] = useState('');
  const [isEnabled, setIsEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setIsEnabled(true);
    document.body.classList.add('custom-cursor-active');

    return () => {
      document.body.classList.remove('custom-cursor-active');
    };
  }, []);

  useEffect(() => {
    if (!isEnabled) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const xDot = gsap.quickTo(dot, 'x', { duration: 0.1, ease: 'power3.out', force3D: true });
    const yDot = gsap.quickTo(dot, 'y', { duration: 0.1, ease: 'power3.out', force3D: true });
    const xRing = gsap.quickTo(ring, 'x', { duration: 0.32, ease: 'power3.out', force3D: true });
    const yRing = gsap.quickTo(ring, 'y', { duration: 0.32, ease: 'power3.out', force3D: true });

    const setOpacity = (opacity: string) => {
      dot.style.opacity = opacity;
      ring.style.opacity = opacity;
    };

    const onMove = (e: MouseEvent) => {
      if (!visibleRef.current) {
        visibleRef.current = true;
        setOpacity('1');
      }

      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);

      const target = e.target as HTMLElement | null;
      const cursorZone = target?.closest<HTMLElement>('[data-cursor]');
      let nextLabel = '';
      if (cursorZone) {
        nextLabel = cursorZone.dataset.cursor ?? '';
      } else if (target?.closest('a, button, [role="button"], input, select, textarea')) {
        nextLabel = '•';
      }

      if (nextLabel !== lastLabelRef.current) {
        lastLabelRef.current = nextLabel;
        setCursorLabel(nextLabel);
      }
    };

    const onLeave = () => {
      visibleRef.current = false;
      setOpacity('0');
    };

    const onClearLabel = () => {
      if (lastLabelRef.current !== '') {
        lastLabelRef.current = '';
        setCursorLabel('');
      }
    };

    const onScrollHide = () => {
      onClearLabel();
      if (visibleRef.current) {
        visibleRef.current = false;
        setOpacity('0');
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onClearLabel, { passive: true });
    window.addEventListener('wheel', onScrollHide, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onClearLabel);
      window.removeEventListener('wheel', onScrollHide);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [isEnabled]);

  if (!isEnabled) return null;

  const hasTextLabel = cursorLabel.length > 1;
  const isHoveringTarget = cursorLabel.length > 0;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[130] hidden md:block">
      <div
        ref={dotRef}
        className="fixed left-0 top-0 -ml-[3.5px] -mt-[3.5px] rounded-full transition-[width,height,opacity] duration-200"
        style={{
          width: hasTextLabel ? '0px' : '7px',
          height: hasTextLabel ? '0px' : '7px',
          backgroundColor: 'var(--accent-vermilion)',
          opacity: 0,
        }}
      />

      <div
        ref={ringRef}
        className="fixed left-0 top-0 flex items-center justify-center rounded-full border transition-[width,height,margin,background-color,border-color,opacity] duration-300 ease-out"
        style={{
          width: hasTextLabel ? '92px' : isHoveringTarget ? '44px' : '32px',
          height: hasTextLabel ? '34px' : isHoveringTarget ? '44px' : '32px',
          marginLeft: hasTextLabel ? '-46px' : isHoveringTarget ? '-22px' : '-16px',
          marginTop: hasTextLabel ? '-17px' : isHoveringTarget ? '-22px' : '-16px',
          backgroundColor: hasTextLabel
            ? 'var(--ink-primary)'
            : isHoveringTarget
              ? 'var(--accent-vermilion-soft)'
              : 'transparent',
          borderColor: hasTextLabel
            ? 'var(--ink-primary)'
            : isHoveringTarget
              ? 'var(--accent-vermilion)'
              : 'color-mix(in oklch, var(--ink-primary) 26%, transparent)',
          opacity: 0,
        }}
      >
        {hasTextLabel && (
          <span
            className="font-editorial-mono text-[10px] font-medium tracking-[0.16em] uppercase"
            style={{ color: 'var(--bg-pure)' }}
          >
            {cursorLabel}
          </span>
        )}
      </div>
    </div>
  );
}
