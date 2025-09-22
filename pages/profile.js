import React, { useState, useEffect } from 'react';
import { User } from '@/entities/User';
import { MiningSession } from '@/entities/MiningSession';
import BottomNavigation from '../components/BottomNavigation';

export default function Profile() {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    totalSessions: 0,
    activeSessions: 0,
    completedSessions: 0
  });

  useEffect(() => {
    loadProfileData();
  }, []);

  const loadProfileData = async () => {
    try {
      const currentUser = await User.me();
      setUser(currentUser);

      const allSessions = await MiningSession.filter({ user_id: currentUser.id });
      const activeSessions = allSessions.filter(s => s.status === 'active');
      const completedSessions = allSessions.filter(s => s.status === 'completed');

      setStats({
        totalSessions: allSessions.length,
        activeSessions: activeSessions.length,
        completedSessions: completedSessions.length
      });
    } catch (error) {
      console.error('Failed to load profile:', error);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white pb-20">
      <div className="max-w-md mx-auto p-4">
        <h1 className="text-2xl font-bold mb-6">Profile</h1>
        
        <div className="bg-gray-800 rounded-2xl p-6 mb-6">
          <div className="text-center">
            <div className="w-20 h-20 bg-gray-700 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-2xl font-bold">{user?.full_name?.[0] || 'U'}</span>
            </div>
            <h2 className="text-xl font-semibold mb-2">{user?.full_name || 'User'}</h2>
            <p className="text-gray-400">{user?.email}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-gray-800 rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-green-400">{user?.balance?.toFixed(2) || '0.00'}</div>
            <div className="text-gray-400 text-sm">Current Balance</div>
          </div>
          <div className="bg-gray-800 rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-blue-400">{user?.total_mined?.toFixed(2) || '0.00'}</div>
            <div className="text-gray-400 text-sm">Total Mined</div>
          </div>
        </div>

        <div className="bg-gray-800 rounded-2xl p-6">
          <h3 className="text-lg font-semibold mb-4">Mining Statistics</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-400">Total Sessions</span>
              <span className="font-semibold">{stats.totalSessions}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Active Sessions</span>
              <span className="font-semibold text-green-400">{stats.activeSessions}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Completed Sessions</span>
              <span className="font-semibold text-blue-400">{stats.completedSessions}</span>
            </div>
          </div>
        </div>
      </div>
      <BottomNavigation currentPage="Profile" />
    </div>
  );
}