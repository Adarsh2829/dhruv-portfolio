// ==========================================================================
// GAMEFORGE — OFFICIAL STUDIO DATA REPOSITORY
// ==========================================================================

export const STUDIO = {
  name: "GAMEFORGE",
  tagline: "We Build Worlds. You Experience Them.",
  headline: "WE BUILD WORLDS.",
  subheadline: "An independent team of game developers creating immersive experiences through creativity, technology and imagination.",
  mission: "More than just developers. We are world builders.",
  description: "We are a collaborative team of game developers, designers and creative thinkers passionate about transforming ideas into interactive experiences. From gameplay mechanics and immersive environments to systems engineering and optimization, we bring creativity and technology together to build worlds worth exploring.",
  email: "team@gameforge.studio",
  discord: "discord.gg/gameforge-studios",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  instagram: "https://instagram.com",
  twitter: "https://twitter.com",
  stats: [
    { label: "Original Game Worlds", value: "04" },
    { label: "Core Game Engineers", value: "04" },
    { label: "Game Jam & Studio Awards", value: "08+" },
    { label: "Target Execution Rate", value: "144 FPS" }
  ],
  philosophy: [
    {
      title: "Tactile Kinetic Feel",
      desc: "Every jump, dash, slash, and parry is tuned with deliberate hitstop freeze frames, camera easing curves, and sub-frame input responsiveness."
    },
    {
      title: "World & Chromatic Cohesion",
      desc: "Every world we forge has an intentional color palette, architectural mood, and environmental visual language that reinforces storytelling."
    },
    {
      title: "Zero-Compromise Engineering",
      desc: "Custom deterministic game loops, lightweight compute shaders, and optimized asset pipelines ensuring fluid performance across PC and handhelds."
    }
  ]
};

export const PROJECTS = [
  {
    id: "chrono-drift",
    title: "Aethel: Chrono Drift",
    genre: "Action / Adventure / Roguelite",
    status: "Playable Vertical Slice (v1.2)",
    engine: "Unity 6 & Custom C# Snapshot Pipeline",
    shortDesc: "Rewind mistakes, split timelines, and outmaneuver fate in a clockwork cosmic realm.",
    tagline: "Time is not a straight line—it is a weapon.",
    teamContribution: "Core Engine Architecture, Time-Snapshot Rewind Systems, Boss AI Choreography, Stylized Shaders.",
    accentColor: "#9B5CFF",
    glowColor: "rgba(155, 92, 255, 0.4)",
    overview: `Aethel: Chrono Drift is an action roguelite where time manipulation forms the foundation of every combat encounter. Players pilot an ethereal chronos-blade capable of rewinding their last 3 seconds of movement to evade fatal blows, spawning lingering timeline echoes that replay previous attacks, and parrying incoming projectiles with strict 4-frame timing windows.`,
    coverStyle: {
      bg: "linear-gradient(135deg, #18002E 0%, #2F0555 50%, #0A0216 100%)",
      accent: "#9B5CFF",
      accentSecondary: "#43C6FF",
      emblem: "✦"
    },
    features: [
      {
        title: "Deterministic 3s Rewind",
        desc: "Instantaneous snapshot rollback reversing spatial positions, projectile collisions, and health telemetry."
      },
      {
        title: "Chronological Echo Splitting",
        desc: "Tap to detach your timeline; your phantom echo executes your last melee combo while you flank from behind."
      },
      {
        title: "Sub-Frame Kinetic Parrying",
        desc: "Strict 4-frame parry window with micro-hitstop freeze, radial chromatic flare, and posture breaking."
      }
    ],
    technicalHighlights: [
      "Custom ring-buffered state serialization with zero memory allocations during active combat ticks",
      "Dynamic compute particle system simulating 30,000 temporal dust motes at 0.3ms frame budget",
      "Adaptive music stems with real-time dynamic lowpass filters reacting to player adrenaline levels"
    ],
    platforms: ["PC / Steam", "Steam Deck", "PlayStation 5"]
  },
  {
    id: "abyssal-zero",
    title: "Project Neptune: Abyssal Zero",
    genre: "Atmospheric Survival / Sci-Fi Horror",
    status: "Vertical Slice Prototype",
    engine: "Unreal Engine 5.4 (Lumen & Niagara)",
    shortDesc: "Navigate 8,000 meters beneath the surface where acoustic sonar pings reveal ancient horrors.",
    tagline: "Sound travels four times faster underwater. So do the leviathans.",
    teamContribution: "Binaural Hydro-Acoustic Audio Systems, Volumetric Caustics, Submarine Hydrodynamics.",
    accentColor: "#43C6FF",
    glowColor: "rgba(67, 198, 255, 0.4)",
    overview: `Set in the pitch-black ocean trenches of the Mariana Abyss, players pilot a damaged deep-sea research submarine. With optical visibility limited to a mere 10 meters, acoustic sonar pings are your only method of mapping underwater trenches—yet every sound wave you broadcast alerts prehistoric abyssal predators to your exact location.`,
    coverStyle: {
      bg: "linear-gradient(135deg, #021B2D 0%, #042E4B 50%, #010E17 100%)",
      accent: "#43C6FF",
      accentSecondary: "#9B5CFF",
      emblem: "◈"
    },
    features: [
      {
        title: "Active Sonar Wireframe Ping",
        desc: "Emit frequency pings to illuminate underwater rock faces and trenches through wireframe acoustic echoes."
      },
      {
        title: "Hydrostatic Hull Pressure",
        desc: "Monitor hull micro-fractures and thermal currents while navigating narrow tectonic vents."
      },
      {
        title: "Acoustic Decoy Buoys",
        desc: "Deploy chemical flare pods that generate cavitation frequencies to divert predatory sea creatures."
      }
    ],
    technicalHighlights: [
      "Volumetric underwater light scattering implemented using ray-marched caustic shaders",
      "Binaural 3D spatial audio model simulating frequency decay through water and titanium hulls",
      "Nonlinear hydrodynamic buoyancy and underwater current turbulence solver"
    ],
    platforms: ["PC / Steam", "Xbox Series X", "PlayStation 5"]
  },
  {
    id: "diesel-horizon",
    title: "Ironclad: Diesel Horizon",
    genre: "Tactical Mech Demolition & Arena Combat",
    status: "Closed Alpha Playtest",
    engine: "Unity 6 (URP & Custom IK Solver)",
    shortDesc: "Modular walking mechs, overheating steam hydraulics, and heavyweight destruction physics.",
    tagline: "Steel bends. Armor fractures. Engines endure.",
    teamContribution: "Procedural Bipedal IK Balancing, Component Mesh Slicing, Thermodynamic Sim.",
    accentColor: "#FF7B43",
    glowColor: "rgba(255, 123, 67, 0.4)",
    overview: `Pilot heavy diesel-powered walking combat platforms across desert salt flats. Rather than simple hitpoints, damage is completely localized: blast off an enemy's knee actuator to cripple their rotation speed, shoot their railgun capacitor to trigger a thermal blowout, or vent boiler steam to create tactical smoke screens.`,
    coverStyle: {
      bg: "linear-gradient(135deg, #2B1104 0%, #4D2109 50%, #150802 100%)",
      accent: "#FF7B43",
      accentSecondary: "#43C6FF",
      emblem: "⚙"
    },
    features: [
      {
        title: "Localized Component Destruction",
        desc: "Individual limb hitboxes tear off realistically based on kinetic impact vector and armor gauge."
      },
      {
        title: "Boiler Heat Management",
        desc: "High-caliber railgun discharges spike thermal levels; vent steam clouds to manage cooling."
      },
      {
        title: "Center-of-Mass Physics",
        desc: "Heavy ordnance shifts chassis momentum, requiring deliberate brace stances on uneven dunes."
      }
    ],
    technicalHighlights: [
      "Inverse Kinematics (IK) procedural bipedal balancing adjusting to cratered shell terrain",
      "GPU mesh slicing with dynamic debris fragments running without main-thread physics stalls",
      "Physical modeling synthesizer generating mechanical stress creaks and hydraulic valve releases"
    ],
    platforms: ["PC / Steam", "Linux"]
  },
  {
    id: "protocol-zero",
    title: "Neon Ronin: Protocol Zero",
    genre: "Precision Cyber-Blade Speedrunner",
    status: "Speedrun Demo Build",
    engine: "Godot 4.3 (C# Module)",
    shortDesc: "One strike ends you or your foes. Dash, reflect, execute at hyper-velocity.",
    tagline: "Speed is armor. Momentum is survival.",
    teamContribution: "Deterministic 120Hz Character Solver, Custom CRT Bloom Shader, Beat-Sync Audio.",
    accentColor: "#FF3399",
    glowColor: "rgba(255, 51, 153, 0.4)",
    overview: `A ruthless cyber-samurai platformer where velocity is weaponized. Deflect incoming sniper lasers back at enemies with millisecond precision, wall-run up holographic skyscrapers, and perform instant zero-frame blade dashes. Built specifically for high-refresh rate displays and competitive speedrun leaderboards.`,
    coverStyle: {
      bg: "linear-gradient(135deg, #2E001A 0%, #4D002B 50%, #14000B 100%)",
      accent: "#FF3399",
      accentSecondary: "#43C6FF",
      emblem: "⚡"
    },
    features: [
      {
        title: "Sub-Millisecond Deflection",
        desc: "Timing your blade strike against incoming projectile vectors turns defense into lethal counter-attacks."
      },
      {
        title: "Hyper-Velocity Wall Surfing",
        desc: "Chaining diagonal wall kicks builds momentum, slowing perceived world time by up to 40%."
      },
      {
        title: "Telemetry Ghost Replays",
        desc: "Race against developer world-record telemetry ghosts rendered as translucent wireframes."
      }
    ],
    technicalHighlights: [
      "Deterministic movement state engine running at 120 ticks per second for pixel-perfect jumping",
      "Screen-space emissive bloom and custom CRT chromatic aberration shader at sub-millisecond cost",
      "Dynamic beat-synced electronic soundtrack where dash strikes trigger rhythm-matched musical fills"
    ],
    platforms: ["PC / Steam", "Steam Deck", "Nintendo Switch"]
  }
];

export const TEAM_MEMBERS = [
  {
    id: "dhruv",
    name: "Dhruv Rohit",
    role: "Lead Gameplay & Engine Programmer",
    specialty: "Player Controller Physics, Snapshot State Buffers & Profiling",
    avatarBg: "linear-gradient(135deg, #9B5CFF, #43C6FF)",
    bio: "Dhruv leads game systems engineering, focusing on sub-frame input responsiveness, deterministic time-rewind state buffers, and memory profiling. He built the core time-snapshot recording system in Chrono Drift and ensures all builds hit 60–144 FPS targets.",
    skills: [
      { name: "C# & C++ Systems", level: 96 },
      { name: "Snapshot State Serialization", level: 94 },
      { name: "Physics & Collision Math", level: 90 },
      { name: "Frame Pacing & Profiling", level: 93 }
    ],
    tools: ["Unity 6", "Unreal Engine 5", "Visual Studio", "RenderDoc", "Git"],
    contributions: [
      "Built the sub-frame player controller and input buffer for Chrono Drift",
      "Engineered the snapshot state buffer powering 3-second rewind mechanics",
      "Optimized draw calls and mesh instancing to achieve rock-solid 60 FPS on Steam Deck"
    ],
    social: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      portfolio: "#"
    }
  },
  {
    id: "aria",
    name: "Aria Thorne",
    role: "Lead Combat & Level Designer",
    specialty: "Combat Pacing, Boss Encounter Logic & Spatial Level Flow",
    avatarBg: "linear-gradient(135deg, #FF7B43, #9B5CFF)",
    bio: "Aria designs the kinetic rhythm of combat encounters and spatial flow of levels. She balances difficulty curves, choreographs multi-phase boss attack patterns, and ensures every arena teaches the player something new through gameplay.",
    skills: [
      { name: "Combat Flow & Pacing", level: 97 },
      { name: "Level Geometry & Whiteboxing", level: 92 },
      { name: "Enemy AI State Machines", level: 89 },
      { name: "Player UX & Difficulty Curves", level: 95 }
    ],
    tools: ["ProBuilder", "Figma", "StateCharts", "Miro", "Unity Animation"],
    contributions: [
      "Designed the 4-frame parry window curve and camera hitstop duration for Chrono Drift",
      "Choreographed the 3-phase arena boss encounter featured in our flagship demo",
      "Created modular level blockout kits that allow rapid testing of movement mechanics"
    ],
    social: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      portfolio: "#"
    }
  },
  {
    id: "elena",
    name: "Elena Rostova",
    role: "Technical & 3D Environment Artist",
    specialty: "Stylized VFX, HLSL Compute Shaders & Environmental Art",
    avatarBg: "linear-gradient(135deg, #43C6FF, #00F5D4)",
    bio: "Elena bridges raw code and visual emotion. She authors custom shaders, sets up atmospheric lighting palettes, and models stylized 3D environments. Her art direction gives every GAMEFORGE title its distinctive chromatic personality.",
    skills: [
      { name: "HLSL & Unity Shader Graph", level: 95 },
      { name: "Stylized 3D Asset Modeling", level: 92 },
      { name: "Volumetric Lighting & Caustics", level: 96 },
      { name: "Niagara / Particle Simulation", level: 91 }
    ],
    tools: ["Blender", "Substance 3D", "Photoshop", "Houdini", "Shader Graph"],
    contributions: [
      "Authored the signature purple and cyan visual grading LUTs for Chrono Drift",
      "Engineered the temporal echo trail particle shader that visualizes past player positions",
      "Created custom ray-marched caustic light scattering shaders for Abyssal Zero"
    ],
    social: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      portfolio: "#"
    }
  },
  {
    id: "kai",
    name: "Kai Hendricks",
    role: "Audio Director & Systems Composer",
    specialty: "Interactive Music Systems, Synthesizer Design & Binaural Audio",
    avatarBg: "linear-gradient(135deg, #FF3399, #9B5CFF)",
    bio: "Kai crafts the audio atmosphere of GAMEFORGE worlds. Rather than static background tracks, he builds adaptive multi-layer music systems that react to player health, combat intensity, and spatial environmental triggers.",
    skills: [
      { name: "Adaptive Music Composition", level: 96 },
      { name: "Diegetic SFX Synthesis", level: 94 },
      { name: "FMOD / Wwise Audio Middleware", level: 90 },
      { name: "Binaural Spatial Acoustics", level: 93 }
    ],
    tools: ["FMOD Studio", "Ableton Live 12", "Modular Eurorack", "Vital Synth", "iZotope Suite"],
    contributions: [
      "Composed the dynamic synth-orchestral score with real-time lowpass filter ducking",
      "Recorded and synthesized over 100 bespoke kinetic impacts, footsteps, and blast SFX",
      "Implemented binaural spatial audio attenuation curves for deep underwater creature echoes"
    ],
    social: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      portfolio: "#"
    }
  }
];

export const DEVELOPMENT_JOURNEY = [
  {
    step: "01",
    phase: "Concept",
    title: "Game Ideas & Creative Direction",
    description: "Brainstorming core mechanical hooks, emotional tone, and aesthetic direction. Rapid grayboxing to answer: Is this mechanic genuinely fun in the first 30 seconds?",
    deliverables: ["Core Mechanic Graybox", "Moodboard & Color Palette", "One-Page Game Design Document (GDD)"]
  },
  {
    step: "02",
    phase: "Design",
    title: "Mechanics, World Design & Systems Planning",
    description: "Fleshing out combat flow, spatial level layouts, player input buffering, and systemic progression. Setting up frame-data benchmarks and mathematical balancing spreadsheets.",
    deliverables: ["Whitebox Level Blockouts", "Frame-Data & Parry Curve Sheets", "Enemy AI State Machine Graphs"]
  },
  {
    step: "03",
    phase: "Development",
    title: "Programming, Systems Implementation & Art Integration",
    description: "Writing clean, deterministic gameplay loops, building custom compute shaders, modeling 3D environment assets, and composing adaptive music stems.",
    deliverables: ["Deterministic Gameplay Controller", "Custom Shaders & Volumetric VFX", "FMOD Dynamic Audio Integration"]
  },
  {
    step: "04",
    phase: "Testing",
    title: "Gameplay Testing, Optimization & Balancing",
    description: "Conducting iterative playtests, hunting memory leaks, profiling frame timing in RenderDoc and Tracy, and fine-tuning hitstop impact freezes based on tactile player feedback.",
    deliverables: ["144 FPS Profiling & Memory Audit", "Closed Alpha Playtester Telemetry", "Accessibility & Input Remapping"]
  },
  {
    step: "05",
    phase: "Launch",
    title: "Final Builds, Deployment & World Sharing",
    description: "Packaging signed standalone executables, optimizing for portable hardware (Steam Deck verified), preparing trailers, pitch kits, and publishing to global competition showcases.",
    deliverables: ["Gold-Master Production Builds", "Interactive Press Kit & Pitch Deck", "Public Playable Showcase Demo"]
  }
];

