import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { useThemeStore } from '../../stores';
import { Button } from '../ui/Button';

interface WelcomeScreenProps {
  onStart: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  const { theme } = useThemeStore();
  const [isMobile, setIsMobile] = useState(false);

  // Motion values для параллакса
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Трансформация движения мыши в смещение сферы
  const sphereX = useTransform(mouseX, [-1, 1], [-15, 15]);
  const sphereY = useTransform(mouseY, [-1, 1], [-15, 15]);

  useEffect(() => {
    // Проверяем, мобильное ли устройство
    setIsMobile(window.innerWidth < 768);

    const handleMouseMove = (e: MouseEvent) => {
      if (window.innerWidth < 768) return; // Отключаем параллакс на мобильных

      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;

      // Нормализуем координаты к диапазону [-1, 1]
      const x = (clientX / innerWidth) * 2 - 1;
      const y = (clientY / innerHeight) * 2 - 1;

      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [mouseX, mouseY]);

  // Градиентные сферы для каждой темы
  const themeGradients: Record<string, string> = {
    sakura: 'linear-gradient(135deg, #FFB6C1 0%, #DDA0DD 100%)',
    cloud: 'linear-gradient(135deg, #B3D9FF 0%, #E0B3FF 100%)',
    minimal: 'linear-gradient(135deg, #E0E0E0 0%, #BDBDBD 100%)',
  };

  return (
    <div className="base-container">
      <div className="base-content">
        <div className="base-scroll">
          <div className="welcome-wrapper">
            <motion.div
              className="welcome-card"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                duration: 0.6,
                ease: [0.4, 0, 0.2, 1],
              }}
            >
              {/* Градиентная сфера с параллаксом */}
              <motion.div
                className="welcome-sphere"
                style={{
                  background: themeGradients[theme],
                  x: isMobile ? 0 : sphereX,
                  y: isMobile ? 0 : sphereY,
                }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  delay: 0.2,
                  type: 'spring',
                  stiffness: 150,
                  damping: 15,
                }}
              >
                <div className="sphere-highlight" />
              </motion.div>

              <motion.h1
                className="welcome-title"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.5 }}
              >
                Добро пожаловать в<br />CloudFlow
              </motion.h1>

              <motion.p
                className="welcome-subtitle"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                Начнём ваше путешествие к целям
              </motion.p>

              <motion.div
                className="welcome-button-wrapper"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.5 }}
              >
                <Button
                  variant="primary"
                  onClick={onStart}
                  className="welcome-button"
                >
                  Начать
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};
