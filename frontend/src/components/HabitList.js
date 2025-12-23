import { useState } from 'react';
import { useHabits } from '../contexts/HabitContext';
import { HabitItem } from './HabitItem';
import { AddHabitDialog } from './AddHabitDialog';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Plus, CheckCircle2 } from 'lucide-react';
import { format } from 'date-fns';

export const HabitList = () => {
  const { habits, getTodayCompletionStats } = useHabits();
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const todayDate = format(new Date(), 'EEEE, MMMM d');
  const stats = getTodayCompletionStats();

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Today's Header */}
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold text-foreground">Today</h2>
        <p className="text-sm text-muted-foreground">{todayDate}</p>
        
        {habits.length > 0 && (
          <div className="flex items-center gap-2 text-sm">
            <CheckCircle2 className="h-4 w-4 text-success" />
            <span className="text-muted-foreground">
              {stats.completed} of {stats.total} completed
            </span>
          </div>
        )}
      </div>

      {/* Habits List */}
      {habits.length === 0 ? (
        <Card className="p-12 text-center">
          <div className="mx-auto max-w-sm space-y-4">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-light">
              <CheckCircle2 className="h-8 w-8 text-primary" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-medium text-foreground">No habits yet</h3>
              <p className="text-sm text-muted-foreground">
                Start building better habits by creating your first habit tracker.
              </p>
            </div>
            <Button
              onClick={() => setIsAddDialogOpen(true)}
              className="mt-4"
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Your First Habit
            </Button>
          </div>
        </Card>
      ) : (
        <div className="space-y-3">
          {habits.map((habit) => (
            <HabitItem key={habit.id} habit={habit} />
          ))}
          
          <Button
            variant="outline"
            className="w-full justify-start h-14 border-dashed hover:bg-accent"
            onClick={() => setIsAddDialogOpen(true)}
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Habit
          </Button>
        </div>
      )}

      <AddHabitDialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen} />
    </div>
  );
};