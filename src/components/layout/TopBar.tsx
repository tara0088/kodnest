'use client';

import { useState } from 'react';

interface TopBarProps {
  projectName: string;
  currentStep: number;
  totalSteps: number;
  status: 'not-started' | 'in-progress' | 'completed';
}

export default function TopBar({ projectName, currentStep, totalSteps, status }: TopBarProps) {
  const getStatusColor = () => {
    switch (status) {
      case 'completed': return 'bg-green-500';
      case 'in-progress': return 'bg-yellow-500';
      case 'not-started': return 'bg-gray-400';
      default: return 'bg-gray-400';
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'completed': return 'Completed';
      case 'in-progress': return 'In Progress';
      case 'not-started': return 'Not Started';
      default: return 'Not Started';
    }
  };

  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
      <div className="text-xl font-semibold text-gray-900">
        {projectName}
      </div>
      
      <div className="text-lg font-medium text-gray-700">
        Project 3 — Step {currentStep} of {totalSteps}
      </div>
      
      <div className="flex items-center">
        <span className={`px-3 py-1 rounded-full text-white text-sm font-medium ${getStatusColor()}`}>
          {getStatusText()}
        </span>
      </div>
    </div>
  );
}