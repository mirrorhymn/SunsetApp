// types/index.ts
export type Theme = 'sakura' | 'cloud' | 'minimal';

export type ZoneType = 'sleep' | 'work' | 'exercise' | 'goal' | 'personal' | 'break';

export type GoalCategory = 'work' | 'health' | 'learning' | 'hobby' | 'personal';

export type GoalType = 'quantitative' | 'qualitative';

export type GoalStatus = 'active' | 'paused' | 'completed';

export interface TimeZone {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  color: string;
  notes: string;
  // Новые поля (обратная совместимость - все опциональные кроме date и type)
  date: string; // ISO date - будет добавлена автоматически при миграции
  type: ZoneType; // тип активности - по умолчанию 'personal'
  goalId?: string; // связь с целью
  completed?: boolean; // выполнена ли зона
  completionNote?: string; // заметка о выполнении
  reminder?: boolean; // включено ли напоминание
  reminderTime?: number; // за сколько минут напомнить
}

export interface ColorOption {
  value: string;
  label: string;
}

export interface SubTask {
  id: string;
  title: string;
  completed: boolean;
  scheduledDate?: string; // ISO date
}

export interface Goal {
  id: string;
  title: string;
  description?: string;
  category: GoalCategory;
  type: GoalType;
  target?: number; // для количественных целей
  current: number; // текущий прогресс
  unit?: string; // например "страниц", "часов", "км"
  startDate: string; // ISO date
  endDate: string; // ISO date
  status: GoalStatus;
  subtasks: SubTask[];
}

export interface UserPreferences {
  notifications: boolean;
  theme: Theme;
}

export interface User {
  name: string;
  birthday?: string; // ISO date
  avatar?: string; // URL или base64
  hasCompletedOnboarding: boolean;
  preferences: UserPreferences;
}
