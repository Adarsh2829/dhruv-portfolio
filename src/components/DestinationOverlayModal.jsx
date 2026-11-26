import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Car, Sun, Moon } from 'lucide-react';
import { DESTINATIONS } from '../data/destinations';
import { AboutStudio } from './AboutStudio';
import { FeaturedGames } from './FeaturedGames';
import { MeetTheTeam } from './MeetTheTeam';
import { sound } from '../utils/audio';

const PORTFOLIO_SECTIONS = DESTINATIONS;

export const DestinationOverlayModal = ({
  isOpen,
  destination,
  onClose,
  onSwitchDestination,
  themeMode = 'light',
  onToggleTheme
}) => {
  const isLight = themeMode === 'light';

  // ESC key to close modal and return to driving
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        sound.playClick();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Silence car engine while modal/navbar pages are open
  useEffect(() => {
    if (isOpen) {
      sound.silenceEngine(true);
    } else {
      sound.silenceEngine(false);
    }
    return () => {
      sound.silenceEngine(false);
    };
  }, [isOpen]);

  if (!isOpen || !destination) return null;

  const renderContent = () => {
    switch (destination.id) {
      case 'about':
        return <AboutStudio themeMode={themeMode} onToggleTheme={onToggleTheme} />;
      case 'games':
        return <FeaturedGames />;
      case 'team':
        return <MeetTheTeam themeMode={themeMode} />;
      default:
        return <AboutStudio themeMode={themeMode} onToggleTheme={onToggleTheme} />;
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 40 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className={`fixed inset-0 z-50 flex flex-col transition-colors duration-500 backdrop-blur-2xl ${
          destination.id === 'team' ? 'overflow-hidden' : 'overflow-y-auto'
        } ${
          isLight ? 'bg-[#F9F7F2]/95 text-slate-800' : 'bg-[#070D18]/95 text-white'
        }`}
      >
        {/* ==============================================================
            STICKY MODAL TOP BAR — same style on ALL pages
            ============================================================== */}
        <header className={`sticky top-0 z-40 backdrop-blur-xl border-b px-4 sm:px-8 py-3.5 relative flex items-center justify-between gap-4 shadow-xl transition-colors duration-500 shrink-0 ${
          isLight
            ? 'bg-white/90 border-slate-200 text-slate-800'
            : 'bg-[#0A1020]/90 border-white/10 text-white'
        }`}>
          
          {/* Left: Official Logo + Sector Indicator */}
          <div className="flex items-center gap-3 z-10">
            {/* North Star Official Logo on the left */}
            <img
              src="/northstar-gold-logo.png"
              alt="North Star"
              className="h-8 sm:h-9 w-auto object-contain cursor-pointer hover:scale-105 transition-transform shrink-0 drop-shadow-[0_2px_8px_rgba(255,185,80,0.35)]"
              onClick={() => {
                sound.playClick();
                onClose();
              }}
              title="North Star"
            />

            <div className="hidden sm:flex items-center gap-2 pl-3 border-l border-slate-300 dark:border-white/10">
              <span 
                className="w-2.5 h-2.5 rounded-full" 
                style={{ backgroundColor: destination.color }} 
              />
              <span className="font-mono text-xs opacity-75">
                {destination.code} —
              </span>
              <span className="font-display font-black text-sm tracking-wide">
                {destination.name}
              </span>
            </div>
          </div>

          {/* Portfolio Section Navigation — Locked Dead-Center Across All Pages */}
          <div className={`hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-1.5 border p-1 rounded-xl z-20 pointer-events-auto ${
            isLight ? 'bg-slate-100 border-slate-200' : 'bg-black/50 border-white/10'
          }`}>
            {PORTFOLIO_SECTIONS.map((dest) => {
              const isActive = dest.id === destination.id;
              return (
                <button
                  key={dest.id}
                  onClick={() => {
                    sound.playClick();
                    onSwitchDestination(dest);
                  }}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
                    isActive 
                      ? 'bg-gradient-to-r from-cyan-500 to-pink-500 text-white shadow-md' 
                      : isLight 
                        ? 'text-slate-600 hover:text-slate-900 hover:bg-white' 
                        : 'text-[#94A3B8] hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span className="text-[10px] opacity-75">{dest.code}</span>
                  <span>{dest.name}</span>
                </button>
              );
            })}
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2 z-10 ml-auto">
            {onToggleTheme && (
              <button
                onClick={() => {
                  sound.playClick();
                  onToggleTheme();
                }}
                className={`p-2 rounded-xl border text-xs font-mono transition-all ${
                  isLight 
                    ? 'bg-amber-100/80 border-amber-300 text-amber-900' 
                    : 'bg-purple-900/40 border-purple-500/40 text-purple-200'
                }`}
                title={`Switch to ${isLight ? 'Dark Mode' : 'Light Mode'}`}
              >
                {isLight ? <Sun className="w-4 h-4 text-amber-600" /> : <Moon className="w-4 h-4 text-purple-300" />}
              </button>
            )}

            <button
              onClick={() => {
                sound.playClick();
                onClose();
              }}
              className={`p-2 rounded-xl border transition-all ${
                isLight 
                  ? 'bg-slate-100 border-slate-200 text-slate-700 hover:text-red-500 hover:border-red-300' 
                  : 'bg-white/5 border-white/10 hover:border-red-400 text-[#CBD5E1] hover:text-red-400'
              }`}
              title="Close [ESC]"
            >
              <X className="w-5 h-5" />
            </button>

            {/* RETURN TO DRIVE ON THE VERY RIGHT */}
            <button
              onClick={() => {
                sound.playClick();
                onClose();
              }}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-pink-500 text-white font-mono font-bold text-xs tracking-wider shadow-md hover:scale-105 active:scale-95 transition-all group shrink-0"
              title="Return to Car [ESC]"
            >
              <Car className="w-4 h-4 text-white group-hover:-translate-x-0.5 transition-transform" />
              <span>RETURN TO DRIVE</span>
            </button>
          </div>
        </header>

        {/* Content area */}
        <div className={`w-full flex-1 ${destination.id === 'team' ? 'h-full flex flex-col overflow-hidden min-h-0' : 'h-auto'}`}>
          {renderContent()}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
