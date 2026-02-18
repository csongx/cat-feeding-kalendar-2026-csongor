export interface User {
  id: string;
  name: string;
  color: string; // Tailwind class equivalent for background
  borderColor: string;
  avatarEmoji: string;
}

export interface Booking {
  date: string; // ISO Date string YYYY-MM-DD
  userId: string;
}

export interface DayConfig {
  dateObj: Date;
  dateString: string; // YYYY-MM-DD
  label: string; // e.g. "July 25"
  dayName: string; // e.g. "Saturday"
}