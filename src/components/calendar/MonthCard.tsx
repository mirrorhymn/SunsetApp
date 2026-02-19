import React from 'react';
import { motion } from 'framer-motion';

interface MonthCardProps {
  monthName: string;
  monthIndex: number;
  year: number;
  activeGoalsCount: number;
  averageProgress: number;
  isCurrentMonth: boolean;
  onClick: () => void;
  index: number;
}

export const MonthCard: React.FC<MonthCardProps> = ({
  monthName,
  monthIndex,
  activeGoalsCount,
  averageProgress,
  isCurrentMonth,
  onClick,
  index,
}) => {
  const [monthNote, setMonthNote] = React.useState('');
  const [showNoteInput, setShowNoteInput] = React.useState(false);

  const handleNoteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowNoteInput(true);
  };

  const handleTasksClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    console.log('Month tasks:', monthName);
  };

  return (
    <motion.div
      className={`month-card-beautiful month-${monthIndex} ${isCurrentMonth ? 'current-month' : ''}`}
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
      <div className="month-card-header-beautiful">
        <h3 className="month-card-name-beautiful">{monthName}</h3>
        <button 
          onClick={handleTasksClick}
          className="month-action-btn-beautiful"
          aria-label="Задачи месяца"
        >
          📋
        </button>
      </div>
      
      {showNoteInput ? (
        <input
          type="text"
          value={monthNote}
          onChange={(e) => setMonthNote(e.target.value)}
          onBlur={() => setShowNoteInput(false)}
          onKeyPress={(e) => e.key === 'Enter' && setShowNoteInput(false)}
          placeholder="Подпись месяца..."
          className="month-note-input"
          onClick={(e) => e.stopPropagation()}
          autoFocus
        />
      ) : monthNote ? (
        <div className="month-note-beautiful" onClick={handleNoteClick}>
          {monthNote}
        </div>
      ) : (
        <div className="month-note-placeholder-beautiful" onClick={handleNoteClick}>
          + добавить подпись
        </div>
      )}
    </motion.div>
  );
};
