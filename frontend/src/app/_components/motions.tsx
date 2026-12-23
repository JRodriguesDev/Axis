'use client';

import { motion } from 'motion/react';

type FadeInProps = {
  children: React.ReactNode;
  duration?: number;
  delay?: number;
};

export const FadeIn = ({ children, duration, delay = 0.2 }: FadeInProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: duration, ease: 'easeOut', delay: delay }}
    >
      {children}
    </motion.div>
  );
};
