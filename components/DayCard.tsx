import React from 'react';
import { DayConfig, User } from '../types';
import { USERS } from '../constants';

interface DayCardProps {
  day: DayConfig;
  bookedUserId?: string;
  currentUser: User | null;
  onToggle: (date: string) => void;
}

export const DayCard: React.FC<DayCardProps> = ({ day, bookedUserId, currentUser, onToggle }) => {
  const bookedUser = USERS.find(u => u.id === bookedUserId);
  const isBooked = !!bookedUser;
  const isMyBooking = currentUser && bookedUser?.id === currentUser.id;
  const isWeekend = day.dayName === 'Saturday' || day.dayName === 'Sunday';

  // Card styles based on state
  let cardClasses = "relative w-full p-4 rounded-xl border-2 transition-all duration-300 flex items-center justify-between shadow-sm ";
  
  if (isMyBooking) {
    // Current user owns this
    cardClasses += `${bookedUser?.color} ${bookedUser?.borderColor}`;
  } else if (isBooked) {
    // Someone else owns this
    cardClasses += "bg-gray-100 border-gray-200 opacity-90";
  } else {
    // Available
    cardClasses += "bg-white border-white hover:border-cat-200";
  }

  // Handle interaction logic visually
  const canInteract = currentUser !== null;
  const isDisabled = isBooked && !isMyBooking;

  const handleClick = () => {
    if (!canInteract) return; // User must select identity first
    if (isDisabled) return; // Cannot steal others' dates
    onToggle(day.dateString);
  };

  return (
    <div 
      onClick={handleClick}
      className={`${cardClasses} ${canInteract && !isDisabled ? 'cursor-pointer active:scale-[0.98]' : 'cursor-default'}`}
    >
      {/* Date Info */}
      <div className="flex flex-col">
        <span className={`text-xs font-bold uppercase tracking-wider ${isWeekend ? 'text-cat-600' : 'text-gray-400'}`}>
          {day.dayName}
        </span>
        <span className="text-xl font-bold text-gray-800">
          {day.label}
        </span>
      </div>

      {/* Status / User Info */}
      <div className="flex items-center">
        {isBooked ? (
          <div className="flex items-center gap-3">
             <div className="text-right">
                <p className="text-xs font-semibold text-gray-500 uppercase">Feeder</p>
                <p className="text-sm font-bold text-gray-900">{bookedUser?.name}</p>
             </div>
             <div className="text-3xl bg-white/50 rounded-full w-10 h-10 flex items-center justify-center">
               {bookedUser?.avatarEmoji}
             </div>
          </div>
        ) : (
          <div className="flex items-center gap-2 opacity-30">
             <span className="text-sm font-medium text-gray-400">Available</span>
             <div className="w-8 h-8 rounded-full border-2 border-dashed border-gray-400 flex items-center justify-center">
                <span className="text-gray-400 text-lg">+</span>
             </div>
          </div>
        )}
      </div>

      {/* Locked Indicator for others' bookings */}
      {isDisabled && (
        <div className="absolute top-2 right-2 opacity-20">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
        </div>
      )}
    </div>
  );
};