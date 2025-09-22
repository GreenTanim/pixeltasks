import React from 'react';
import { X, ChevronDown, MoreVertical } from 'lucide-react';

export default function TaskHeader() {
  return (
    <div className="flex items-center justify-between p-4">
      <div className="flex items-center gap-4">
        <X className="w-6 h-6 text-gray-400" />
        <h1 className="text-xl font-semibold text-white">Pixel Tasks</h1>
      </div>
      <div className="flex items-center gap-2">
        <ChevronDown className="w-5 h-5 text-gray-400" />
        <MoreVertical className="w-5 h-5 text-gray-400" />
      </div>
    </div>
  );
}