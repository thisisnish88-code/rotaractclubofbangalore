import { useState, useEffect, useRef } from 'react';

interface UseCounterOptions {
  end: number;
  duration?: number;
  startOnView?: boolean;
}

export const useCounter = ({ end, duration = 2000, startOnView = true }: UseCounterOptions) => {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const elementRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!startOnView) {
      // Start immediately if not waiting for scroll
      startCounting();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasStarted) {
            startCounting();
          }
        });
      },
      {
        threshold: 0.3, // Start when 30% of element is visible
        rootMargin: '0px 0px -50px 0px' // Start slightly before fully visible
      }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, [hasStarted, startOnView]);

  const startCounting = () => {
    if (hasStarted) return;
    
    setHasStarted(true);
    const startTime = Date.now();
    const startValue = 0;

    const animate = () => {
      const now = Date.now();
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const currentValue = Math.floor(startValue + (end - startValue) * easeOutQuart);
      
      setCount(currentValue);
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(end); // Ensure we end at exact target
      }
    };

    requestAnimationFrame(animate);
  };

  return { count, elementRef };
};