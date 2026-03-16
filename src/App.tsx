import React, { useState } from 'react';
import { TypingTest } from './components/TypingTest';
import { Keyboard, Trophy, History, Settings, LogIn, LogOut, User as UserIcon } from 'lucide-react';

interface User {
  name: string;
  email: string;
  photoUrl: string;
}

export default function App() {
  const [user, setUser] = useState<User | null>(null);

  const handleSignIn = () => {
    // Mock Google Sign-In
    setUser({
      name: "Bexruz",
      email: "bexruz2011shoxruz2016@gmail.com",
      photoUrl: "https://picsum.photos/seed/user/100/100"
    });
  };

  const handleSignOut = () => {
    setUser(null);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-emerald-500/30 selection:text-emerald-400">
      {/* Navigation */}
      <nav className="border-b border-white/5 bg-zinc-950/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer" onClick={() => window.location.reload()}>
            <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:scale-110 transition-transform">
              <Keyboard className="w-6 h-6 text-black" />
            </div>
            <span className="text-xl font-black tracking-tighter uppercase italic">Typing Master</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <NavLink icon={<Trophy className="w-4 h-4" />} label="Leaderboard" />
            <NavLink icon={<History className="w-4 h-4" />} label="History" />
            <NavLink icon={<Settings className="w-4 h-4" />} label="Settings" />
          </div>

          <div className="flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 px-3 py-1.5 bg-zinc-900 rounded-full border border-white/5">
                  <img src={user.photoUrl} alt={user.name} className="w-6 h-6 rounded-full" referrerPolicy="no-referrer" />
                  <span className="text-xs font-bold text-zinc-300">{user.name}</span>
                </div>
                <button 
                  onClick={handleSignOut}
                  className="p-2 text-zinc-500 hover:text-red-400 transition-colors"
                  title="Sign Out"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <button 
                onClick={handleSignIn}
                className="flex items-center gap-3 px-4 py-2 bg-white text-zinc-900 rounded-lg text-sm font-bold hover:bg-zinc-100 transition-all shadow-lg shadow-black/20 active:scale-95 border border-zinc-200"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                Sign in with Google
              </button>
            )}
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-12">
        <div className="flex flex-col items-center mb-16 text-center px-6">
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6 bg-gradient-to-b from-white to-zinc-500 bg-clip-text text-transparent">
            Master your typing speed.
          </h1>
          <p className="text-zinc-500 text-lg max-w-2xl leading-relaxed">
            Improve your words per minute and accuracy with our professional typing tests. 
            Real-time feedback, detailed analytics, and personalized lessons.
          </p>
        </div>

        <TypingTest />
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 mt-24">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-2 text-zinc-500">
            <Keyboard className="w-4 h-4" />
            <span className="text-sm font-bold tracking-tighter uppercase italic">Typing Master</span>
            <span className="text-xs ml-4">© 2026 Typing Master Inc.</span>
          </div>

          <div className="flex gap-8 text-xs font-bold text-zinc-500 uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
            <a href="#" className="hover:text-white transition-colors">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function NavLink({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <a href="#" className="flex items-center gap-2 text-sm font-bold text-zinc-500 hover:text-white transition-colors group">
      <span className="group-hover:text-emerald-400 transition-colors">{icon}</span>
      {label}
    </a>
  );
}
