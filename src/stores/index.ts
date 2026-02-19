// stores/index.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { 
  Theme, 
  TimeZone, 
  User, 
  Goal, 
  GoalCategory 
} from '../types/index';

// ============================================
// THEME STORE (ÑÑƒÑ‰ÐµÑÑ‚Ð²ÑƒÑŽÑ‰Ð¸Ð¹)
// ============================================
interface ThemeStore {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set) => ({
      theme: 'sakura',
      setTheme: (theme) => set({ theme }),
    }),
    { name: 'theme-storage' }
  )
);

// ============================================
// USER STORE (Ð½Ð¾Ð²Ñ‹Ð¹)
// ============================================
interface UserStore {
  user: User | null;
  setUser: (user: User) => void;
  updateUser: (updates: Partial<User>) => void;
  completeOnboarding: () => void;
}

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      user: null,
      
      setUser: (user) => set({ user }),
      
      updateUser: (updates) => set((state) => ({
        user: state.user ? { ...state.user, ...updates } : null
      })),
      
      completeOnboarding: () => set((state) => ({
        user: state.user 
          ? { ...state.user, hasCompletedOnboarding: true }
          : null
      })),
    }),
    { name: 'user-storage' }
  )
);

// ============================================
// GOALS STORE (Ð½Ð¾Ð²Ñ‹Ð¹)
// ============================================
interface GoalsStore {
  goals: Goal[];
  // Actions
  addGoal: (goal: Goal) => void;
  updateGoal: (id: string, updates: Partial<Goal>) => void;
  deleteGoal: (id: string) => void;
  toggleSubtask: (goalId: string, subtaskId: string) => void;
  updateProgress: (goalId: string, value: number) => void;
  // Selectors
  getActiveGoals: () => Goal[];
  getGoalProgress: (id: string) => number;
  getGoalsByCategory: (category: GoalCategory) => Goal[];
}

export const useGoalsStore = create<GoalsStore>()(
  persist(
    (set, get) => ({
      goals: [],
      
      addGoal: (goal) => set((state) => {
        const newGoals = [...state.goals, goal];
        newGoals.sort((a, b) => 
          new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
        );
        return { goals: newGoals };
      }),
      
      updateGoal: (id, updates) => set((state) => ({
        goals: state.goals.map((goal) =>
          goal.id === id ? { ...goal, ...updates } : goal
        )
      })),
      
      deleteGoal: (id) => set((state) => ({
        goals: state.goals.filter((g) => g.id !== id)
      })),
      
      toggleSubtask: (goalId, subtaskId) => set((state) => ({
        goals: state.goals.map((goal) => {
          if (goal.id !== goalId) return goal;
          
          const newSubtasks = goal.subtasks.map((subtask) =>
            subtask.id === subtaskId
              ? { ...subtask, completed: !subtask.completed }
              : subtask
          );
          
          let newCurrent = goal.current;
          if (goal.type === 'qualitative') {
            newCurrent = newSubtasks.filter(s => s.completed).length;
          }
          
          return {
            ...goal,
            subtasks: newSubtasks,
            current: newCurrent
          };
        })
      })),
      
      updateProgress: (goalId, value) => set((state) => ({
        goals: state.goals.map((goal) =>
          goal.id === goalId ? { ...goal, current: value } : goal
        )
      })),
      
      // Selectors
      getActiveGoals: () => {
        return get().goals.filter((g) => g.status === 'active');
      },
      
      getGoalProgress: (id) => {
        const goal = get().goals.find((g) => g.id === id);
        if (!goal) return 0;
        
        if (goal.type === 'quantitative' && goal.target) {
          return Math.min((goal.current / goal.target) * 100, 100);
        } else if (goal.type === 'qualitative') {
          const total = goal.subtasks.length;
          if (total === 0) return 0;
          return (goal.current / total) * 100;
        }
        
        return 0;
      },
      
      getGoalsByCategory: (category) => {
        return get().goals.filter((g) => g.category === category);
      },
    }),
    { name: 'goals-storage' }
  )
);

// ============================================
// TIMELINE STORE (Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð½Ñ‹Ð¹ ÑÑƒÑ‰ÐµÑÑ‚Ð²ÑƒÑŽÑ‰Ð¸Ð¹)
// ============================================
interface TimelineStore {
  zones: TimeZone[];
  selectedDate: string | null;
  // Actions
  addZone: (zone: TimeZone) => void;
  updateZone: (id: string, updates: Partial<TimeZone>) => void;
  deleteZone: (id: string) => void;
  setSelectedDate: (date: string | null) => void;
  // Selectors
  getZonesByDate: (date: string) => TimeZone[];
}

export const useTimelineStore = create<TimelineStore>()(
  persist(
    (set, get) => ({
      zones: [],
      selectedDate: null,
      
      addZone: (zone) => set((state) => {
        const newZones = [...state.zones, zone];
        newZones.sort((a, b) => {
          const dateCompare = a.date.localeCompare(b.date);
          if (dateCompare !== 0) return dateCompare;
          return a.startTime.localeCompare(b.startTime);
        });
        return { zones: newZones };
      }),
      
      updateZone: (id, updates) => set((state) => {
        const newZones = state.zones.map((zone) =>
          zone.id === id ? { ...zone, ...updates } : zone
        );
        newZones.sort((a, b) => {
          const dateCompare = a.date.localeCompare(b.date);
          if (dateCompare !== 0) return dateCompare;
          return a.startTime.localeCompare(b.startTime);
        });
        return { zones: newZones };
      }),
      
      deleteZone: (id) => set((state) => ({
        zones: state.zones.filter((z) => z.id !== id)
      })),
      
      setSelectedDate: (date) => set({ selectedDate: date }),
      
      // Selectors
      getZonesByDate: (date) => {
        return get().zones.filter((z) => z.date === date);
      },
    }),
    { name: 'timeline-storage' }
  )
);