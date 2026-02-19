import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { format, startOfWeek, addDays } from 'date-fns';
import { ru } from 'date-fns/locale';
import { getISOWeek } from 'date-fns';
import { DayCell } from './DayCell';
import type { TimeZone } from '../../types';

interface WeekCardProps {
  weekStart: Date;
  zones: TimeZone[];
  onDayClick: (date: Date) => void;
  index: number;
}

export const WeekCard: React.FC<WeekCardProps> = ({
  weekStart,
  zones,
  onDayClick,
  index,
}) => {
  const [weekName, setWeekName] = useState('');
  const [isEditingName, setIsEditingName] = useState(false);
  
  const weekNumber = getISOWeek(weekStart);
  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  const handleEditName = () => {
    setIsEditingName(true);
  };

  const handleSaveName = () => {
    setIsEditingName(false);
    // TODO: Save to store
  };

  const handleTasks = () => {
    // TODO: Open tasks modal
    console.log('Week tasks:', weekNumber);
  };

  return (
    <motion.div
      className="week-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
    >
      {/* Week Header */}
      <div className="week-header">
        <div className="week-label">
          {isEditingName ? (
            <input
              type="text"
              value={weekName}
              onChange={(e) => setWeekName(e.target.value)}
              onBlur={handleSaveName}
              onKeyPress={(e) => e.key === 'Enter' && handleSaveName()}
              placeholder={`Неделя ${weekNumber}`}
              className="week-name-input"
              autoFocus
            />
          ) : (
            <span className="week-name">
              {weekName || `Неделя ${weekNumber}`}
            </span>
          )}
        </div>
        <div className="week-actions">
          <button 
            onClick={handleEditName}
            className="week-action-btn"
            aria-label="Редактировать название"
          >
            ✏️
          </button>
          <button 
            onClick={handleTasks}
            className="week-action-btn"
            aria-label="Задачи недели"
          >
            📋
          </button>
        </div>
      </div>

      {/* Days Labels */}
      <div className="week-days-header">
        {days.map((day) => (
          <div key={day.toISOString()} className="day-label">
            {format(day, 'EEEEEE', { locale: ru })}
          </div>
        ))}
      </div>

      {/* Days Grid */}
      <div className="week-days-grid">
        {days.map((day) => {
          const dayZones = zones.filter(
            (z) => z.date === format(day, 'yyyy-MM-dd')
          );
          return (
            <DayCell
              key={day.toISOString()}
              date={day}
              zones={dayZones}
              onClick={() => onDayClick(day)}
            />
          );
        })}
      </div>
    </motion.div>
  );
};
