import { createContext, useContext, useState, useEffect } from 'react';
import { format, startOfDay, differenceInDays } from 'date-fns';

const HabitContext = createContext();

export const useHabits = () => {
  const context = useContext(HabitContext);
  if (!context) {
    throw new Error('useHabits must be used within a HabitProvider');
  }
  return context;
};

const STORAGE_KEY = 'habit-tracker-data';

// Habit colors
export const HABIT_COLORS = [
  { name: 'Blue', value: 'blue', class: 'bg-habit-blue' },
  { name: 'Green', value: 'green', class: 'bg-habit-green' },
  { name: 'Purple', value: 'purple', class: 'bg-habit-purple' },
  { name: 'Pink', value: 'pink', class: 'bg-habit-pink' },
  { name: 'Orange', value: 'orange', class: 'bg-habit-orange' },
  { name: 'Yellow', value: 'yellow', class: 'bg-habit-yellow' },
];

export const HabitProvider = ({ children }) => {
  const [habits, setHabits] = useState([]);
  const [completions, setCompletions] = useState({});

  // Load data from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      try {
        const { habits: savedHabits, completions: savedCompletions } = JSON.parse(savedData);
        setHabits(savedHabits || []);
        setCompletions(savedCompletions || {});
      } catch (error) {
        console.error('Error loading saved data:', error);
      }
    }
  }, []);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ habits, completions }));
  }, [habits, completions]);

  const addHabit = (habitName, color = 'blue') => {
    const newHabit = {
      id: Date.now().toString(),
      name: habitName,
      color: color,
      createdAt: new Date().toISOString(),
    };
    setHabits((prev) => [...prev, newHabit]);
  };

  const deleteHabit = (habitId) => {
    setHabits((prev) => prev.filter((h) => h.id !== habitId));
    // Also remove completions for this habit
    setCompletions((prev) => {
      const newCompletions = { ...prev };
      Object.keys(newCompletions).forEach((key) => {
        if (key.startsWith(habitId)) {
          delete newCompletions[key];
        }
      });
      return newCompletions;
    });
  };

  const editHabit = (habitId, newName, newColor) => {
    setHabits((prev) =>
      prev.map((h) => (h.id === habitId ? { ...h, name: newName, color: newColor } : h))
    );
  };

  const toggleCompletion = (habitId, date) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    const key = `${habitId}-${dateStr}`;
    setCompletions((prev) => {
      const newCompletions = { ...prev };
      if (newCompletions[key]) {
        delete newCompletions[key];
      } else {
        newCompletions[key] = true;
      }
      return newCompletions;
    });
  };

  const isCompleted = (habitId, date) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    const key = `${habitId}-${dateStr}`;
    return !!completions[key];
  };

  const getStreak = (habitId) => {
    const today = startOfDay(new Date());
    let streak = 0;
    let checkDate = today;

    // Count backwards from today
    while (isCompleted(habitId, checkDate)) {
      streak++;
      checkDate = new Date(checkDate);
      checkDate.setDate(checkDate.getDate() - 1);
    }

    return streak;
  };

  const getTotalCompletions = (habitId) => {
    return Object.keys(completions).filter((key) => key.startsWith(`${habitId}-`)).length;
  };

  const getCompletionRate = (habitId) => {
    const habit = habits.find((h) => h.id === habitId);
    if (!habit) return 0;

    const createdDate = startOfDay(new Date(habit.createdAt));
    const today = startOfDay(new Date());
    const daysSinceCreation = differenceInDays(today, createdDate) + 1;

    const completedDays = getTotalCompletions(habitId);
    return daysSinceCreation > 0 ? Math.round((completedDays / daysSinceCreation) * 100) : 0;
  };

  const getTodayCompletionStats = () => {
    const today = format(new Date(), 'yyyy-MM-dd');
    const completedToday = habits.filter((habit) =>
      completions[`${habit.id}-${today}`]
    ).length;
    const total = habits.length;
    return { completed: completedToday, total };
  };

  return (
    <HabitContext.Provider
      value={{
        habits,
        addHabit,
        deleteHabit,
        editHabit,
        toggleCompletion,
        isCompleted,
        getStreak,
        getTotalCompletions,
        getCompletionRate,
        getTodayCompletionStats,
      }}
    >
      {children}
    </HabitContext.Provider>
  );
};