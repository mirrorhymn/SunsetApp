import React from 'react';

export const EmptyState: React.FC = () => (
  <div className="empty-state">
    <div className="empty-icon">📅</div>
    <p className="empty-title">Выберите временную зону</p>
    <p className="empty-subtitle">или создайте новую нажав «+ Добавить событие»</p>
  </div>
);