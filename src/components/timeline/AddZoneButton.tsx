import React, { useState } from 'react';
import { useTimelineStore, useGoalsStore } from '../../stores';
import { COLORS } from '../../utils';
import { ColorPalette } from '../ui/ColorPalette';
import type { ZoneType } from '../../types';

const ACTIVITY_TYPES: { type: ZoneType; emoji: string; label: string }[] = [
  { type: 'sleep', emoji: '😴', label: 'Сон' },
  { type: 'work', emoji: '💼', label: 'Работа' },
  { type: 'exercise', emoji: '🏃', label: 'Спорт' },
  { type: 'goal', emoji: '🎯', label: 'Цель' },
  { type: 'personal', emoji: '🧘', label: 'Личное' },
  { type: 'break', emoji: '☕', label: 'Перерыв' },
];

const TYPE_DEFAULT_COLORS: Record<ZoneType, string> = {
  sleep:    '#9CA3AF',
  work:     '#3B82F6',
  exercise: '#10B981',
  goal:     '#F59E0B',
  personal: '#FF6B9D',
  break:    '#EC4899',
};

export const AddZoneButton: React.FC = () => {
  const { addZone, selectedDate } = useTimelineStore();
  const { goals } = useGoalsStore();
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('10:00');
  const [type, setType] = useState<ZoneType>('personal');
  const [color, setColor] = useState(COLORS[0].value);
  const [notes, setNotes] = useState('');
  const [goalId, setGoalId] = useState<string>('');

  const handleTypeChange = (newType: ZoneType) => {
    setType(newType);
    setColor(TYPE_DEFAULT_COLORS[newType]);
  };

  const handleAdd = () => {
    if (!title.trim()) {
      alert('Введите название события');
      return;
    }
    if (startTime >= endTime) {
      alert('Время окончания должно быть позже времени начала');
      return;
    }

    const date = selectedDate || new Date().toISOString().split('T')[0];

    addZone({
      id: Date.now().toString(),
      title,
      startTime,
      endTime,
      color,
      notes,
      date,
      type,
      goalId: type === 'goal' && goalId ? goalId : undefined,
    });

    setTitle('');
    setStartTime('09:00');
    setEndTime('10:00');
    setType('personal');
    setColor(COLORS[0].value);
    setNotes('');
    setGoalId('');
    setIsOpen(false);
  };

  // Закрытая — просто кнопка
  if (!isOpen) {
    return (
      <button onClick={() => setIsOpen(true)} className="add-zone-btn" aria-label="Добавить событие">
        <span className="add-zone-icon">+</span>
        <span className="add-zone-text">Добавить событие</span>
      </button>
    );
  }

  const activeGoals = goals.filter(g => g.status === 'active');

  // Открытая — полноэкранная панель поверх timeline, но ВНУТРИ base-content
  return (
    <div className="add-zone-panel">
      {/* Header — по дизайн-коду навигации */}
      <div className="add-zone-panel-header">
        <button onClick={() => setIsOpen(false)} className="add-zone-panel-back" aria-label="Назад">
          ←
        </button>
        <h3 className="add-zone-panel-title">Новое событие</h3>
        <div className="add-zone-panel-spacer" />
      </div>

      {/* Body — скроллится */}
      <div className="add-zone-panel-body">

        {/* Тип */}
        <div className="add-zone-field">
          <label className="add-zone-label">Тип</label>
          <div className="activity-types-grid">
            {ACTIVITY_TYPES.map((activity) => (
              <button
                key={activity.type}
                onClick={() => handleTypeChange(activity.type)}
                className={`activity-type-btn ${type === activity.type ? 'active' : ''}`}
                type="button"
              >
                <span className="activity-emoji">{activity.emoji}</span>
                <span className="activity-label">{activity.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Название */}
        <div className="add-zone-field">
          <label className="add-zone-label">Название</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Название события"
            className="form-input"
            autoFocus
          />
        </div>

        {/* Время */}
        <div className="time-row">
          <div className="add-zone-field">
            <label className="add-zone-label">Начало</label>
            <input
              type="time"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              className="form-input"
            />
          </div>
          <div className="add-zone-field">
            <label className="add-zone-label">Конец</label>
            <input
              type="time"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              className="form-input"
            />
          </div>
        </div>

        {/* Связь с целью */}
        {type === 'goal' && activeGoals.length > 0 && (
          <div className="add-zone-field">
            <label className="add-zone-label">Связать с целью</label>
            <select
              value={goalId}
              onChange={(e) => setGoalId(e.target.value)}
              className="form-input"
            >
              <option value="">Не выбрано</option>
              {activeGoals.map((goal) => (
                <option key={goal.id} value={goal.id}>{goal.title}</option>
              ))}
            </select>
          </div>
        )}

        {/* Цвет — полная палитра */}
        <div className="add-zone-field">
          <label className="add-zone-label">Цвет</label>
          <ColorPalette
            colors={COLORS}
            selectedColor={color}
            onColorSelect={setColor}
          />
        </div>

        {/* Заметки */}
        <div className="add-zone-field">
          <label className="add-zone-label">Заметки</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Добавьте описание..."
            rows={3}
            className="form-textarea"
          />
        </div>

        {/* Кнопки */}
        <div className="button-row">
          <button onClick={handleAdd} className="btn btn-primary">Добавить</button>
          <button onClick={() => setIsOpen(false)} className="btn btn-secondary">Отмена</button>
        </div>
      </div>
    </div>
  );
};