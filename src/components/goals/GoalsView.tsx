import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGoalsStore } from '../../stores';
import { Navigation } from '../layout/Navigation';
import { GoalCard } from './GoalCard';
import { GoalPanel } from './GoalPanel';
import type { GoalStatus, GoalCategory } from '../../types';

interface GoalsViewProps {
  onBack: () => void;
  onGoalClick: (goalId: string) => void;
}

// Фильтры с иконками
const FILTERS = [
  { value: 'all' as const, label: 'Все', emoji: '🎯' },
  { value: 'active' as const, label: 'Активные', emoji: '🔥' },
  { value: 'paused' as const, label: 'На паузе', emoji: '⏸️' },
  { value: 'completed' as const, label: 'Завершённые', emoji: '✅' },
] as const;

// Категории для быстрого доступа
const CATEGORIES = [
  { value: 'work', emoji: '💼', label: 'Работа' },
  { value: 'health', emoji: '❤️', label: 'Здоровье' },
  { value: 'learning', emoji: '📚', label: 'Обучение' },
  { value: 'hobby', emoji: '🎨', label: 'Хобби' },
  { value: 'personal', emoji: '⭐', label: 'Личное' },
] as const;

export const GoalsView: React.FC<GoalsViewProps> = ({ onBack, onGoalClick }) => {
  const { goals, getGoalProgress } = useGoalsStore();
  const [filter, setFilter] = useState<GoalStatus | 'all'>('all');
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<GoalCategory | null>(null);

  // Фильтрация целей
  const filteredGoals = useMemo(() => {
    let result = filter === 'all' 
      ? goals 
      : goals.filter(g => g.status === filter);
    
    if (selectedCategory) {
      result = result.filter(g => g.category === selectedCategory);
    }
    
    return result;
  }, [goals, filter, selectedCategory]);

  // Статистика
  const stats = useMemo(() => {
    const active = goals.filter(g => g.status === 'active').length;
    const completed = goals.filter(g => g.status === 'completed').length;
    const totalProgress = goals.length > 0
      ? goals.reduce((sum, g) => sum + getGoalProgress(g.id), 0) / goals.length
      : 0;
    
    return { active, completed, totalProgress: Math.round(totalProgress) };
  }, [goals, getGoalProgress]);

  const handleAddGoal = () => {
    setIsPanelOpen(true);
  };

  const handleCategoryFilter = (category: GoalCategory) => {
    if (selectedCategory === category) {
      setSelectedCategory(null);
    } else {
      setSelectedCategory(category);
      setFilter('all'); // Сброс статусного фильтра при выборе категории
    }
  };

  return (
    <div className="base-container">
      <div className="base-content">
        {/* Header */}
        <div className="base-header">
          <Navigation
            title="Цели"
            onBack={onBack}
            rightAction={
              <button 
                onClick={handleAddGoal} 
                className="add-goal-btn" 
                aria-label="Добавить цель"
              >
                +
              </button>
            }
          />

          {/* Статистика (только если есть цели) */}
          {goals.length > 0 && (
            <motion.div 
              className="goals-stats"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <div className="stat-item">
                <span className="stat-value">{stats.active}</span>
                <span className="stat-label">Активных</span>
              </div>
              <div className="stat-divider" />
              <div className="stat-item">
                <span className="stat-value">{stats.completed}</span>
                <span className="stat-label">Завершено</span>
              </div>
              <div className="stat-divider" />
              <div className="stat-item">
                <span className="stat-value">{stats.totalProgress}%</span>
                <span className="stat-label">Прогресс</span>
              </div>
            </motion.div>
          )}

          {/* Фильтры по статусу - ИСПРАВЛЕНО: wrap вместо скролла */}
          <div className="goals-filters">
            {FILTERS.map((item) => (
              <motion.button
                key={item.value}
                onClick={() => {
                  setFilter(item.value);
                  setSelectedCategory(null);
                }}
                className={`filter-btn ${filter === item.value ? 'active' : ''}`}
                whileTap={{ scale: 0.95 }}
              >
                <span className="filter-emoji">{item.emoji}</span>
                <span className="filter-label">{item.label}</span>
              </motion.button>
            ))}
          </div>

          {/* Фильтры по категориям (если есть цели) - ИСПРАВЛЕНО: wrap */}
          {goals.length > 0 && (
            <motion.div 
              className="category-filters"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              transition={{ delay: 0.2 }}
            >
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => handleCategoryFilter(cat.value)}
                  className={`category-filter-btn ${selectedCategory === cat.value ? 'active' : ''}`}
                  aria-label={cat.label}
                  title={cat.label}
                >
                  {cat.emoji}
                </button>
              ))}
            </motion.div>
          )}
        </div>

        {/* Scrollable Content */}
        <div className="base-scroll">
          <AnimatePresence mode="wait">
            {filteredGoals.length > 0 ? (
              <motion.div 
                key="goals-list"
                className="goals-grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {filteredGoals.map((goal, index) => (
                  <GoalCard
                    key={goal.id}
                    goal={goal}
                    progress={getGoalProgress(goal.id)}
                    onClick={() => onGoalClick(goal.id)}
                    index={index}
                  />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="empty-state"
                className="goals-empty"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
              >
                {goals.length === 0 ? (
                  // Полностью пустое состояние - ИСПРАВЛЕНО: белый круг с иконкой
                  <>
                    <div className="empty-illustration">
                      <div className="empty-circle">
                        <div className="empty-icon-wrapper">
                          <span className="empty-icon">🎯</span>
                        </div>
                      </div>
                    </div>
                    
                    <h3 className="empty-title">Начните ставить цели</h3>
                    <p className="empty-subtitle">
                      Определите, чего хотите достичь.<br />
                      Разбейте на шаги. Следите за прогрессом.
                    </p>

                    <div className="empty-examples">
                      <div className="example-item">
                        <span className="example-emoji">💼</span>
                        <span className="example-text">Освоить новый навык</span>
                      </div>
                      <div className="example-item">
                        <span className="example-emoji">❤️</span>
                        <span className="example-text">Пробежать 5 км</span>
                      </div>
                      <div className="example-item">
                        <span className="example-emoji">📚</span>
                        <span className="example-text">Прочитать 12 книг</span>
                      </div>
                    </div>

                    <button onClick={handleAddGoal} className="empty-cta-btn">
                      <span className="cta-icon">+</span>
                      <span className="cta-text">Создать первую цель</span>
                    </button>
                  </>
                ) : (
                  // Пустое состояние фильтра
                  <>
                    <div className="empty-illustration small">
                      <div className="empty-icon-wrapper">
                        <span className="empty-icon">🔍</span>
                      </div>
                    </div>
                    <h3 className="empty-title">Ничего не найдено</h3>
                    <p className="empty-subtitle">
                      {selectedCategory 
                        ? `Нет целей в категории "${CATEGORIES.find(c => c.value === selectedCategory)?.label}"`
                        : filter === 'active' ? 'Нет активных целей'
                        : filter === 'paused' ? 'Нет целей на паузе'
                        : 'Нет завершённых целей'
                      }
                    </p>
                    <button 
                      onClick={() => {
                        setFilter('all');
                        setSelectedCategory(null);
                      }} 
                      className="empty-reset-btn"
                    >
                      Сбросить фильтры
                    </button>
                  </>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Goal Panel - ИСПРАВЛЕНО: внутри base-content */}
        {isPanelOpen && (
          <GoalPanel onClose={() => setIsPanelOpen(false)} />
        )}
      </div>
    </div>
  );
};