import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { format, addMonths } from 'date-fns';
import { useGoalsStore } from '../../stores';
import type { GoalCategory, GoalType, Goal } from '../../types';

interface GoalPanelProps {
  onClose: () => void;
  goal?: Goal; // для редактирования
}

// Категории
const CATEGORIES: { value: GoalCategory; emoji: string; label: string }[] = [
  { value: 'work', emoji: '💼', label: 'Работа' },
  { value: 'health', emoji: '❤️', label: 'Здоровье' },
  { value: 'learning', emoji: '📚', label: 'Обучение' },
  { value: 'hobby', emoji: '🎨', label: 'Хобби' },
  { value: 'personal', emoji: '⭐', label: 'Личное' },
];

// Примеры единиц измерения
const UNIT_EXAMPLES = [
  'книг', 'часов', 'км', 'раз', 'страниц', 'уроков', 'дней', 'минут'
];

export const GoalPanel: React.FC<GoalPanelProps> = ({ onClose, goal }) => {
  const { addGoal, updateGoal } = useGoalsStore();
  
  const [title, setTitle] = useState(goal?.title || '');
  const [category, setCategory] = useState<GoalCategory>(goal?.category || 'personal');
  const [type, setType] = useState<GoalType>(goal?.type || 'quantitative');
  const [target, setTarget] = useState(goal?.target?.toString() || '');
  const [unit, setUnit] = useState(goal?.unit || '');
  const [startDate, setStartDate] = useState(
    goal?.startDate || format(new Date(), 'yyyy-MM-dd')
  );
  const [endDate, setEndDate] = useState(
    goal?.endDate || format(addMonths(new Date(), 1), 'yyyy-MM-dd')
  );
  const [description, setDescription] = useState(goal?.description || '');

  // Валидация
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = useCallback((): boolean => {
    const newErrors: Record<string, string> = {};

    if (!title.trim()) {
      newErrors.title = 'Введите название цели';
    }

    if (type === 'quantitative') {
      if (!target || parseFloat(target) <= 0) {
        newErrors.target = 'Укажите цель больше 0';
      }
      if (!unit.trim()) {
        newErrors.unit = 'Укажите единицу измерения';
      }
    }

    if (new Date(startDate) >= new Date(endDate)) {
      newErrors.endDate = 'Дата окончания должна быть позже начала';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [title, type, target, unit, startDate, endDate]);

  const handleSave = () => {
    if (!validate()) return;

    const goalData: Goal = goal ? {
      ...goal,
      title: title.trim(),
      category,
      type,
      target: type === 'quantitative' ? parseFloat(target) : undefined,
      unit: type === 'quantitative' ? unit.trim() : undefined,
      description: description.trim() || undefined,
      startDate,
      endDate,
    } : {
      id: Date.now().toString(),
      title: title.trim(),
      category,
      type,
      target: type === 'quantitative' ? parseFloat(target) : undefined,
      current: 0,
      unit: type === 'quantitative' ? unit.trim() : undefined,
      description: description.trim() || undefined,
      startDate,
      endDate,
      status: 'active',
      subtasks: [],
    };

    if (goal) {
      updateGoal(goal.id, goalData);
    } else {
      addGoal(goalData);
    }

    onClose();
  };

  // Прогресс заполнения формы (для мотивации)
  const completionProgress = (() => {
    let filled = 0;
    const total = type === 'quantitative' ? 6 : 4;
    
    if (title.trim()) filled++;
    if (category) filled++;
    if (type === 'quantitative') {
      if (target && parseFloat(target) > 0) filled++;
      if (unit.trim()) filled++;
    }
    if (startDate) filled++;
    if (endDate) filled++;
    
    return Math.round((filled / total) * 100);
  })();

  return (
    <motion.div
      className="goal-panel-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
    >
      <motion.div
        className="goal-panel"
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="goal-panel-header">
          <button 
            onClick={onClose} 
            className="goal-panel-back" 
            aria-label="Назад"
          >
            ←
          </button>
          <h3 className="goal-panel-title">
            {goal ? 'Редактирование цели' : 'Новая цель'}
          </h3>
          <div className="goal-panel-spacer" />
        </div>

        {/* Progress Bar */}
        {!goal && (
          <div className="goal-progress-bar">
            <motion.div 
              className="goal-progress-fill"
              initial={{ width: 0 }}
              animate={{ width: `${completionProgress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        )}

        {/* Body */}
        <div className="goal-panel-body">
          {/* Название */}
          <div className="goal-field">
            <label className="goal-label">
              Название цели
              <span className="required">*</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (errors.title) setErrors({ ...errors, title: '' });
              }}
              placeholder="Например: Прочитать 12 книг в этом году"
              className={`goal-input ${errors.title ? 'error' : ''}`}
              autoFocus
            />
            {errors.title && <span className="error-text">{errors.title}</span>}
          </div>

          {/* Категория */}
          <div className="goal-field">
            <label className="goal-label">Категория</label>
            <div className="category-grid">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setCategory(cat.value)}
                  className={`category-btn ${category === cat.value ? 'active' : ''}`}
                  type="button"
                >
                  <span className="category-emoji">{cat.emoji}</span>
                  <span className="category-label">{cat.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Тип цели */}
          <div className="goal-field">
            <label className="goal-label">Тип цели</label>
            <div className="type-grid">
              <button
                onClick={() => setType('quantitative')}
                className={`type-btn ${type === 'quantitative' ? 'active' : ''}`}
                type="button"
              >
                <div className="type-content">
                  <span className="type-emoji">📊</span>
                  <div className="type-info">
                    <span className="type-name">Количественная</span>
                    <span className="type-desc">С конкретной целью</span>
                  </div>
                </div>
              </button>
              <button
                onClick={() => setType('qualitative')}
                className={`type-btn ${type === 'qualitative' ? 'active' : ''}`}
                type="button"
              >
                <div className="type-content">
                  <span className="type-emoji">✨</span>
                  <div className="type-info">
                    <span className="type-name">Качественная</span>
                    <span className="type-desc">Список задач</span>
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* Целевое значение (только для количественных) */}
          {type === 'quantitative' && (
            <div className="goal-field-row">
              <div className="goal-field">
                <label className="goal-label">
                  Цель
                  <span className="required">*</span>
                </label>
                <input
                  type="number"
                  value={target}
                  onChange={(e) => {
                    setTarget(e.target.value);
                    if (errors.target) setErrors({ ...errors, target: '' });
                  }}
                  placeholder="12"
                  min="1"
                  step="any"
                  className={`goal-input ${errors.target ? 'error' : ''}`}
                />
                {errors.target && <span className="error-text">{errors.target}</span>}
              </div>
              <div className="goal-field">
                <label className="goal-label">
                  Единица
                  <span className="required">*</span>
                </label>
                <input
                  type="text"
                  value={unit}
                  onChange={(e) => {
                    setUnit(e.target.value);
                    if (errors.unit) setErrors({ ...errors, unit: '' });
                  }}
                  placeholder="книг"
                  list="unit-suggestions"
                  className={`goal-input ${errors.unit ? 'error' : ''}`}
                />
                <datalist id="unit-suggestions">
                  {UNIT_EXAMPLES.map(u => <option key={u} value={u} />)}
                </datalist>
                {errors.unit && <span className="error-text">{errors.unit}</span>}
              </div>
            </div>
          )}

          {/* Описание (опционально) */}
          <div className="goal-field">
            <label className="goal-label">
              Описание <span className="optional">(опционально)</span>
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Добавьте детали о вашей цели..."
              rows={3}
              className="goal-textarea"
            />
          </div>

          {/* Даты */}
          <div className="goal-field-row">
            <div className="goal-field">
              <label className="goal-label">Начало</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="goal-input"
              />
            </div>
            <div className="goal-field">
              <label className="goal-label">Конец</label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => {
                  setEndDate(e.target.value);
                  if (errors.endDate) setErrors({ ...errors, endDate: '' });
                }}
                className={`goal-input ${errors.endDate ? 'error' : ''}`}
              />
              {errors.endDate && <span className="error-text">{errors.endDate}</span>}
            </div>
          </div>

          {/* Подсказка */}
          {type === 'qualitative' && (
            <div className="goal-hint">
              <span className="hint-icon">💡</span>
              <span className="hint-text">
                После создания вы сможете добавить список подзадач
              </span>
            </div>
          )}

          {/* Кнопки */}
          <div className="goal-actions">
            <button onClick={handleSave} className="goal-save-btn">
              <span className="btn-icon">
                {goal ? '💾' : '✨'}
              </span>
              <span className="btn-text">
                {goal ? 'Сохранить' : 'Создать цель'}
              </span>
            </button>
            <button onClick={onClose} className="goal-cancel-btn">
              Отмена
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};