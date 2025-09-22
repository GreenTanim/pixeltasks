import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Home, List, Plus, Send, User } from 'lucide-react';

export default function BottomNavigation({ currentPage }) {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home, page: 'Home' },
    { id: 'tasks', label: 'Tasks', icon: List, page: 'Tasks' },
    { id: 'create', label: 'Create', icon: Plus, page: 'Create' },
    { id: 'transfer', label: 'Transfer', icon: Send, page: 'Transfer' },
    { id: 'profile', label: 'Profile', icon: User, page: 'Profile' }
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-700">
      <div className="max-w-md mx-auto px-4 py-2">
        <div className="flex justify-around items-center">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.page;
            
            return (
              <Link
                key={item.id}
                to={createPageUrl(item.page)}
                className={`flex flex-col items-center py-2 px-3 rounded-lg transition-colors ${
                  isActive ? 'text-blue-400' : 'text-gray-400 hover:text-gray-300'
                }`}
              >
                <Icon className="w-5 h-5 mb-1" />
                <span className="text-xs">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}