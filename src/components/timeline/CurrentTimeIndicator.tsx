import React from 'react';

interface CurrentTimeIndicatorProps {
  percent: number;
}

export const CurrentTimeIndicator: React.FC<CurrentTimeIndicatorProps> = ({ percent }) => {
  return (
    <div className="time-indicator" style={{ top: `${percent}%` }}>
      <div className="time-indicator-line" />
      <div className="time-indicator-dot" />
    </div>
  );
};
