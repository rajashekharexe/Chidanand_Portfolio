import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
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
  activeSection: string;
  scrollTo: (target: string | number | HTMLElement, offset?: number) => void;
  setLocked: (locked: boolean) => void;
  subscribeScroll: (listener: ScrollListener) => () => void;
}

const ScrollContext = createContext<ScrollContextValue>({
  activeSection: 'hero',
  scrollTo: () => {},
  setLocked: () => {},
  subscribeScroll: () => () => {},
});

export function useSmoothScroll() {
  return useContext(ScrollContext);
}

const SECTION_IDS = ['hero', 'philosophy', 'odyssey', 'canon', 'courses', 'archive', 'register', 'contact'];

export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const listenersRef = useRef<Set<ScrollListener>>(new Set());
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    let sectionOffsets: { id: string; top: number }[] = [];
    let currentActive = 'hero';

    const measureSections = () => {
      const scrollY = window.scrollY;
      sectionOffsets = SECTION_IDS.map((id) => {
        const el = document.getElementById(id);
        return el ? { id, top: el.getBoundingClientRect().top + scrollY } : null;
      }).filter((item): item is { id: string; top: number } => item !== null);
    };

    const updateActiveFromScroll = (scrollY: number, limit: number) => {
      if (sectionOffsets.length === 0) measureSections();
      let next = sectionOffsets[0]?.id ?? 'hero';

      if (limit > 0 && limit - scrollY <= 72) {
        next = 'contact';
      } else {
        const anchor = scrollY + Math.max(180, window.innerHeight * 0.3);
        for (const sec of sectionOffsets) {
          if (anchor >= sec.top) {
            next = sec.id;
          }
        }
      }

      if (next !== currentActive) {
        currentActive = next;
        setActiveSection(next);
      }
    };

    measureSections();
    updateActiveFromScroll(window.scrollY, document.documentElement.scrollHeight - window.innerHeight);

    const resizeObserver = new ResizeObserver(() => {
      measureSections();
      updateActiveFromScroll(window.scrollY, document.documentElement.scrollHeight - window.innerHeight);
    });
    resizeObserver.observe(document.body);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      const onNativeScroll = () => {
        const scroll = window.scrollY;
        const limit = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        updateActiveFromScroll(scroll, limit);
        const payload = { scroll, limit, progress: Math.min(1, scroll / limit), velocity: 0 };
        listenersRef.current.forEach((fn) => fn(payload));
      };
      window.addEventListener('scroll', onNativeScroll, { passive: true });
      return () => {
        resizeObserver.disconnect();
        window.removeEventListener('scroll', onNativeScroll);
      };
    }

    // Precision-tuned Lenis: instant trackpad response + liquid mouse-wheel glide
    const lenis = new Lenis({
      lerp: 0.115,
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.15,
      autoResize: true,
    });

    lenisRef.current = lenis;

    lenis.on('scroll', (e) => {
      ScrollTrigger.update();
      const limit = Math.max(1, e.limit);
      updateActiveFromScroll(e.scroll, limit);
      const payload: ScrollFramePayload = {
        scroll: e.scroll,
        limit,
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

    let cancelled = false;
    void document.fonts.ready.then(() => {
      if (!cancelled) {
        measureSections();
        ScrollTrigger.refresh();
      }
    });

    const onWindowLoad = () => {
      if (!cancelled) {
        measureSections();
        ScrollTrigger.refresh();
      }
    };
    window.addEventListener('load', onWindowLoad);

    return () => {
      cancelled = true;
      resizeObserver.disconnect();
      window.removeEventListener('load', onWindowLoad);
      gsap.ticker.remove(rafCallback);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = useCallback((target: string | number | HTMLElement, offset = -64) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, {
        offset,
        duration: 1.1,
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
    <ScrollContext.Provider value={{ activeSection, scrollTo, setLocked, subscribeScroll }}>
      {children}
    </ScrollContext.Provider>
  );
}
