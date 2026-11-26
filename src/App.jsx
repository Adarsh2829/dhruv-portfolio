import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ThreeCityScene } from './three/ThreeCityScene';
import { DriveHUD } from './components/DriveHUD';
import { DestinationOverlayModal } from './components/DestinationOverlayModal';
import { CollaborateModal } from './components/CollaborateModal';
import { DESTINATIONS } from './data/destinations';
import { STUDIO } from './data/studioData';
import { sound } from './utils/audio';
import { Sparkles, Palmtree, Car, ChevronRight, Sun, Moon } from 'lucide-react';

export function App() {
  // 1. Theme state (Light Mode: Tropical Day vs Dark Mode: Neon Night)
  const [themeMode, setThemeMode] = useState(() => {
    const saved = localStorage.getItem('northstar_theme');
    if (saved === 'light' || saved === 'dark') return saved;
    // Default to Light Mode (Tropical Day) or OS preference
    return 'light';
  });

  // 2. Graphics quality state (Low | Medium | High)
  const [quality, setQuality] = useState(() => {
    const saved = localStorage.getItem('northstar_quality');
    if (saved === 'low' || saved === 'medium' || saved === 'high') return saved;
    if (typeof window !== 'undefined' && (window.innerWidth < 768 || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4))) {
      return 'medium';
    }
    return 'high';
  });

  // Sync theme with DOM and localStorage
  useEffect(() => {
    localStorage.setItem('northstar_theme', themeMode);
    const root = document.documentElement;
    if (themeMode === 'light') {
      root.classList.add('light');
      root.classList.remove('dark');
      root.setAttribute('data-theme', 'light');
    } else {
      root.classList.add('dark');
      root.classList.remove('light');
      root.setAttribute('data-theme', 'dark');
    }
  }, [themeMode]);

  const handleToggleTheme = () => {
    sound.playClick();
    setThemeMode((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleSelectQuality = (q) => {
    sound.playClick();
    setQuality(q);
    localStorage.setItem('northstar_quality', q);
  };

  // 3. Navigation & Driving states
  const [cameraMode, setCameraMode] = useState('chase'); // 'chase' | 'cinematic' | 'close'
  const [telemetry, setTelemetry] = useState({
    mph: 0,
    gear: 'N',
    zPos: 15,
    nearestDest: null,
    inRange: false,
    fps: 60,
    isParked: false
  });
  const [autopilotTarget, setAutopilotTarget] = useState(null);

  // 4. Overlay Modals
  const [activeExploredDestination, setActiveExploredDestination] = useState(null);
  const [isExploreModalOpen, setIsExploreModalOpen] = useState(false);
  const [isCollaborateModalOpen, setIsCollaborateModalOpen] = useState(false);

  // 5. Cinematic Intro state
  const [isIntroPlaying, setIsIntroPlaying] = useState(true);

  // Throttled telemetry updates from 3D scene
  const handleTelemetryUpdate = useCallback((data) => {
    setTelemetry(data);
  }, []);

  // Handle Autopilot destination select
  const handleSelectDestination = (dest) => {
    sound.playClick();
    setAutopilotTarget(dest);
    setIsIntroPlaying(false);
  };

  // Cycle camera views
  const handleToggleCamera = () => {
    sound.playClick();
    setCameraMode((prev) => {
      if (prev === 'chase') return 'cinematic';
      if (prev === 'cinematic') return 'close';
      return 'chase';
    });
  };

  // Open destination detailed portfolio drawer
  const handleOpenExplore = (dest) => {
    sound.playClick();
    setActiveExploredDestination(dest);
    setIsExploreModalOpen(true);
  };

  // Switch destination inside overlay modal
  const handleSwitchModalDestination = (dest) => {
    sound.playClick();
    setActiveExploredDestination(dest);
    setAutopilotTarget(DESTINATIONS.find((destination) => destination.id === dest.id) ? dest : null);
  };

  // Skip cinematic intro to drive immediately
  const handleStartDriving = () => {
    sound.ensureContext();
    sound.playClick();
    setIsIntroPlaying(false);
  };

  // Restart / Reset drive handler
  const handleRestartDrive = () => {
    sound.playClick();
    setAutopilotTarget(null);
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'r' }));
  };

  const isLight = themeMode === 'light';

  return (
    <div className={`relative w-screen h-screen overflow-hidden font-sans select-none transition-colors duration-700 ${
      isLight ? 'bg-[#F4F1EA] text-slate-800' : 'bg-[#070D18] text-white'
    }`}>
      
      {/* ==============================================================
          1. REAL-TIME 3D WEBGL CITY & VEHICLE CANVAS
          ============================================================== */}
      <ThreeCityScene
        activeDestination={activeExploredDestination}
        isModalOpen={isExploreModalOpen || isCollaborateModalOpen}
        onDestinationReach={(dest) => {
          // Destination reached - strictly no unwanted chimes
        }}
        cameraMode={cameraMode}
        themeMode={themeMode}
        quality={quality}
        onTelemetryUpdate={handleTelemetryUpdate}
        autopilotTarget={autopilotTarget}
        isIntroPlaying={isIntroPlaying}
        onIntroComplete={() => setIsIntroPlaying(false)}
        onJourneyReset={() => {
          setAutopilotTarget(null);
        }}
      />

      {/* ==============================================================
          2. FLOATING DRIVING HUD & GPS CONTROLS
          ============================================================== */}
      <DriveHUD
        telemetry={telemetry}
        activeDestination={activeExploredDestination}
        onSelectDestination={handleSelectDestination}
        cameraMode={cameraMode}
        onToggleCamera={handleToggleCamera}
        themeMode={themeMode}
        onToggleTheme={handleToggleTheme}
        quality={quality}
        onSelectQuality={handleSelectQuality}
        onOpenExplore={handleOpenExplore}
        onOpenCollaborate={() => setIsCollaborateModalOpen(true)}
        onRestartDrive={handleRestartDrive}
        isAutopilot={Boolean(autopilotTarget)}
      />

      {/* ==============================================================
          3. CINEMATIC INTRO BANNER (0-7s or until visitor starts driving)
          ============================================================== */}
      <AnimatePresence>
        {isIntroPlaying && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className={`pointer-events-none absolute inset-0 z-40 flex flex-col items-center justify-center p-6 ${
              isLight
                ? 'bg-gradient-to-t from-white/90 via-white/40 to-white/70'
                : 'bg-gradient-to-t from-black/85 via-black/40 to-black/70'
            }`}
          >
            <motion.div
              initial={{ y: 25, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-center max-w-2xl"
            >
              <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full backdrop-blur-md border mb-4 text-xs font-mono font-bold tracking-wider ${
                isLight
                  ? 'bg-cyan-100/90 text-cyan-800 border-cyan-300'
                  : 'bg-white/10 text-cyan-300 border-white/20'
              }`}>
                <Palmtree className="w-4 h-4 text-emerald-400" />
                <span>MIAMI 3D RALLY</span>
              </div>

              <h1 className={`text-4xl sm:text-6xl md:text-7xl font-display font-black tracking-tight mb-8 ${
                isLight ? 'text-slate-900' : 'text-white'
              }`}>
                DRIVE THROUGH <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-pink-500 to-cyan-400">
                  OUR WORLD
                </span>
              </h1>

              <div className="pointer-events-auto flex items-center justify-center gap-4">
                <button
                  onClick={handleStartDriving}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-red-500 via-pink-500 to-cyan-500 text-white font-bold text-sm uppercase tracking-wider shadow-2xl shadow-red-500/40 hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
                >
                  <Car className="w-4 h-4" />
                  <span>Take the Wheel [Drive]</span>
                </button>

                <button
                  onClick={() => handleSelectDestination(DESTINATIONS[0])}
                  className={`px-5 py-3 rounded-xl backdrop-blur-md border font-mono text-xs uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                    isLight
                      ? 'bg-white/80 border-slate-300 text-slate-800 hover:bg-white'
                      : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
                  }`}
                >
                  <span>Autopilot to HQ</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className={`mt-8 flex items-center justify-center gap-6 font-mono text-xs ${
                isLight ? 'text-slate-500' : 'text-[#94A3B8]'
              }`}>
                <span>[W/A/S/D] Drive</span>
                <span>â€¢</span>
                <span>[SPACE] Drift</span>
                <span>â€¢</span>
                <span>[R] Reset</span>
                <span>â€¢</span>
                <span>[C] Camera</span>
                <span>â€¢</span>
                <span>[E] Explore</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==============================================================
          4. DESTINATION PORTFOLIO DRAWER MODAL
          ============================================================== */}
      <DestinationOverlayModal
        isOpen={isExploreModalOpen}
        destination={activeExploredDestination}
        onClose={() => setIsExploreModalOpen(false)}
        onSwitchDestination={handleSwitchModalDestination}
        themeMode={themeMode}
        onToggleTheme={handleToggleTheme}
      />

      {/* ==============================================================
          5. LET'S COLLABORATE MODAL
          ============================================================== */}
      <CollaborateModal
        isOpen={isCollaborateModalOpen}
        onClose={() => setIsCollaborateModalOpen(false)}
      />
    </div>
  );
}

export default App;
