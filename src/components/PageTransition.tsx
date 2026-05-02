import React, { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface PageTransitionProps {
  children: ReactNode;
}

const PageTransition: React.FC<PageTransitionProps> = ({ children }) => {
  return (
    <>
      {/* Page Content Animation */}
      <motion.div
        initial={{ y: 20, opacity: 0, scale: 0.97 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: -15, opacity: 0, scale: 0.98 }}
        transition={{ 
          duration: 0.45, 
          ease: "easeOut",
          exit: { duration: 0.3 }
        }}
        className="w-full h-full"
      >
        {children}
      </motion.div>

      {/* Sweep overlay for exiting old page */}
      <motion.div
        className="fixed inset-0 z-[9990] pointer-events-none"
        style={{
          background: 'linear-gradient(90deg, transparent, #99004d, #6b1d4a, transparent)',
        }}
        initial={{ x: '-100%' }}
        animate={{ x: '-100%' }}
        exit={{ x: '0%' }}
        transition={{ duration: 0.3, ease: 'easeIn' }}
      />

      {/* Sweep overlay for entering new page */}
      <motion.div
        className="fixed inset-0 z-[9990] pointer-events-none"
        style={{
          background: 'linear-gradient(90deg, transparent, #99004d, #6b1d4a, transparent)',
        }}
        initial={{ x: '0%' }}
        animate={{ x: '100%' }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
      />
    </>
  );
};

export default PageTransition;
