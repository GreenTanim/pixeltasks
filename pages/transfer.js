import React from 'react';
import BottomNavigation from '../components/BottomNavigation';

export default function Transfer() {
  return (
    <div className="min-h-screen bg-black text-white pb-20">
      <div className="max-w-md mx-auto p-4">
        <h1 className="text-2xl font-bold mb-6">Transfer</h1>
        <p className="text-gray-400">Transfer features coming soon...</p>
      </div>
      <BottomNavigation currentPage="Transfer" />
    </div>
  );
}