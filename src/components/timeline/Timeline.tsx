import React, { useState, useEffect } from 'react';
import { useTimelineStore } from '../../stores';
import { getCurrentTime, timeToPercent } from '../../utils';
import { TimeLabels } from './TimeLabels';
import { BeakerView } from './BeakerView';
import { ZoneInfo } from './ZoneInfo';
import { EmptyState } from './EmptyState';
import type { TimeZone } from '../../types';

export const Timeline: React.FC = () => {
  const { selectedDate, setSelectedDate, getZonesByDate } = useTimelineStore();
  const [currentTime, setCurrentTime] = useState(getCurrentTime());
  const [selectedZone, setSelectedZone] = useState<TimeZone | null>(null);

  // Устанавливаем текущую дату при первой загрузке, если не выбрана
  useEffect(() => {
    if (!selectedDate) {
      const today = new Date().toISOString().split('T')[0];
      setSelectedDate(today);
    }
  }, [selectedDate, setSelectedDate]);

  // Обновляем текущее время каждую минуту
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(getCurrentTime());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  const currentPercent = timeToPercent(currentTime);
  
  // Получаем зоны для выбранной даты
  const date = selectedDate || new Date().toISOString().split('T')[0];
  const zones = getZonesByDate(date);

  return (
    <div className="timeline-wrapper">
      <TimeLabels />
      <BeakerView
        zones={zones}
        currentPercent={currentPercent}
        onZoneClick={setSelectedZone}
      />
      <div className="info-panel">
        {selectedZone ? (
          <ZoneInfo zone={selectedZone} onClose={() => setSelectedZone(null)} />
        ) : (
          <EmptyState />
        )}
      </div>
    </div>
  );
};