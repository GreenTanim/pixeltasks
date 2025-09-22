import React from 'react';
import { Button } from '@/components/ui/button';
import { Plane, Pickaxe, Diamond } from 'lucide-react';

const miningConfigs = {
  airdrop: {
    title: 'Airdrop',
    subtitle: '1 PX/hr for 5 hours',
    icon: Plane,
    rate: 1,
    duration: 5,
    total: 5.0,
    bgColor: 'bg-slate-700',
    iconBg: 'bg-slate-600'
  },
  mine_px: {
    title: 'Mine PX Tokens',
    subtitle: '1 PX per hour',
    icon: Pickaxe,
    rate: 1,
    duration: 5,
    total: 5.0,
    bgColor: 'bg-orange-600',
    iconBg: 'bg-orange-700'
  },
  advanced: {
    title: 'Advanced Mining',
    subtitle: '2.5 PX per hour',
    icon: Diamond,
    rate: 2.5,
    duration: 5,
    total: 12.5,
    bgColor: 'bg-blue-600',
    iconBg: 'bg-blue-700'
  }
};

export default function MiningCard({ type, activeSessions, onStartMining }) {
  const config = miningConfigs[type];
  const Icon = config.icon;
  
  const activeSession = activeSessions?.find(session => 
    session.mining_type === type && session.status === 'active'
  );

  const isActive = !!activeSession;
  const timeLeft = activeSession ? calculateTimeLeft(activeSession.end_time) : null;

  return (
    <div className={`${config.bgColor} rounded-2xl p-4 mb-4`}>
      <div className="flex items-center gap-3 mb-4">
        <div className={`w-10 h-10 ${config.iconBg} rounded-lg flex items-center justify-center`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="text-white font-semibold">{config.title}</h3>
          <p className="text-gray-300 text-sm">{config.subtitle}</p>
        </div>
      </div>
      
      <div className="grid grid-cols-3 gap-4 mb-4">
        <div>
          <div className="text-yellow-400 font-semibold">{config.rate} PX/hr</div>
          <div className="text-gray-300 text-sm">Rate</div>
        </div>
        <div>
          <div className="text-white font-semibold">{config.duration} hours</div>
          <div className="text-gray-300 text-sm">Duration</div>
        </div>
        <div>
          <div className="text-green-400 font-semibold">{config.total} PX</div>
          <div className="text-gray-300 text-sm">Total</div>
        </div>
      </div>

      <Button
        onClick={() => onStartMining(type)}
        disabled={isActive}
        className="w-full bg-white hover:bg-gray-100 text-black font-semibold py-3 rounded-xl"
      >
        {isActive ? `Mining... ${timeLeft}` : 'Start Mining'}
      </Button>
    </div>
  );
}

function calculateTimeLeft(endTime) {
  const now = new Date();
  const end = new Date(endTime);
  const diff = end - now;
  
  if (diff <= 0) return 'Completed';
  
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  
  return `${hours}h ${minutes}m left`;
}