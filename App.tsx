import React, { useState, useEffect } from 'react';
import { User, Booking } from './types';
import { VACATION_DATES } from './constants';
import { getBookings, saveBookings } from './services/storage';
import { Header } from './components/Header';
import { UserSelection } from './components/UserSelection';
import { DayCard } from './components/DayCard';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [showHint, setShowHint] = useState<boolean>(false);

  // Load bookings on mount
  useEffect(() => {
    const loaded = getBookings();
    setBookings(loaded);
  }, []);

  // Save bookings whenever they change
  useEffect(() => {
    saveBookings(bookings);
  }, [bookings]);

  const handleToggleDate = (dateString: string) => {
    if (!currentUser) {
      // Trigger a visual hint to select user first
      setShowHint(true);
      setTimeout(() => setShowHint(false), 2000);
      // Smooth scroll to top
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setBookings(prev => {
      const existing = prev.find(b => b.date === dateString);
      
      if (existing) {
        // If it's mine, remove it. If someone else's, do nothing (handled by UI state, but safe guard here)
        if (existing.userId === currentUser.id) {
          return prev.filter(b => b.date !== dateString);
        }
        return prev;
      } else {
        // Add new booking
        return [...prev, { date: dateString, userId: currentUser.id }];
      }
    });
  };

  return (
    <div className="min-h-screen pb-12 max-w-md mx-auto bg-cat-50 shadow-2xl overflow-hidden">
      <Header />

      <div className={`transition-transform duration-500 ${showHint ? 'scale-105' : 'scale-100'}`}>
        <UserSelection 
          currentUser={currentUser} 
          onSelectUser={setCurrentUser} 
        />
      </div>

      {showHint && (
         <div className="mx-4 mb-4 p-2 bg-red-100 text-red-600 text-center text-sm rounded-lg animate-pulse">
           Please select who you are first! 👆
         </div>
      )}

      <main className="px-4 space-y-3">
        <div className="flex items-center justify-between px-2 pb-2">
          <span className="text-cat-800 font-bold text-lg">Schedule</span>
          <span className="text-cat-600 text-xs font-medium bg-cat-100 px-2 py-1 rounded-full">
            {bookings.length} / {VACATION_DATES.length} Days Covered
          </span>
        </div>

        {VACATION_DATES.map((day) => {
          const booking = bookings.find(b => b.date === day.dateString);
          return (
            <DayCard
              key={day.dateString}
              day={day}
              bookedUserId={booking?.userId}
              currentUser={currentUser}
              onToggle={handleToggleDate}
            />
          );
        })}
      </main>

      <footer className="mt-12 text-center p-6 text-cat-900/40 text-xs">
        <p>Macskak App • Summer 2026</p>
        <p className="mt-1">Designed for Laura, Igor, Oliver & Lidi</p>
      </footer>
    </div>
  );
};

export default App;