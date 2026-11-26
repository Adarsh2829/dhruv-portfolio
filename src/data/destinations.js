// ==========================================================================
// NORTH STAR — 3D COASTAL BOULEVARD DESTINATIONS & MIAMI THEME CONFIG
// ==========================================================================

export const MIAMI_PALETTE = {
  turquoise: '#00D5D8',
  oceanBlue: '#078BCB',
  sunsetOrange: '#FF8B48',
  hotPink: '#FF3D9A',
  neonPurple: '#9B5DE5',
  warmCream: '#FFF0D5',
  midnightBlue: '#071426',
  palmGreen: '#167C54',
  sandGold: '#F8D299',
  asphaltDark: '#111522',
  asphaltLight: '#3A4050'
};

export const DESTINATIONS = [
  {
    id: "about",
    code: "01",
    name: "ABOUT US",
    subtitle: "THE TEAM BEHIND THE WORLDS.",
    tagline: "Creative vision, team story & development philosophy",
    targetZ: -140, // 3D coordinates on coastal highway
    triggerRadius: 28,
    color: "#9B5DE5", // Neon purple
    buildingType: "headquarters",
    accentGlow: "rgba(155, 93, 229, 0.45)",
    landmark: "Flagship Art Deco Glass Spire & North Star Skylight"
  },
  {
    id: "games",
    code: "02",
    name: "GAME SHOWCASE",
    subtitle: "WORLDS WE HAVE CREATED.",
    tagline: "Featured game builds, trailers & interactive dossiers",
    targetZ: -380,
    triggerRadius: 30,
    color: "#FF3D9A", // Hot pink
    buildingType: "billboards",
    accentGlow: "rgba(255, 61, 154, 0.45)",
    landmark: "Cinematic Hologram Billboards & Neon Entertainment Complex"
  },
  {
    id: "team",
    code: "03",
    name: "TEAM",
    subtitle: "THE MINDS BEHIND THE GAMES.",
    tagline: "Individual developer dossiers, roles & daily tools",
    targetZ: -620,
    triggerRadius: 28,
    color: "#00D5D8", // Tropical turquoise
    buildingType: "techhub",
    accentGlow: "rgba(0, 213, 216, 0.45)",
    landmark: "Modern Oceanfront Creative Atrium with Holographic Avatars"
  },
];

export const CITY_CONFIG = {
  name: "SOLARA COAST",
  roadLength: 1350,
  roadWidth: 26,
  laneCount: 4,
  oceanOffset: -24,
  cityOffset: 24,
  startPosition: { x: 0, y: 0.5, z: 20 },
  speedLimit: 140, // Max simulated MPH
  
  // Day / Night Theme Settings
  themes: {
    light: {
      id: 'light',
      label: 'Tropical Day',
      skyTop: 0x078BCB,       // Rich azure ocean blue
      skyBottom: 0x8AE8F2,    // Turquoise coastal haze
      fogColor: 0xA2ECF5,     // Bright tropical sea fog
      fogDensity: 0.0022,
      sunColor: 0xFFF6E5,     // Warm tropical sunlight
      sunIntensity: 2.4,
      sunPosition: [-70, 65, 50],
      ambientColor: 0xDDF4FC, // Soft sky fill
      ambientIntensity: 1.35,
      hemiSky: 0x56CCF2,      // Light blue
      hemiGround: 0xFDE2B8,   // Warm sand bounce
      hemiIntensity: 0.85,
      oceanColor: 0x00D5D8,   // Vibrant turquoise
      oceanDeepColor: 0x078BCB,
      sandColor: 0xF7D7A3,    // Sunlit golden sand
      roadColor: 0x2A303C,    // Sun-bleached asphalt
      curbColor: 0xE2E8F0,    // Clean white concrete curb
      sidewalkColor: 0xF0F3F8,
      emissiveBoost: 0.25     // Muted neon during daylight
    },
    dark: {
      id: 'dark',
      label: 'Neon Night',
      skyTop: 0x09142A,       // Deep rich sapphire navy (not pitch black!)
      skyBottom: 0x24113E,    // Electric purple-magenta horizon glow
      fogColor: 0x0D162B,     // Atmospheric indigo haze
      fogDensity: 0.0026,     // Streets and distant skyline remain clearly visible!
      sunColor: 0x48D8FF,     // Soft cyan moonlight / sky ambiance
      sunIntensity: 1.25,     // Plenty of directional illumination for visible streets
      sunPosition: [-60, 50, 60],
      ambientColor: 0x202948, // Rich navy-purple ambient bounce
      ambientIntensity: 0.95, // Guarantees streets and buildings are clearly visible
      hemiSky: 0x9B5DE5,      // Neon purple sky reflection
      hemiGround: 0x00D5D8,   // Vibrant turquoise ocean reflection
      hemiIntensity: 0.75,
      oceanColor: 0x07284C,   // Deep ocean catching cyan/pink lights
      oceanDeepColor: 0x041324,
      sandColor: 0x786048,    // Warm beach sand under moonlight
      roadColor: 0x101524,    // Wet reflective dark asphalt catching neon
      curbColor: 0x242D40,
      sidewalkColor: 0x1C2234,
      emissiveBoost: 1.8      // Glowing vibrant neon signs & storefronts
    }
  }
};
