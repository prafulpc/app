import { useState } from 'react';
import { useHabits } from '../contexts/HabitContext';
import { Card } from './ui/card';
import { Checkbox } from './ui/checkbox';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { MoreVertical, Flame, Calendar, Target, Edit, Trash2 } from 'lucide-react';
import { EditHabitDialog } from './EditHabitDialog';

export const HabitItem = ({ habit }) => {
  const { toggleCompletion, isCompleted, getStreak, getTotalCompletions, getCompletionRate, deleteHabit } = useHabits();
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  
  const today = new Date();
  const completed = isCompleted(habit.id, today);
  const streak = getStreak(habit.id);
  const totalCompletions = getTotalCompletions(habit.id);
  const completionRate = getCompletionRate(habit.id);

  const handleToggle = () => {
    toggleCompletion(habit.id, today);
  };

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete "${habit.name}"?`)) {
      deleteHabit(habit.id);
    }
  };

  const getColorClasses = (color) => {
    const colorMap = {
      blue: 'bg-habit-blue/10 border-habit-blue/20',
      green: 'bg-habit-green/10 border-habit-green/20',
      purple: 'bg-habit-purple/10 border-habit-purple/20',
      pink: 'bg-habit-pink/10 border-habit-pink/20',
      orange: 'bg-habit-orange/10 border-habit-orange/20',
      yellow: 'bg-habit-yellow/10 border-habit-yellow/20',
    };
    return colorMap[color] || colorMap.blue;
  };

  const getColorDot = (color) => {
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
    <>
      <Card className={`p-4 transition-all hover:shadow-card border ${getColorClasses(habit.color)}`}>
        <div className="space-y-4">
          {/* Header Row */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3 flex-1 min-w-0">
              <div className="pt-0.5">
                <Checkbox
                  checked={completed}
                  onCheckedChange={handleToggle}
                  className="h-5 w-5"
                />
              </div>
              <div className="flex-1 min-w-0 space-y-1">
                <div className="flex items-center gap-2">
                  <div className={`h-2 w-2 rounded-full ${getColorDot(habit.color)}`} />
                  <h3 className={`font-medium text-base truncate ${
                    completed ? 'line-through text-muted-foreground' : 'text-foreground'
                  }`}>
                    {habit.name}
                  </h3>
                </div>
              </div>
            </div>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setIsEditDialogOpen(true)}>
                  <Edit className="mr-2 h-4 w-4" />
                  Edit
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleDelete} className="text-destructive">
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-3 gap-3 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Flame className="h-4 w-4 text-habit-orange" />
              <span className="font-medium text-foreground">{streak}</span>
              <span className="text-xs">day{streak !== 1 ? 's' : ''}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Calendar className="h-4 w-4 text-habit-blue" />
              <span className="font-medium text-foreground">{totalCompletions}</span>
              <span className="text-xs">total</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Target className="h-4 w-4 text-habit-green" />
              <span className="font-medium text-foreground">{completionRate}%</span>
            </div>
          </div>

          {/* Progress Bar */}
          <Progress value={completionRate} className="h-1.5" />
        </div>
      </Card>

      <EditHabitDialog
        habit={habit}
        open={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
      />
    </>
  );
};