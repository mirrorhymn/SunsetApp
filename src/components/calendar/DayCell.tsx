import React from 'react';
import { motion } from 'framer-motion';
import { format, isToday } from 'date-fns';
import { ru } from 'date-fns/locale';
import type { TimeZone } from '../../types';

interface DayCellProps {
  date: Date;
  zones: TimeZone[];
  onClick: () => void;
}

export const DayCell: React.FC<DayCellProps> = ({ date, zones, onClick }) => {
  const dayNumber = format(date, 'd');
  const isTodayDate = isToday(date);
  const hasActivity = zones.length > 0;

  return (
    <motion.div
      className={`day-cell ${isTodayDate ? 'today' : ''} ${hasActivity ? 'has-activity' : ''}`}
      onClick={onClick}
      whileTap={{ scale: 0.95 }}
    >
      <div className="day-number">{dayNumber}</div>
      {hasActivity && <div className="day-dot" />}
    </motion.div>
  );
};
