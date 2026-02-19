import React, { useState } from 'react';
import type { TimeZone } from '../../types';

interface ZoneBlockProps {
  zone: TimeZone;
  top: number;
  height: number;
  onClick: () => void;
}

export const ZoneBlock: React.FC<ZoneBlockProps> = ({ zone, top, height, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="zone-block"
      style={{
        top: `${top}%`,
        height: `${height}%`,
        backgroundColor: zone.color,
      }}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      title={zone.title}
    >
      {isHovered && height > 8 && (
        <div className="zone-block-tooltip">
          <div className="zone-block-title">{zone.title}</div>
          <div className="zone-block-time">
            {zone.startTime} — {zone.endTime}
          </div>
        </div>
      )}
    </div>
  );
};
