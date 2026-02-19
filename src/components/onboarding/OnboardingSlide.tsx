import React from 'react';
import { motion } from 'framer-motion';

interface OnboardingSlideProps {
  title: string;
  description: string;
  illustration: string;
  step: number;
  direction: number;
}

export const OnboardingSlide: React.FC<OnboardingSlideProps> = ({
  title,
  description,
  illustration,
  step,
  direction,
}) => {
  return (
    <motion.div
      className="onboarding-slide"
      initial={{ x: direction > 0 ? 300 : -300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: direction > 0 ? -300 : 300, opacity: 0 }}
      transition={{
        duration: 0.4,
        ease: [0.4, 0, 0.2, 1],
      }}
    >
      <motion.div
        className="onboarding-illustration"
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{
          delay: 0.2,
          type: 'spring',
          stiffness: 150,
          damping: 12,
        }}
      >
        {illustration}
      </motion.div>

      <motion.h2
        className="onboarding-title"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.4 }}
      >
        {title}
      </motion.h2>

      <motion.p
        className="onboarding-description"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.4 }}
      >
        {description}
      </motion.p>
    </motion.div>
  );
};
