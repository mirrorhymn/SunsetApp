import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { format, differenceInDays, parseISO, isPast } from 'date-fns';
import { ru } from 'date-fns/locale';
import type { Goal, GoalCategory } from '../../types';

interface GoalCardProps {
  goal: Goal;
  progress: number;
  onClick: () => void;
  index: number;
}

// Иконки категорий
const CATEGORY_ICONS: Record<GoalCategory, string> = {
  work: '💼',
  health: '❤️',
  learning: '📚',
  hobby: '🎨',
  personal: '⭐',
};

// Цвета категорий
const CATEGORY_COLORS: Record<GoalCategory, string> = {
  work: '#3B82F6',
  health: '#EF4444',
  learning: '#8B5CF6',
  hobby: '#F59E0B',
  personal: '#EC4899',
};

export const GoalCard: React.FC<GoalCardProps> = ({
  goal,
  progress,
  onClick,
  index,
}) => {
  // Расчет дней до дедлайна
  const daysUntilDeadline = useMemo(() => {
    const endDate = parseISO(goal.endDate);
    return differenceInDays(endDate, new Date());
  }, [goal.endDate]);

  // Статус дедлайна
  const deadlineStatus = useMemo(() => {
    if (goal.status === 'completed') return 'completed';
    if (daysUntilDeadline < 0) return 'overdue';
    if (daysUntilDeadline <= 7) return 'urgent';
    if (daysUntilDeadline <= 30) return 'soon';
    return 'normal';
  }, [daysUntilDeadline, goal.status]);

  // Текст статуса
  const statusText = useMemo(() => {
    if (goal.status === 'completed') return 'Завершено';
    if (goal.status === 'paused') return 'На паузе';
    
    if (deadlineStatus === 'overdue') {
      return `Просрочено на ${Math.abs(daysUntilDeadline)} дн.`;
    }
    if (deadlineStatus === 'urgent') {
      return `Осталось ${daysUntilDeadline} дн.`;
    }
    if (deadlineStatus === 'soon') {
      return `До ${format(parseISO(goal.endDate), 'd MMM', { locale: ru })}`;
    }
    return `До ${format(parseISO(goal.endDate), 'd MMMM', { locale: ru })}`;
  }, [goal.status, goal.endDate, deadlineStatus, daysUntilDeadline]);

  // Текст прогресса
  const progressText = useMemo(() => {
    if (goal.type === 'quantitative' && goal.target) {
      return `${goal.current} / ${goal.target} ${goal.unit || ''}`;
    }
    if (goal.type === 'qualitative') {
      const completed = goal.subtasks.filter(s => s.completed).length;
      const total = goal.subtasks.length;
      return total > 0 ? `${completed} / ${total} задач` : 'Нет задач';
    }
    return '';
  }, [goal]);

  return (
    <motion.div
      className={`goal-card-improved ${goal.status}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: index * 0.05,
        duration: 0.3,
        ease: [0.4, 0, 0.2, 1],
      }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
    >
      {/* Header */}
      <div className="goal-card-header">
        <div className="goal-category-badge" style={{ backgroundColor: CATEGORY_COLORS[goal.category] }}>
          <span className="category-icon">{CATEGORY_ICONS[goal.category]}</span>
        </div>
        
        <div className={`goal-status-badge ${deadlineStatus}`}>
          {goal.status === 'completed' && <span className="status-icon">✅</span>}
          {goal.status === 'paused' && <span className="status-icon">⏸️</span>}
          {goal.status === 'active' && deadlineStatus === 'overdue' && <span className="status-icon">⚠️</span>}
          <span className="status-text">{statusText}</span>
        </div>
      </div>

      {/* Title */}
      <h3 className="goal-card-title">{goal.title}</h3>

      {/* Description (если есть) */}
      {goal.description && (
        <p className="goal-card-description">{goal.description}</p>
      )}

      {/* Progress */}
      <div className="goal-progress-section">
        <div className="progress-header">
          <span className="progress-text">{progressText}</span>
          <span className="progress-percent">{Math.round(progress)}%</span>
        </div>
        
        <div className="goal-progress-bar">
          <motion.div
            className="goal-progress-fill"
            style={{ backgroundColor: CATEGORY_COLORS[goal.category] }}
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{
              delay: index * 0.05 + 0.2,
              duration: 0.8,
              ease: [0.4, 0, 0.2, 1],
            }}
          />
        </div>
      </div>

      {/* Footer - Subtasks preview for qualitative goals */}
      {goal.type === 'qualitative' && goal.subtasks.length > 0 && (
        <div className="goal-subtasks-preview">
          {goal.subtasks.slice(0, 3).map((subtask) => (
            <div key={subtask.id} className="subtask-preview-item">
              <span className={`subtask-checkbox ${subtask.completed ? 'checked' : ''}`}>
                {subtask.completed && '✓'}
              </span>
              <span className={`subtask-text ${subtask.completed ? 'completed' : ''}`}>
                {subtask.title}
              </span>
            </div>
          ))}
          {goal.subtasks.length > 3 && (
            <div className="subtasks-more">
              +{goal.subtasks.length - 3} ещё
            </div>
          )}
        </div>
      )}
    </motion.div>
  );
};