import React from 'react';
import type { TimeZone } from '../../types';
import { timeToPercent } from '../../utils';
import { ZoneBlock } from './ZoneBlock';
import { CurrentTimeIndicator } from './CurrentTimeIndicator';

interface BeakerViewProps {
  zones: TimeZone[];
  currentPercent: number;
  onZoneClick: (zone: TimeZone) => void;
}

export const BeakerView: React.FC<BeakerViewProps> = ({
  zones,
  currentPercent,
  onZoneClick,
}) => {
  return (
    <div className="beaker-container">
      <div className="beaker-glass">
        {zones.map((zone) => {
          const top = timeToPercent(zone.startTime);
          const bottom = 100 - timeToPercent(zone.endTime);
          const height = 100 - top - bottom;

          return (
            <ZoneBlock
              key={zone.id}
              zone={zone}
              top={top}
              height={height}
              onClick={() => onZoneClick(zone)}
            />
          );
        })}
        <CurrentTimeIndicator percent={currentPercent} />
      </div>
    </div>
  );
};
