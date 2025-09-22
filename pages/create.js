import React from 'react';
import BottomNavigation from '../components/BottomNavigation';

export default function Create() {
  return (
    <div className="min-h-screen bg-black text-white pb-20">
      <div className="max-w-md mx-auto p-4">
        <h1 className="text-2xl font-bold mb-6">Create</h1>
        <p className="text-gray-400">Create features coming soon...</p>
      </div>
      <BottomNavigation currentPage="Create" />
    </div>
  );
}