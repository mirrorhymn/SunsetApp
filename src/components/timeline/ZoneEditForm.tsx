import React, { useState } from 'react';
import { TimeZone } from '../../types';
import { useTimelineStore } from '../../stores';
import { COLORS } from '../../utils';
import { ColorPalette } from '../ui/ColorPalette';

interface ZoneEditFormProps {
  zone: TimeZone;
  onSave: () => void;
  onCancel: () => void;
}

export const ZoneEditForm: React.FC<ZoneEditFormProps> = ({
  zone,
  onSave,
  onCancel,
}) => {
  const { updateZone } = useTimelineStore();
  const [editData, setEditData] = useState(zone);

  const handleSave = () => {
    if (!editData.title.trim()) {
      alert('Введите название события');
      return;
    }
    if (editData.startTime >= editData.endTime) {
      alert('Время окончания должно быть позже времени начала');
      return;
    }
    updateZone(zone.id, editData);
    onSave();
  };

  return (
    <div className="zone-content">
      <div className="zone-header">
        <h3 className="zone-title">Редактирование</h3>
      </div>

      <div className="edit-form">
        <div className="form-group">
          <label className="form-label">Название</label>
          <input
            type="text"
            value={editData.title}
            onChange={(e) => setEditData({ ...editData, title: e.target.value })}
            placeholder="Название события"
            className="form-input"
          />
        </div>

        <div className="time-row">
          <div className="form-group">
            <label className="form-label">Начало</label>
            <input
              type="time"
              value={editData.startTime}
              onChange={(e) => setEditData({ ...editData, startTime: e.target.value })}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Конец</label>
            <input
              type="time"
              value={editData.endTime}
              onChange={(e) => setEditData({ ...editData, endTime: e.target.value })}
              className="form-input"
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Цвет</label>
          <ColorPalette
            colors={COLORS}
            selectedColor={editData.color}
            onColorSelect={(color) => setEditData({ ...editData, color })}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Заметки</label>
          <textarea
            value={editData.notes}
            onChange={(e) => setEditData({ ...editData, notes: e.target.value })}
            placeholder="Добавьте описание или заметки..."
            rows={4}
            className="form-textarea"
          />
        </div>

        <div className="button-row">
          <button onClick={handleSave} className="btn btn-primary">
            Сохранить
          </button>
          <button onClick={onCancel} className="btn btn-secondary">
            Отмена
          </button>
        </div>
      </div>
    </div>
  );
};