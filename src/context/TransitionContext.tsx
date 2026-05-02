import React, { createContext, useContext, useState, useCallback, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

type TransitionState = 'idle' | 'sweep-in' | 'sweep-out';

interface TransitionContextType {
  transitionState: TransitionState;
  navigateWithTransition: (to: string) => void;
}

const TransitionContext = createContext<TransitionContextType>({
  transitionState: 'idle',
  navigateWithTransition: () => {},
});

export const useTransition = () => useContext(TransitionContext);

export const TransitionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();
  const [transitionState, setTransitionState] = useState<TransitionState>('idle');
  const pendingPath = useRef<string | null>(null);
  const isTransitioning = useRef(false);

  const navigateWithTransition = useCallback((to: string) => {
    if (isTransitioning.current) return;
    if (to === window.location.pathname) return;

    isTransitioning.current = true;
    pendingPath.current = to;
    setTransitionState('sweep-in');
  }, []);

  // Global click interceptor — catches all internal <a> clicks automatically
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const anchor = (e.target as Element).closest('a');
      if (!anchor || !anchor.getAttribute('href')) return;

      const href = anchor.getAttribute('href')!;

      // Skip external links, hash links, new-tab links
      if (href.startsWith('http') || href.startsWith('mailto') || href.startsWith('tel')) return;
      if (href.startsWith('#')) return;
      if (anchor.target === '_blank') return;

      // Skip if it's the current page
      if (href === window.location.pathname) return;

      e.preventDefault();
      navigateWithTransition(href);
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [navigateWithTransition]);

  const handleSweepInDone = useCallback(() => {
    if (pendingPath.current) {
      navigate(pendingPath.current);
      pendingPath.current = null;
      // Small frame delay so the new page renders before sweep-out starts
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setTransitionState('sweep-out');
        });
      });
    }
  }, [navigate]);

  const handleSweepOutDone = useCallback(() => {
    setTransitionState('idle');
    isTransitioning.current = false;
  }, []);

  return (
    <TransitionContext.Provider value={{ transitionState, navigateWithTransition }}>
      {children}
      <TransitionOverlay
        state={transitionState}
        onSweepInDone={handleSweepInDone}
        onSweepOutDone={handleSweepOutDone}
      />
    </TransitionContext.Provider>
  );
};

// Overlay lives inside the provider so it shares context without a separate file
const TransitionOverlay: React.FC<{
  state: TransitionState;
  onSweepInDone: () => void;
  onSweepOutDone: () => void;
}> = ({ state, onSweepInDone, onSweepOutDone }) => {
  if (state === 'idle') return null;

  return (
    <div
      className={`transition-overlay ${state}`}
      onAnimationEnd={() => {
        if (state === 'sweep-in') onSweepInDone();
        else if (state === 'sweep-out') onSweepOutDone();
      }}
    >
      {/* Inner glow bar */}
      <div className="transition-overlay-glow" />
    </div>
  );
};
