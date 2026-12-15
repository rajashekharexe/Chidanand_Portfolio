import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';

interface ToastItem {
  id: number;
  title: string;
  detail?: string;
}

interface ToastContextValue {
  showToast: (title: string, detail?: string) => void;
}

const ToastContext = createContext<ToastContextValue>({
  showToast: () => {},
});

export function useToast() {
  return useContext(ToastContext);
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const counterRef = useRef(0);

  const showToast = useCallback((title: string, detail?: string) => {
    const id = ++counterRef.current;
    setToasts((prev) => [...prev.slice(-2), { id, title, detail }]);

    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 2800);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {typeof document !== 'undefined' &&
        createPortal(
          <div
            aria-live="polite"
            aria-atomic="true"
            className="no-print pointer-events-none fixed bottom-5 right-5 z-[125] flex max-w-sm flex-col items-end gap-2.5"
          >
            <AnimatePresence mode="popLayout">
              {toasts.map((toast) => (
                <motion.div
                  key={toast.id}
                  layout
                  role="status"
                  initial={{ opacity: 0, y: 18, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.96 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="pointer-events-auto relative overflow-hidden rounded-2xl border px-4 py-3 shadow-[0_18px_45px_-20px_oklch(15%_0.02_260_/_0.25)]"
                  style={{
                    backgroundColor: 'var(--bg-ink-card)',
                    borderColor: 'color-mix(in oklch, var(--bg-pure) 14%, transparent)',
                    color: 'var(--bg-pure)',
                  }}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                      style={{
                        backgroundColor: 'var(--accent-vermilion)',
                        color: 'var(--bg-pure)',
                      }}
                    >
                      <Check className="h-3 w-3" strokeWidth={2.5} />
                    </span>
                    <div className="min-w-0">
                      <p className="font-editorial-display text-xs font-semibold tracking-wide text-[var(--bg-pure)]">
                        {toast.title}
                      </p>
                      {toast.detail && (
                        <p className="mt-0.5 truncate font-editorial-mono text-[10.5px] opacity-75">
                          {toast.detail}
                        </p>
                      )}
                    </div>
                  </div>
                  <motion.div
                    aria-hidden="true"
                    initial={{ scaleX: 1 }}
                    animate={{ scaleX: 0 }}
                    transition={{ duration: 2.75, ease: 'linear' }}
                    className="absolute bottom-0 left-0 right-0 h-[2px] origin-left"
                    style={{ backgroundColor: 'var(--accent-vermilion)' }}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>,
          document.body
        )}
    </ToastContext.Provider>
  );
}
