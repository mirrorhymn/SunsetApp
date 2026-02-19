import type { ColorOption } from '../types';

export const timeToPercent = (time: string): number => {
  const [hours, minutes] = time.split(':').map(Number);
  return ((hours * 60 + minutes) / (24 * 60)) * 100;
};

export const getCurrentTime = (): string => {
  const now = new Date();
  return `${now.getHours().toString().padStart(2, '0')}:${now
    .getMinutes()
    .toString()
    .padStart(2, '0')}`;
};

export const formatDate = (): string => {
  return new Date().toLocaleDateString('ru-RU', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
};

export const COLORS: ColorOption[] = [
  { value: '#FF6B9D', label: 'Розовый' },
  { value: '#42A5F5', label: 'Голубой' },
  { value: '#66BB6A', label: 'Зелёный' },
  { value: '#FFA726', label: 'Оранжевый' },
  { value: '#AB47BC', label: 'Фиолетовый' },
  { value: '#EC407A', label: 'Пурпурный' },
  { value: '#26C6DA', label: 'Бирюзовый' },
  { value: '#FFCA28', label: 'Жёлтый' },
];
