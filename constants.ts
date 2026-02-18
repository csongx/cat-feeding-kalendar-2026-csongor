import { User, DayConfig } from './types';

export const USERS: User[] = [
  { 
    id: 'u1', 
    name: 'Laura & Igor', 
    color: 'bg-orange-100', 
    borderColor: 'border-orange-500', 
    avatarEmoji: '👫' 
  },
  { 
    id: 'u2', 
    name: 'Oliver', 
    color: 'bg-blue-100', 
    borderColor: 'border-blue-500', 
    avatarEmoji: '🧔' 
  },
  { 
    id: 'u3', 
    name: 'Lidi', 
    color: 'bg-pink-100', 
    borderColor: 'border-pink-500', 
    avatarEmoji: '👩' 
  },
];

// Generate dates from July 25, 2026 to August 5, 2026
export const generateDates = (): DayConfig[] => {
  const dates: DayConfig[] = [];
  const start = new Date('2026-07-25T12:00:00'); // Noon to avoid timezone edge cases
  const end = new Date('2026-08-05T12:00:00');

  let current = new Date(start);
  while (current <= end) {
    dates.push({
      dateObj: new Date(current),
      dateString: current.toISOString().split('T')[0],
      label: current.toLocaleDateString('en-US', { month: 'long', day: 'numeric' }),
      dayName: current.toLocaleDateString('en-US', { weekday: 'long' })
    });
    current.setDate(current.getDate() + 1);
  }
  return dates;
};

export const VACATION_DATES = generateDates();