import React from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { HistoryPoint, TypingStats } from '../types';
import { RotateCcw, Trophy, Target, Zap, AlertCircle } from 'lucide-react';

interface ResultsProps {
  stats: TypingStats;
  history: HistoryPoint[];
  onRestart: () => void;
}

export const Results: React.FC<ResultsProps> = ({ stats, history, onRestart }) => {
  return (
    <div className="w-full max-w-5xl mx-auto p-4 md:p-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-12">
        <div className="lg:col-span-1 flex flex-col gap-8">
          <div>
            <div className="text-zinc-500 text-xl font-mono uppercase tracking-widest mb-1">wpm</div>
            <div className="text-7xl font-mono font-bold text-emerald-500 leading-none">{stats.wpm}</div>
          </div>
          <div>
            <div className="text-zinc-500 text-xl font-mono uppercase tracking-widest mb-1">acc</div>
            <div className="text-7xl font-mono font-bold text-emerald-500 leading-none">{stats.accuracy}%</div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-zinc-600 text-xs uppercase font-bold tracking-widest mb-1">raw</div>
              <div className="text-2xl font-mono font-bold text-zinc-400">{stats.rawWpm}</div>
            </div>
            <div>
              <div className="text-zinc-600 text-xs uppercase font-bold tracking-widest mb-1">errors</div>
              <div className="text-2xl font-mono font-bold text-red-500">{stats.errors}</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-3 h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={history}>
              <CartesianGrid strokeDasharray="3 3" stroke="#18181b" vertical={false} />
              <XAxis 
                dataKey="time" 
                stroke="#3f3f46" 
                fontSize={12} 
                tickLine={false} 
                axisLine={false}
                tick={{ fill: '#3f3f46' }}
              />
              <YAxis 
                stroke="#3f3f46" 
                fontSize={12} 
                tickLine={false} 
                axisLine={false}
                tick={{ fill: '#3f3f46' }}
                domain={[0, 'auto']}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: '#09090b', border: '1px solid #18181b', borderRadius: '4px' }}
                itemStyle={{ color: '#10b981', fontSize: '12px' }}
                labelStyle={{ color: '#71717a', fontSize: '10px', marginBottom: '4px' }}
                cursor={{ stroke: '#10b981', strokeWidth: 1, strokeDasharray: '4 4' }}
              />
              <Line 
                type="monotone" 
                dataKey="wpm" 
                stroke="#10b981" 
                strokeWidth={2} 
                dot={{ fill: '#10b981', r: 2 }}
                activeDot={{ r: 4, strokeWidth: 0 }}
                animationDuration={1500}
              />
              <Line 
                type="monotone" 
                dataKey="rawWpm" 
                stroke="#3f3f46" 
                strokeWidth={2} 
                dot={{ fill: '#3f3f46', r: 2 }}
                activeDot={{ r: 4, strokeWidth: 0 }}
                animationDuration={1500}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="flex flex-col items-center gap-4">
        <button
          onClick={onRestart}
          className="flex flex-col items-center gap-2 group"
        >
          <div className="p-4 rounded-full bg-zinc-900/50 text-zinc-500 group-hover:text-zinc-200 group-hover:bg-zinc-800 transition-all duration-300">
            <RotateCcw className="w-8 h-8 group-hover:rotate-180 transition-transform duration-500" />
          </div>
          <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-[0.2em]">restart test</span>
        </button>
        <div className="text-zinc-700 text-[10px] font-bold uppercase tracking-[0.2em] animate-pulse">
          press enter to restart
        </div>
      </div>
    </div>
  );
};
