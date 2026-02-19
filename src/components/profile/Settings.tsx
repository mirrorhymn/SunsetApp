import React from 'react';
import { motion } from 'framer-motion';
import { useThemeStore, useUserStore } from '../../stores';
import type { Theme } from '../../types';
import { Navigation } from '../layout/Navigation';

interface SettingsProps {
  onBack: () => void;
}

export const Settings: React.FC<SettingsProps> = ({ onBack }) => {
  const { theme, setTheme } = useThemeStore();
  const { user } = useUserStore();

  const themes: { name: Theme; emoji: string; label: string }[] = [
    { name: 'sakura', emoji: '🌸', label: 'Сакура' },
    { name: 'cloud', emoji: '☁️', label: 'Облака' },
    { name: 'minimal', emoji: '⚪', label: 'Минимал' },
  ];

  return (
    <div className="base-container">
      <div className="base-content">
        <div className="base-header">
          <Navigation title="Настройки" onBack={onBack} />
        </div>

        <div className="base-scroll">
          <div className="settings-content">
            {/* Профиль */}
            <motion.div
              className="settings-section"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <div className="profile-card">
                <div className="profile-avatar">{user?.name.charAt(0).toUpperCase()}</div>
                <div className="profile-name">{user?.name}</div>
              </div>
            </motion.div>

            {/* Тема */}
            <motion.div
              className="settings-section"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="settings-label">Тема</h2>
              <div className="theme-grid">
                {themes.map((t) => (
                  <button
                    key={t.name}
                    onClick={() => setTheme(t.name)}
                    className={`theme-card ${theme === t.name ? 'active' : ''}`}
                  >
                    <span className="theme-emoji">{t.emoji}</span>
                    <span className="theme-name">{t.label}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};