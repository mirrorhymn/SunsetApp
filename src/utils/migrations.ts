// utils/migrations.ts
import type { TimeZone } from '../types';

/**
 * Мигрирует старые временные зоны к новому формату
 * Добавляет обязательные поля date и type если их нет
 */
export const migrateTimeZones = (zones: any[]): TimeZone[] => {
  const today = new Date().toISOString().split('T')[0];
  
  return zones.map((zone) => ({
    ...zone,
    // Добавляем дату если её нет (используем сегодняшнюю)
    date: zone.date || today,
    // Добавляем тип если его нет (по умолчанию personal)
    type: zone.type || 'personal',
    // Остальные новые поля опциональны, оставляем их undefined если нет
    goalId: zone.goalId,
    completed: zone.completed,
    completionNote: zone.completionNote,
    reminder: zone.reminder,
    reminderTime: zone.reminderTime,
  }));
};

/**
 * Проверяет и мигрирует данные из localStorage при первой загрузке
 */
export const runMigrations = () => {
  try {
    // Миграция timeline-storage
    const timelineData = localStorage.getItem('timeline-storage');
    if (timelineData) {
      const parsed = JSON.parse(timelineData);
      if (parsed.state && parsed.state.zones) {
        const migratedZones = migrateTimeZones(parsed.state.zones);
        parsed.state.zones = migratedZones;
        // Добавляем selectedDate если его нет
        if (!parsed.state.selectedDate) {
          parsed.state.selectedDate = null;
        }
        localStorage.setItem('timeline-storage', JSON.stringify(parsed));
      }
    }
    
    console.log('✅ Migrations completed successfully');
  } catch (error) {
    console.error('❌ Migration error:', error);
  }
};