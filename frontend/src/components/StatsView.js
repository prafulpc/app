import { useHabits } from '../contexts/HabitContext';
import { Card } from './ui/card';
import { Progress } from './ui/progress';
import { TrendingUp, Flame, Target, Award } from 'lucide-react';

export const StatsView = () => {
  const { habits, getStreak, getTotalCompletions, getCompletionRate } = useHabits();

  // Calculate overall stats
  const totalStreakDays = habits.reduce((sum, habit) => sum + getStreak(habit.id), 0);
  const totalCompletedDays = habits.reduce((sum, habit) => sum + getTotalCompletions(habit.id), 0);
  const averageCompletionRate = habits.length > 0
    ? Math.round(habits.reduce((sum, habit) => sum + getCompletionRate(habit.id), 0) / habits.length)
    : 0;
  const longestStreak = habits.length > 0
    ? Math.max(...habits.map((habit) => getStreak(habit.id)))
    : 0;

  const statCards = [
    {
      icon: Flame,
      label: 'Current Streaks',
      value: totalStreakDays,
      description: 'Total active streak days',
      color: 'text-habit-orange',
      bgColor: 'bg-habit-orange/10',
    },
    {
      icon: Target,
      label: 'Completion Rate',
      value: `${averageCompletionRate}%`,
      description: 'Average across all habits',
      color: 'text-habit-green',
      bgColor: 'bg-habit-green/10',
    },
    {
      icon: Award,
      label: 'Total Completions',
      value: totalCompletedDays,
      description: 'Days completed overall',
      color: 'text-habit-blue',
      bgColor: 'bg-habit-blue/10',
    },
    {
      icon: TrendingUp,
      label: 'Longest Streak',
      value: longestStreak,
      description: 'Best consecutive days',
      color: 'text-habit-purple',
      bgColor: 'bg-habit-purple/10',
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold text-foreground">Statistics</h2>
        <p className="text-sm text-muted-foreground">Track your progress and achievements</p>
      </div>

      {habits.length === 0 ? (
        <Card className="p-12 text-center">
          <div className="mx-auto max-w-sm space-y-4">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-light">
              <TrendingUp className="h-8 w-8 text-primary" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-medium text-foreground">No statistics yet</h3>
              <p className="text-sm text-muted-foreground">
                Start tracking habits to see your progress and statistics.
              </p>
            </div>
          </div>
        </Card>
      ) : (
        <div className="space-y-6">
          {/* Overview Stats */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {statCards.map((stat) => {
              const Icon = stat.icon;
              return (
                <Card key={stat.label} className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1 flex-1">
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                      <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                      <p className="text-xs text-muted-foreground">{stat.description}</p>
                    </div>
                    <div className={`rounded-lg p-2 ${stat.bgColor}`}>
                      <Icon className={`h-5 w-5 ${stat.color}`} />
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Individual Habit Stats */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-foreground mb-6">Habit Performance</h3>
            <div className="space-y-6">
              {habits.map((habit) => {
                const streak = getStreak(habit.id);
                const total = getTotalCompletions(habit.id);
                const rate = getCompletionRate(habit.id);
                
                const getColorClass = (color) => {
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
                  <div key={habit.id} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className={`h-2.5 w-2.5 rounded-full ${getColorClass(habit.color)}`} />
                        <span className="font-medium text-foreground">{habit.name}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">{rate}%</span>
                    </div>
                    <Progress value={rate} className="h-2" />
                    <div className="flex items-center gap-6 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1.5">
                        <Flame className="h-3.5 w-3.5 text-habit-orange" />
                        <span>{streak} day streak</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Award className="h-3.5 w-3.5 text-habit-blue" />
                        <span>{total} completions</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};