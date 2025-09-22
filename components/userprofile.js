import React from 'react';
import { User } from 'lucide-react';

export default function UserProfile({ user }) {
  return (
    <div className="bg-gray-800 rounded-2xl p-4 mb-6">
      <div className="flex items-center gap-3">
        <div className="relative">
          <div className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center border-2 border-green-500">
            <User className="w-6 h-6 text-white" />
          </div>
          {user?.is_online && (
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-gray-800"></div>
          )}
        </div>
        <div>
          <h2 className="text-white font-semibold text-lg">{user?.full_name || 'User'}</h2>
          <p className="text-gray-400">
            Balance: <span className="text-white font-medium">{user?.balance?.toFixed(2) || '0.00'}</span> Pixel
          </p>
        </div>
      </div>
    </div>
  );
}