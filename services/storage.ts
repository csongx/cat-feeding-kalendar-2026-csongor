import { Booking } from '../types';

const STORAGE_KEY = 'macskak_bookings_2026';

export const getBookings = (): Booking[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    console.error("Failed to load bookings", e);
    return [];
  }
};

export const saveBookings = (bookings: Booking[]) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
  } catch (e) {
    console.error("Failed to save bookings", e);
  }
};