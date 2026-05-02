import React, { useEffect, useRef } from 'react';
import AppRouter from './components/Router';


function App() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const trailRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const cursor = cursorRef.current;
    const trails = trailRefs.current;
    let mouseX = 0;
    let mouseY = 0;
    let trailIndex = 0;
    let moveTimeout: NodeJS.Timeout | null = null;
    let isMoving = false;

    let animationFrameId: number;

    const renderCursor = () => {
      if (cursor) {
        cursor.style.left = `${mouseX - 12}px`;
        cursor.style.top = `${mouseY - 12}px`;
        cursor.style.opacity = '1';
      }

      // Enhanced trail effect
      const trail = trails[trailIndex];
      if (trail) {
        trail.style.left = `${mouseX - 4}px`;
        trail.style.top = `${mouseY - 4}px`;
        trail.style.opacity = '1';
        trail.style.transform = 'scale(1)';
        
        setTimeout(() => {
          if (trail) {
            trail.style.opacity = '0';
            trail.style.transform = 'scale(0.5)';
          }
        }, 150);
      }

      trailIndex = (trailIndex + 1) % trails.length;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      isMoving = true;

      // Use requestAnimationFrame for buttery smooth rendering
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
      animationFrameId = requestAnimationFrame(renderCursor);
      
      // Reset moving state
      clearTimeout(moveTimeout);
      moveTimeout = setTimeout(() => {
        isMoving = false;
      }, 100);
    };

    const handleMouseEnter = () => {
      if (cursor) {
        cursor.style.transform = 'scale(1.8)';
        cursor.style.boxShadow = '0 0 30px rgba(153, 0, 77, 0.6), 0 0 60px rgba(153, 0, 77, 0.3)';
      }
    };

    const handleMouseLeave = () => {
      if (cursor) {
        cursor.style.transform = 'scale(1)';
        cursor.style.boxShadow = '0 0 20px rgba(153, 0, 77, 0.4), 0 0 40px rgba(153, 0, 77, 0.2)';
      }
    };

    const handleClick = () => {
      if (cursor) {
        cursor.style.transform = 'scale(2.5)';
        cursor.style.boxShadow = '0 0 50px rgba(153, 0, 77, 0.8), 0 0 100px rgba(153, 0, 77, 0.4)';
        setTimeout(() => {
          if (cursor) {
            cursor.style.transform = 'scale(1)';
            cursor.style.boxShadow = '0 0 20px rgba(153, 0, 77, 0.4), 0 0 40px rgba(153, 0, 77, 0.2)';
          }
        }, 200);
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('click', handleClick);
    
    // Add hover effects to interactive elements
    const interactiveElements = document.querySelectorAll('button, a, .card');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('click', handleClick);
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
      clearTimeout(moveTimeout);
    };
  }, []);

  return (
    <>
      {/* Custom Cursor */}
      <div ref={cursorRef} className="cosmic-cursor"></div>
      
      {/* Cursor Trails */}
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          ref={el => trailRefs.current[i] = el}
          className="cursor-trail"
          style={{ animationDelay: `${i * 0.05}s` }}
        ></div>
      ))}

      <AppRouter />
    </>
  );
}

export default App;