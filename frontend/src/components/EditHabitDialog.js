import { useState, useEffect } from 'react';
import { useHabits, HABIT_COLORS } from '../contexts/HabitContext';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { toast } from 'sonner';

export const EditHabitDialog = ({ habit, open, onOpenChange }) => {
  const { editHabit } = useHabits();
  const [habitName, setHabitName] = useState('');
  const [selectedColor, setSelectedColor] = useState('blue');

  useEffect(() => {
    if (habit && open) {
      setHabitName(habit.name);
      setSelectedColor(habit.color);
    }
  }, [habit, open]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (habitName.trim()) {
      editHabit(habit.id, habitName.trim(), selectedColor);
      onOpenChange(false);
      toast.success('Habit updated successfully!');
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Edit Habit</DialogTitle>
          <DialogDescription>
            Update your habit name and color.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          <div className="space-y-2">
            <Label htmlFor="edit-habit-name">Habit Name</Label>
            <Input
              id="edit-habit-name"
              placeholder="e.g., Morning meditation"
              value={habitName}
              onChange={(e) => setHabitName(e.target.value)}
              autoFocus
            />
          </div>

          <div className="space-y-2">
            <Label>Color</Label>
            <div className="flex gap-2 flex-wrap">
              {HABIT_COLORS.map((color) => (
                <button
                  key={color.value}
                  type="button"
                  onClick={() => setSelectedColor(color.value)}
                  className={`h-10 w-10 rounded-lg ${color.class} transition-all hover:scale-110 ${
                    selectedColor === color.value
                      ? 'ring-2 ring-ring ring-offset-2 ring-offset-background'
                      : ''
                  }`}
                  title={color.name}
                />
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" disabled={!habitName.trim()} className="flex-1">
              Save Changes
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};