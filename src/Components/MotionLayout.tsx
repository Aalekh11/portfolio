import React from 'react';
import { motion } from 'framer-motion';

const variants = {
  hidden: { opacity: 0, y: 20 },
  enter: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.3 } },
};

export const MotionLayout: React.FC<React.PropsWithChildren<{}>> = ({ children }) => {
  return (
    <motion.div initial="hidden" animate="enter" exit="exit" variants={variants} style={{ width: '100%' }}>
      {children}
    </motion.div>
  );
};

export default MotionLayout;
