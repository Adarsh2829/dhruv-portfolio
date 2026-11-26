import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Volume2, VolumeX, Sun, Moon, Video, HelpCircle, 
  Sparkles, ChevronRight, Activity, Sliders, Flag, 
  Compass, Zap, Gauge, Award, Target, RotateCcw, Car
} from 'lucide-react';
import { DESTINATIONS } from '../data/destinations';
import { sound } from '../utils/audio';

// ──────────────────────────────────────────────────────────────────────────────
// ARCADE RACING DESTINATION BUTTON (ANGLED SHAPES WITH RESPECTIVE COLORS)
// ──────────────────────────────────────────────────────────────────────────────
const ArcadeCheckpointGate = ({ dest, isCurrent, isPassed, isLast, onClick, isLight }) => {
  const gateColors = {
    'about':     { neon: '#9B5DE5', glow: 'rgba(155, 93, 229, 0.45)', bgLight: 'rgba(155, 93, 229, 0.10)', bgDark: 'rgba(155, 93, 229, 0.16)' },
    'games':     { neon: '#FF3D9A', glow: 'rgba(255, 61, 154, 0.45)', bgLight: 'rgba(255, 61, 154, 0.10)', bgDark: 'rgba(255, 61, 154, 0.16)' },
    'team':      { neon: '#00D5D8', glow: 'rgba(0, 213, 216, 0.45)', bgLight: 'rgba(0, 213, 216, 0.10)', bgDark: 'rgba(0, 213, 216, 0.16)' },
  };
  const cfg = gateColors[dest.id] || { neon: dest.color || '#00D5D8', glow: 'rgba(0, 213, 216, 0.45)', bgLight: 'rgba(0, 213, 216, 0.10)', bgDark: 'rgba(0, 213, 216, 0.16)' };

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ y: -2, scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      className="relative flex items-center group focus:outline-none"
      title={`Engage Navigation to ${dest.name} (${dest.subtitle})`}
    >
      {/* Angled Polygon Button in its Respective Signature Color */}
      <div 
        className={`relative px-3.5 py-1.5 flex items-center gap-2 transition-all duration-300 font-display font-black text-xs tracking-wider uppercase whitespace-nowrap ${
          isCurrent
            ? 'shadow-lg scale-102'
            : 'opacity-95 hover:opacity-100 hover:scale-102'
        }`}
        style={{
          clipPath: 'polygon(10px 0, 100% 0, calc(100% - 10px) 100%, 0 100%)',
          backgroundColor: (isCurrent)
            ? (isLight ? '#FFFFFF' : '#141A29') 
            : (isLight ? cfg.bgLight : cfg.bgDark),
          color: !isLight ? '#FFFFFF' : cfg.neon,
          borderBottom: `3px solid ${cfg.neon}`,
          boxShadow: !isLight
            ? (isCurrent)
              ? `0 6px 24px ${cfg.neon}bb, 0 2px 8px ${cfg.neon}, inset 0 -3px 10px ${cfg.neon}66`
              : `0 4px 14px ${cfg.neon}88, 0 2px 6px ${cfg.neon}44, inset 0 -2px 6px ${cfg.neon}33`
            : (isCurrent)
              ? `0 4px 20px ${cfg.glow}` 
              : `0 2px 8px ${cfg.neon}22`,
          textShadow: !isLight
            ? `0 0 6px #FFFFFF, 0 0 12px ${cfg.neon}, 0 0 22px ${cfg.neon}, 0 0 32px ${cfg.neon}99`
            : (isCurrent ? `0 0 6px ${cfg.neon}66` : 'none')
        }}
      >
        {/* Respective Glowing Neon Indicator Dot (Vivid Neon Aura in Night Mode) */}
        <span 
          className={`w-2 h-2 rounded-full shrink-0 transition-all ${
            !isLight || isCurrent ? 'animate-pulse' : ''
          }`}
          style={{ 
            backgroundColor: !isLight ? '#FFFFFF' : cfg.neon,
            boxShadow: !isLight 
              ? `0 0 4px #FFFFFF, 0 0 10px ${cfg.neon}, 0 0 18px ${cfg.neon}, 0 0 26px ${cfg.neon}`
              : `0 0 6px ${cfg.neon}`
          }}
        />

        {/* Section Destination Name in Respective Color with Night Glow */}
        <span 
          style={{ 
            color: !isLight ? '#FFFFFF' : cfg.neon,
            filter: !isLight ? `drop-shadow(0 0 8px ${cfg.neon})` : 'none'
          }}
        >
          {dest.name}
        </span>

        {/* Live Status indicator when at gate or parked */}
        {isCurrent ? (
          <span 
            className="animate-pulse text-[9px] font-mono font-black ml-0.5 px-1.5 py-0.2 rounded border"
            style={{ 
              backgroundColor: `${cfg.neon}35`, 
              color: '#FFFFFF', 
              borderColor: cfg.neon,
              boxShadow: !isLight ? `0 0 10px ${cfg.neon}` : 'none'
            }}
          >
            ACTIVE
          </span>
        ) : null}
      </div>

      {/* Track Sector Connector in Respective Color with Night Glow */}
      {!isLast && (
        <div 
          className="w-2.5 h-0.5 mx-0.5 transition-all" 
          style={{ 
            backgroundColor: cfg.neon,
            opacity: !isLight ? 0.95 : 0.45,
            boxShadow: !isLight ? `0 0 8px ${cfg.neon}, 0 0 14px ${cfg.neon}aa` : 'none'
          }} 
        />
      )}
    </motion.button>
  );
};

// ──────────────────────────────────────────────────────────────────────────────
// MAIN DRIVE HUD WITH DYNAMIC ARCADE SHAPES & FINAL PARKING CINEMATIC
// ──────────────────────────────────────────────────────────────────────────────
export const DriveHUD = ({
  telemetry = { mph: 0, gear: 'N', zPos: 0, nearestDest: null, inRange: false, fps: 60, isParked: false },
  activeDestination,
  onSelectDestination,
  cameraMode,
  onToggleCamera,
  themeMode = 'light',
  onToggleTheme,
  quality = 'high',
  onSelectQuality,
  onOpenExplore,
  onOpenCollaborate,
  onRestartDrive,
  isAutopilot
}) => {
  const [isMuted, setIsMuted] = useState(false);
  const [showControlsGuide, setShowControlsGuide] = useState(false);
  const [showPerfSettings, setShowPerfSettings] = useState(false);

  const isLight = themeMode === 'light';

  const toggleSound = () => {
    const muted = sound.toggleMute();
    setIsMuted(muted);
  };

  // Keyboard shortcut listener for 'e', 'c', 'h', 'r'
  useEffect(() => {
    const handleKey = (e) => {
      const k = e.key.toLowerCase();
      if (k === 'e') {
        const target = telemetry.nearestDest || DESTINATIONS[DESTINATIONS.length - 1];
        sound.playClick();
        onOpenExplore(target);
      } else if (k === 'c') {
        sound.playClick();
        onToggleCamera();
      } else if (k === 'h') {
        setShowControlsGuide((prev) => !prev);
      } else if (k === 'r' && onRestartDrive) {
        onRestartDrive();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [telemetry, onOpenExplore, onToggleCamera, onRestartDrive]);

  // Mini-map scaling (-1150m to +30m highway)
  const mapMinZ = -1150;
  const mapMaxZ = 30;
  const mapHeight = 150;
  const normalizedCarY = Math.max(0, Math.min(1, (telemetry.zPos - mapMaxZ) / (mapMinZ - mapMaxZ)));
  const carMapTop = normalizedCarY * (mapHeight - 14);

  const passedDestIds = DESTINATIONS.filter(d => telemetry.zPos < d.targetZ - 20).map(d => d.id);
  const currentDestId = telemetry.nearestDest?.id;

  // Tachometer rev bars (14 segments)
  const revBars = 14;
  const activeRevBars = Math.round((Math.min(telemetry.mph, 140) / 140) * revBars);

  return (
    <div className={`pointer-events-none absolute inset-0 z-30 flex flex-col justify-between select-none overflow-hidden transition-colors duration-500 ${
      isLight ? 'text-slate-800' : 'text-white'
    }`}>

      {/* ==============================================================
          1. TOP ARCADE RACING CHECKPOINT NAVBAR
          ============================================================== */}
      <header className="pointer-events-auto w-full px-2 sm:px-6 pt-2">
        <div 
          className={`relative flex items-center justify-between px-4 py-2 border shadow-2xl transition-all duration-500 ${
            isLight
              ? 'bg-white/95 border-slate-300 text-slate-800 shadow-sky-950/10'
              : 'bg-[#090E1A]/95 border-white/15 text-white shadow-black/80'
          }`}
          style={{
            clipPath: 'polygon(0 0, 100% 0, calc(100% - 16px) 100%, 16px 100%)'
          }}
        >
          {/* Top Multi-Color Neon Light Strip */}
          <div 
            className="absolute top-0 left-0 right-0 h-[3px]"
            style={{
              background: 'linear-gradient(90deg, #9B5DE5 0%, #FF3D9A 50%, #00D5D8 100%)'
            }}
          />

          {/* Left: Official Studio Logo (Large & Prominent, Shifted to Right) */}
          <div className="flex items-center shrink-0 pl-5 sm:pl-7 pr-3 py-0.5 z-10">
            <img
              src="/northstar-gold-logo.png"
              alt="North Star"
              className="h-11 sm:h-12 w-auto object-contain drop-shadow-[0_2px_12px_rgba(255,185,80,0.5)] hover:scale-105 transition-transform cursor-pointer"
            />
          </div>

          {/* Center: Interactive Checkpoint Gates Strip — Locked Dead Center */}
          <div className="hidden sm:flex absolute left-1/2 -translate-x-1/2 items-center gap-1 sm:gap-2 px-2 py-1 z-20 pointer-events-auto">
            {DESTINATIONS.map((dest, index) => (
              <ArcadeCheckpointGate
                key={dest.id}
                dest={dest}
                isCurrent={currentDestId === dest.id && telemetry.inRange}
                isPassed={passedDestIds.includes(dest.id)}
                isLast={index === DESTINATIONS.length - 1}
                isLight={isLight}
                onClick={() => {
                  sound.playClick();
                  onSelectDestination(dest);
                }}
              />
            ))}
          </div>

          {/* Right: Quick Controls */}
          <div className="flex items-center gap-1.5 shrink-0 z-10 ml-auto">
            {/* FPS Badge */}
            <button
              onClick={() => setShowPerfSettings(p => !p)}
              className={`flex items-center gap-1 px-2 py-1 rounded text-[10px] font-mono font-bold border transition-all ${
                isLight ? 'bg-slate-100 border-slate-300 text-slate-700' : 'bg-white/5 border-white/10 text-emerald-400'
              }`}
              title="Graphics Settings"
            >
              <Activity className="w-3 h-3 text-emerald-500" />
              <span>{telemetry.fps || 60}</span>
            </button>

            {/* Day / Night Theme */}
            <button
              onClick={() => { sound.playClick(); onToggleTheme(); }}
              className={`flex items-center gap-1 px-2.5 py-1 rounded text-[10px] font-mono font-black border transition-all ${
                isLight 
                  ? 'bg-amber-100 border-amber-300 text-amber-900' 
                  : 'bg-purple-950/40 border-purple-500/40 text-purple-300'
              }`}
              title={isLight ? 'Switch to Night Theme' : 'Switch to Day Theme'}
            >
              {isLight ? <Sun className="w-3.5 h-3.5 text-amber-600" /> : <Moon className="w-3.5 h-3.5 text-purple-400" />}
              <span className="hidden md:inline">{isLight ? 'DAY' : 'NIGHT'}</span>
            </button>

            {/* Camera Switcher */}
            <button
              onClick={() => { sound.playClick(); onToggleCamera(); }}
              className={`flex items-center gap-1 px-2 py-1 rounded text-[10px] font-mono border transition-all ${
                isLight ? 'bg-slate-100 border-slate-300 text-slate-700' : 'bg-white/5 border-white/10 text-cyan-400'
              }`}
              title="Camera Mode [C]"
            >
              <Video className="w-3.5 h-3.5" />
              <span className="hidden lg:inline capitalize">{cameraMode}</span>
            </button>

            {/* Sound Toggle */}
            <button
              onClick={toggleSound}
              className={`p-1.5 rounded border transition-all ${
                isMuted 
                  ? 'bg-red-500/20 text-red-500 border-red-400/40' 
                  : isLight
                  ? 'bg-slate-100 border-slate-300 text-slate-700'
                  : 'bg-white/5 border-white/10 text-cyan-400'
              }`}
              title="Audio On/Off"
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            </button>

            {/* Controls Help */}
            <button
              onClick={() => setShowControlsGuide((p) => !p)}
              className={`p-1.5 rounded border transition-all ${
                isLight ? 'bg-slate-100 border-slate-300 text-slate-700' : 'bg-white/5 border-white/10 text-white/60'
              }`}
              title="Controls [H]"
            >
              <HelpCircle className="w-3.5 h-3.5" />
            </button>

            {/* Collab CTA */}
            <button
              onClick={() => { sound.playClick(); onOpenCollaborate(); }}
              className="flex items-center gap-1.5 px-3 py-1 text-white font-mono font-black text-[11px] uppercase tracking-wider shadow-lg hover:scale-105 active:scale-95 transition-all"
              style={{
                clipPath: 'polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%)',
                background: 'linear-gradient(135deg, #E82626, #FF3D9A)'
              }}
            >
              <Flag className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">COLLAB</span>
            </button>
          </div>
        </div>
      </header>

      {/* ==============================================================
          GRAPHICS SETTINGS MODAL
          ============================================================== */}
      <AnimatePresence>
        {showPerfSettings && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className={`pointer-events-auto absolute top-16 right-6 z-40 p-4 rounded-xl border shadow-2xl w-60 backdrop-blur-xl ${
              isLight ? 'bg-white/98 border-slate-300 text-slate-800' : 'bg-[#0E1322]/98 border-white/15 text-white'
            }`}
          >
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-200 dark:border-white/10">
              <span className="flex items-center gap-1.5 text-xs font-mono font-bold">
                <Sliders className="w-3.5 h-3.5 text-red-500" /> GRAPHICS PRESET
              </span>
              <button onClick={() => setShowPerfSettings(false)} className="text-[10px] font-mono opacity-50 hover:opacity-100">✕</button>
            </div>
            <div className="grid grid-cols-3 gap-1.5 mb-2 font-mono text-xs">
              {['low', 'medium', 'high'].map((q) => (
                <button
                  key={q}
                  onClick={() => { sound.playClick(); onSelectQuality(q); }}
                  className={`py-1.5 rounded capitalize font-bold transition-all ${
                    quality === q
                      ? 'bg-red-500 text-white shadow-sm'
                      : isLight ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-white/5 text-[#94A3B8] hover:bg-white/10'
                  }`}
                >
                  {q}
                </button>
              ))}
            </div>
            <div className="text-[10px] font-mono opacity-50 space-y-0.5">
              <div>• Low: 60+ FPS (No shadows)</div>
              <div>• Med: Balanced soft shadows</div>
              <div>• High: Full PCF Soft Shadows</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==============================================================
          2. END-OF-ROAD PORTFOLIO ENTRY GATEWAY
          ============================================================== */}
      <AnimatePresence>
        {telemetry.isParked && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 pointer-events-auto bg-black/45 backdrop-blur-[2px]"
          >
            <motion.div
              initial={{ scale: 0.88, opacity: 0, y: 25 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.88, opacity: 0, y: 25 }}
              transition={{ type: 'spring', damping: 20, stiffness: 220 }}
              className="max-w-xl w-full my-auto"
            >
              <div className="animated-sunset-card relative rounded-2xl border border-white/30 backdrop-blur-2xl p-7 sm:p-9 flex flex-col items-center text-center shadow-[0_25px_60px_rgba(0,0,0,0.6),0_0_50px_rgba(244,63,94,0.35)] overflow-hidden transition-all">
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-white/50 to-transparent shadow-[0_0_12px_#FFFFFF]" />

                <div className="flex flex-col items-center gap-1.5 mb-4">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/30 shadow-md">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-85" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-white shadow-[0_0_8px_#ffffff]" />
                    </span>
                    <span className="text-[11px] font-mono font-black tracking-widest uppercase text-white force-white drop-shadow-sm">
                      PORTFOLIO GATEWAY
                    </span>
                  </div>
                  <div className="text-[11px] sm:text-xs font-mono font-black tracking-widest uppercase text-white force-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
                    END OF THE ROAD
                  </div>
                </div>

                <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-black tracking-tight uppercase leading-tight mt-1 mb-3 text-white force-white drop-shadow-[0_3px_12px_rgba(0,0,0,0.6)]">
                  THE JOURNEY ENDS HERE. <br />
                  THE NEXT WORLD STARTS WITH US.
                </h2>

                <p className="text-xs sm:text-sm font-sans max-w-md mx-auto mb-6 leading-relaxed text-white force-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.55)]">
                  Enter the portfolio to explore About Us, Games, and Team.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full">
                  <button
                    onClick={() => {
                      sound.playClick();
                      onOpenExplore(DESTINATIONS[0]);
                    }}
                    className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-display font-black text-xs uppercase tracking-wider bg-black/55 hover:bg-black/75 backdrop-blur-md text-white force-white border border-white/35 hover:border-white shadow-[0_8px_25px_rgba(0,0,0,0.45)] hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4 text-white" />
                    <span className="text-white force-white">Explore Studio Portfolio</span>
                    <ChevronRight className="w-4 h-4 text-white" />
                  </button>

                  <button
                    onClick={() => {
                      sound.playClick();
                      if (onRestartDrive) onRestartDrive();
                    }}
                    className="w-full sm:w-auto px-5 py-3.5 rounded-xl font-mono font-black text-xs uppercase tracking-wider bg-white/20 hover:bg-white/30 backdrop-blur-md text-white force-white border border-white/35 hover:border-white shadow-xl transition-all flex items-center justify-center gap-2 hover:scale-105 active:scale-95"
                    title="Restart Driving from Start of Boulevard [R]"
                  >
                    <RotateCcw className="w-3.5 h-3.5 text-white" />
                    <span className="text-white force-white">Drive Again [R]</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mid-way Checkpoint Alert Banner (Sectors 01-03 while driving) */}
      <div className="flex-1 flex items-center justify-center pointer-events-none px-4">
        <AnimatePresence>
          {!telemetry.isParked &&
            telemetry.inRange &&
            telemetry.nearestDest && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: -30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 30 }}
              transition={{ type: 'spring', damping: 14, stiffness: 220 }}
              className="pointer-events-auto cursor-pointer"
              onClick={() => {
                sound.playClick();
                onOpenExplore(telemetry.nearestDest);
              }}
            >
              <div 
                className="relative p-1 shadow-2xl"
                style={{
                  clipPath: 'polygon(16px 0, 100% 0, calc(100% - 16px) 100%, 0 100%)',
                  background: `linear-gradient(135deg, #E82626, ${telemetry.nearestDest.color}, #00D5D8)`
                }}
              >
                <div 
                  className={`px-6 py-4 flex items-center gap-5 backdrop-blur-2xl ${
                    isLight ? 'bg-white/95 text-slate-900' : 'bg-[#0A101E]/95 text-white'
                  }`}
                  style={{
                    clipPath: 'polygon(14px 0, 100% 0, calc(100% - 14px) 100%, 0 100%)'
                  }}
                >
                  <div 
                    className="w-14 h-14 flex flex-col items-center justify-center font-black text-white shadow-lg shrink-0"
                    style={{
                      clipPath: 'polygon(6px 0, 100% 0, calc(100% - 6px) 100%, 0 100%)',
                      backgroundColor: telemetry.nearestDest.color
                    }}
                  >
                    <span className="text-[9px] font-mono opacity-80 leading-none">SECTOR</span>
                    <span className="text-2xl font-display leading-tight">{telemetry.nearestDest.code}</span>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-[10px] font-mono font-black tracking-widest uppercase text-red-500 animate-pulse">
                        CHECKPOINT REACHED
                      </span>
                      <span className="px-1.5 py-0.2 rounded text-[8px] font-black font-mono bg-emerald-500 text-white">
                        UNLOCKED
                      </span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-display font-black tracking-tight uppercase">
                      {telemetry.nearestDest.name}
                    </h2>
                    <p className={`text-xs font-sans mt-0.5 max-w-sm ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                      {telemetry.nearestDest.tagline}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 pl-4 border-l border-slate-300 dark:border-white/15">
                    <kbd className={`hidden sm:inline-block px-2.5 py-1 rounded font-mono text-xs font-black border ${
                      isLight ? 'bg-slate-100 text-slate-800 border-slate-300' : 'bg-white/10 text-white border-white/20'
                    }`}>
                      PRESS [E]
                    </kbd>
                    <button 
                      className="px-4 py-2 font-display font-black text-xs uppercase tracking-wider text-white shadow-lg flex items-center gap-1.5 hover:scale-105 transition-transform"
                      style={{
                        clipPath: 'polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%)',
                        background: `linear-gradient(135deg, ${telemetry.nearestDest.color}, #E82626)`
                      }}
                    >
                      <span>ENTER</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ==============================================================
          CONTROLS GUIDE MODAL
          ============================================================== */}
      <AnimatePresence>
        {showControlsGuide && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="pointer-events-auto absolute inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4"
            onClick={() => setShowControlsGuide(false)}
          >
            <div 
              className={`p-6 sm:p-8 rounded-2xl max-w-md w-full shadow-2xl border ${
                isLight ? 'bg-white border-slate-300 text-slate-900' : 'bg-[#0E1424] border-white/20 text-white'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-200 dark:border-white/10">
                <div className="flex items-center gap-2">
                  <Flag className="w-5 h-5 text-red-500" />
                  <h4 className="font-display font-black text-base tracking-wider uppercase">ARCADE RACING CONTROLS</h4>
                </div>
                <button onClick={() => setShowControlsGuide(false)} className="text-xs font-mono px-2 py-1 rounded bg-slate-200 dark:bg-white/10">ESC</button>
              </div>

              <div className="space-y-2.5 font-mono text-xs">
                <div className={`flex items-center justify-between p-2 rounded ${isLight ? 'bg-slate-100' : 'bg-white/5'}`}>
                  <span>Accelerate Forward</span>
                  <span className="font-bold text-red-500">[W] or [↑]</span>
                </div>
                <div className={`flex items-center justify-between p-2 rounded ${isLight ? 'bg-slate-100' : 'bg-white/5'}`}>
                  <span>Brake / Reverse Gear</span>
                  <span className="font-bold text-red-500">[S] or [↓]</span>
                </div>
                <div className={`flex items-center justify-between p-2 rounded ${isLight ? 'bg-slate-100' : 'bg-white/5'}`}>
                  <span>Steer & Lane Shift</span>
                  <span className="font-bold text-cyan-500">[A] / [D]</span>
                </div>
                <div className={`flex items-center justify-between p-2 rounded ${isLight ? 'bg-slate-100' : 'bg-white/5'}`}>
                  <span>Handbrake Drift</span>
                  <span className="font-bold text-pink-500">[SPACEBAR]</span>
                </div>
                <div className={`flex items-center justify-between p-2 rounded ${isLight ? 'bg-slate-100' : 'bg-white/5'}`}>
                  <span>Reset / Restart Car</span>
                  <span className="font-bold text-amber-500">[R]</span>
                </div>
                <div className={`flex items-center justify-between p-2 rounded ${isLight ? 'bg-slate-100' : 'bg-white/5'}`}>
                  <span>Open Landmark Dossier</span>
                  <span className="font-bold text-purple-400">[E]</span>
                </div>
                <div className={`flex items-center justify-between p-2 rounded ${isLight ? 'bg-slate-100' : 'bg-white/5'}`}>
                  <span>Cycle Camera View</span>
                  <span className="font-bold text-emerald-400">[C]</span>
                </div>
              </div>

              <button
                onClick={() => setShowControlsGuide(false)}
                className="w-full mt-5 py-2.5 rounded-xl font-display font-black text-xs uppercase tracking-wider text-white shadow-lg"
                style={{ background: 'linear-gradient(135deg, #E82626, #FF3D9A)' }}
              >
                Drive Retro Red Hatchback
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==============================================================
          3. BOTTOM RACING TELEMETRY (ANGLED SPEEDOMETER & TACTICAL RADAR)
          ============================================================== */}
      <footer className="pointer-events-auto flex items-end justify-between gap-4 p-3 sm:p-5">

        {/* Bottom Left: Speedometer & Tachometer Rev Meter */}
        <div 
          className={`backdrop-blur-xl border p-4 shadow-2xl flex flex-col gap-2 transition-all ${
            isLight ? 'bg-white/95 border-slate-300 text-slate-800' : 'bg-[#090E1A]/95 border-white/15 text-white'
          }`}
          style={{
            clipPath: 'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)'
          }}
        >
          {/* Top Row: Speed and Gear */}
          <div className="flex items-center gap-4">
            {/* Big Numeric Speed */}
            <div className="flex items-baseline gap-1">
              <span className="font-display font-black text-4xl sm:text-5xl tracking-tighter leading-none text-red-500">
                {telemetry.mph}
              </span>
              <span className="font-mono text-[10px] font-black uppercase opacity-60">MPH</span>
            </div>

            {/* Gear Box */}
            <div className="flex flex-col items-center">
              <span className="text-[8px] font-mono opacity-50 uppercase">GEAR</span>
              <div className={`w-9 h-9 rounded flex items-center justify-center font-display font-black text-lg border ${
                telemetry.gear === 'P' ? 'bg-cyan-500/20 text-cyan-400 border-cyan-400/40 animate-pulse' :
                telemetry.gear === 'R' ? 'bg-red-500/20 text-red-500 border-red-500/40' :
                telemetry.gear === 'D' ? 'bg-emerald-500/20 text-emerald-500 border-emerald-500/40' :
                'bg-amber-500/20 text-amber-500 border-amber-500/40'
              }`}>
                {telemetry.gear}
              </div>
            </div>

            {/* Live Autopilot / Position Status */}
            <div className="flex flex-col font-mono text-[10px] pl-2 border-l border-slate-300 dark:border-white/10">
              <div className="flex items-center gap-1.5">
                <span className="opacity-50">STATUS:</span>
                {telemetry.isParked ? (
                  <span className="px-1.5 py-0.2 rounded font-black bg-cyan-500 text-white">
                    PARKED
                  </span>
                ) : isAutopilot ? (
                  <span className="px-1.5 py-0.2 rounded font-black bg-cyan-500 text-white animate-pulse">
                    AUTOPILOT
                  </span>
                ) : (
                  <span className="font-bold text-emerald-500">MANUAL</span>
                )}
              </div>
              <div className="mt-0.5 opacity-60">
                Z: {Math.round(telemetry.zPos)}m
              </div>
            </div>
          </div>

          {/* Tachometer Rev Bars (Racing Shift Light) */}
          <div className="flex items-center gap-1 pt-1">
            {Array.from({ length: revBars }).map((_, i) => {
              const active = i < activeRevBars;
              const isRedLine = i >= revBars - 3;
              const barColor = isRedLine ? '#E82626' : (i >= revBars - 6 ? '#FFAA00' : '#00D5D8');
              return (
                <div
                  key={i}
                  className="w-3.5 sm:w-4 h-2 rounded-xs transition-all duration-75"
                  style={{
                    backgroundColor: active ? barColor : (isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)'),
                    boxShadow: active && isRedLine ? '0 0 6px #E82626' : 'none'
                  }}
                />
              );
            })}
          </div>
        </div>

        {/* Bottom Right: Tactical Mini-Map Radar */}
        <div 
          className={`backdrop-blur-xl border p-3 shadow-2xl flex flex-col items-center transition-all ${
            isLight ? 'bg-white/95 border-slate-300 text-slate-800' : 'bg-[#090E1A]/95 border-white/15 text-white'
          }`}
          style={{
            clipPath: 'polygon(16px 0, 100% 0, 100% 100%, 0 100%, 0 16px)'
          }}
        >
          <div className="flex items-center justify-between w-full mb-1 px-1">
            <span className="flex items-center gap-1 text-[9px] font-mono font-bold opacity-60">
              <Compass className="w-3 h-3 text-red-500" /> RADAR GPS
            </span>
            <span className="text-[9px] font-mono font-black text-red-500">BOULEVARD</span>
          </div>

          {/* Radar Highway Screen */}
          <div 
            className={`relative w-32 sm:w-36 rounded border overflow-hidden p-1 flex justify-center ${
              isLight ? 'bg-slate-100 border-slate-300' : 'bg-[#050810] border-white/15'
            }`}
            style={{ height: `${mapHeight}px` }}
          >
            {/* Ocean Strip (Left) */}
            <div className="absolute left-0 top-0 bottom-0 w-7 bg-gradient-to-r from-cyan-500/30 to-transparent pointer-events-none" />

            {/* Highway Road */}
            <div className={`absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-6 border-x ${
              isLight ? 'bg-slate-200 border-slate-300' : 'bg-[#121622] border-white/20'
            }`}>
              <div className="w-0.5 h-full mx-auto bg-amber-400/80" />
            </div>

            {/* Checkpoint Pins */}
            {DESTINATIONS.map((dest) => {
              const destYNorm = Math.max(0, Math.min(1, (dest.targetZ - mapMaxZ) / (mapMinZ - mapMaxZ)));
              const destTop = destYNorm * (mapHeight - 16);
              const isSelected = telemetry.nearestDest?.id === dest.id;

              return (
                <button
                  key={dest.id}
                  onClick={() => {
                    sound.playClick();
                    onSelectDestination(dest);
                  }}
                  className="absolute right-2 z-10 -translate-y-1/2 flex items-center gap-1 group"
                  style={{ top: `${destTop}px` }}
                  title={`Cruise to ${dest.name}`}
                >
                  <span 
                    className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[8px] font-black font-mono text-white transition-all ${
                      isSelected ? 'ring-2 ring-white scale-125' : 'opacity-80 group-hover:scale-110'
                    }`}
                    style={{ backgroundColor: dest.color }}
                  >
                    {dest.code}
                  </span>
                </button>
              );
            })}

            {/* Red Car Blip on GPS */}
            <div 
              className="absolute left-1/2 -translate-x-1/2 z-20 transition-all duration-100"
              style={{ top: `${carMapTop}px` }}
            >
              <div className="relative flex items-center justify-center">
                <span className="animate-ping absolute w-4 h-4 rounded-full bg-red-500 opacity-60" />
                <span className="w-3 h-3 rounded-full bg-red-600 border-2 border-white shadow-[0_0_8px_#E82626]" />
              </div>
            </div>
          </div>

          <div className="text-[8px] font-mono font-bold opacity-50 mt-1 uppercase">
            CLICK PIN TO AUTOPILOT
          </div>
        </div>
      </footer>
    </div>
  );
};
