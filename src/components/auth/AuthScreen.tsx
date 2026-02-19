import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useThemeStore, useUserStore } from '../../stores';
import { Button } from '../ui/Button';

interface AuthScreenProps {
  onComplete: () => void;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({ onComplete }) => {
  const [name, setName] = useState('');
  const [shake, setShake] = useState(false);
  const { theme } = useThemeStore();
  const { setUser } = useUserStore();

  const handleContinue = () => {
    if (!name.trim()) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }

    setUser({
      name: name.trim(),
      hasCompletedOnboarding: false,
      preferences: {
        notifications: true,
        theme,
      },
    });

    onComplete();
  };

  return (
    <div className="base-container">
      <div className="base-content">
        <div className="base-scroll">
          <div className="auth-wrapper">
            <motion.div
              className="auth-card"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                duration: 0.5,
                ease: [0.4, 0, 0.2, 1],
              }}
            >
              <motion.h1
                className="auth-title"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.4 }}
              >
                Как вас зовут?
              </motion.h1>

              <motion.p
                className="auth-subtitle"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.4 }}
              >
                Давайте познакомимся поближе
              </motion.p>

              <motion.div
                className="auth-input-wrapper"
                initial={{ y: 20, opacity: 0 }}
                animate={shake 
                  ? { y: 0, opacity: 1, x: [-10, 10, -10, 10, 0] }
                  : { y: 0, opacity: 1, x: 0 }
                }
                transition={{ delay: 0.4, duration: 0.4 }}
              >
                <label 
                  htmlFor="name-input"
                  className="auth-input-label"
                >
                  Ваше имя
                </label>
                <input
                  id="name-input"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleContinue()}
                  placeholder="Введите ваше имя"
                  autoFocus
                  className="auth-native-input"
                />
              </motion.div>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.4 }}
              >
                <Button
                  variant="primary"
                  onClick={handleContinue}
                  disabled={!name.trim()}
                  className="auth-button"
                >
                  Продолжить
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};
