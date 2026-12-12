import { createContext, useCallback, useContext, useEffect, useRef, type ReactNode } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export interface ScrollFramePayload {
  scroll: number;
  limit: number;
  progress: number;
  velocity: number;
}

type ScrollListener = (payload: ScrollFramePayload) => void;

interface ScrollContextValue {
  scrollTo: (target: string | number | HTMLElement, offset?: number) => void;
  setLocked: (locked: boolean) => void;
  subscribeScroll: (listener: ScrollListener) => () => void;
}

const ScrollContext = createContext<ScrollContextValue>({
  scrollTo: () => {},
  setLocked: () => {},
  subscribeScroll: () => () => {},
});

export function useSmoothScroll() {
  return useContext(ScrollContext);
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const listenersRef = useRef<Set<ScrollListener>>(new Set());

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      const onNativeScroll = () => {
        const scroll = window.scrollY;
        const limit = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const payload = { scroll, limit, progress: Math.min(1, scroll / limit), velocity: 0 };
        listenersRef.current.forEach((fn) => fn(payload));
      };
      window.addEventListener('scroll', onNativeScroll, { passive: true });
      return () => window.removeEventListener('scroll', onNativeScroll);
    }

    const lenis = new Lenis({
      lerp: 0.075,
      smoothWheel: true,
      wheelMultiplier: 0.92,
      touchMultiplier: 1.35,
      autoResize: true,
    });

    lenisRef.current = lenis;

    lenis.on('scroll', (e) => {
      ScrollTrigger.update();
      const payload: ScrollFramePayload = {
        scroll: e.scroll,
        limit: Math.max(1, e.limit),
        progress: e.progress,
        velocity: e.velocity,
      };
      listenersRef.current.forEach((fn) => fn(payload));
    });

    const rafCallback = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(rafCallback);
    gsap.ticker.lagSmoothing(0);

    // Refresh ScrollTrigger once custom fonts & images finish settling
    let cancelled = false;
    void document.fonts.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });

    const onWindowLoad = () => {
      if (!cancelled) ScrollTrigger.refresh();
    };
    window.addEventListener('load', onWindowLoad);

    return () => {
      cancelled = true;
      window.removeEventListener('load', onWindowLoad);
      gsap.ticker.remove(rafCallback);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = useCallback((target: string | number | HTMLElement, offset = -68) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, {
        offset,
        duration: 1.25,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
      return;
    }

    if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: 'smooth' });
    } else if (typeof target === 'string') {
      const el = document.querySelector<HTMLElement>(target);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    } else {
      const y = target.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }, []);

  const setLocked = useCallback((locked: boolean) => {
    if (locked) {
      lenisRef.current?.stop();
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.documentElement.style.overflow = '';
      lenisRef.current?.start();
    }
  }, []);

  const subscribeScroll = useCallback((listener: ScrollListener) => {
    listenersRef.current.add(listener);
    return () => {
      listenersRef.current.delete(listener);
    };
  }, []);

  return (
    <ScrollContext.Provider value={{ scrollTo, setLocked, subscribeScroll }}>
      {children}
    </ScrollContext.Provider>
  );
}
