import * as THREE from 'three';
import * as BufferGeometryUtils from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { DESTINATIONS, CITY_CONFIG, MIAMI_PALETTE } from '../data/destinations.js';

// ==========================================================================
// PROCEDURAL TEXTURE GENERATORS (CANVAS-BASED GLOW, SIGNS & DIRECTED BEAMS)
// ==========================================================================

// 1. Soft Radial Glow Sprite Texture for Headlights & Taillights
function createLightGlowTexture(type = 'white') {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  if (type === 'red') {
    grad.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
    grad.addColorStop(0.18, 'rgba(255, 40, 50, 0.95)');
    grad.addColorStop(0.48, 'rgba(220, 10, 20, 0.45)');
    grad.addColorStop(1.0, 'rgba(180, 0, 10, 0.0)');
  } else if (type === 'cyan') {
    grad.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
    grad.addColorStop(0.2, 'rgba(0, 229, 255, 0.90)');
    grad.addColorStop(0.55, 'rgba(0, 160, 240, 0.40)');
    grad.addColorStop(1.0, 'rgba(0, 100, 200, 0.0)');
  } else {
    // Warm Headlight White/Gold Halo
    grad.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
    grad.addColorStop(0.18, 'rgba(255, 250, 215, 0.95)');
    grad.addColorStop(0.5, 'rgba(255, 220, 130, 0.40)');
    grad.addColorStop(1.0, 'rgba(255, 190, 80, 0.0)');
  }

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

// 2. Realistic Directed Headlight Road Surface Illumination Texture
function createDirectedHeadlightGroundBeamTexture() {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  // Left headlight forward beam lobe
  const gradL = ctx.createRadialGradient(190, 750, 10, 190, 420, 360);
  gradL.addColorStop(0.0, 'rgba(255, 248, 220, 0.88)');
  gradL.addColorStop(0.25, 'rgba(255, 230, 160, 0.65)');
  gradL.addColorStop(0.55, 'rgba(255, 200, 110, 0.28)');
  gradL.addColorStop(0.85, 'rgba(240, 170, 70, 0.08)');
  gradL.addColorStop(1.0, 'rgba(220, 150, 50, 0.0)');

  ctx.fillStyle = gradL;
  ctx.beginPath();
  ctx.ellipse(190, 480, 130, 380, -0.04, 0, Math.PI * 2);
  ctx.fill();

  // Right headlight forward beam lobe
  const gradR = ctx.createRadialGradient(322, 750, 10, 322, 420, 360);
  gradR.addColorStop(0.0, 'rgba(255, 248, 220, 0.88)');
  gradR.addColorStop(0.25, 'rgba(255, 230, 160, 0.65)');
  gradR.addColorStop(0.55, 'rgba(255, 200, 110, 0.28)');
  gradR.addColorStop(0.85, 'rgba(240, 170, 70, 0.08)');
  gradR.addColorStop(1.0, 'rgba(220, 150, 50, 0.0)');

  ctx.fillStyle = gradR;
  ctx.beginPath();
  ctx.ellipse(322, 480, 130, 380, 0.04, 0, Math.PI * 2);
  ctx.fill();

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

// 3. Soft Streetlamp Radial Light Pool Texture (Realistic Asphalt Illumination)
function createLampLightPoolTexture() {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  grad.addColorStop(0.0, 'rgba(255, 235, 175, 0.85)');
  grad.addColorStop(0.22, 'rgba(255, 215, 140, 0.60)');
  grad.addColorStop(0.52, 'rgba(255, 185, 95, 0.25)');
  grad.addColorStop(0.8, 'rgba(240, 160, 60, 0.08)');
  grad.addColorStop(1.0, 'rgba(220, 140, 40, 0.0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

// 4. High-Contrast Highway Checkpoint Board with Real Navbar Name
function createCheckpointSignTexture(dest) {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 384;
  const ctx = canvas.getContext('2d');

  // Background
  const bgGrad = ctx.createLinearGradient(0, 0, 2048, 0);
  bgGrad.addColorStop(0, '#090D18');
  bgGrad.addColorStop(0.5, '#121A2D');
  bgGrad.addColorStop(1, '#090D18');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 2048, 384);

  // Border glow in destination color
  const color = dest.color || '#00D5D8';
  ctx.strokeStyle = color;
  ctx.lineWidth = 14;
  ctx.strokeRect(8, 8, 2032, 368);

  // Corner tech brackets
  ctx.fillStyle = color;
  ctx.fillRect(8, 8, 48, 48);
  ctx.fillRect(2048 - 56, 8, 48, 48);
  ctx.fillRect(8, 384 - 56, 48, 48);
  ctx.fillRect(2048 - 56, 384 - 56, 48, 48);

  // Checkpoint Badge Pill
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(80, 65, 340, 95, 18);
  ctx.fill();

  ctx.font = '900 52px system-ui, sans-serif';
  ctx.fillStyle = '#0B0F19';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`SECTOR ${dest.code || '01'}`, 250, 115);

  // Main Navbar Name Mapping
  const navNames = {
    'about': 'ABOUT US',
    'games': 'GAMES',
    'team': 'DEV ROSTER'
  };
  const mainTitle = navNames[dest.id] || dest.name.toUpperCase();

  ctx.font = '900 132px system-ui, sans-serif';
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = color;
  ctx.shadowBlur = 28;
  ctx.fillText(mainTitle, 470, 135);
  ctx.shadowBlur = 0;

  // Secondary Subtitle
  ctx.font = '700 46px system-ui, sans-serif';
  ctx.fillStyle = color;
  ctx.fillText(`${dest.name} • ${dest.subtitle}`, 475, 275);

  // Right Side Racing Chevrons
  ctx.font = '900 80px monospace';
  ctx.fillStyle = color;
  ctx.textAlign = 'right';
  ctx.fillText('>>> >> >', 1960, 192);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

// 5. Authentic Glowing Rooftop Neon Hotel Name Signboard Texture
function createHotelSignTexture(hotelName, primaryNeon = '#FF2A85', secondaryNeon = '#00F0FF') {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  // Deep glossy night backing
  ctx.fillStyle = '#090D18';
  ctx.fillRect(0, 0, 1024, 256);

  // Outer primary neon border
  ctx.strokeStyle = primaryNeon;
  ctx.lineWidth = 12;
  ctx.strokeRect(6, 6, 1012, 244);

  // Inner secondary neon accent border
  ctx.strokeStyle = secondaryNeon;
  ctx.lineWidth = 4;
  ctx.strokeRect(20, 20, 984, 216);

  // Hotel Name in Bold Glowing Typography
  ctx.font = '900 86px system-ui, sans-serif';
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = primaryNeon;
  ctx.shadowBlur = 32;
  ctx.fillText(hotelName, 512, 118);
  ctx.shadowBlur = 0;

  // Bottom subtitle: "HOTEL & RESORT • SOUTH BEACH"
  ctx.font = '800 24px system-ui, sans-serif';
  ctx.fillStyle = secondaryNeon;
  ctx.fillText('HOTEL & RESORT • SOUTH BEACH', 512, 195);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

// ==========================================================================
// 1. STYLIZED RETRO 80s RED RALLY CAR WITH DIRECTED HEADLIGHT BEAMS
// ==========================================================================
export function createSportsCar(quality = 'high') {
  const carGroup = new THREE.Group();

  // Signature Matte-Gloss Rally Red (from reference image)
  const redPaintMat = new THREE.MeshStandardMaterial({
    color: 0xE82626,
    roughness: 0.35,
    metalness: 0.18
  });

  const blackTrimMat = new THREE.MeshStandardMaterial({
    color: 0x18181A,
    roughness: 0.7,
    metalness: 0.2
  });

  const darkGlassMat = new THREE.MeshStandardMaterial({
    color: 0x1C222C,
    roughness: 0.15,
    metalness: 0.5
  });

  const silverWheelMat = new THREE.MeshStandardMaterial({
    color: 0xD8DEE8,
    metalness: 0.85,
    roughness: 0.25
  });

  const amberLightMat = new THREE.MeshBasicMaterial({ color: 0xFFAA00 });
  const headLightWhiteMat = new THREE.MeshBasicMaterial({ color: 0xFFFDF0 });
  const tailRedMat = new THREE.MeshBasicMaterial({ color: 0xFF0011 });
  const reverseLightMat = new THREE.MeshBasicMaterial({ color: 0x111111 });

  // ── A. MAIN LOWER CHASSIS BODY ──────────────────────────────────────────
  const bodyGeom = new THREE.BoxGeometry(1.86, 0.46, 3.9);
  const body = new THREE.Mesh(bodyGeom, redPaintMat);
  body.position.y = 0.44;
  body.castShadow = quality !== 'low';
  body.receiveShadow = quality !== 'low';
  carGroup.add(body);

  // Front Hood Section
  const hoodGeom = new THREE.BoxGeometry(1.82, 0.18, 1.25);
  const hood = new THREE.Mesh(hoodGeom, redPaintMat);
  hood.position.set(0, 0.48, 1.3);
  hood.rotation.x = -0.04;
  hood.castShadow = quality !== 'low';
  carGroup.add(hood);

  // ── B. FRONT BUMPER, GRILLE & QUAD ROUND HEADLIGHTS ─────────────────────
  const grilleGeom = new THREE.BoxGeometry(1.78, 0.24, 0.08);
  const grille = new THREE.Mesh(grilleGeom, blackTrimMat);
  grille.position.set(0, 0.45, 1.96);
  carGroup.add(grille);

  // QUAD ROUND HEADLIGHTS
  const roundLightGeom = new THREE.CylinderGeometry(0.09, 0.09, 0.06, 16);
  roundLightGeom.rotateX(Math.PI / 2);

  const headLightPositions = [
    { x: -0.68, y: 0.46, z: 1.99 },
    { x: -0.46, y: 0.46, z: 1.99 },
    { x: 0.46, y: 0.46, z: 1.99 },
    { x: 0.68, y: 0.46, z: 1.99 }
  ];

  const headlightMeshes = [];
  const headlightGlowSprites = [];
  const headlightGlowTex = createLightGlowTexture('white');

  headLightPositions.forEach((pos) => {
    const light = new THREE.Mesh(roundLightGeom, headLightWhiteMat);
    light.position.set(pos.x, pos.y, pos.z);
    carGroup.add(light);
    headlightMeshes.push(light);

    if (headlightGlowTex) {
      const glowMat = new THREE.SpriteMaterial({
        map: headlightGlowTex,
        color: 0xFFFFFF,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      const glowSprite = new THREE.Sprite(glowMat);
      glowSprite.position.set(pos.x, pos.y, pos.z + 0.06);
      glowSprite.scale.set(0.72, 0.72, 0.72);
      carGroup.add(glowSprite);
      headlightGlowSprites.push(glowSprite);
    }
  });

  // Front Red Bumper
  const ftrBumperGeom = new THREE.BoxGeometry(1.86, 0.22, 0.22);
  const ftrBumper = new THREE.Mesh(ftrBumperGeom, redPaintMat);
  ftrBumper.position.set(0, 0.26, 1.95);
  carGroup.add(ftrBumper);

  // Black lower intake slot
  const intakeGeom = new THREE.BoxGeometry(1.2, 0.08, 0.06);
  const intake = new THREE.Mesh(intakeGeom, blackTrimMat);
  intake.position.set(0, 0.24, 2.06);
  carGroup.add(intake);

  // Amber Turn Signals
  const turnSignalGeom = new THREE.BoxGeometry(0.18, 0.08, 0.06);
  const turnL = new THREE.Mesh(turnSignalGeom, amberLightMat);
  turnL.position.set(-0.78, 0.24, 2.06);
  const turnR = new THREE.Mesh(turnSignalGeom, amberLightMat);
  turnR.position.set(0.78, 0.24, 2.06);
  carGroup.add(turnL, turnR);

  // ── C. CABIN & HATCHBACK ROOF SILHOUETTE ──────────────────────────────
  const windshieldGeom = new THREE.BoxGeometry(1.5, 0.58, 0.06);
  const windshield = new THREE.Mesh(windshieldGeom, darkGlassMat);
  windshield.position.set(0, 0.86, 0.52);
  windshield.rotation.x = -Math.PI / 4.8;
  carGroup.add(windshield);

  const roofGeom = new THREE.BoxGeometry(1.44, 0.06, 1.55);
  const roof = new THREE.Mesh(roofGeom, redPaintMat);
  roof.position.set(0, 1.10, -0.22);
  carGroup.add(roof);

  const cabinBlockGeom = new THREE.BoxGeometry(1.42, 0.44, 1.6);
  const cabinBlock = new THREE.Mesh(cabinBlockGeom, darkGlassMat);
  cabinBlock.position.set(0, 0.86, -0.2);
  carGroup.add(cabinBlock);

  // Slanted C-Pillars & Rear Glass
  const hatchGlassGeom = new THREE.BoxGeometry(1.38, 0.62, 0.06);
  const hatchGlass = new THREE.Mesh(hatchGlassGeom, darkGlassMat);
  hatchGlass.position.set(0, 0.84, -1.25);
  hatchGlass.rotation.x = Math.PI / 4.4;
  carGroup.add(hatchGlass);

  const cPillarLGeom = new THREE.BoxGeometry(0.1, 0.58, 0.65);
  const cPillarL = new THREE.Mesh(cPillarLGeom, redPaintMat);
  cPillarL.position.set(-0.7, 0.82, -1.2);
  cPillarL.rotation.x = Math.PI / 4.4;
  const cPillarR = new THREE.Mesh(cPillarLGeom, redPaintMat);
  cPillarR.position.set(0.7, 0.82, -1.2);
  cPillarR.rotation.x = Math.PI / 4.4;
  carGroup.add(cPillarL, cPillarR);

  // Black Side Mirrors
  const mirrorGeom = new THREE.BoxGeometry(0.16, 0.1, 0.14);
  const mirrorL = new THREE.Mesh(mirrorGeom, blackTrimMat);
  mirrorL.position.set(-0.96, 0.72, 0.45);
  const mirrorR = new THREE.Mesh(mirrorGeom, blackTrimMat);
  mirrorR.position.set(0.96, 0.72, 0.45);
  carGroup.add(mirrorL, mirrorR);

  // Rear Black Bumper
  const rearBumperGeom = new THREE.BoxGeometry(1.86, 0.22, 0.18);
  const rearBumper = new THREE.Mesh(rearBumperGeom, blackTrimMat);
  rearBumper.position.set(0, 0.26, -1.96);
  carGroup.add(rearBumper);

  // ── D. REAR TAILLIGHTS, BRAKE LIGHTS & GLOWING HALOS ─────────────────
  const tailGeom = new THREE.BoxGeometry(0.16, 0.18, 0.06);
  const tailL = new THREE.Mesh(tailGeom, tailRedMat);
  tailL.position.set(-0.78, 0.48, -1.96);
  const tailR = new THREE.Mesh(tailGeom, tailRedMat);
  tailR.position.set(0.78, 0.48, -1.96);
  carGroup.add(tailL, tailR);

  // Glowing Red Taillight Sprites
  const tailGlowTex = createLightGlowTexture('red');
  const tailGlowSprites = [];
  if (tailGlowTex) {
    [-0.78, 0.78].forEach(x => {
      const gMat = new THREE.SpriteMaterial({
        map: tailGlowTex,
        color: 0xFF2233,
        transparent: true,
        opacity: 0.75,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      const sprite = new THREE.Sprite(gMat);
      sprite.position.set(x, 0.48, -2.02);
      sprite.scale.set(0.68, 0.68, 0.68);
      carGroup.add(sprite);
      tailGlowSprites.push(sprite);
    });
  }

  // White Reverse Lights
  const revGeom = new THREE.BoxGeometry(0.1, 0.14, 0.06);
  const revL = new THREE.Mesh(revGeom, reverseLightMat);
  revL.position.set(-0.64, 0.48, -1.96);
  const revR = new THREE.Mesh(revGeom, reverseLightMat);
  revR.position.set(0.64, 0.48, -1.96);
  carGroup.add(revL, revR);

  // ── E. PROPER DIRECTED FORWARD HEADLIGHT BEAMS & ROAD ILLUMINATION ──
  // 1. Tapered Volumetric Conical Beams (Narrow at headlight, wide in distance, pitched toward road)
  // Geometry: radiusTop (dist) = 2.4, radiusBottom (headlight) = 0.14, length = 22m
  const beamGeom = new THREE.CylinderGeometry(2.4, 0.14, 22, 16, 1, true);
  beamGeom.translate(0, 11, 0);       // Move origin to headlight attachment
  beamGeom.rotateX(Math.PI / 2);      // Aim forward along +Z
  beamGeom.rotateX(-0.038);           // Pitch slightly downward onto asphalt

  const beamMat = new THREE.MeshBasicMaterial({
    color: 0xFFF5D6,
    transparent: true,
    opacity: 0.0,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    depthWrite: false
  });

  const beamL = new THREE.Mesh(beamGeom, beamMat);
  beamL.position.set(-0.55, 0.46, 2.0);
  const beamR = new THREE.Mesh(beamGeom, beamMat);
  beamR.position.set(0.55, 0.46, 2.0);
  carGroup.add(beamL, beamR);

  // 2. Realistic Directed Ground Illumination (Dual overlapping elliptical beams on asphalt)
  const groundBeamTex = createDirectedHeadlightGroundBeamTexture();
  const groundBeamGeom = new THREE.PlaneGeometry(6.8, 25);
  groundBeamGeom.rotateX(-Math.PI / 2);

  const groundBeamMat = new THREE.MeshBasicMaterial({
    map: groundBeamTex,
    color: 0xFFF2D0,
    transparent: true,
    opacity: 0.0,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  const groundBeamMesh = new THREE.Mesh(groundBeamGeom, groundBeamMat);
  // Center is at z = 14.5 (projects from z = 2.0 at bumper out to z = 27.0 down the road)
  groundBeamMesh.position.set(0, 0.035, 14.5);
  carGroup.add(groundBeamMesh);

  // 3. Cyan Underglow Aura
  const underglowLight = new THREE.PointLight(0x00E5FF, 0.5, 5.0);
  underglowLight.position.set(0, 0.14, 0);
  carGroup.add(underglowLight);

  const cyanGlowTex = createLightGlowTexture('cyan');
  let underglowSprite = null;
  if (cyanGlowTex) {
    const ugMat = new THREE.SpriteMaterial({
      map: cyanGlowTex,
      color: 0x00E5FF,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    underglowSprite = new THREE.Sprite(ugMat);
    underglowSprite.position.set(0, 0.08, 0);
    underglowSprite.scale.set(3.2, 4.2, 1);
    carGroup.add(underglowSprite);
  }

  // ── F. WHEELS & SILVER MULTI-SPOKE TURBINE RIMS ───────────────────────
  const wheels = [];
  const tireMat = new THREE.MeshStandardMaterial({
    color: 0x1A1A1E,
    roughness: 0.9,
    metalness: 0.1
  });

  const wheelPositions = [
    { x: -0.92, y: 0.35, z: 1.15, isFront: true },
    { x: 0.92, y: 0.35, z: 1.15, isFront: true },
    { x: -0.92, y: 0.35, z: -1.15, isFront: false },
    { x: 0.92, y: 0.35, z: -1.15, isFront: false }
  ];

  const tireGeom = new THREE.CylinderGeometry(0.35, 0.35, 0.26, 18);
  tireGeom.rotateZ(Math.PI / 2);

  const hubGeom = new THREE.CylinderGeometry(0.24, 0.24, 0.27, 16);
  hubGeom.rotateZ(Math.PI / 2);

  const spokeGeom = new THREE.BoxGeometry(0.024, 0.22, 0.03);

  wheelPositions.forEach((pos) => {
    const wheelGroup = new THREE.Group();
    wheelGroup.position.set(pos.x, pos.y, pos.z);

    const tire = new THREE.Mesh(tireGeom, tireMat);
    if (quality !== 'low') tire.castShadow = true;
    wheelGroup.add(tire);

    const hub = new THREE.Mesh(hubGeom, silverWheelMat);
    wheelGroup.add(hub);

    const spokesFace = new THREE.Group();
    spokesFace.position.x = pos.x < 0 ? -0.136 : 0.136;
    for (let s = 0; s < 14; s++) {
      const spoke = new THREE.Mesh(spokeGeom, silverWheelMat);
      spoke.rotation.x = (s / 14) * Math.PI;
      spokesFace.add(spoke);
    }
    wheelGroup.add(spokesFace);

    carGroup.add(wheelGroup);
    wheels.push({ mesh: wheelGroup, isFront: pos.isFront });
  });

  const tailDay = new THREE.Color(0x550008);
  const tailNight = new THREE.Color(0xDD1122);
  const tailBrake = new THREE.Color(0xFF0011);

  const updateThemeProgress = (progress, isBraking, isReversing) => {
    const p = Math.max(0, Math.min(1.0, progress));

    // Headlights and forward illumination
    const underglowIntensity = THREE.MathUtils.lerp(0.0, 2.8, p);
    const groundBeamOpacity = THREE.MathUtils.lerp(0.0, 0.84, p);

    if (underglowLight) underglowLight.intensity = underglowIntensity;
    if (underglowSprite) underglowSprite.material.opacity = THREE.MathUtils.lerp(0.0, 0.72, p);

    groundBeamMat.opacity = groundBeamOpacity;

    const beamOpacity = THREE.MathUtils.lerp(0.0, 0.22, p);
    if (beamL && beamR) {
      beamL.material.opacity = beamOpacity;
      beamR.material.opacity = beamOpacity;
    }

    const glowOpacity = THREE.MathUtils.lerp(0.2, 0.95, p);
    headlightGlowSprites.forEach(s => {
      s.material.opacity = glowOpacity;
    });

    // Taillights & Brake lights
    if (isBraking) {
      tailRedMat.color.copy(tailBrake);
      tailGlowSprites.forEach(s => {
        s.material.opacity = 1.0;
        s.scale.set(1.1, 1.1, 1.1);
      });
    } else {
      tailRedMat.color.copy(tailDay).lerp(tailNight, p);
      const tailOpacity = THREE.MathUtils.lerp(0.18, 0.75, p);
      tailGlowSprites.forEach(s => {
        s.material.opacity = tailOpacity;
        s.scale.set(0.68, 0.68, 0.68);
      });
    }

    // Reverse lights
    if (isReversing) {
      reverseLightMat.color.setHex(0xFFFFFF);
    } else {
      reverseLightMat.color.setHex(0x18181A);
    }
  };

  return {
    group: carGroup,
    wheels,
    headlights: headlightMeshes,
    headlightGlowSprites,
    tailGlowSprites,
    beamL,
    beamR,
    groundBeamMesh,
    tailLights: [tailL, tailR],
    reverseLights: [revL, revR],
    underglow: underglowLight,
    underglowSprite,

    updateThemeProgress,
    updateLighting: (isNight, isBraking, isReversing, delta = 0.016) => {
      updateThemeProgress(isNight ? 1.0 : 0.0, isBraking, isReversing);
    }
  };
}

// ==========================================================================
// 2. ORNATE ART DECO STREETLAMPS & REALISTIC ASPHALT LIGHT POOLS
// ==========================================================================
export function createInstancedStreetLamps(roadLength = 1350, roadWidth = 26) {
  const group = new THREE.Group();

  const positions = [];
  for (let z = 30; z > -roadLength + 60; z -= 36) {
    positions.push({
      x: roadWidth / 2 + 2.4,
      y: 0.18,
      z: z,
      rotY: -Math.PI / 2
    });
    positions.push({
      x: -roadWidth / 2 - 2.4,
      y: 0.18,
      z: z + 18,
      rotY: Math.PI / 2
    });
  }

  const count = positions.length;

  const postGeoms = [];
  const baseGeom = new THREE.CylinderGeometry(0.35, 0.45, 0.8, 8);
  baseGeom.translate(0, 0.4, 0);
  postGeoms.push(baseGeom);

  const poleGeom = new THREE.CylinderGeometry(0.12, 0.18, 7.2, 8);
  poleGeom.translate(0, 4.4, 0);
  postGeoms.push(poleGeom);

  const armGeom = new THREE.BoxGeometry(1.6, 0.1, 0.1);
  armGeom.translate(0.8, 8.0, 0);
  postGeoms.push(armGeom);

  const scrollGeom = new THREE.BoxGeometry(0.9, 0.9, 0.06);
  scrollGeom.translate(0.45, 7.55, 0);
  postGeoms.push(scrollGeom);

  const combinedPoleGeom = BufferGeometryUtils.mergeGeometries(postGeoms, false);
  const poleMat = new THREE.MeshStandardMaterial({
    color: 0x1E2430,
    metalness: 0.85,
    roughness: 0.25
  });
  const poleMesh = new THREE.InstancedMesh(combinedPoleGeom, poleMat, count);
  poleMesh.castShadow = true;

  const lanternGeom = new THREE.SphereGeometry(0.36, 12, 12);
  lanternGeom.translate(1.45, 7.7, 0);
  const lanternMat = new THREE.MeshBasicMaterial({ color: 0xFFE6A8 });
  const lanternMesh = new THREE.InstancedMesh(lanternGeom, lanternMat, count);

  const lampPoolTex = createLampLightPoolTexture();
  const poolGeom = new THREE.PlaneGeometry(8.8, 8.8);
  poolGeom.rotateX(-Math.PI / 2);
  const poolMat = new THREE.MeshBasicMaterial({
    map: lampPoolTex,
    color: 0xFFF0BD,
    transparent: true,
    opacity: 0.0,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const poolMesh = new THREE.InstancedMesh(poolGeom, poolMat, count);

  const dummy = new THREE.Object3D();
  positions.forEach((p, idx) => {
    dummy.position.set(p.x, p.y, p.z);
    dummy.rotation.set(0, p.rotY, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();

    poleMesh.setMatrixAt(idx, dummy.matrix);
    lanternMesh.setMatrixAt(idx, dummy.matrix);

    const roadX = p.x > 0 ? roadWidth / 2 - 3.2 : -roadWidth / 2 + 3.2;
    dummy.position.set(roadX, 0.03, p.z);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    poolMesh.setMatrixAt(idx, dummy.matrix);
  });

  poleMesh.instanceMatrix.needsUpdate = true;
  lanternMesh.instanceMatrix.needsUpdate = true;
  poolMesh.instanceMatrix.needsUpdate = true;

  group.add(poleMesh);
  group.add(lanternMesh);
  group.add(poolMesh);

  const lanternDay = new THREE.Color(0x8899AA);
  const lanternNight = new THREE.Color(0xFFE6A8);

  return {
    group,
    updateThemeProgress: (progress) => {
      const p = Math.max(0, Math.min(1.0, progress));
      lanternMat.color.copy(lanternDay).lerp(lanternNight, p);
      poolMat.opacity = THREE.MathUtils.lerp(0.0, 0.65, p);
    },
    updateTheme: (isDark) => {
      const p = isDark ? 1.0 : 0.0;
      lanternMat.color.copy(lanternDay).lerp(lanternNight, p);
      poolMat.opacity = isDark ? 0.65 : 0.0;
    }
  };
}

// ==========================================================================
// 3. ROAD DECORATIONS: ZEBRA CROSSWALKS, CURB DRAIN SEAMS & PLANTERS (MERGED FOR 60FPS)
// ==========================================================================
export function createRoadIntersectionsAndCrosswalks(roadLength = 1350, roadWidth = 26) {
  const decorGroup = new THREE.Group();

  const zebraMat = new THREE.MeshBasicMaterial({ color: 0xF1F5F9 });
  const curbGutterMat = new THREE.MeshStandardMaterial({ color: 0x181D26, roughness: 0.6 });
  const planterMat = new THREE.MeshStandardMaterial({ color: 0xFFF0D5, roughness: 0.5 });
  const bushMat = new THREE.MeshStandardMaterial({ color: 0x14683E, roughness: 0.6 });

  const crosswalkPositions = [
    0,
    -120,
    -250,
    -380,
    -500,
    -630,
    -750,
    -880,
    -1000,
    -1090
  ];

  const stripeW = 0.75;
  const stripeL = 3.6;
  const zebraGeoms = [];

  crosswalkPositions.forEach(cZ => {
    for (let x = -roadWidth / 2 + 1.8; x <= roadWidth / 2 - 1.8; x += 1.45) {
      const stripeGeom = new THREE.PlaneGeometry(stripeW, stripeL);
      stripeGeom.rotateX(-Math.PI / 2);
      stripeGeom.translate(x, 0.025, cZ);
      zebraGeoms.push(stripeGeom);
    }

    const stopBarGeom = new THREE.PlaneGeometry(roadWidth - 2.0, 0.45);
    stopBarGeom.rotateX(-Math.PI / 2);
    stopBarGeom.translate(0, 0.025, cZ + 3.2);
    zebraGeoms.push(stopBarGeom);
  });

  if (zebraGeoms.length > 0) {
    const mergedZebra = BufferGeometryUtils.mergeGeometries(zebraGeoms, false);
    const zebraMesh = new THREE.Mesh(mergedZebra, zebraMat);
    decorGroup.add(zebraMesh);
  }

  const planterGeoms = [];
  const bushGeoms = [];

  for (let z = 25; z > -roadLength + 80; z -= 38) {
    const boxGeom = new THREE.BoxGeometry(1.6, 0.7, 3.2);
    boxGeom.translate(roadWidth / 2 + 3.2, 0.55, z);
    planterGeoms.push(boxGeom);

    const bushGeom = new THREE.SphereGeometry(1.0, 8, 8);
    bushGeom.scale(0.9, 0.8, 1.2);
    bushGeom.translate(roadWidth / 2 + 3.2, 1.25, z);
    bushGeoms.push(bushGeom);
  }

  if (planterGeoms.length > 0) {
    const mergedPlanters = BufferGeometryUtils.mergeGeometries(planterGeoms, false);
    const plantersMesh = new THREE.Mesh(mergedPlanters, planterMat);
    plantersMesh.castShadow = true;
    decorGroup.add(plantersMesh);
  }

  if (bushGeoms.length > 0) {
    const mergedBushes = BufferGeometryUtils.mergeGeometries(bushGeoms, false);
    const bushesMesh = new THREE.Mesh(mergedBushes, bushMat);
    decorGroup.add(bushesMesh);
  }

  const gutterGeom = new THREE.PlaneGeometry(0.35, roadLength);
  gutterGeom.rotateX(-Math.PI / 2);
  const gutterL = new THREE.Mesh(gutterGeom, curbGutterMat);
  gutterL.position.set(-roadWidth / 2 + 0.18, 0.015, -roadLength / 2 + 50);
  const gutterR = new THREE.Mesh(gutterGeom, curbGutterMat);
  gutterR.position.set(roadWidth / 2 - 0.18, 0.015, -roadLength / 2 + 50);
  decorGroup.add(gutterL, gutterR);

  return decorGroup;
}

// ==========================================================================
// 4. VIBRANT GLOWING MIAMI ART DECO HOTEL BUILDINGS (VIVID NEON SOAKED, ULTRA OPTIMIZED)
// ==========================================================================
const MIAMI_HOTEL_NAMES = [
  'THE TIDES',
  'CARLYLE',
  'COLONY',
  'DELANO',
  'SOLARA',
  'AVALON',
  'CARDOSO',
  'PARK CENTRAL',
  'OCEAN SURF',
  'MARLIN',
  'VICTOR',
  'NAUTILUS'
];

export function createArtDecoBuilding(w = 20, h = 36, d = 20, theme = 'light') {
  const bldg = new THREE.Group();

  // Signature Miami neon pairings that POP with intense saturation
  const miamiThemes = [
    {
      body: 0xFFF2DC,       // Warm Cream (Day)
      neonPrimary: 0xFF007F, // Deep Hot Magenta / Pink
      neonSecondary: 0x00F5FF, // Electric Cyan
      primaryHex: '#FF007F',
      secondaryHex: '#00F5FF'
    },
    {
      body: 0x85E8DC,       // Mint Pastel
      neonPrimary: 0x00F5FF, // Electric Cyan
      neonSecondary: 0x9933FF, // Neon Violet
      primaryHex: '#00F5FF',
      secondaryHex: '#9933FF'
    },
    {
      body: 0xFFDF9E,       // Sunburst Pastel
      neonPrimary: 0xFFB300, // Sunset Gold / Amber
      neonSecondary: 0xFF007F, // Hot Pink
      primaryHex: '#FFB300',
      secondaryHex: '#FF007F'
    },
    {
      body: 0xFFAAC8,       // Flamingo Blush
      neonPrimary: 0x00FF88, // Acid Neon Mint
      neonSecondary: 0x00E5FF, // Miami Aqua
      primaryHex: '#00FF88',
      secondaryHex: '#00E5FF'
    },
    {
      body: 0xFF8E7A,       // Coral
      neonPrimary: 0xFF3366, // Neon Coral
      neonSecondary: 0x9933FF, // Neon Violet
      primaryHex: '#FF3366',
      secondaryHex: '#9933FF'
    }
  ];

  const curTheme = miamiThemes[Math.floor(Math.random() * miamiThemes.length)];

  const facadeMat = new THREE.MeshStandardMaterial({
    color: curTheme.body,
    roughness: 0.65,
    metalness: 0.15
  });

  const trimMat = new THREE.MeshStandardMaterial({
    color: 0x1E2432,
    roughness: 0.45,
    metalness: 0.4
  });

  // Glowing High-Intensity Neon Materials
  const neonPrimaryMat = new THREE.MeshBasicMaterial({ color: curTheme.neonPrimary });
  const neonSecondaryMat = new THREE.MeshBasicMaterial({ color: curTheme.neonSecondary });

  // Multi-Color Interior Windows
  const amberWinMat = new THREE.MeshBasicMaterial({ color: 0xFFE585 });   // Warm lit room
  const cyanWinMat = new THREE.MeshBasicMaterial({ color: 0x00F5FF });    // Modern cyan room
  const magentaWinMat = new THREE.MeshBasicMaterial({ color: 0xFF007F }); // Party violet room
  const darkWinMat = new THREE.MeshStandardMaterial({ color: 0x0C121D, roughness: 0.1, metalness: 0.8 });

  // ── A. MAIN STEPPED BUILDING BODY (MERGED GEOMETRY) ──────────────────────
  const baseH = h * 0.72;
  const baseGeom = new THREE.BoxGeometry(w, baseH, d);
  baseGeom.translate(0, baseH / 2, 0);

  const tierH = h * 0.28;
  const tierGeom = new THREE.BoxGeometry(w * 0.8, tierH, d * 0.8);
  tierGeom.translate(0, baseH + tierH / 2, 0);

  const mergedFacade = BufferGeometryUtils.mergeGeometries([baseGeom, tierGeom], false);
  const facadeMesh = new THREE.Mesh(mergedFacade, facadeMat);
  facadeMesh.castShadow = true;
  facadeMesh.receiveShadow = true;
  bldg.add(facadeMesh);

  // ── B. GLOWING ARCHITECTURAL NEON TUBES & TRIM (MERGED BOXES) ───────────
  const primaryNeonBoxes = [];
  const secondaryNeonBoxes = [];
  const trimBoxes = [];
  const trimCylinders = [];
  const neonToruses = [];

  // 1. Upper Roof Ziggurat Neon Contours (Neon Primary)
  const roofNeonGeom = new THREE.BoxGeometry(w * 0.82, 0.25, d * 0.82);
  roofNeonGeom.translate(0, baseH + tierH + 0.12, 0);
  primaryNeonBoxes.push(roofNeonGeom);

  // 2. Mid Roof Tier Neon Contours (Neon Secondary)
  const midRoofNeonGeom = new THREE.BoxGeometry(w + 0.25, 0.25, d + 0.25);
  midRoofNeonGeom.translate(0, baseH + 0.12, 0);
  secondaryNeonBoxes.push(midRoofNeonGeom);

  // 3. Central Vertical Fin & Glowing Neon Spire
  const finH = h + 5.5;
  const finGeom = new THREE.BoxGeometry(0.9, finH, 1.4);
  finGeom.translate(0, finH / 2, -d / 2 - 0.45);
  trimBoxes.push(finGeom);

  // Primary Neon tube running down the central fin
  const finNeonGeom = new THREE.BoxGeometry(0.28, finH * 0.92, 0.15);
  finNeonGeom.translate(0, finH * 0.48, -d / 2 - 1.18);
  primaryNeonBoxes.push(finNeonGeom);

  // Rooftop Spire Needle with glowing beacon
  const needleGeom = new THREE.CylinderGeometry(0.06, 0.2, 5.0, 8);
  needleGeom.translate(0, finH + 2.5, -d / 2 - 0.45);
  const needle = new THREE.Mesh(needleGeom, neonSecondaryMat);
  bldg.add(needle);

  // 4. Horizontal Speedline Eyebrows & Balconies
  const floors = Math.floor(baseH / 4.8);
  for (let f = 1; f < floors; f++) {
    const yPos = f * 4.8;

    // Horizontal Eyebrow ledge with Glowing Neon Strip
    const eyebrowGeom = new THREE.BoxGeometry(w + 0.5, 0.25, 0.6);
    eyebrowGeom.translate(0, yPos, -d / 2 - 0.2);
    trimBoxes.push(eyebrowGeom);

    const eyebrowNeonGeom = new THREE.BoxGeometry(w + 0.55, 0.10, 0.15);
    eyebrowNeonGeom.translate(0, yPos, -d / 2 - 0.52);
    if (f % 2 === 0) {
      primaryNeonBoxes.push(eyebrowNeonGeom);
    } else {
      secondaryNeonBoxes.push(eyebrowNeonGeom);
    }

    // Curved Corner Balcony (with neon trim rim)
    const balcLGeom = new THREE.CylinderGeometry(2.4, 2.4, 0.85, 12, 1, false, 0, Math.PI / 2);
    balcLGeom.rotateY(Math.PI);
    balcLGeom.translate(-w / 2, yPos - 0.45, -d / 2);
    trimCylinders.push(balcLGeom);

    const balcRGeom = new THREE.CylinderGeometry(2.4, 2.4, 0.85, 12, 1, false, 0, Math.PI / 2);
    balcRGeom.rotateY(-Math.PI / 2);
    balcRGeom.translate(w / 2, yPos - 0.45, -d / 2);
    trimCylinders.push(balcRGeom);

    // Neon Rim around balconies
    const balcNeonLGeom = new THREE.TorusGeometry(2.42, 0.06, 6, 12, Math.PI / 2);
    balcNeonLGeom.rotateX(Math.PI / 2);
    balcNeonLGeom.rotateY(Math.PI);
    balcNeonLGeom.translate(-w / 2, yPos, -d / 2);
    neonToruses.push(balcNeonLGeom);

    const balcNeonRGeom = new THREE.TorusGeometry(2.42, 0.06, 6, 12, Math.PI / 2);
    balcNeonRGeom.rotateX(Math.PI / 2);
    balcNeonRGeom.rotateY(-Math.PI / 2);
    balcNeonRGeom.translate(w / 2, yPos, -d / 2);
    neonToruses.push(balcNeonRGeom);
  }

  // ── C. VIBRANT MULTI-COLOR LIT WINDOWS (MERGED PER COLOR) ───────────────
  const amberWinGeoms = [];
  const cyanWinGeoms = [];
  const magentaWinGeoms = [];
  const darkWinGeoms = [];

  const winCols = Math.floor(w / 3.8);
  for (let f = 1; f < floors; f++) {
    const yPos = f * 4.8 - 1.4;
    for (let c = -winCols / 2 + 0.5; c <= winCols / 2 - 0.5; c++) {
      const xPos = c * 3.4;
      if (Math.abs(xPos) < 1.2) continue; // Skip center fin

      const winGeom = new THREE.PlaneGeometry(1.6, 2.1);
      winGeom.rotateY(Math.PI);
      winGeom.translate(xPos, yPos, -d / 2 - 0.05);

      const rand = Math.random();
      if (rand > 0.45) {
        if (rand > 0.82) cyanWinGeoms.push(winGeom);
        else if (rand > 0.68) magentaWinGeoms.push(winGeom);
        else amberWinGeoms.push(winGeom);
      } else {
        darkWinGeoms.push(winGeom);
      }
    }
  }

  if (amberWinGeoms.length > 0) {
    const mergedAmber = BufferGeometryUtils.mergeGeometries(amberWinGeoms, false);
    bldg.add(new THREE.Mesh(mergedAmber, amberWinMat));
  }
  if (cyanWinGeoms.length > 0) {
    const mergedCyan = BufferGeometryUtils.mergeGeometries(cyanWinGeoms, false);
    bldg.add(new THREE.Mesh(mergedCyan, cyanWinMat));
  }
  if (magentaWinGeoms.length > 0) {
    const mergedMagenta = BufferGeometryUtils.mergeGeometries(magentaWinGeoms, false);
    bldg.add(new THREE.Mesh(mergedMagenta, magentaWinMat));
  }
  if (darkWinGeoms.length > 0) {
    const mergedDark = BufferGeometryUtils.mergeGeometries(darkWinGeoms, false);
    bldg.add(new THREE.Mesh(mergedDark, darkWinMat));
  }

  // ── D. GROUND-FLOOR ENTRANCE PORTICO & GLOWING MARQUEE ─────────────────
  const porticoW = 7.5;
  const awningGeom = new THREE.ConeGeometry(porticoW * 0.55, 1.8, 4);
  awningGeom.rotateY(Math.PI / 4);
  awningGeom.rotateX(-Math.PI / 2.8);
  const awningMat = new THREE.MeshStandardMaterial({
    color: curTheme.neonPrimary,
    roughness: 0.6
  });
  const awning = new THREE.Mesh(awningGeom, awningMat);
  awning.position.set(0, 3.2, -d / 2 - 2.2);
  bldg.add(awning);

  // Entrance Neon Marquee Arch
  const marqueeNeonGeom = new THREE.BoxGeometry(porticoW + 0.4, 0.2, 0.2);
  marqueeNeonGeom.translate(0, 2.5, -d / 2 - 2.6);
  secondaryNeonBoxes.push(marqueeNeonGeom);

  // ── E. MERGE ALL NEON & TRIM GROUPS ────────────────────────────────────
  if (primaryNeonBoxes.length > 0) {
    const mergedPrimaryNeon = BufferGeometryUtils.mergeGeometries(primaryNeonBoxes, false);
    bldg.add(new THREE.Mesh(mergedPrimaryNeon, neonPrimaryMat));
  }
  if (secondaryNeonBoxes.length > 0) {
    const mergedSecondaryNeon = BufferGeometryUtils.mergeGeometries(secondaryNeonBoxes, false);
    bldg.add(new THREE.Mesh(mergedSecondaryNeon, neonSecondaryMat));
  }
  if (trimBoxes.length > 0) {
    const mergedTrimBoxes = BufferGeometryUtils.mergeGeometries(trimBoxes, false);
    bldg.add(new THREE.Mesh(mergedTrimBoxes, trimMat));
  }
  if (trimCylinders.length > 0) {
    const mergedTrimCylinders = BufferGeometryUtils.mergeGeometries(trimCylinders, false);
    bldg.add(new THREE.Mesh(mergedTrimCylinders, trimMat));
  }
  if (neonToruses.length > 0) {
    const mergedNeonToruses = BufferGeometryUtils.mergeGeometries(neonToruses, false);
    bldg.add(new THREE.Mesh(mergedNeonToruses, neonPrimaryMat));
  }

  // ── F. AUTHENTIC ROOFTOP GLOWING NEON HOTEL NAME SIGNBOARD ─────────────
  const hotelName = MIAMI_HOTEL_NAMES[Math.floor(Math.random() * MIAMI_HOTEL_NAMES.length)];
  const hotelSignTex = createHotelSignTexture(hotelName, curTheme.primaryHex, curTheme.secondaryHex);

  const signBackGeom = new THREE.BoxGeometry(w * 0.72, 2.4, 0.4);
  const signBack = new THREE.Mesh(signBackGeom, new THREE.MeshStandardMaterial({ color: 0x0A0F1D, roughness: 0.3 }));
  signBack.position.set(0, h + 1.2, -d / 2 + 1.0);
  bldg.add(signBack);

  const signPlaneGeom = new THREE.PlaneGeometry(w * 0.70, 2.3);
  const signMat = hotelSignTex 
    ? new THREE.MeshBasicMaterial({ map: hotelSignTex, side: THREE.DoubleSide })
    : neonPrimaryMat;

  const signMesh = new THREE.Mesh(signPlaneGeom, signMat);
  signMesh.position.set(0, h + 1.2, -d / 2 + 0.78);
  signMesh.rotation.y = Math.PI; // Face oncoming boulevard traffic
  bldg.add(signMesh);

  // Soft Neon Glow Sprite behind the sign to cast atmospheric colored light into the sky
  const signHaloTex = createLightGlowTexture(curTheme.primaryHex === '#00F0FF' ? 'cyan' : 'white');
  if (signHaloTex) {
    const haloMat = new THREE.SpriteMaterial({
      map: signHaloTex,
      color: curTheme.neonPrimary,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const haloSprite = new THREE.Sprite(haloMat);
    haloSprite.position.set(0, h + 1.8, -d / 2 + 1.2);
    haloSprite.scale.set(16, 8, 1);
    bldg.add(haloSprite);
  }

  const facadeDay = new THREE.Color(curTheme.body);
  const facadeNight = new THREE.Color(0x141C2B);
  const neonPrimaryNight = new THREE.Color(curTheme.neonPrimary);
  const neonPrimaryDay = new THREE.Color(0x7A889A);
  const neonSecondaryNight = new THREE.Color(curTheme.neonSecondary);
  const neonSecondaryDay = new THREE.Color(0x687888);
  const amberWinNight = new THREE.Color(0xFFE585);
  const cyanWinNight = new THREE.Color(0x00F5FF);
  const magentaWinNight = new THREE.Color(0xFF007F);
  const winDay = new THREE.Color(0xA4BAC8);

  const updateThemeProgress = (progress) => {
    const p = Math.max(0, Math.min(1.0, progress));
    facadeMat.color.copy(facadeDay).lerp(facadeNight, p);
    neonPrimaryMat.color.copy(neonPrimaryDay).lerp(neonPrimaryNight, p);
    neonSecondaryMat.color.copy(neonSecondaryDay).lerp(neonSecondaryNight, p);
    amberWinMat.color.copy(winDay).lerp(amberWinNight, p);
    cyanWinMat.color.copy(winDay).lerp(cyanWinNight, p);
    magentaWinMat.color.copy(winDay).lerp(magentaWinNight, p);
  };

  return {
    group: bldg,
    hotelName,
    updateThemeProgress,
    updateTheme: (isDark) => {
      updateThemeProgress(isDark ? 1.0 : 0.0);
    }
  };
}

// ==========================================================================
// 5. CHECKPOINT HIGHWAY GANTRY WITH ILLUMINATED NAVBAR DESTINATION BOARD
// ==========================================================================
export function createCheckpointGantry(dest, roadWidth = 26) {
  const gantry = new THREE.Group();
  gantry.position.set(0, 0, dest.targetZ);

  const trussMat = new THREE.MeshStandardMaterial({
    color: 0x1E2433,
    metalness: 0.85,
    roughness: 0.25
  });

  const neonMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(dest.color)
  });

  // Two Tower Pylons
  const pylonGeom = new THREE.BoxGeometry(1.6, 10.5, 1.6);
  const pylonL = new THREE.Mesh(pylonGeom, trussMat);
  pylonL.position.set(-roadWidth / 2 - 1.2, 5.25, 0);
  pylonL.castShadow = true;
  const pylonR = new THREE.Mesh(pylonGeom, trussMat);
  pylonR.position.set(roadWidth / 2 + 1.2, 5.25, 0);
  pylonR.castShadow = true;
  gantry.add(pylonL, pylonR);

  // High Overhead Crossbeam
  const beamGeom = new THREE.BoxGeometry(roadWidth + 4.5, 2.2, 1.6);
  const beam = new THREE.Mesh(beamGeom, trussMat);
  beam.position.set(0, 9.4, 0);
  beam.castShadow = true;
  gantry.add(beam);

  // ILLUMINATED HIGHWAY OVERHEAD BOARD WITH REAL NAVBAR DESTINATION NAME!
  const signTex = createCheckpointSignTexture(dest);
  const signBoardW = roadWidth * 0.82;
  const signBoardH = 2.4;

  const signBacking = new THREE.Mesh(
    new THREE.BoxGeometry(signBoardW + 0.4, signBoardH + 0.4, 0.3),
    new THREE.MeshStandardMaterial({ color: 0x0A0F1D, roughness: 0.3 })
  );
  signBacking.position.set(0, 9.4, 0.7);
  gantry.add(signBacking);

  // Face oncoming traffic
  const signPlaneGeom = new THREE.PlaneGeometry(signBoardW, signBoardH);
  const signMat = signTex 
    ? new THREE.MeshBasicMaterial({ map: signTex, side: THREE.DoubleSide })
    : neonMat;

  const signMesh = new THREE.Mesh(signPlaneGeom, signMat);
  signMesh.position.set(0, 9.4, 0.86);
  gantry.add(signMesh);

  // Reverse side of sign
  const signMeshBack = new THREE.Mesh(signPlaneGeom, signMat);
  signMeshBack.position.set(0, 9.4, 0.54);
  signMeshBack.rotation.y = Math.PI;
  gantry.add(signMeshBack);

  // Overhead Traffic Signals on the crossbeam
  const signalBoxGeom = new THREE.BoxGeometry(0.6, 1.4, 0.4);
  const signalBoxL = new THREE.Mesh(signalBoxGeom, trussMat);
  signalBoxL.position.set(-6, 7.9, 0.7);
  const signalBoxR = new THREE.Mesh(signalBoxGeom, trussMat);
  signalBoxR.position.set(6, 7.9, 0.7);
  gantry.add(signalBoxL, signalBoxR);

  const greenLightGeom = new THREE.SphereGeometry(0.18, 8, 8);
  const greenLightL = new THREE.Mesh(greenLightGeom, new THREE.MeshBasicMaterial({ color: 0x00FF88 }));
  greenLightL.position.set(-6, 7.6, 0.92);
  const greenLightR = new THREE.Mesh(greenLightGeom, new THREE.MeshBasicMaterial({ color: 0x00FF88 }));
  greenLightR.position.set(6, 7.6, 0.92);
  gantry.add(greenLightL, greenLightR);

  // Twin Skyward Laser Beams
  const laserGeom = new THREE.CylinderGeometry(0.4, 0.4, 30, 8, 1, true);
  const laserMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(dest.color),
    transparent: true,
    opacity: 0.65,
    side: THREE.DoubleSide
  });
  const laserL = new THREE.Mesh(laserGeom, laserMat);
  laserL.position.set(-roadWidth / 2 - 1.2, 20, 0);
  const laserR = new THREE.Mesh(laserGeom, laserMat);
  laserR.position.set(roadWidth / 2 + 1.2, 20, 0);
  gantry.add(laserL, laserR);

  return gantry;
}

// ==========================================================================
// 7. LANDMARK BUILDINGS FOR ACTIVE DESTINATIONS (VIVID NEON ACCENTS)
// ==========================================================================
export function createDestinationBuilding(dest) {
  const group = new THREE.Group();

  switch (dest.id) {
    case 'about': {
      // 01 — STUDIO HQ: Grand Art Deco Glass Spire & Neon Purple/Cyan Outlines
      const baseMat = new THREE.MeshStandardMaterial({ color: 0xFFF0D5, metalness: 0.3, roughness: 0.4 });
      const glassMat = new THREE.MeshPhysicalMaterial({
        color: 0x9B5DE5,
        transparent: true,
        opacity: 0.8,
        roughness: 0.1,
        metalness: 0.8,
        clearcoat: 1.0
      });

      const tower = new THREE.Mesh(new THREE.BoxGeometry(24, 48, 24), baseMat);
      tower.position.y = 24;
      tower.castShadow = true;
      group.add(tower);

      // Neon Contour Rings around HQ Tower
      const ringNeonMat = new THREE.MeshBasicMaterial({ color: 0x9B5DE5 });
      const cyanNeonMat = new THREE.MeshBasicMaterial({ color: 0x00F0FF });

      const ring1 = new THREE.Mesh(new THREE.BoxGeometry(24.6, 0.4, 24.6), ringNeonMat);
      ring1.position.y = 48.2;
      const ring2 = new THREE.Mesh(new THREE.BoxGeometry(24.6, 0.4, 24.6), cyanNeonMat);
      ring2.position.y = 24.0;
      group.add(ring1, ring2);

      const glassSpire = new THREE.Mesh(new THREE.BoxGeometry(20, 22, 20), glassMat);
      glassSpire.position.y = 59;
      group.add(glassSpire);

      const spireNeon = new THREE.Mesh(new THREE.BoxGeometry(20.4, 0.4, 20.4), cyanNeonMat);
      spireNeon.position.y = 70.2;
      group.add(spireNeon);

      const signMat = new THREE.MeshBasicMaterial({ color: 0x9B5DE5 });
      const signBox = new THREE.Mesh(new THREE.BoxGeometry(16, 3.2, 0.5), signMat);
      signBox.position.set(0, 22, 12.3);
      group.add(signBox);

      const baseDay = new THREE.Color(0xFFF0D5);
      const baseNight = new THREE.Color(0x161C2C);
      const ringDay = new THREE.Color(0x685888);
      const ringNight = new THREE.Color(0x9B5DE5);
      const cyanDay = new THREE.Color(0x587888);
      const cyanNight = new THREE.Color(0x00F0FF);

      group.updateThemeProgress = (p) => {
        baseMat.color.copy(baseDay).lerp(baseNight, p);
        ringNeonMat.color.copy(ringDay).lerp(ringNight, p);
        cyanNeonMat.color.copy(cyanDay).lerp(cyanNight, p);
      };
      break;
    }

    case 'games': {
      // 02 — GAME DISTRICT: Entertainment Complex with Holographic Billboards
      const baseMat = new THREE.MeshStandardMaterial({ color: 0x140C1E, metalness: 0.6, roughness: 0.3 });
      const mainBuilding = new THREE.Mesh(new THREE.BoxGeometry(28, 36, 24), baseMat);
      mainBuilding.position.y = 18;
      mainBuilding.castShadow = true;
      group.add(mainBuilding);

      const neonPinkMat = new THREE.MeshBasicMaterial({ color: 0xFF2A85 });
      const neonCyanMat = new THREE.MeshBasicMaterial({ color: 0x00F0FF });

      // Neon Outlines on Billboard Complex
      const roofRing = new THREE.Mesh(new THREE.BoxGeometry(28.6, 0.5, 24.6), neonPinkMat);
      roofRing.position.y = 36.2;
      group.add(roofRing);

      const billboard = new THREE.Mesh(new THREE.BoxGeometry(22, 14, 0.6), neonPinkMat);
      billboard.position.set(0, 24, 12.4);
      group.add(billboard);

      const subBoard = new THREE.Mesh(new THREE.BoxGeometry(9, 7, 0.5), neonCyanMat);
      subBoard.position.set(-7, 9, 12.3);
      group.add(subBoard);

      const pinkDay = new THREE.Color(0x8A4868);
      const pinkNight = new THREE.Color(0xFF2A85);
      const cyanDay = new THREE.Color(0x487888);
      const cyanNight = new THREE.Color(0x00F0FF);

      group.updateThemeProgress = (p) => {
        neonPinkMat.color.copy(pinkDay).lerp(pinkNight, p);
        neonCyanMat.color.copy(cyanDay).lerp(cyanNight, p);
      };
      break;
    }

    case 'team': {
      // 03 — DEVELOPER HUB: Modern Creative Tech Atrium with Glowing Neon Louvers
      const bldgMat = new THREE.MeshStandardMaterial({ color: 0xE8F4F8, metalness: 0.2, roughness: 0.4 });
      const hub = new THREE.Mesh(new THREE.BoxGeometry(26, 40, 22), bldgMat);
      hub.position.y = 20;
      hub.castShadow = true;
      group.add(hub);

      const cyanMat = new THREE.MeshBasicMaterial({ color: 0x00F0FF });
      const pinkMat = new THREE.MeshBasicMaterial({ color: 0xFF2A85 });

      for (let x = -10; x <= 10; x += 5) {
        const finMat = (Math.abs(x) % 10 === 0) ? pinkMat : cyanMat;
        const fin = new THREE.Mesh(new THREE.BoxGeometry(0.7, 34, 1.8), finMat);
        fin.position.set(x, 20, 11.6);
        group.add(fin);
      }

      const hubDay = new THREE.Color(0xE8F4F8);
      const hubNight = new THREE.Color(0x141C28);
      const cyanDay = new THREE.Color(0x487888);
      const cyanNight = new THREE.Color(0x00F0FF);
      const pinkDay = new THREE.Color(0x8A4868);
      const pinkNight = new THREE.Color(0xFF2A85);

      group.updateThemeProgress = (p) => {
        bldgMat.color.copy(hubDay).lerp(hubNight, p);
        cyanMat.color.copy(cyanDay).lerp(cyanNight, p);
        pinkMat.color.copy(pinkDay).lerp(pinkNight, p);
      };
      break;
    }


  }

  return group;
}
