import React, { useMemo } from 'react';
import {
  startOfMonth,
  endOfMonth,
  format,
  startOfWeek,
  endOfWeek,
} from 'date-fns';
import { ru } from 'date-fns/locale';
import { useTimelineStore } from '../../stores';
import { WeekCard } from './WeekCard';
import { Navigation } from '../layout/Navigation';

interface MonthViewProps {
  year: number;
  month: number; // 0-11
  onBackClick: () => void;
  onDayClick: (date: Date) => void;
}

export const MonthView: React.FC<MonthViewProps> = ({
  year,
  month,
  onBackClick,
  onDayClick,
}) => {
  const { zones } = useTimelineStore();

  const monthDate = new Date(year, month, 1);
  const monthName = format(monthDate, 'LLLL yyyy', { locale: ru });

  // Группируем дни по неделям
  const weeks = useMemo(() => {
    const weeksArray: Date[] = [];
    const start = startOfWeek(startOfMonth(monthDate), { weekStartsOn: 1 });
    const end = endOfWeek(endOfMonth(monthDate), { weekStartsOn: 1 });
    
    let currentWeekStart = start;
    while (currentWeekStart <= end) {
      weeksArray.push(currentWeekStart);
      currentWeekStart = new Date(currentWeekStart.getTime() + 7 * 24 * 60 * 60 * 1000);
    }
    
    return weeksArray;
  }, [monthDate]);

  return (
    <div className="base-container">
      <div className="base-content">
        <div className="base-header">
          <Navigation title={monthName} onBack={onBackClick} />
        </div>

        <div className="base-scroll">
          <div className="weeks-list">
            {weeks.map((weekStart, index) => (
              <WeekCard
                key={weekStart.toISOString()}
                weekStart={weekStart}
                zones={zones}
                onDayClick={onDayClick}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
