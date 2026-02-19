import React from 'react';
import type { ColorOption } from '../../types';

interface ColorPaletteProps {
  colors: ColorOption[];
  selectedColor: string;
  onColorSelect: (color: string) => void;
}

export const ColorPalette: React.FC<ColorPaletteProps> = ({
  colors,
  selectedColor,
  onColorSelect,
}) => {
  return (
    <div className="color-palette">
      {colors.map((color) => (
        <button
          key={color.value}
          onClick={() => onColorSelect(color.value)}
          className={`color-swatch ${selectedColor === color.value ? 'selected' : ''}`}
          style={{ backgroundColor: color.value }}
          aria-label={color.label}
        />
      ))}
    </div>
  );
};
