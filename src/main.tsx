// main.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { runMigrations } from './utils/migrations';
import './styles/index.css';
import './styles/app.css';
import './styles/unified-system.css';      // База
import './styles/component-fixes.css';     // Фиксы компонентов
import './styles/wide-screen-fixes.css';   // НОВЫЙ - фиксы для широких экранов
import './styles/beautiful-months.css';
import './styles/all-components.css';
import './styles/modal-perfect.css';
import './styles/year-view.css';
import './styles/goals-ui.css';

// Запускаем миграции перед рендерингом приложения
runMigrations();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);