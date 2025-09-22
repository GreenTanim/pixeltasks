import React, { useState, useEffect } from 'react';
import { User } from '@/entities/User';
import { Task } from '@/entities/Task';
import { UserTask } from '@/entities/UserTask';
import TaskItem from '../components/TaskItem';
import BottomNavigation from '../components/BottomNavigation';

export default function Tasks() {
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [userTasks, setUserTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const currentUser = await User.me();
      setUser(currentUser);
      
      const allTasks = await Task.list();
      setTasks(allTasks);
      
      const userTaskList = await UserTask.filter({ user_id: currentUser.id });
      setUserTasks(userTaskList);
    } catch (error) {
      console.error('Failed to load tasks:', error);
    }
    setLoading(false);
  };

  const startTask = async (task) => {
    try {
      // Create user task record
      await UserTask.create({
        task_id: task.id,
        user_id: user.id,
        started_at: new Date().toISOString()
      });

      // Simulate task completion after 3 seconds
      setTimeout(async () => {
        await completeTask(task);
      }, 3000);

      loadData(); // Refresh data
    } catch (error) {
      console.error('Failed to start task:', error);
    }
  };

  const completeTask = async (task) => {
    try {
      const userTask = userTasks.find(ut => ut.task_id === task.id && ut.user_id === user.id);
      if (userTask) {
        await UserTask.update(userTask.id, {
          status: 'completed',
          completed_at: new Date().toISOString()
        });

        // Add energy to user balance (treating energy as balance for now)
        const newBalance = (user.balance || 0) + task.reward;
        await User.updateMyUserData({ balance: newBalance });
        
        setUser(prev => ({ ...prev, balance: newBalance }));
        loadData(); // Refresh data
      }
    } catch (error) {
      console.error('Failed to complete task:', error);
    }
  };

  const getUserTaskForTask = (taskId) => {
    return userTasks.find(ut => ut.task_id === taskId);
  };

  const availableTasksCount = tasks.length;

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white pb-20">
      <div className="p-4">
        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-1">Tasks</h2>
          <p className="text-gray-400">Complete tasks to earn Pixels</p>
        </div>

        <div className="mb-4">
          <h3 className="text-lg font-semibold">Available Tasks ({availableTasksCount})</h3>
        </div>

        <div className="space-y-3">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              userTask={getUserTaskForTask(task.id)}
              onStartTask={startTask}
            />
          ))}
        </div>

        {tasks.length === 0 && (
          <div className="text-center text-gray-400 py-8">
            No tasks available at the moment
          </div>
        )}
      </div>
      
      <BottomNavigation currentPage="Tasks" />
    </div>
  );
}