import React, { useState, useEffect, useCallback } from 'react';
import { User } from '@/entities/User';
import { MiningSession } from '@/entities/MiningSession';
import UserProfile from '../components/UserProfile';
import MiningCard from '../components/MiningCard';
import BottomNavigation from '../components/BottomNavigation';

export default function Home() {
  const [user, setUser] = useState(null);
  const [activeSessions, setActiveSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      const currentUser = await User.me();
      setUser(currentUser);
      
      const sessions = await MiningSession.filter(
        { user_id: currentUser.id, status: 'active' }
      );
      setActiveSessions(sessions);
    } catch (error) {
      console.error('Failed to load user data:', error);
    }
    setLoading(false);
  };

  const checkCompletedSessions = useCallback(async () => {
    if (!user || activeSessions.length === 0) return;
    
    const now = new Date();
    const completedSessions = activeSessions.filter(session => 
      new Date(session.end_time) <= now
    );

    for (const session of completedSessions) {
      await MiningSession.update(session.id, { status: 'completed' });
      
      // Add rewards to user balance
      const currentBalance = user.balance || 0;
      const newBalance = currentBalance + session.total_reward;
      const newTotalMined = (user.total_mined || 0) + session.total_reward;
      
      await User.updateMyUserData({ 
        balance: newBalance,
        total_mined: newTotalMined
      });
      
      setUser(prev => ({ 
        ...prev, 
        balance: newBalance,
        total_mined: newTotalMined
      }));
    }

    if (completedSessions.length > 0) {
      loadData(); // Refresh active sessions
    }
  }, [user, activeSessions]);

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    // Check for completed sessions every minute
    const interval = setInterval(checkCompletedSessions, 60000);
    return () => clearInterval(interval);
  }, [checkCompletedSessions]);

  const startMining = async (miningType) => {
    try {
      const configs = {
        airdrop: { rate: 1, total: 5.0 },
        mine_px: { rate: 1, total: 5.0 },
        advanced: { rate: 2.5, total: 12.5 }
      };

      const config = configs[miningType];
      const startTime = new Date();
      const endTime = new Date(startTime.getTime() + (5 * 60 * 60 * 1000)); // 5 hours

      await MiningSession.create({
        mining_type: miningType,
        rate_per_hour: config.rate,
        duration_hours: 5,
        total_reward: config.total,
        start_time: startTime.toISOString(),
        end_time: endTime.toISOString(),
        user_id: user.id
      });

      loadData(); // Refresh data
    } catch (error) {
      console.error('Failed to start mining:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white pb-20">
      <div className="max-w-md mx-auto p-4">
        <UserProfile user={user} />
        
        <h2 className="text-xl font-semibold mb-4">Available Mining Cards</h2>
        
        <div className="space-y-4">
          <MiningCard
            type="airdrop"
            activeSessions={activeSessions}
            onStartMining={startMining}
          />
          <MiningCard
            type="mine_px"
            activeSessions={activeSessions}
            onStartMining={startMining}
          />
          <MiningCard
            type="advanced"
            activeSessions={activeSessions}
            onStartMining={startMining}
          />
        </div>
      </div>
      
      <BottomNavigation currentPage="Home" />
    </div>
  );
}