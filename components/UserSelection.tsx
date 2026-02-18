import React from 'react';
import { User } from '../types';
import { USERS } from '../constants';

interface UserSelectionProps {
  currentUser: User | null;
  onSelectUser: (user: User) => void;
}

export const UserSelection: React.FC<UserSelectionProps> = ({ currentUser, onSelectUser }) => {
  return (
    <div className="px-4 mb-6">
      <h2 className="text-cat-900 font-semibold mb-3 text-center text-sm uppercase tracking-wider">
        Who are you?
      </h2>
      <div className="grid grid-cols-3 gap-3">
        {USERS.map((user) => {
          const isSelected = currentUser?.id === user.id;
          return (
            <div
              key={user.id}
              onClick={() => onSelectUser(user)}
              className={`
                cursor-pointer rounded-2xl p-3 flex flex-col items-center justify-center text-center transition-all duration-300
                ${isSelected 
                  ? `${user.color} ${user.borderColor} border-2 shadow-md transform scale-105` 
                  : 'bg-white border-2 border-transparent opacity-70 hover:opacity-100 hover:bg-gray-50'
                }
              `}
            >
              <span className="text-3xl mb-1 filter drop-shadow-sm">{user.avatarEmoji}</span>
              <span className={`text-xs font-bold leading-tight ${isSelected ? 'text-gray-900' : 'text-gray-500'}`}>
                {user.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};