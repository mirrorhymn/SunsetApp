import React, { useState } from 'react';
import type { TimeZone } from '../../types';
import { useTimelineStore } from '../../stores';
import { ZoneEditForm } from './ZoneEditForm';

interface ZoneInfoProps {
  zone: TimeZone;
  onClose: () => void;
}

export const ZoneInfo: React.FC<ZoneInfoProps> = ({ zone, onClose }) => {
  const { deleteZone } = useTimelineStore();
  const [isEditing, setIsEditing] = useState(false);

  const handleDelete = () => {
    if (confirm('Удалить эту временную зону?')) {
      deleteZone(zone.id);
      onClose();
    }
  };

  if (isEditing) {
    return (
      <ZoneEditForm
        zone={zone}
        onSave={() => setIsEditing(false)}
        onCancel={() => setIsEditing(false)}
      />
    );
  }

  return (
    <div className="zone-content">
      <div className="zone-header">
        <div className="zone-header-main">
          <div className="color-badge" style={{ backgroundColor: zone.color }} />
          <div className="zone-info-text">
            <h3 className="zone-title">{zone.title}</h3>
            <p className="zone-time">
              {zone.startTime} — {zone.endTime}
            </p>
          </div>
        </div>
      </div>

      {zone.notes && (
        <div className="zone-notes-box">
          <div className="notes-label">Заметки</div>
          <div className="notes-text">{zone.notes}</div>
        </div>
      )}

      <div className="button-row">
        <button onClick={() => setIsEditing(true)} className="btn btn-primary">
          Редактировать
        </button>
        <button onClick={handleDelete} className="btn btn-danger">
          Удалить
        </button>
      </div>
    </div>
  );
};