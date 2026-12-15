import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const visibleRef = useRef(false);
  const lastLabelRef = useRef('');
  const [cursorLabel, setCursorLabel] = useState('');
  const [isPressed, setIsPressed] = useState(false);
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

    const xDot = gsap.quickTo(dot, 'x', { duration: 0.09, ease: 'power3.out', force3D: true });
    const yDot = gsap.quickTo(dot, 'y', { duration: 0.09, ease: 'power3.out', force3D: true });
    const xRing = gsap.quickTo(ring, 'x', { duration: 0.28, ease: 'power3.out', force3D: true });
    const yRing = gsap.quickTo(ring, 'y', { duration: 0.28, ease: 'power3.out', force3D: true });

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
      setIsPressed(false);
      setOpacity('0');
    };

    const onClearLabel = () => {
      if (lastLabelRef.current !== '') {
        lastLabelRef.current = '';
        setCursorLabel('');
      }
    };

    const onMouseDown = () => {
      setIsPressed(true);
      onClearLabel();
    };

    const onMouseUp = () => {
      setIsPressed(false);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    window.addEventListener('mouseup', onMouseUp, { passive: true });
    window.addEventListener('wheel', onClearLabel, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('wheel', onClearLabel);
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
        className="fixed left-0 top-0 will-change-transform"
        style={{ opacity: 0 }}
      >
        <div
          className="-translate-x-1/2 -translate-y-1/2 rounded-full transition-[width,height,transform,opacity] duration-150"
          style={{
            width: hasTextLabel ? '0px' : isPressed ? '5px' : '7px',
            height: hasTextLabel ? '0px' : isPressed ? '5px' : '7px',
            backgroundColor: 'var(--accent-vermilion)',
          }}
        />
      </div>

      <div
        ref={ringRef}
        className="fixed left-0 top-0 will-change-transform"
        style={{ opacity: 0 }}
      >
        <div
          className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-[width,height,padding,background-color,border-color,transform] duration-200 ease-out"
          style={{
            height: hasTextLabel ? '32px' : isHoveringTarget ? '42px' : '30px',
            width: hasTextLabel ? 'auto' : isHoveringTarget ? '42px' : '30px',
            paddingInline: hasTextLabel ? '14px' : '0px',
            transform: `translate(-50%, -50%) scale(${isPressed ? 0.84 : 1})`,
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
          }}
        >
          {hasTextLabel && (
            <span
              className="whitespace-nowrap font-editorial-mono text-[10px] font-medium tracking-[0.16em] uppercase"
              style={{ color: 'var(--bg-pure)' }}
            >
              {cursorLabel}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
