import { useState } from 'react';
import { useHabits } from '../contexts/HabitContext';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isToday, startOfWeek, endOfWeek, addMonths, subMonths } from 'date-fns';

export const CalendarView = () => {
  const { habits, isCompleted } = useHabits();
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedHabit, setSelectedHabit] = useState(null);

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 0 });
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 0 });
  const calendarDays = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

  const previousMonth = () => setCurrentMonth(subMonths(currentMonth, 1));
  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));

  const getColorForHabit = (color) => {
    const colorMap = {
      blue: 'bg-habit-blue',
      green: 'bg-habit-green',
      purple: 'bg-habit-purple',
      pink: 'bg-habit-pink',
      orange: 'bg-habit-orange',
      yellow: 'bg-habit-yellow',
    };
    return colorMap[color] || colorMap.blue;
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold text-foreground">Calendar</h2>
        <p className="text-sm text-muted-foreground">View your habit completion history</p>
      </div>

      {habits.length === 0 ? (
        <Card className="p-12 text-center">
          <div className="mx-auto max-w-sm space-y-4">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-light">
              <CalendarIcon className="h-8 w-8 text-primary" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-medium text-foreground">No habits to display</h3>
              <p className="text-sm text-muted-foreground">
                Create some habits first to see your completion calendar.
              </p>
            </div>
          </div>
        </Card>
      ) : (
        <div className="space-y-6">
          {/* Habit Selector */}
          <div className="flex gap-2 flex-wrap">
            <Button
              variant={selectedHabit === null ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedHabit(null)}
            >
              All Habits
            </Button>
            {habits.map((habit) => (
              <Button
                key={habit.id}
                variant={selectedHabit === habit.id ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedHabit(habit.id)}
                className="gap-2"
              >
                <div className={`h-2 w-2 rounded-full ${getColorForHabit(habit.color)}`} />
                {habit.name}
              </Button>
            ))}
          </div>

          {/* Calendar */}
          <Card className="p-4 sm:p-6">
            {/* Calendar Header */}
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-foreground">
                {format(currentMonth, 'MMMM yyyy')}
              </h3>
              <div className="flex gap-2">
                <Button variant="outline" size="icon" onClick={previousMonth}>
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" onClick={nextMonth}>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Weekday Headers */}
            <div className="grid grid-cols-7 gap-2 mb-2">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                <div key={day} className="text-center text-xs font-medium text-muted-foreground py-2">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Days */}
            <div className="grid grid-cols-7 gap-2">
              {calendarDays.map((day) => {
                const habitsToCheck = selectedHabit
                  ? habits.filter((h) => h.id === selectedHabit)
                  : habits;
                
                const completedCount = habitsToCheck.filter((habit) =>
                  isCompleted(habit.id, day)
                ).length;
                
                const totalHabits = habitsToCheck.length;
                const completionPercentage = totalHabits > 0 ? (completedCount / totalHabits) * 100 : 0;
                
                const isCurrentMonth = isSameMonth(day, currentMonth);
                const isTodayDate = isToday(day);

                return (
                  <div
                    key={day.toISOString()}
                    className={`aspect-square p-1 sm:p-2 text-center rounded-lg border transition-colors ${
                      !isCurrentMonth
                        ? 'bg-muted/30 text-muted-foreground/50 border-transparent'
                        : isTodayDate
                        ? 'border-primary bg-primary-light'
                        : 'border-border hover:bg-accent'
                    }`}
                  >
                    <div className="text-xs sm:text-sm font-medium mb-1">
                      {format(day, 'd')}
                    </div>
                    {isCurrentMonth && totalHabits > 0 && (
                      <div className="flex justify-center">
                        <div
                          className={`h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full ${
                            completionPercentage === 100
                              ? 'bg-success'
                              : completionPercentage > 0
                              ? 'bg-primary'
                              : 'bg-muted'
                          }`}
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Legend */}
            <div className="flex items-center justify-center gap-6 mt-6 text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-success" />
                <span>All completed</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-primary" />
                <span>Partial</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-muted" />
                <span>None</span>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};