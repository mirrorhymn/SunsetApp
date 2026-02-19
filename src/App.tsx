// App.tsx
import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';
import { ThemeProvider } from './components/providers/ThemeProvider';
import { WelcomeScreen } from './components/auth/WelcomeScreen';
import { AuthScreen } from './components/auth/AuthScreen';
import { OnboardingSlider } from './components/onboarding/OnboardingSlider';
import { YearView } from './components/calendar/YearView';
import { MonthView } from './components/calendar/MonthView';
import { Timeline } from './components/timeline/Timeline';
import { AddZoneButton } from './components/timeline/AddZoneButton';
import { Settings } from './components/profile/Settings';
import { GoalsView } from './components/goals/GoalsView';
import { Navigation } from './components/layout/Navigation';
import { useUserStore, useTimelineStore } from './stores';

type AppState = 'welcome' | 'auth' | 'onboarding' | 'year' | 'month' | 'day' | 'settings' | 'goals';

interface ViewState {
  mode: AppState;
  year?: number;
  month?: number;
  date?: Date;
}

const App: React.FC = () => {
  const { user } = useUserStore();
  const { setSelectedDate } = useTimelineStore();
  
  const [viewState, setViewState] = useState<ViewState>({
    mode: 'welcome',
  });
  


  useEffect(() => {
    if (!user) {
      setViewState({ mode: 'welcome' });
    } else if (!user.hasCompletedOnboarding) {
      setViewState({ mode: 'onboarding' });
    } else {
      setViewState({ mode: 'year' });
    }
  }, [user]);

  const handleWelcomeComplete = () => {
    setViewState({ mode: 'auth' });
  };

  const handleAuthComplete = () => {
    setViewState({ mode: 'onboarding' });
  };

  const handleOnboardingComplete = () => {
    setViewState({ mode: 'year' });
  };

  const handleMonthClick = (year: number, month: number) => {
    setViewState({ mode: 'month', year, month });
  };

  const handleDayClick = (date: Date) => {
    const dateString = format(date, 'yyyy-MM-dd');
    setSelectedDate(dateString);
    
    setViewState({ 
      mode: 'day', 
      date,
      year: viewState.year,
      month: viewState.month,
    });
  };

  const handleBackToYear = () => {
    setViewState({ mode: 'year' });
  };

  const handleBackToMonth = () => {
    if (viewState.year !== undefined && viewState.month !== undefined) {
      setViewState({
        mode: 'month',
        year: viewState.year,
        month: viewState.month,
      });
    } else {
      setViewState({ mode: 'year' });
    }
  };

  const handleSettingsClick = () => {
    setViewState({ ...viewState, mode: 'settings' });
  };

  const handleBackFromSettings = () => {
    setViewState({ mode: 'year' });
  };

  const handleGoalsClick = () => {
    setViewState({ mode: 'goals' });
  };

  const handleBackFromGoals = () => {
    setViewState({ mode: 'year' });
  };

  const handleGoalClick = (goalId: string) => {
    console.log('Goal clicked:', goalId);
  };

  

  return (
    <ThemeProvider>
      {viewState.mode === 'welcome' && (
        <WelcomeScreen onStart={handleWelcomeComplete} />
      )}

      {viewState.mode === 'auth' && (
        <AuthScreen onComplete={handleAuthComplete} />
      )}
      
      {viewState.mode === 'onboarding' && (
        <OnboardingSlider onComplete={handleOnboardingComplete} />
      )}
      
      {viewState.mode === 'year' && (
        <YearView 
          onMonthClick={handleMonthClick}
          onSettingsClick={handleSettingsClick}
          onGoalsClick={handleGoalsClick}
        />
      )}

      {viewState.mode === 'month' && viewState.year !== undefined && viewState.month !== undefined && (
        <MonthView
          year={viewState.year}
          month={viewState.month}
          onBackClick={handleBackToYear}
          onDayClick={handleDayClick}
        />
      )}

      {viewState.mode === 'day' && viewState.date && (
        <div className="base-container">
          <div className="base-content">
            <div className="base-header">
              <Navigation
                title={format(viewState.date, 'dd MMMM yyyy', { locale: ru })}
                onBack={handleBackToMonth}
              />
            </div>
            <div className="base-scroll">
              <div className="timeline-container">
                <Timeline />
                <AddZoneButton />
              </div>
            </div>
          </div>
        </div>
      )}

      {viewState.mode === 'goals' && (
        <GoalsView
          onBack={handleBackFromGoals}
          onGoalClick={handleGoalClick}
        />
      )}

      {viewState.mode === 'settings' && (
        <Settings onBack={handleBackFromSettings} />
      )}

      
    </ThemeProvider>
  );
};

export default App;