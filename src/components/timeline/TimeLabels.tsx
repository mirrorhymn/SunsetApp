import React from 'react';

export const TimeLabels: React.FC = () => {
  const hours = Array.from({ length: 25 }, (_, i) => i);

  return (
    <div className="timeline-labels">
      {hours.map((hour) => (
        <div key={hour} className="time-label">
          {hour.toString().padStart(2, '0')}:00
        </div>
      ))}
    </div>
  );
};
