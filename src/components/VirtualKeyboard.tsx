import React from 'react';
import { KEYBOARD_LAYOUT } from '../constants';
import { cn } from '../lib/utils';

interface VirtualKeyboardProps {
  activeKey: string | null;
  errorKey: string | null;
}

export const VirtualKeyboard: React.FC<VirtualKeyboardProps> = ({ activeKey, errorKey }) => {
  const isBackspaceActive = activeKey === 'Backspace';
  const isEnterActive = activeKey === 'Enter';
  const isSpaceActive = activeKey === ' ';

  return (
    <div className="flex flex-col gap-1.5 items-center p-6 bg-zinc-900/40 rounded-3xl border border-white/5 backdrop-blur-md shadow-2xl">
      {KEYBOARD_LAYOUT.map((row, i) => (
        <div key={i} className="flex gap-1.5">
          {row.map((key) => {
            const isActive = activeKey?.toLowerCase() === key;
            const isError = errorKey?.toLowerCase() === key;
            
            return (
              <div
                key={key}
                className={cn(
                  "w-9 h-9 sm:w-11 sm:h-11 flex items-center justify-center rounded-xl text-[11px] font-mono transition-all duration-75 uppercase border-2",
                  isActive 
                    ? "bg-emerald-500 text-black border-emerald-400 scale-90 shadow-[0_0_20px_rgba(16,185,129,0.4)] z-10" 
                    : isError
                    ? "bg-red-500 text-white border-red-400 animate-shake"
                    : "bg-zinc-900/80 text-zinc-500 border-zinc-800/50"
                )}
              >
                {key}
              </div>
            );
          })}
          {i === 0 && (
            <div className={cn(
              "w-14 sm:w-16 h-9 sm:h-11 flex items-center justify-center rounded-xl text-[9px] font-mono transition-all duration-75 uppercase border-2",
              isBackspaceActive
                ? "bg-emerald-500 text-black border-emerald-400 scale-90 shadow-[0_0_20px_rgba(16,185,129,0.4)] z-10"
                : "bg-zinc-900/80 text-zinc-500 border-zinc-800/50"
            )}>
              ⌫
            </div>
          )}
          {i === 1 && (
            <div className={cn(
              "w-14 sm:w-16 h-9 sm:h-11 flex items-center justify-center rounded-xl text-[9px] font-mono transition-all duration-75 uppercase border-2",
              isEnterActive
                ? "bg-emerald-500 text-black border-emerald-400 scale-90 shadow-[0_0_20px_rgba(16,185,129,0.4)] z-10"
                : "bg-zinc-900/80 text-zinc-500 border-zinc-800/50"
            )}>
              Enter
            </div>
          )}
        </div>
      ))}
      <div className="flex gap-1.5 mt-1.5">
        <div className={cn(
          "w-40 sm:w-64 h-9 sm:h-11 flex items-center justify-center rounded-xl text-[10px] font-mono transition-all duration-75 uppercase border-2",
          isSpaceActive 
            ? "bg-emerald-500 text-black border-emerald-400 scale-95 shadow-[0_0_20px_rgba(16,185,129,0.4)] z-10"
            : "bg-zinc-900/80 text-zinc-500 border-zinc-800/50"
        )}>
          Space
        </div>
      </div>
    </div>
  );
};
