import React from 'react';
import { Timer, Zap, Target, AlertCircle } from 'lucide-react';

interface StatsDisplayProps {
  wpm: number;
  accuracy: number;
  timeLeft: number;
  errors: number;
  mode: 'time' | 'words';
  progress: number;
}

export const StatsDisplay: React.FC<StatsDisplayProps> = ({ 
  wpm, 
  accuracy, 
  timeLeft, 
  errors,
  mode,
  progress
}) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl mx-auto mb-8">
      <StatCard 
        icon={<Zap className="w-4 h-4 text-emerald-400" />} 
        label="WPM" 
        value={Math.round(wpm)} 
      />
      <StatCard 
        icon={<Target className="w-4 h-4 text-blue-400" />} 
        label="Accuracy" 
        value={`${Math.round(accuracy)}%`} 
      />
      <StatCard 
        icon={<Timer className="w-4 h-4 text-amber-400" />} 
        label={mode === 'time' ? 'Time' : 'Progress'} 
        value={mode === 'time' ? `${timeLeft}s` : `${Math.round(progress)}%`} 
      />
      <StatCard 
        icon={<AlertCircle className="w-4 h-4 text-red-400" />} 
        label="Errors" 
        value={errors} 
      />
    </div>
  );
};

const StatCard: React.FC<{ icon: React.ReactNode; label: string; value: string | number }> = ({ 
  icon, 
  label, 
  value 
}) => (
  <div className="bg-zinc-900/50 border border-white/5 p-4 rounded-xl backdrop-blur-sm flex flex-col gap-1">
    <div className="flex items-center gap-2 text-zinc-500 text-xs font-medium uppercase tracking-wider">
      {icon}
      {label}
    </div>
    <div className="text-2xl font-mono font-bold text-white">
      {value}
    </div>
  </div>
);
