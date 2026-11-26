import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Atom, BookOpen, Cpu, FlaskConical, Play, ScanLine } from 'lucide-react';
import { sound } from '../utils/audio';

const GAMES = [
  {
    id: 'safe-haven',
    title: 'Safe Haven',
    eyebrow: '01 / MEDIEVAL FANTASY',
    platform: 'UNITY 6 Â· URP Â· 3D ADVENTURE',
    link: 'https://varadpimple.itch.io/safe-haven',
    images: [
      '/images/games/safe-haven-1.png',
      '/images/games/safe-haven-2.png',
      '/images/games/safe-haven-3.png',
      '/images/games/safe-haven-4.png'
    ],
    paragraphs: [
      'Safe Haven is a customized 3D fantasy adventure game set in an immersive medieval kingdom environment, developed using Unity 6 (URP). The game features a richly detailed fantasy world, complete with atmospheric environments, visual effects, and themed assets that create an engaging gameplay experience.',
      'The project incorporates a custom player character with integrated animations, a dedicated Animator Controller, and interactive gameplay mechanics. Additional development includes customized camera controls, user interface elements, menus, and interactive components designed to enhance navigation and the overall player experience.',
      'Combining an immersive fantasy setting with custom character integration and gameplay systems, Safe Haven delivers an interactive 3D gaming experience focused on exploration, movement, and player engagement.'
    ],
    palette: {
      text: '#F5C99C',
      accent: '#E58B4C',
      accentSoft: 'rgba(229, 139, 76, 0.22)',
      backdrop: 'radial-gradient(ellipse at 8% 0%, rgba(168, 83, 42, 0.28), transparent 48%), radial-gradient(ellipse at 90% 92%, rgba(110, 61, 38, 0.35), transparent 45%), linear-gradient(145deg, #211713 0%, #171311 56%, #211914 100%)',
      frame: 'rgba(128, 76, 48, 0.34)'
    }
  },
  {
    id: 'journey-of-us',
    title: 'The Journey of Us',
    eyebrow: '02 / NIGHTTIME EXPLORATION',
    platform: 'WINDOWS Â· 3D EXPLORATION Â· ITCH.IO',
    link: 'https://varadpimple.itch.io/the-journey-of-us',
    images: [
      '/images/games/journey-of-us-1.png',
      '/images/games/journey-of-us-2.png',
      '/images/games/journey-of-us-3.png',
      '/images/games/journey-of-us-4.png',
      '/images/games/journey-of-us-5.png'
    ],
    paragraphs: [
      'The Journey of Us is a short 3D exploration and adventure game developed entirely by me using Unity. The game is set in a dreamy, atmospheric forest environment designed to create a calm and immersive exploration experience. Players explore the forest, discover and collect seven scattered letters, and gradually unravel a mysterious, emotionally driven story through their messages.',
      'The game features interactive collectible mechanics and custom pop-up storytelling elements that reveal the narrative as players progress. All game development, level design, environment setup, gameplay implementation, UI, and storytelling elements were created by me, while the 3D assets and character models were imported from the Unity Asset Store.',
      'The game was officially released on July 25, 2025, for Windows and is available on itch.io.'
    ],
    palette: {
      text: '#AEBFFF',
      accent: '#8C9CFF',
      accentSoft: 'rgba(113, 127, 255, 0.24)',
      backdrop: 'radial-gradient(ellipse at 12% 0%, rgba(38, 62, 146, 0.42), transparent 48%), radial-gradient(ellipse at 88% 92%, rgba(73, 44, 115, 0.34), transparent 46%), linear-gradient(145deg, #080F2B 0%, #0B142A 53%, #101624 100%)',
      frame: 'rgba(77, 100, 180, 0.36)'
    }
  }
];

const AMBIENT_PARTICLES = [
  { left: '7%', top: '26%', duration: 5.5, delay: 0 },
  { left: '19%', top: '78%', duration: 6.8, delay: 1.3 },
  { left: '43%', top: '13%', duration: 7.2, delay: 0.7 },
  { left: '68%', top: '84%', duration: 5.9, delay: 1.8 },
  { left: '91%', top: '37%', duration: 6.4, delay: 0.4 }
];

const NEXOAR_IMAGES = [
  { src: '/images/games/WhatsApp%20Image%202026-11-25%20at%2010.16.13%20PM.jpeg', alt: 'NEXoAR medicinal plant textbook scan with an interactive 3D aloe vera model', label: 'Medicinal plant scan', group: 'SMART BOOKS' },
  { src: '/images/games/neo%202.jpeg', alt: 'NEXoAR augmented reality human skeleton model over a textbook', label: 'Skeletal model', group: 'SMART BOOKS' },
  { src: '/images/games/neo%205.jpeg', alt: 'NEXoAR neem textbook page with an interactive 3D medicinal plant', label: 'Neem model', group: 'SMART BOOKS' },
  { src: '/images/games/neo%206.jpeg', alt: 'NEXoAR interactive skull model with anatomy controls', label: 'Anatomy model', group: 'VIRTUAL LABS' },
  { src: '/images/games/neo%203.jpeg', alt: 'NEXoAR virtual breadboard circuit assembly', label: 'Circuit assembly', group: 'VIRTUAL LABS' },
  { src: '/images/games/neo%204.jpeg', alt: 'NEXoAR breadboard circuit with diode telemetry and power readings', label: 'Diode telemetry', group: 'VIRTUAL LABS' }
];

const VR_PROJECTS = {
  aladdin: ['/images/games/Screenshot%202026-11-21%20155549.png'],
  kalaa: [
    '/images/games/Screenshot%202026-11-26%20122833.png',
    '/images/games/Screenshot%202026-11-26%20122855.png',
    '/images/games/Screenshot%202026-11-26%20122909.png',
    '/images/games/Screenshot%202026-11-26%20122946.png',
    '/images/games/Screenshot%202026-11-26%20122956.png',
    '/images/games/Screenshot%202026-11-26%20123011.png',
    '/images/games/Screenshot%202026-11-26%20123017.png',
    '/images/games/Screenshot%202026-11-26%20123023.png',
    '/images/games/Screenshot%202026-11-26%20123039.png',
    '/images/games/Screenshot%202026-11-26%20123051.png',
    '/images/games/Screenshot%202026-11-26%20123115.png'
  ],
  desertSafari: ['/images/games/desert.jpeg']
};

export const FeaturedGames = () => {
  const [activeGameId, setActiveGameId] = useState(GAMES[0].id);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedNexoImage, setSelectedNexoImage] = useState(0);
  const [selectedVrImages, setSelectedVrImages] = useState({ aladdin: 0, kalaa: 0, desertSafari: 0 });
  const [kalaaVideoActive, setKalaaVideoActive] = useState(false);
  const activeGame = GAMES.find((game) => game.id === activeGameId) || GAMES[0];

  const selectGame = (gameId) => {
    if (gameId === activeGameId) return;
    sound.playClick();
    setSelectedImage(0);
    setActiveGameId(gameId);
  };

  const selectImage = (index) => {
    if (index === selectedImage) return;
    sound.playClick();
    setSelectedImage(index);
  };

  const renderVrGallery = (projectId, images, title, accent) => (
    <div className="min-w-0">
      <div className="relative overflow-hidden rounded-2xl border bg-black/35 p-2 shadow-[0_28px_90px_rgba(0,0,0,0.4)] backdrop-blur-xl sm:rounded-3xl sm:p-3" style={{ borderColor: accent }}>
        <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-xl bg-[#070916] sm:rounded-2xl">
          <AnimatePresence mode="wait">
            <motion.img
              key={images[selectedVrImages[projectId]]}
              src={images[selectedVrImages[projectId]]}
              alt={`${title} project image ${selectedVrImages[projectId] + 1}`}
              className="h-full w-full object-contain"
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            />
          </AnimatePresence>
          <span className="pointer-events-none absolute bottom-3 right-3 rounded-full border border-white/25 bg-black/85 px-3 py-1.5 font-mono text-[10px] font-semibold tracking-wider text-white backdrop-blur-md">
            {String(selectedVrImages[projectId] + 1).padStart(2, '0')} <span className="text-white/80">/</span> {String(images.length).padStart(2, '0')}
          </span>
          <span className="pointer-events-none absolute left-2 top-2 h-4 w-4 border-l border-t" style={{ borderColor: accent }} />
          <span className="pointer-events-none absolute right-2 top-2 h-4 w-4 border-r border-t" style={{ borderColor: accent }} />
          <span className="pointer-events-none absolute bottom-2 left-2 h-4 w-4 border-b border-l" style={{ borderColor: accent }} />
          <span className="pointer-events-none absolute bottom-2 right-2 h-4 w-4 border-b border-r" style={{ borderColor: accent }} />
        </div>
      </div>
      {images.length > 1 && <div className="mt-3 grid grid-cols-3 gap-2 sm:mt-4 sm:grid-cols-5 sm:gap-3">
        {images.map((image, index) => (
          <button
            key={image}
            type="button"
            onClick={() => {
              if (selectedVrImages[projectId] === index) return;
              sound.playClick();
              setSelectedVrImages((current) => ({ ...current, [projectId]: index }));
            }}
            aria-label={`Show ${title} project image ${index + 1}`}
            aria-pressed={selectedVrImages[projectId] === index}
            className="group relative aspect-video overflow-hidden rounded-lg border bg-black/35 p-0.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 sm:rounded-xl sm:p-1"
            style={{
              borderColor: selectedVrImages[projectId] === index ? accent : 'rgba(255,255,255,0.14)',
              boxShadow: selectedVrImages[projectId] === index ? `0 0 20px ${accent}45` : 'none'
            }}
          >
            <img src={image} alt="" loading="lazy" className="h-full w-full rounded-md object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:rounded-lg" />
            <span className="sr-only">Project image {index + 1}</span>
          </button>
        ))}
      </div>}
    </div>
  );

  return (
    <>
    <section className="showcase-section relative isolate min-h-[calc(100vh-65px)] overflow-hidden bg-[#111] text-white">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeGame.id}
          aria-hidden="true"
          className="absolute inset-0 -z-20"
          style={{ background: activeGame.palette.backdrop }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
        />
      </AnimatePresence>

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-40"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'linear-gradient(to bottom, black, transparent 80%)'
        }}
      />

      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        {AMBIENT_PARTICLES.map((particle, index) => (
          <motion.span
            key={`${activeGame.id}-particle-${index}`}
            className="absolute h-1.5 w-1.5 rounded-full"
            style={{
              left: particle.left,
              top: particle.top,
              backgroundColor: activeGame.palette.accent,
              boxShadow: `0 0 16px 4px ${activeGame.palette.accentSoft}`
            }}
            animate={{ y: [0, -18, 5, 0], opacity: [0.24, 0.8, 0.36, 0.24], scale: [0.8, 1.15, 0.9, 0.8] }}
            transition={{ duration: particle.duration, delay: particle.delay, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-9 sm:px-7 sm:pt-12 lg:px-10 lg:pb-20 lg:pt-14">
        <header className="mb-8 flex flex-col gap-6 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-9" style={{ backgroundColor: activeGame.palette.accent }} />
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.28em] text-[#E2E8F0]">PAGE 02 / SHOWCASE</p>
            </div>
            <h1 className="font-display text-3xl font-black tracking-tight text-white sm:text-5xl">Worlds to explore.</h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#E2E8F0] sm:text-base">Two distinct adventures, each made to be experienced.</p>
          </div>

          <div
            role="tablist"
            aria-label="Choose a game"
            className="flex w-full max-w-xl rounded-2xl border border-white/10 bg-black/25 p-1.5 shadow-xl backdrop-blur-xl sm:w-auto"
          >
            {GAMES.map((game, index) => {
              const isActive = game.id === activeGame.id;
              return (
                <button
                  key={game.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => selectGame(game.id)}
                  className={`relative flex-1 rounded-xl px-3 py-3 text-left transition-colors sm:min-w-48 sm:px-4 ${
                    isActive ? 'text-[#FFFFFF]' : 'text-[#D8E2F0] hover:text-[#FFFFFF]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-game-tab"
                      className="absolute inset-0 rounded-xl border border-white/10 bg-white/[0.09] shadow-lg"
                      style={{ boxShadow: `0 8px 30px ${game.palette.accentSoft}` }}
                      transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                    />
                  )}
                  <span className="relative flex items-center gap-2.5">
                    <span className="font-mono text-[10px] text-[#D8E2F0]">0{index + 1}</span>
                    <span className="text-xs font-bold sm:text-sm">{game.title}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeGame.id}
            role="tabpanel"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="grid items-start gap-7 lg:grid-cols-[minmax(0,1.2fr)_minmax(340px,0.8fr)] lg:gap-10"
          >
            <div className="min-w-0">
              <div
                className="relative overflow-hidden rounded-2xl border bg-black/35 p-2 shadow-[0_28px_90px_rgba(0,0,0,0.38)] backdrop-blur-sm sm:rounded-3xl sm:p-3"
                style={{ borderColor: activeGame.palette.frame }}
              >
                <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-xl bg-black/35 sm:rounded-2xl">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeGame.images[selectedImage]}
                      src={activeGame.images[selectedImage]}
                      alt={`${activeGame.title} screenshot ${selectedImage + 1}`}
                      className="h-full w-full object-contain"
                      initial={{ opacity: 0, scale: 0.985 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.99 }}
                      transition={{ duration: 0.28, ease: 'easeOut' }}
                    />
                  </AnimatePresence>
                  <span
                    className="pointer-events-none absolute bottom-3 right-3 rounded-full border border-white/25 bg-black/80 px-3 py-1.5 font-mono text-[10px] font-semibold tracking-wider text-white backdrop-blur-md"
                    aria-live="polite"
                  >
                    {String(selectedImage + 1).padStart(2, '0')} <span className="text-white/80">/</span> {String(activeGame.images.length).padStart(2, '0')}
                  </span>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-4 gap-2 sm:mt-4 sm:gap-3 lg:grid-cols-5">
                {activeGame.images.map((image, index) => (
                  <button
                    key={image}
                    type="button"
                    onClick={() => selectImage(index)}
                    aria-label={`Show ${activeGame.title} screenshot ${index + 1}`}
                    aria-pressed={selectedImage === index}
                    className="group relative aspect-video overflow-hidden rounded-lg border bg-black/35 p-0.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 sm:rounded-xl sm:p-1"
                    style={{
                      borderColor: selectedImage === index ? activeGame.palette.accent : 'rgba(255,255,255,0.12)',
                      boxShadow: selectedImage === index ? `0 0 20px ${activeGame.palette.accentSoft}` : 'none'
                    }}
                  >
                    <img
                      src={image}
                      alt=""
                      loading="lazy"
                      className="h-full w-full rounded-md object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:rounded-lg"
                    />
                    <span className="sr-only">Screenshot {index + 1}</span>
                  </button>
                ))}
              </div>
            </div>

            <article className="min-w-0 rounded-2xl border border-white/10 bg-black/30 p-5 shadow-2xl backdrop-blur-xl sm:rounded-3xl sm:p-7 lg:p-8">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.25em]" style={{ color: activeGame.palette.text }}>
                {activeGame.eyebrow}
              </p>
              <h2 className="mt-3 font-display text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">
                {activeGame.title}
              </h2>
              <p className="mt-3 font-mono text-[10px] font-bold tracking-[0.16em] text-[#DCE6F2] sm:text-[11px]">
                {activeGame.platform}
              </p>

              <div className="my-6 h-px w-full bg-gradient-to-r from-white/20 via-white/10 to-transparent" />

              <div className="space-y-4 text-[13px] leading-7 text-[#F4F7FB] sm:text-sm sm:leading-7">
                {activeGame.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>

              <a
                href={activeGame.link}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.playClick()}
                className="mt-7 inline-flex w-full items-center justify-center gap-2.5 rounded-xl border px-5 py-3.5 font-display text-xs font-black uppercase tracking-[0.16em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-[#15120F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#111]"
                style={{
                  borderColor: activeGame.palette.accent,
                  background: `linear-gradient(110deg, ${activeGame.palette.accentSoft}, rgba(255,255,255,0.03))`
                }}
              >
                <Play className="h-4 w-4 fill-current" />
                PLAY GAME
                <ArrowUpRight className="ml-auto h-4 w-4" />
              </a>

              <p className="mt-3 text-center font-mono text-[9px] tracking-wider text-[#DCE6F2]">OPENS ON ITCH.IO IN A NEW TAB</p>
            </article>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
    <section id="nexoar" className="showcase-section relative isolate overflow-hidden bg-[#070D20] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage: 'radial-gradient(ellipse at 8% 12%, rgba(0, 176, 255, 0.2), transparent 38%), radial-gradient(ellipse at 92% 30%, rgba(109, 79, 230, 0.17), transparent 36%), linear-gradient(rgba(82, 176, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(82, 176, 255, 0.05) 1px, transparent 1px)',
          backgroundSize: 'auto, auto, 56px 56px, 56px 56px'
        }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-[#070D20]/20 to-[#070D20]" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-7 sm:py-20 lg:px-10 lg:py-24">
        <header className="mb-10 max-w-3xl sm:mb-14">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.85)]" />
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.28em] text-[#CFFAFE]">
              PAGE 02 / SHOWCASE <span className="mx-2 text-white/80">·</span> SECTION 02
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-300/[0.07] px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-100 shadow-[0_0_28px_rgba(34,211,238,0.08)]">
            <Atom className="h-3.5 w-3.5" />
            Augmented Reality Platform
          </div>
          <h2 className="mt-5 font-display text-5xl font-black tracking-[-0.055em] text-white sm:text-6xl lg:text-7xl">
            NEX<span className="bg-gradient-to-r from-cyan-200 via-blue-400 to-violet-400 bg-clip-text text-transparent">o</span>AR
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-7 text-[#EAFBFF] sm:text-lg sm:leading-8">
            NEXoAR is an Augmented Reality (AR) platform designed to transform traditional learning and professional training through immersive, interactive 3D experiences on Android smartphones and tablets.
          </p>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-[#D8EAF5] sm:text-base">
            Physical learning materials and laboratory setups often suffer from resource constraints, high equipment costs, and safety hazards. NEXoAR addresses these challenges by bringing interactive AR simulations directly to mobile devices.
          </p>
        </header>

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(360px,0.95fr)] lg:gap-12">
          <div className="min-w-0">
            <div className="relative overflow-hidden rounded-2xl border border-cyan-100/15 bg-[#0B1430]/75 p-2 shadow-[0_28px_90px_rgba(0,0,0,0.42)] backdrop-blur-xl sm:rounded-3xl sm:p-3">
              <div className="pointer-events-none absolute -inset-8 bg-gradient-to-br from-cyan-400/10 via-blue-500/10 to-violet-500/10 blur-2xl" />
              <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl bg-[#050916] sm:rounded-2xl">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={NEXOAR_IMAGES[selectedNexoImage].src}
                    src={NEXOAR_IMAGES[selectedNexoImage].src}
                    alt={NEXOAR_IMAGES[selectedNexoImage].alt}
                    className="h-full w-full object-contain"
                    initial={{ opacity: 0, scale: 0.985 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                  />
                </AnimatePresence>
                <span className="pointer-events-none absolute left-3 top-3 rounded-full border border-cyan-100/30 bg-[#071126]/95 px-3 py-1.5 font-mono text-[9px] font-bold tracking-[0.16em] text-[#D9FBFF] backdrop-blur sm:left-5 sm:top-5">
                  {NEXOAR_IMAGES[selectedNexoImage].group}
                </span>
                <span className="pointer-events-none absolute bottom-3 right-3 rounded-full border border-white/25 bg-[#071126]/95 px-3 py-1.5 font-mono text-[10px] font-semibold tracking-wider text-white backdrop-blur sm:bottom-5 sm:right-5">
                  {String(selectedNexoImage + 1).padStart(2, '0')} <span className="text-white/80">/</span> {String(NEXOAR_IMAGES.length).padStart(2, '0')}
                </span>
                <span className="pointer-events-none absolute left-2 top-2 h-4 w-4 border-l border-t border-cyan-100/60" />
                <span className="pointer-events-none absolute right-2 top-2 h-4 w-4 border-r border-t border-cyan-100/60" />
                <span className="pointer-events-none absolute bottom-2 left-2 h-4 w-4 border-b border-l border-cyan-100/60" />
                <span className="pointer-events-none absolute bottom-2 right-2 h-4 w-4 border-b border-r border-cyan-100/60" />
              </div>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2 sm:mt-4 sm:grid-cols-6 sm:gap-3">
              {NEXOAR_IMAGES.map((image, index) => (
                <button
                  key={image.src}
                  type="button"
                  onClick={() => {
                    if (selectedNexoImage === index) return;
                    sound.playClick();
                    setSelectedNexoImage(index);
                  }}
                  aria-label={`Show NEXoAR image: ${image.label}`}
                  aria-pressed={selectedNexoImage === index}
                  className="group relative aspect-[4/3] overflow-hidden rounded-lg border bg-[#050916] p-0.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200 sm:rounded-xl sm:p-1"
                  style={{
                    borderColor: selectedNexoImage === index ? '#67E8F9' : 'rgba(186,230,253,0.15)',
                    boxShadow: selectedNexoImage === index ? '0 0 20px rgba(34,211,238,0.2)' : 'none'
                  }}
                >
                  <img src={image.src} alt="" loading="lazy" className="h-full w-full rounded-md object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:rounded-lg" />
                  <span className="sr-only">{image.label}</span>
                </button>
              ))}
            </div>
            <p className="mt-2 text-right font-mono text-[9px] font-semibold tracking-wider text-[#D5E8F5]">PROJECT IMAGES / {NEXOAR_IMAGES[selectedNexoImage].label.toUpperCase()}</p>
          </div>

          <div className="min-w-0">
            <div className="grid gap-4">
              {[
                {
                  number: '01',
                  title: 'Smart Books',
                  subtitle: 'AR TEXTBOOK SCANNER',
                  Icon: BookOpen,
                  tone: 'from-cyan-400/[0.12] to-blue-500/[0.035] border-cyan-200/20',
                  description: 'Scan standard school and college textbooks (ICSE, State Board, Pharmacognosy) to reveal floating interactive 3D models, including the human skeletal system, heart dissections, and medicinal plants.',
                  details: ['360° object rotation', 'Pinch-to-zoom', 'Double-tap voice narration', 'Real-time anatomical label overlays']
                },
                {
                  number: '02',
                  title: 'Virtual Science & Engineering Labs',
                  subtitle: 'ZERO-HAZARD VIRTUAL WORKSPACE',
                  Icon: FlaskConical,
                  tone: 'from-blue-500/[0.13] to-violet-500/[0.045] border-blue-200/20',
                  description: 'Perform chemistry titrations, assemble electronic breadboard circuits with active diode telemetry, and execute anatomy dissections in a zero-hazard virtual workspace.',
                  details: ['Chemistry titrations', 'Breadboard circuit assembly', 'Active diode telemetry', 'Anatomy dissections']
                },
                {
                  number: '03',
                  title: 'Industrial & Enterprise Sandbox',
                  subtitle: 'IMMERSIVE TECHNICAL TRAINING',
                  Icon: Cpu,
                  tone: 'from-violet-500/[0.13] to-cyan-500/[0.04] border-violet-200/20',
                  description: 'Train engineers and technicians on complex machinery, including 3D turbine operations, mechanical gearbox assemblies, and emergency safety procedures.',
                  details: ['3D turbine operations', 'Mechanical gearbox assemblies', 'Emergency safety procedures']
                }
              ].map(({ number, title, subtitle, Icon, tone, description, details }, index) => (
                <motion.article
                  key={number}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: index * 0.08, ease: 'easeOut' }}
                  whileHover={{ y: -3 }}
                  className={`group relative overflow-hidden rounded-2xl border bg-gradient-to-br ${tone} p-5 shadow-[0_18px_55px_rgba(0,0,0,0.24)] backdrop-blur-xl transition-all duration-300 hover:shadow-[0_20px_60px_rgba(14,165,233,0.1)] sm:p-6`}
                >
                  <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-cyan-300/[0.06] blur-2xl transition-colors group-hover:bg-cyan-300/[0.12]" />
                  <div className="relative">
                    <div className="flex items-start justify-between gap-4">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-100/15 bg-cyan-100/[0.06] text-cyan-100 shadow-[0_0_22px_rgba(34,211,238,0.08)]">
                        <Icon className="h-5 w-5" strokeWidth={1.5} />
                      </span>
                      <span className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#D6EAF7]">{number} / 03</span>
                    </div>
                    <p className="mt-4 font-mono text-[9px] font-bold tracking-[0.17em] text-[#BDF7FF]">{subtitle}</p>
                    <h3 className="mt-2 font-display text-lg font-bold leading-snug text-white sm:text-xl">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#E4F4FF]">{description}</p>
                    <ul className="mt-4 flex flex-wrap gap-2 border-t border-blue-100/10 pt-4">
                      {details.map((detail) => (
                        <li key={detail} className="rounded-md border border-white/20 bg-[#101D35] px-2.5 py-1.5 text-[11px] font-medium leading-4 text-[#F2FAFF]">{detail}</li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              ))}
            </div>

            <a
              href="https://github.com/yashrajrohit/NEXoAR/tree/main"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sound.playClick()}
              className="mt-5 inline-flex w-full items-center justify-center gap-3 rounded-xl border border-cyan-200/50 bg-gradient-to-r from-cyan-300/15 via-blue-400/10 to-violet-400/15 px-5 py-4 font-display text-xs font-black uppercase tracking-[0.17em] text-cyan-50 shadow-[0_0_36px_rgba(34,211,238,0.12)] transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-100 hover:shadow-[0_0_42px_rgba(34,211,238,0.24)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200 focus-visible:ring-offset-2 focus-visible:ring-offset-[#080D1D]"
            >
              <ScanLine className="h-4 w-4 text-cyan-200" />
              EXPLORE PROJECT
              <ArrowUpRight className="h-4 w-4 text-cyan-200" />
            </a>
            <p className="mt-3 text-center font-mono text-[9px] font-semibold tracking-wider text-[#D5E8F5]">OPENS THE NEXoAR PROJECT ON GITHUB IN A NEW TAB</p>
          </div>
        </div>
      </div>
    </section>

    <section id="vr" className="showcase-section relative isolate overflow-hidden bg-[#090B1A] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10" style={{ backgroundImage: 'radial-gradient(ellipse at 12% 4%, rgba(131,82,213,.19), transparent 38%), radial-gradient(ellipse at 88% 35%, rgba(222,159,74,.1), transparent 34%), linear-gradient(rgba(196,181,253,.035) 1px, transparent 1px), linear-gradient(90deg, rgba(196,181,253,.035) 1px, transparent 1px)', backgroundSize: 'auto, auto, 58px 58px, 58px 58px' }} />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-7 sm:py-20 lg:px-10 lg:py-24">
        <header className="mb-10 max-w-3xl sm:mb-14">
          <div className="mb-5 flex items-center gap-3"><span className="h-px w-10 bg-violet-300 shadow-[0_0_12px_rgba(196,181,253,0.8)]" /><p className="font-mono text-[10px] font-bold uppercase tracking-[0.28em] text-violet-100/90">PAGE 02 / SHOWCASE <span className="mx-2 text-white/45">·</span> SECTION 03</p></div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-violet-100/90">VIRTUAL REALITY / PROJECTS</p>
          <h2 className="mt-3 font-display text-4xl font-black tracking-tight text-white sm:text-6xl">Worlds beyond the screen.</h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#EEF2FF] sm:text-base">Three immersive experiences connecting virtual reality with rehabilitation, cultural heritage, and exploration.</p>
        </header>
        <article className="relative overflow-hidden rounded-[1.75rem] border border-amber-200/15 bg-gradient-to-br from-[#17152A] via-[#111323] to-[#17120F] p-5 shadow-[0_32px_100px_rgba(0,0,0,0.35)] sm:rounded-[2rem] sm:p-8 lg:p-10">
          <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-amber-300/[0.07] blur-3xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-violet-500/[0.09] blur-3xl" />
          <div className="relative">
            <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between"><div><p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-amber-100/90">PROJECT 01 / VR-BASED PHYSIOTHERAPY</p><h3 className="mt-3 font-display text-3xl font-black leading-tight tracking-tight text-white sm:text-5xl">Aladdin’s Balance Chronicles</h3><p className="mt-2 text-sm font-medium text-amber-50/90 sm:text-base">Balance rehabilitation through a magical Arabian fantasy experience</p></div><span className="inline-flex w-fit items-center gap-2 rounded-full border border-amber-200/30 bg-amber-200/[0.08] px-3 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-amber-50/95"><span className="h-1.5 w-1.5 rounded-full bg-amber-300 shadow-[0_0_10px_rgba(252,211,77,0.8)]" />Virtual Reality</span></div>
            <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-10">
              {renderVrGallery('aladdin', VR_PROJECTS.aladdin, 'Aladdin’s Balance Chronicles', '#E7B65F')}
              <div className="space-y-4 text-sm leading-7 text-[#FFF8E7]/90 sm:text-[15px]">
                <p>Aladdin’s Balance Chronicles is an immersive Virtual Reality (VR) physiotherapy project designed to help individuals improve their balance, walking ability, coordination, and lower-body stability through interactive, game-based rehabilitation exercises.</p>
                <p>The project transforms traditional physiotherapy exercises into an engaging, Aladdin-themed virtual experience. It consists of three stages, each containing four progressive difficulty levels, where every level is designed to challenge the user a little more and help them gradually improve their physical abilities.</p>
              </div>
            </div>
            <div className="mt-10 border-t border-amber-100/10 pt-8 sm:mt-12 sm:pt-10">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-amber-100/90">THE THREE STAGES</p><h4 className="mt-2 mb-6 font-display text-2xl font-bold text-white sm:text-3xl">Progress through movement.</h4>
              <div className="grid gap-4 lg:grid-cols-3">
                {[
                  { num: '01', title: 'Balance Training', setting: 'The Flying Carpet', color: 'border-amber-200/20 from-amber-300/[0.09]', text: 'The user stands on a virtual flying carpet and moves forward while maintaining their balance. Across four levels, carpet tilting becomes more challenging, requiring controlled body adjustments and stability. The increasing difficulty helps develop better balance, posture, and body control.' },
                  { num: '02', title: 'Walking Training', setting: 'The Narrow Bridge', color: 'border-orange-200/20 from-orange-300/[0.08]', text: 'The user walks across a virtual bridge while maintaining a steady walking pattern. Each level narrows the bridge, from a wider path to a very narrow plank, encouraging better walking accuracy, stability, confidence, and coordination.' },
                  { num: '03', title: 'Toe-Raise Training', setting: 'The Coin Collection Challenge', color: 'border-violet-200/20 from-violet-300/[0.09]', text: 'The user performs toe raises to reach and collect floating virtual coins. Controlled heel raises exercise the calf muscles and help develop ankle stability, lower-limb strength, and balance control.' }
                ].map((stage) => <motion.div key={stage.num} whileHover={{ y: -3 }} className={'rounded-2xl border bg-gradient-to-br ' + stage.color + ' to-[#111323]/90 p-5 transition-transform duration-300 sm:p-6'}><p className="font-mono text-[10px] font-bold tracking-[0.16em] text-amber-100/85">STAGE {stage.num}</p><h5 className="mt-3 font-display text-xl font-bold text-white">{stage.title}</h5><p className="mt-1 text-xs font-semibold tracking-wide text-amber-100/90">{stage.setting}</p><p className="mt-4 text-sm leading-6 text-[#FFF8E7]/90">{stage.text}</p></motion.div>)}
              </div>
            </div>
            <div className="mt-5 grid gap-4 lg:grid-cols-2">
              <div className="rounded-2xl border border-violet-200/20 bg-violet-300/[0.07] p-5 sm:p-6"><p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-violet-100/90">DIFFICULTY PROGRESSION / FOUR LEVELS PER STAGE</p><div className="mt-4 grid gap-2 sm:grid-cols-2">
                {[
                  ['Level 1', 'Introduces the basic exercise and familiarizes the user with the activity.'],
                  ['Level 2', 'Increases the challenge to encourage better control and coordination.'],
                  ['Level 3', 'Requires greater accuracy, stability, and physical effort.'],
                  ['Level 4', 'Provides the most challenging version of the exercise within that stage.']
                ].map(([level, detail]) => <div key={level} className="rounded-xl border border-white/[0.1] bg-black/25 p-3"><p className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-100/90">{level}</p><p className="mt-1 text-xs leading-5 text-[#FFF8E7]/85">{detail}</p></div>)}
              </div></div>
              <div className="rounded-2xl border border-cyan-200/20 bg-cyan-300/[0.06] p-5 sm:p-6"><p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-100/90">DOCTOR-CONTROLLED INTERFACE & UI SYSTEM</p><p className="mt-4 text-sm leading-6 text-[#FFF8E7]/90">The doctor-operated interface lets doctors and physiotherapists manage the experience’s stages and levels, guide patients through exercises, and oversee rehabilitation sessions. It makes the experience structured and manageable rather than leaving the user to navigate it independently.</p></div>
            </div>
            <div className="mt-5 rounded-2xl border border-amber-100/10 bg-black/15 p-5 sm:p-6">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-amber-100/90">PROJECT OBJECTIVE</p><p className="mt-3 max-w-4xl text-sm leading-6 text-[#FFF8E7]/90">Make physiotherapy more interactive, engaging, and motivating through gamification and immersive VR technology. By combining balance exercises, walking challenges, and toe-raise activities within a fantasy-themed environment, the project aims to:</p>
              <ul className="mt-4 flex flex-wrap gap-2">{['Improve balance and postural stability', 'Encourage better walking patterns and coordination', 'Strengthen lower-limb muscles through interactive exercises', 'Improve ankle stability and controlled movement', 'Make repetitive physiotherapy exercises more engaging', 'Provide doctors and physiotherapists a dedicated interface to manage rehabilitation activities'].map((item) => <li key={item} className="rounded-full border border-amber-100/15 bg-amber-50/[0.06] px-3 py-1.5 text-xs text-amber-50/95">{item}</li>)}</ul>
            </div>
          </div>
        </article>
        <article className="relative mt-8 overflow-hidden rounded-[1.75rem] border border-indigo-200/15 bg-gradient-to-br from-[#101A35] via-[#101325] to-[#1D101B] p-5 shadow-[0_32px_100px_rgba(0,0,0,0.35)] sm:rounded-[2rem] sm:p-8 lg:mt-10 lg:p-10">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.12]" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent 0 18px, rgba(192,132,120,0.22) 18px 19px, transparent 19px 38px), repeating-linear-gradient(-45deg, transparent 0 26px, rgba(129,140,248,0.16) 26px 27px, transparent 27px 52px)' }} />
          <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-rose-500/[0.09] blur-3xl" />
          <div className="relative">
            <div className="mb-8"><p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-rose-200/90">PROJECT 02 / CULTURAL HERITAGE</p><h3 className="mt-3 font-display text-3xl font-black leading-tight tracking-tight text-white sm:text-5xl">Kalaa</h3><p className="mt-2 text-sm font-medium text-[#FFF4E6]/90 sm:text-base">An immersive VR experience for traditional Ajrakh block printing</p></div>
            <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-10">
              <div className="space-y-4 text-sm leading-7 text-[#FFF7EC]/90 sm:text-[15px]">
                <p>Kalaa is a Virtual Reality-based cultural heritage project that aims to preserve and promote India’s traditional craftsmanship through an interactive digital experience. The project focuses on the traditional art of Ajrakh block printing, a heritage textile-printing technique used to create intricate designs and patterns on fabrics such as sarees and other textiles.</p>
                <p>The project recreates the traditional block-printing environment in a virtual space, incorporating the essential tools, materials, and elements required for the printing process. Users can interact with these virtual elements and experience the process of traditional fabric printing within an immersive 3D environment.</p>
                <p>The primary goal of Kalaa is to bridge the gap between traditional craftsmanship and modern technology by transforming a cultural art form into an engaging, interactive learning experience. Through VR, the project provides an opportunity for users to understand, explore, and appreciate the traditional techniques involved in Ajrakh block printing.</p>
                <p>By combining cultural heritage with immersive technology, Kalaa explores a new approach to preserving traditional art forms and making them accessible to future generations.</p>
              </div>
              {renderVrGallery('kalaa', VR_PROJECTS.kalaa, 'Kalaa', '#C98D91')}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-indigo-100/15 pt-6"><span className="rounded-full border border-indigo-200/25 bg-indigo-100/[0.08] px-3 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-indigo-50/90">Virtual Reality</span><span className="rounded-full border border-rose-200/25 bg-rose-100/[0.08] px-3 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-rose-50/95">Ajrakh Block Printing</span><span className="rounded-full border border-amber-200/25 bg-amber-100/[0.07] px-3 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-amber-50/95">Cultural Heritage</span></div>
            <section aria-labelledby="kalaa-demo-heading" className="mt-8 border-t border-rose-100/15 pt-7 sm:mt-10 sm:pt-9">
              <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-rose-200">KALAA / WALKTHROUGH</p>
                  <h4 id="kalaa-demo-heading" className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">Project Demo</h4>
                </div>
                <a href="https://youtu.be/2QtHwy29CGI?si=krUmjE_XvFZLC10M" target="_blank" rel="noopener noreferrer" className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#FFF4E6] underline decoration-rose-300/70 underline-offset-4 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-200">WATCH ON YOUTUBE ↗</a>
              </div>
              <div className="relative aspect-video overflow-hidden rounded-2xl border border-rose-200/30 bg-[#080D1D] shadow-[0_24px_80px_rgba(0,0,0,0.45),0_0_40px_rgba(190,75,92,0.12)] sm:rounded-3xl">
                {kalaaVideoActive ? (
                  <iframe
                    className="absolute inset-0 h-full w-full"
                    src="https://www.youtube.com/embed/2QtHwy29CGI?autoplay=1"
                    title="Kalaa Project Demo"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setKalaaVideoActive(true)}
                    aria-label="Play Kalaa project demo on YouTube"
                    className="group absolute inset-0 flex h-full w-full items-center justify-center bg-[#080D1D] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-rose-200"
                  >
                    <img
                      src="https://img.youtube.com/vi/2QtHwy29CGI/hqdefault.jpg"
                      alt="Kalaa project demo video thumbnail"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <span aria-hidden="true" className="absolute inset-0 bg-[#101325]/25 transition-colors group-hover:bg-[#101325]/10" />
                    <span aria-hidden="true" className="relative flex h-16 w-16 items-center justify-center rounded-full border border-rose-100/80 bg-[#8F3343]/90 text-white shadow-[0_0_35px_rgba(190,75,92,0.45)] transition-transform group-hover:scale-110 sm:h-20 sm:w-20">
                      <Play className="ml-1 h-7 w-7 fill-current sm:h-9 sm:w-9" />
                    </span>
                  </button>
                )}
              </div>
            </section>
          </div>
        </article>

        <article className="relative mt-8 overflow-hidden rounded-[1.75rem] border border-amber-100/20 bg-gradient-to-br from-[#342315] via-[#241A15] to-[#17130F] p-5 shadow-[0_32px_100px_rgba(0,0,0,0.36)] sm:rounded-[2rem] sm:p-8 lg:mt-10 lg:p-10">
          <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-orange-300/[0.1] blur-3xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-yellow-500/[0.07] blur-3xl" />
          <div className="relative">
            <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-orange-100/90">PROJECT 03 / EDUCATIONAL EXPLORATION</p>
                <h3 className="mt-3 max-w-4xl font-display text-3xl font-black leading-tight tracking-tight text-white sm:text-5xl">Desert Safari <span className="block text-amber-200/80 sm:mt-2 sm:text-3xl">Immersive VR Educational Exploration Experience</span></h3>
              </div>
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-amber-200/30 bg-amber-200/[0.1] px-3 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-amber-50/95"><span className="h-1.5 w-1.5 rounded-full bg-orange-300 shadow-[0_0_10px_rgba(253,186,116,0.8)]" />Virtual Reality</span>
            </div>

            <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-10">
              {renderVrGallery('desertSafari', VR_PROJECTS.desertSafari, 'Desert Safari', '#E9AE63')}
              <div className="space-y-4 text-sm leading-7 text-[#FFF5E5]/90 sm:text-[15px]">
                <p>Desert Safari is a Virtual Reality-based educational project designed to provide students with an interactive introduction to immersive 3D environments and VR technology.</p>
                <p>The project features a virtual desert landscape where users can freely explore their surroundings and experience the environment from a first-person perspective. The virtual world includes desert-themed elements such as camels, treasure chests, and other environmental objects that create an engaging exploration experience.</p>
                <p>The primary objective of the project is to help students understand the concept and potential of Virtual Reality through practical interaction with a digitally created environment. Instead of simply learning about VR theoretically, students get the opportunity to experience how a virtual world feels and how different 3D elements come together to create an immersive environment.</p>
                <p>By combining virtual exploration, environmental design, and educational interaction, Desert Safari demonstrates how VR can be used as an engaging medium for learning and experiencing digitally created worlds.</p>
                <div className="flex flex-wrap gap-2 border-t border-amber-100/10 pt-4">
                  {['First-person exploration', 'Virtual desert environment', 'Camels & treasure chests', 'VR learning experience'].map((item) => <span key={item} className="rounded-full border border-amber-100/20 bg-amber-50/[0.07] px-3 py-1.5 text-xs text-amber-50/95">{item}</span>)}
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
    </>
  );
};

export default FeaturedGames;
