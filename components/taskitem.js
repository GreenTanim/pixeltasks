import React from 'react';
import { Button } from '@/components/ui/button';
import { 
  Gamepad2, 
  Users, 
  MessageCircle, 
  Star, 
  Gift, 
  Trophy, 
  Zap, 
  Heart,
  CheckCircle 
} from 'lucide-react';

const iconMap = {
  gamepad: Gamepad2,
  users: Users,
  message: MessageCircle,
  star: Star,
  gift: Gift,
  trophy: Trophy,
  zap: Zap,
  heart: Heart
};

export default function TaskItem({ task, userTask, onStartTask }) {
  const Icon = iconMap[task.icon] || Gamepad2;
  const isCompleted = userTask?.status === 'completed';
  const isStarted = userTask?.status === 'started';

  return (
    <div className="flex items-center justify-between p-4 bg-gray-800 rounded-xl mb-3">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center">
          {isCompleted ? (
            <CheckCircle className="w-5 h-5 text-green-400" />
          ) : (
            <Icon className="w-5 h-5 text-gray-300" />
          )}
        </div>
        <div>
          <h3 className="text-white font-medium">{task.title}</h3>
          <p className="text-green-400 text-sm">+{task.reward} Energy</p>
        </div>
      </div>
      
      <Button
        onClick={() => onStartTask(task)}
        disabled={isCompleted || isStarted}
        className={`px-6 py-2 rounded-full font-medium ${
          isCompleted 
            ? 'bg-green-600 text-white' 
            : isStarted
            ? 'bg-yellow-600 text-white'
            : 'bg-white text-black hover:bg-gray-100'
        }`}
      >
        {isCompleted ? 'Done' : isStarted ? 'Active' : 'Start'}
      </Button>
    </div>
  );
}