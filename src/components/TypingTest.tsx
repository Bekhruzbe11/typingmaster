import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { COMMON_WORDS } from '../constants';
import { TypingStats, HistoryPoint, TestMode, TestDuration, WordCount } from '../types';
import { Results } from './Results';
import { VirtualKeyboard } from './VirtualKeyboard';
import { cn } from '../lib/utils';
import { MousePointer2, RotateCcw, Target } from 'lucide-react';

interface WordProps {
  word: string;
  wIdx: number;
  currentWordIndex: number;
  userInput: string;
  typedWords: string[];
  activeCharRef: React.RefObject<HTMLSpanElement>;
}

const Word = React.memo(({ word, wIdx, currentWordIndex, userInput, typedWords, activeCharRef }: WordProps) => {
  const isCurrentWord = wIdx === currentWordIndex;
  const isPastWord = wIdx < currentWordIndex;
  const typed = isCurrentWord ? userInput : (typedWords[wIdx] || '');
  
  return (
    <div 
      className={cn(
        "relative flex transition-all duration-200",
        isPastWord && typed !== word ? "border-b-2 border-red-500/30" : ""
      )}
    >
      {word.split('').map((char, cIdx) => {
        const isTyped = cIdx < typed.length;
        const isCorrect = isTyped && typed[cIdx] === char;
        const isCurrentChar = isCurrentWord && cIdx === typed.length;
        
        return (
          <span 
            key={cIdx}
            ref={isCurrentChar ? activeCharRef : null}
            className={cn(
              "char-" + wIdx + "-" + cIdx,
              !isTyped ? "text-zinc-700" : isCorrect ? "text-zinc-200" : "text-red-500"
            )}
          >
            {char}
          </span>
        );
      })}
      {typed.length > word.length && typed.slice(word.length).split('').map((char, i) => (
        <span 
          key={word.length + i} 
          ref={isCurrentWord && word.length + i === typed.length ? activeCharRef : null}
          className="text-red-800 opacity-80"
        >
          {char}
        </span>
      ))}
    </div>
  );
});

export const TypingTest: React.FC = () => {
  const [mode, setMode] = useState<TestMode>('time');
  const [duration, setDuration] = useState<TestDuration>(30);
  const [wordCount, setWordCount] = useState<WordCount>(25);
  
  const [words, setWords] = useState<string[]>([]);
  const [userInput, setUserInput] = useState('');
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [typedWords, setTypedWords] = useState<string[]>([]);
  
  const [startTime, setStartTime] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(duration);
  const [isActive, setIsActive] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  
  const [stats, setStats] = useState<TypingStats>({
    wpm: 0,
    accuracy: 100,
    rawWpm: 0,
    characters: 0,
    errors: 0,
    time: 0
  });
  
  const [history, setHistory] = useState<HistoryPoint[]>([]);
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [isFocused, setIsFocused] = useState(false);

  const caretRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const wordsRef = useRef<HTMLDivElement>(null);
  const activeCharRef = useRef<HTMLSpanElement>(null);
  const keySoundRef = useRef<HTMLAudioElement | null>(null);
  const spaceSoundRef = useRef<HTMLAudioElement | null>(null);

  // Initialize audio
  useEffect(() => {
    // Authentic mechanical keyboard sounds
    keySoundRef.current = new Audio('https://raw.githubusercontent.com/Anshuman71/typing-speed-test/master/public/sounds/key.wav');
    keySoundRef.current.volume = 0.5;
    
    spaceSoundRef.current = new Audio('https://raw.githubusercontent.com/Anshuman71/typing-speed-test/master/public/sounds/space.wav');
    spaceSoundRef.current.volume = 0.5;
  }, []);

  const playTypingSound = useCallback((isSpace: boolean = false) => {
    const audio = isSpace ? spaceSoundRef.current : keySoundRef.current;
    if (audio) {
      const sound = audio.cloneNode() as HTMLAudioElement;
      sound.volume = isSpace ? 0.4 : 0.5;
      sound.play().catch(() => {});
    }
  }, []);

  const generateWords = useCallback((count: number) => {
    const newWords = [];
    for (let i = 0; i < count; i++) {
      newWords.push(COMMON_WORDS[Math.floor(Math.random() * COMMON_WORDS.length)]);
    }
    setWords(newWords);
    setTypedWords(new Array(newWords.length).fill(''));
  }, []);

  const resetTest = useCallback(() => {
    setIsActive(false);
    setIsFinished(false);
    setIsFocused(false);
    setStartTime(null);
    setTimeLeft(mode === 'time' ? duration : 0);
    setUserInput('');
    setCurrentWordIndex(0);
    setTypedWords([]);
    setStats({
      wpm: 0,
      accuracy: 100,
      rawWpm: 0,
      characters: 0,
      errors: 0,
      time: 0
    });
    setHistory([]);
    generateWords(mode === 'time' ? 100 : wordCount);
    setTimeout(() => inputRef.current?.focus(), 0);
  }, [mode, duration, wordCount, generateWords]);

  useEffect(() => {
    resetTest();
  }, [mode, duration, wordCount, resetTest]);

  // Optimized caret position update using requestAnimationFrame and direct DOM manipulation
  useEffect(() => {
    let rafId: number;
    
    const updateCaret = () => {
      if (!caretRef.current || !wordsRef.current) return;

      if (activeCharRef.current) {
        const charRect = activeCharRef.current.getBoundingClientRect();
        const containerRect = wordsRef.current.getBoundingClientRect();
        const left = charRect.left - containerRect.left;
        const top = charRect.top - containerRect.top;
        
        caretRef.current.style.transform = `translate(${left}px, ${top}px)`;
        caretRef.current.style.opacity = '1';
      } else if (currentWordIndex === 0 && userInput === '') {
        const firstChar = wordsRef.current.querySelector('.char-0-0');
        if (firstChar) {
          const charRect = firstChar.getBoundingClientRect();
          const containerRect = wordsRef.current.getBoundingClientRect();
          const left = charRect.left - containerRect.left;
          const top = charRect.top - containerRect.top;
          
          caretRef.current.style.transform = `translate(${left}px, ${top}px)`;
          caretRef.current.style.opacity = '1';
        }
      }
      
      rafId = requestAnimationFrame(updateCaret);
    };

    rafId = requestAnimationFrame(updateCaret);
    return () => cancelAnimationFrame(rafId);
  }, [userInput, currentWordIndex, words]);

  const calculateFinalStats = useCallback(() => {
    if (!startTime) return stats;
    
    const timeElapsed = (Date.now() - startTime) / 1000 / 60;
    if (timeElapsed === 0) return stats;

    let correctChars = 0;
    let totalChars = 0;
    let errors = 0;

    const allTyped = [...typedWords];
    if (userInput) allTyped[currentWordIndex] = userInput;

    allTyped.forEach((typed, i) => {
      const original = words[i];
      if (!original) return;
      
      for (let j = 0; j < Math.max(typed.length, original.length); j++) {
        if (j < typed.length) {
          totalChars++;
          if (typed[j] === original[j]) {
            correctChars++;
          } else {
            errors++;
          }
        }
      }
      if (i < currentWordIndex) {
        totalChars++; // space
        correctChars++;
      }
    });

    const rawWpm = Math.round((totalChars / 5) / timeElapsed);
    const wpm = Math.round((correctChars / 5) / timeElapsed);
    const accuracy = totalChars > 0 ? Math.round((correctChars / totalChars) * 100) : 0;

    return {
      wpm: Math.max(0, wpm),
      rawWpm: Math.max(0, rawWpm),
      accuracy: Math.max(0, accuracy),
      errors,
      characters: totalChars,
      time: Math.round(timeElapsed * 60)
    };
  }, [startTime, typedWords, words, currentWordIndex, userInput, stats]);

  useEffect(() => {
    if (isActive && !isFinished) {
      timerRef.current = setInterval(() => {
        if (mode === 'time') {
          setTimeLeft(prev => {
            if (prev <= 1) {
              const finalStats = calculateFinalStats();
              setStats(finalStats);
              setIsFinished(true);
              setIsActive(false);
              return 0;
            }
            return prev - 1;
          });
        }
        
        // Update history for chart
        const currentStats = calculateFinalStats();
        setHistory(prev => [
          ...prev,
          {
            time: prev.length + 1,
            wpm: currentStats.wpm,
            rawWpm: currentStats.rawWpm,
            errors: currentStats.errors
          }
        ]);
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, isFinished, mode, calculateFinalStats]);

  const finishTest = () => {
    const finalStats = calculateFinalStats();
    setStats(finalStats);
    setIsActive(false);
    setIsFinished(true);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (isFinished) {
      if (e.key === 'Enter') {
        e.preventDefault();
        resetTest();
      }
      return;
    }

    setActiveKey(e.key);
    playTypingSound(e.key === ' ');
    setTimeout(() => setActiveKey(null), 100);

    if (!isActive && e.key.length === 1 && e.key !== ' ') {
      setIsActive(true);
      setStartTime(Date.now());
    }

    if (e.key === 'Backspace') {
      if (userInput.length > 0) {
        setUserInput(prev => prev.slice(0, -1));
      } else if (currentWordIndex > 0) {
        const prevWord = typedWords[currentWordIndex - 1];
        setCurrentWordIndex(prev => prev - 1);
        setUserInput(prevWord);
        setTypedWords(prev => {
          const next = [...prev];
          next[currentWordIndex - 1] = '';
          return next;
        });
      }
      return;
    }

    if (e.key === ' ') {
      e.preventDefault();
      if (userInput.length > 0) {
        setTypedWords(prev => {
          const next = [...prev];
          next[currentWordIndex] = userInput;
          return next;
        });
        setCurrentWordIndex(prev => prev + 1);
        setUserInput('');
        
        if (mode === 'words' && currentWordIndex + 1 >= wordCount) {
          finishTest();
        }
      }
      return;
    }

    if (e.key === 'Enter') {
      e.preventDefault();
      resetTest();
      return;
    }

    if (e.key.length === 1) {
      setUserInput(prev => prev + e.key);
    }
  };

  // Memoize word rendering for performance
  const renderedWords = useMemo(() => {
    return words.map((word, wIdx) => (
      <Word 
        key={wIdx}
        word={word}
        wIdx={wIdx}
        currentWordIndex={currentWordIndex}
        userInput={userInput}
        typedWords={typedWords}
        activeCharRef={activeCharRef}
      />
    ));
  }, [words, currentWordIndex, userInput, typedWords]);

  if (isFinished) {
    return <Results stats={stats} history={history} onRestart={resetTest} />;
  }

  return (
    <div className="flex flex-col items-center w-full max-w-5xl mx-auto px-4 py-8">
      {/* Settings Bar */}
      <div className={cn(
        "flex flex-wrap items-center justify-center gap-4 mb-12 bg-zinc-900/30 p-1.5 rounded-xl border border-white/5 backdrop-blur-sm transition-opacity duration-500",
        isActive && "opacity-0 pointer-events-none"
      )}>
        <div className="flex gap-1">
          <button onClick={() => setMode('time')} className={cn("px-3 py-1.5 rounded-lg text-xs font-bold transition-all", mode === 'time' ? "bg-emerald-500 text-black" : "text-zinc-500 hover:text-zinc-300")}>time</button>
          <button onClick={() => setMode('words')} className={cn("px-3 py-1.5 rounded-lg text-xs font-bold transition-all", mode === 'words' ? "bg-emerald-500 text-black" : "text-zinc-500 hover:text-zinc-300")}>words</button>
        </div>
        <div className="w-px h-4 bg-white/10" />
        <div className="flex gap-1">
          {mode === 'time' ? [15, 30, 60, 120].map(d => (
            <button key={d} onClick={() => setDuration(d as TestDuration)} className={cn("px-3 py-1.5 rounded-lg text-xs font-bold transition-all", duration === d ? "text-emerald-400" : "text-zinc-500 hover:text-zinc-300")}>{d}</button>
          )) : [10, 25, 50, 100].map(c => (
            <button key={c} onClick={() => setWordCount(c as WordCount)} className={cn("px-3 py-1.5 rounded-lg text-xs font-bold transition-all", wordCount === c ? "text-emerald-400" : "text-zinc-500 hover:text-zinc-300")}>{c}</button>
          ))}
        </div>
      </div>

      <div className="mb-8 w-full max-w-4xl flex justify-between items-end px-2">
        <div className="text-4xl font-mono font-bold text-emerald-500">
          {mode === 'time' ? timeLeft : `${currentWordIndex}/${wordCount}`}
        </div>
      </div>

      {/* Monkeytype Typing Area */}
      <div 
        className="relative w-full max-w-4xl min-h-[140px] cursor-text mb-16"
        onClick={() => {
          inputRef.current?.focus();
          setIsFocused(true);
        }}
      >
        <input
          ref={inputRef}
          type="text"
          className="absolute opacity-0 pointer-events-none"
          onKeyDown={handleKeyDown}
          onBlur={() => setIsFocused(false)}
          onFocus={() => setIsFocused(true)}
          autoFocus
        />
        
        {!isActive && !isFocused && (
          <div className="absolute inset-0 flex items-center justify-center z-20 bg-zinc-950/40 backdrop-blur-[2px] rounded-xl transition-all duration-500">
            <button 
              onClick={(e) => {
                e.stopPropagation();
                inputRef.current?.focus();
                setIsFocused(true);
              }}
              className="group flex flex-col items-center gap-4 p-8 rounded-3xl hover:bg-white/5 transition-all active:scale-95"
            >
              <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.3)] group-hover:scale-110 transition-transform">
                <Target className="w-8 h-8 text-black" />
              </div>
              <div className="flex flex-col items-center gap-1">
                <span className="text-white font-black tracking-widest uppercase text-sm">Click to focus</span>
                <span className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">or start typing</span>
              </div>
            </button>
          </div>
        )}

        {isFocused && !isActive && (
          <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
            <div className="flex items-center gap-2 text-emerald-500/50 text-sm font-bold uppercase tracking-widest animate-pulse">
              Type to start
            </div>
          </div>
        )}

        <div 
          ref={wordsRef}
          className={cn(
            "flex flex-wrap gap-x-[0.6em] gap-y-2 text-2xl font-mono leading-relaxed select-none transition-all duration-300",
            (!isActive && !isFocused) && "opacity-20 blur-[2px]"
          )}
        >
          {/* Caret */}
          <div 
            ref={caretRef}
            className={cn(
              "absolute w-0.5 h-[1.2em] bg-emerald-500 transition-transform duration-100 ease-out",
              !isActive && "animate-pulse"
            )}
            style={{ 
              marginTop: '0.1em',
              boxShadow: '0 0 8px rgba(16, 185, 129, 0.5)',
              willChange: 'transform'
            }}
          />
          {renderedWords}
        </div>
      </div>

      <div className="flex flex-col items-center gap-8 w-full">
        <button 
          onClick={resetTest}
          className="p-3 text-zinc-600 hover:text-zinc-300 transition-all rounded-full hover:bg-white/5 hover:rotate-180 duration-500"
          title="Restart Test"
        >
          <RotateCcw className="w-6 h-6" />
        </button>
        
        <div className="w-full max-w-2xl opacity-40 hover:opacity-100 transition-opacity duration-500">
          <VirtualKeyboard activeKey={activeKey} errorKey={null} />
        </div>
        
        <div className="text-zinc-700 text-[10px] font-bold uppercase tracking-[0.2em] mt-4">
          tab + enter - restart test
        </div>
      </div>
    </div>
  );
};
