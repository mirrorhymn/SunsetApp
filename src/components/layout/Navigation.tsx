import React from 'react';
import { motion } from 'framer-motion';

interface NavigationProps {
  title: string;
  onBack?: () => void;
  rightAction?: React.ReactNode;
}

export const Navigation: React.FC<NavigationProps> = ({
  title,
  onBack,
  rightAction,
}) => {
  return (
    <motion.div
      className="navigation-bar"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {onBack ? (
        <button onClick={onBack} className="nav-back-button" aria-label="Назад">
          ←
        </button>
      ) : (
        <div className="nav-spacer" />
      )}

      <h1 className="nav-title">{title}</h1>

      <div className="nav-right">{rightAction || <div className="nav-spacer" />}</div>
    </motion.div>
  );
};
