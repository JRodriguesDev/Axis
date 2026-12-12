import { motion } from 'motion/react';

type FadeInProps = {
  children: React.ReactNode;
  duration?: number;
};

export const FadeIn = ({ children, duration }: FadeInProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: duration, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
};
