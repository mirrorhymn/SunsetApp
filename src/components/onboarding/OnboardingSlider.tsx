import React, { useState } from 'react';
import { motion, AnimatePresence, PanInfo } from 'framer-motion';
import { OnboardingSlide } from './OnboardingSlide';
import { useUserStore } from '../../stores';
import { Button } from '../ui/Button';

interface OnboardingSliderProps {
  onComplete: () => void;
}

interface Slide {
  illustration: string;
  title: string;
  description: string;
}

const slides: Slide[] = [
  {
    illustration: '📅',
    title: 'Планируйте год',
    description: 'Видите всю картину целиком',
  },
  {
    illustration: '📆',
    title: 'Организуйте недели',
    description: 'Разбивайте большое на маленькое',
  },
  {
    illustration: '⏰',
    title: 'Управляйте днём',
    description: 'Каждый час на счету',
  },
  {
    illustration: '🎯',
    title: 'Достигайте целей',
    description: 'Превращайте мечты в реальность',
  },
];

export const OnboardingSlider: React.FC<OnboardingSliderProps> = ({
  onComplete,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);
  const { completeOnboarding } = useUserStore();

  const isLastSlide = currentSlide === slides.length - 1;

  const handleNext = () => {
    if (isLastSlide) {
      completeOnboarding();
      onComplete();
    } else {
      setDirection(1);
      setCurrentSlide((prev) => prev + 1);
    }
  };

  const handleSkip = () => {
    completeOnboarding();
    onComplete();
  };

  const handleDragEnd = (event: any, info: PanInfo) => {
    const swipeThreshold = 50;

    if (info.offset.x > swipeThreshold && currentSlide > 0) {
      // Свайп вправо - предыдущий слайд
      setDirection(-1);
      setCurrentSlide((prev) => prev - 1);
    } else if (info.offset.x < -swipeThreshold && !isLastSlide) {
      // Свайп влево - следующий слайд
      setDirection(1);
      setCurrentSlide((prev) => prev + 1);
    }
  };

  return (
    <div className="onboarding-container">
      <motion.div
        className="onboarding-card"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          duration: 0.5,
          ease: [0.4, 0, 0.2, 1],
        }}
      >
        <div className="onboarding-content">
          <motion.div
            className="onboarding-slides"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={handleDragEnd}
          >
            <AnimatePresence mode="wait" custom={direction}>
              <OnboardingSlide
                key={currentSlide}
                {...slides[currentSlide]}
                step={currentSlide}
                direction={direction}
              />
            </AnimatePresence>
          </motion.div>

          <div className="onboarding-indicators">
            {slides.map((_, index) => (
              <motion.div
                key={index}
                className={`indicator ${
                  index === currentSlide ? 'active' : ''
                }`}
                initial={false}
                animate={{
                  scale: index === currentSlide ? 1.5 : 1,
                  opacity: index === currentSlide ? 1 : 0.4,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 300,
                  damping: 20,
                }}
                onClick={() => {
                  setDirection(index > currentSlide ? 1 : -1);
                  setCurrentSlide(index);
                }}
              />
            ))}
          </div>
        </div>

        <motion.div
          className="onboarding-actions"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.4 }}
        >
          {!isLastSlide && (
            <Button variant="secondary" onClick={handleSkip}>
              Пропустить
            </Button>
          )}
          <Button variant="primary" onClick={handleNext}>
            {isLastSlide ? 'Начать' : 'Далее'}
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
};
