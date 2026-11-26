import * as THREE from 'three';
import * as BufferGeometryUtils from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// ==========================================================================
// HIGH-PERFORMANCE PROCEDURAL MIAMI BEACH ASSETS (ZERO-LAG MERGED DRAW CALLS)
// ==========================================================================

// ── 1. ART DECO LIFEGUARD TOWER (OPTIMIZED MERGED GEOMETRY) ────────────────
export function createLifeguardTower(scheme = 'flamingo') {
  const tower = new THREE.Group();

  let bodyColor = 0xFF2A85;  // Flamingo neon pink
  let trimColor = 0x00F0FF;  // Miami cyan
  let roofColor = 0xFFD700;  // Sun gold

  if (scheme === 'turquoise') {
    bodyColor = 0x00D5D8;
    trimColor = 0xFF2A85;
    roofColor = 0xFFFFFF;
  } else if (scheme === 'classic') {
    bodyColor = 0xEA2E49;
    trimColor = 0xFFFFFF;
    roofColor = 0x003366;
  }

  const woodStiltMat = new THREE.MeshStandardMaterial({ color: 0x96714E, roughness: 0.85 });
  const bodyMat = new THREE.MeshStandardMaterial({ color: bodyColor, roughness: 0.45 });
  const trimMat = new THREE.MeshStandardMaterial({ color: trimColor, roughness: 0.4 });
  const roofMat = new THREE.MeshStandardMaterial({ color: roofColor, roughness: 0.35 });

  // Merge Stilts & Braces into ONE single mesh
  const stiltGeoms = [];
  const stiltH = 4.2;
  const singleStilt = new THREE.CylinderGeometry(0.12, 0.14, stiltH, 6);

  const stiltPositions = [
    { x: -1.4, z: -1.4, rotX: 0.08, rotZ: -0.08 },
    { x: 1.4, z: -1.4, rotX: 0.08, rotZ: 0.08 },
    { x: -1.4, z: 1.4, rotX: -0.08, rotZ: -0.08 },
    { x: 1.4, z: 1.4, rotX: -0.08, rotZ: 0.08 }
  ];

  stiltPositions.forEach(sp => {
    const sg = singleStilt.clone();
    sg.rotateX(sp.rotX);
    sg.rotateZ(sp.rotZ);
    sg.translate(sp.x, stiltH / 2, sp.z);
    stiltGeoms.push(sg);
  });

  const braceGeom = new THREE.BoxGeometry(2.8, 0.08, 0.08);
  const b1 = braceGeom.clone();
  b1.translate(0, 1.8, -1.4);
  const b2 = braceGeom.clone();
  b2.translate(0, 1.8, 1.4);
  stiltGeoms.push(b1, b2);

  const mergedStilts = BufferGeometryUtils.mergeGeometries(stiltGeoms, false);
  const stiltMesh = new THREE.Mesh(mergedStilts, woodStiltMat);
  stiltMesh.castShadow = true;
  tower.add(stiltMesh);

  // Deck & Railings (Merged Trim)
  const trimGeoms = [];
  const deckGeom = new THREE.BoxGeometry(3.6, 0.22, 3.6);
  deckGeom.translate(0, stiltH, 0);
  trimGeoms.push(deckGeom);

  const railN = new THREE.BoxGeometry(3.6, 0.8, 0.08);
  railN.translate(0, stiltH + 0.45, -1.75);
  const railS = new THREE.BoxGeometry(3.6, 0.8, 0.08);
  railS.translate(0, stiltH + 0.45, 1.75);
  trimGeoms.push(railN, railS);

  const mergedTrim = BufferGeometryUtils.mergeGeometries(trimGeoms, false);
  const trimMesh = new THREE.Mesh(mergedTrim, trimMat);
  tower.add(trimMesh);

  // Cabin
  const cabinGeom = new THREE.BoxGeometry(2.4, 2.3, 2.4);
  const cabin = new THREE.Mesh(cabinGeom, bodyMat);
  cabin.position.set(0, stiltH + 1.25, 0);
  cabin.castShadow = true;
  tower.add(cabin);

  // Roof
  const roofGeom = new THREE.BoxGeometry(3.4, 0.35, 3.4);
  const roof = new THREE.Mesh(roofGeom, roofMat);
  roof.position.set(0, stiltH + 2.5, 0);
  roof.rotation.x = -0.12;
  roof.castShadow = true;
  tower.add(roof);

  return tower;
}

// ── 2. BEACH VOLLEYBALL COURT ──────────────────────────────────────────────
export function createBeachVolleyballCourt() {
  const court = new THREE.Group();

  const poleMat = new THREE.MeshStandardMaterial({ color: 0x2A2E3D, roughness: 0.4 });
  const sandRibbonMat = new THREE.MeshBasicMaterial({ color: 0x00E5FF, side: THREE.DoubleSide });

  const lineW = 16;
  const lineH = 8;
  const boundaryGeoms = [];

  const l1 = new THREE.PlaneGeometry(lineW, 0.12);
  l1.rotateX(-Math.PI / 2);
  l1.translate(0, -0.08, -lineH / 2);
  const l2 = new THREE.PlaneGeometry(lineW, 0.12);
  l2.rotateX(-Math.PI / 2);
  l2.translate(0, -0.08, lineH / 2);
  const l3 = new THREE.PlaneGeometry(0.12, lineH);
  l3.rotateX(-Math.PI / 2);
  l3.translate(-lineW / 2, -0.08, 0);
  const l4 = new THREE.PlaneGeometry(0.12, lineH);
  l4.rotateX(-Math.PI / 2);
  l4.translate(lineW / 2, -0.08, 0);
  boundaryGeoms.push(l1, l2, l3, l4);

  const mergedBoundary = BufferGeometryUtils.mergeGeometries(boundaryGeoms, false);
  const boundaryMesh = new THREE.Mesh(mergedBoundary, sandRibbonMat);
  court.add(boundaryMesh);

  // Poles
  const poleGeom = new THREE.CylinderGeometry(0.08, 0.08, 2.8, 8);
  const p1 = poleGeom.clone();
  p1.translate(0, 1.4, -lineH / 2 - 0.6);
  const p2 = poleGeom.clone();
  p2.translate(0, 1.4, lineH / 2 + 0.6);
  const mergedPoles = BufferGeometryUtils.mergeGeometries([p1, p2], false);
  const polesMesh = new THREE.Mesh(mergedPoles, poleMat);
  court.add(polesMesh);

  // Net
  const netMat = new THREE.MeshBasicMaterial({ color: 0x111111, wireframe: true });
  const netMesh = new THREE.Mesh(new THREE.PlaneGeometry(lineH + 1.2, 1.0), netMat);
  netMesh.position.set(0, 2.0, 0);
  netMesh.rotation.y = Math.PI / 2;
  court.add(netMesh);

  return court;
}

// ── 3. BEACHFRONT TIKI LOUNGE ("SOLARA BEACH CLUB") ────────────────────────
export function createTikiLoungePavilion() {
  const pavilion = new THREE.Group();

  const timberMat = new THREE.MeshStandardMaterial({ color: 0x5C3E21, roughness: 0.85 });
  const deckMat = new THREE.MeshStandardMaterial({ color: 0x825E3B, roughness: 0.75 });
  const thatchRoofMat = new THREE.MeshStandardMaterial({ color: 0xD8B273, roughness: 0.95 });
  const neonPink = new THREE.MeshBasicMaterial({ color: 0xFF2A85 });
  const neonCyan = new THREE.MeshBasicMaterial({ color: 0x00F0FF });

  // Deck
  const deck = new THREE.Mesh(new THREE.BoxGeometry(14, 0.35, 10), deckMat);
  deck.position.set(0, 0.18, 0);
  deck.receiveShadow = true;
  pavilion.add(deck);

  // Posts (Merged into single geometry)
  const postGeom = new THREE.CylinderGeometry(0.18, 0.2, 4.4, 6);
  const colPositions = [
    { x: -6.4, z: -4.4 }, { x: -2.1, z: -4.4 }, { x: 2.1, z: -4.4 }, { x: 6.4, z: -4.4 },
    { x: -6.4, z: 4.4 }, { x: -2.1, z: 4.4 }, { x: 2.1, z: 4.4 }, { x: 6.4, z: 4.4 }
  ];
  const postGeoms = [];
  colPositions.forEach(cp => {
    const pg = postGeom.clone();
    pg.translate(cp.x, 2.35, cp.z);
    postGeoms.push(pg);
  });
  const mergedPosts = BufferGeometryUtils.mergeGeometries(postGeoms, false);
  const postsMesh = new THREE.Mesh(mergedPosts, timberMat);
  postsMesh.castShadow = true;
  pavilion.add(postsMesh);

  // Roof
  const roof = new THREE.Mesh(new THREE.BoxGeometry(15.2, 0.45, 11.2), thatchRoofMat);
  roof.position.set(0, 4.7, 0);
  roof.castShadow = true;
  pavilion.add(roof);

  const ridge = new THREE.Mesh(new THREE.ConeGeometry(7.8, 1.8, 4), thatchRoofMat);
  ridge.position.set(0, 5.8, 0);
  ridge.rotation.y = Math.PI / 4;
  pavilion.add(ridge);

  // Neon Sign
  const signBacking = new THREE.Mesh(
    new THREE.BoxGeometry(8.2, 1.4, 0.25),
    new THREE.MeshStandardMaterial({ color: 0x111624, roughness: 0.3 })
  );
  signBacking.position.set(0, 4.9, 5.7);
  pavilion.add(signBacking);

  const signPink = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.7, 0.35), neonPink);
  signPink.position.set(0, 5.0, 5.75);
  const signCyan = new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.35, 0.35), neonCyan);
  signCyan.position.set(0, 4.45, 5.75);
  pavilion.add(signPink, signCyan);

  return pavilion;
}

// ── 4. STRIPED BEACH UMBRELLAS & RECLINING LOUNGERS (MERGED ZERO-LAG) ──────
export function createBeachLoungerSet(scheme = 0) {
  const setGroup = new THREE.Group();

  const fabricColors = [0xFF2A85, 0x00F0FF, 0xFFB800, 0x9B5DE5];
  const colA = fabricColors[scheme % fabricColors.length];

  const poleMat = new THREE.MeshStandardMaterial({ color: 0xE8ECF2, roughness: 0.3 });
  const umbrellaMat = new THREE.MeshStandardMaterial({ color: colA, roughness: 0.65 });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x8A6240, roughness: 0.75 });
  const towelMat = new THREE.MeshStandardMaterial({ color: colA, roughness: 0.6 });

  // Single umbrella cone canopy (1 draw call instead of 12!)
  const umbrellaCanopy = new THREE.Mesh(new THREE.ConeGeometry(1.6, 0.85, 12, 1, false), umbrellaMat);
  umbrellaCanopy.position.set(0, 2.4, 0);
  umbrellaCanopy.rotation.z = 0.12;
  setGroup.add(umbrellaCanopy);

  const umbrellaPole = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 2.5, 6), poleMat);
  umbrellaPole.position.set(0, 1.25, 0);
  setGroup.add(umbrellaPole);

  // Merged Lounger Wood Frames (1 draw call for both loungers!)
  const loungerGeoms = [];
  [-1.3, 1.3].forEach(xOff => {
    const bed = new THREE.BoxGeometry(0.72, 0.12, 1.4);
    bed.translate(xOff, 0.22, 0.6);

    const back = new THREE.BoxGeometry(0.72, 0.12, 0.7);
    back.rotateX(-Math.PI / 5.5);
    back.translate(xOff, 0.45, -0.2);

    loungerGeoms.push(bed, back);
  });

  const mergedLoungers = BufferGeometryUtils.mergeGeometries(loungerGeoms, false);
  const loungersMesh = new THREE.Mesh(mergedLoungers, woodMat);
  setGroup.add(loungersMesh);

  // Towels (Merged into 1 mesh)
  const towelGeoms = [];
  [-1.3, 1.3].forEach(xOff => {
    const t = new THREE.BoxGeometry(0.58, 0.04, 1.1);
    t.translate(xOff, 0.29, 0.6);
    towelGeoms.push(t);
  });
  const mergedTowels = BufferGeometryUtils.mergeGeometries(towelGeoms, false);
  const towelsMesh = new THREE.Mesh(mergedTowels, towelMat);
  setGroup.add(towelsMesh);

  return setGroup;
}

// ── 5. WOODEN BEACH BOARDWALK (SINGLE MERGED GEOMETRY) ─────────────────────
export function createBeachBoardwalk(length = 24, width = 2.4) {
  const plankMat = new THREE.MeshStandardMaterial({
    color: 0x946E48,
    roughness: 0.82
  });

  const plankGeom = new THREE.BoxGeometry(width, 0.1, 0.32);
  const plankCount = Math.floor(length / 0.42);
  const plankGeoms = [];

  for (let i = 0; i < plankCount; i++) {
    const pg = plankGeom.clone();
    pg.translate(0, 0.05, i * 0.42);
    plankGeoms.push(pg);
  }

  const mergedBoardwalk = BufferGeometryUtils.mergeGeometries(plankGeoms, false);
  const boardwalkMesh = new THREE.Mesh(mergedBoardwalk, plankMat);
  boardwalkMesh.receiveShadow = true;
  return boardwalkMesh;
}

// ── 6. ASSEMBLE COMPLETE BEACH ENVIRONMENT ────────────────────────────────
export function createCompleteBeachEnvironment(roadLength = 1350, roadWidth = 26) {
  const beachGroup = new THREE.Group();

  // Lifeguard Towers (3 towers along coast)
  const towerPositions = [
    { z: -140, scheme: 'flamingo' },
    { z: -560, scheme: 'turquoise' },
    { z: -940, scheme: 'classic' }
  ];

  towerPositions.forEach(tp => {
    const tower = createLifeguardTower(tp.scheme);
    tower.position.set(-42, -0.2, tp.z);
    tower.rotation.y = Math.PI * 0.45;
    beachGroup.add(tower);

    const walk = createBeachBoardwalk(22, 1.8);
    walk.position.set(-28, -0.05, tp.z - 2);
    walk.rotation.y = Math.PI / 2;
    beachGroup.add(walk);
  });

  // Volleyball Courts
  const courtPositions = [-280, -780];
  courtPositions.forEach(cz => {
    const court = createBeachVolleyballCourt();
    court.position.set(-32, -0.05, cz);
    beachGroup.add(court);
  });

  // Tiki Lounge ("SOLARA BEACH CLUB")
  const pavilionZ = -440;
  const pavilion = createTikiLoungePavilion();
  pavilion.position.set(-34, -0.05, pavilionZ);
  beachGroup.add(pavilion);

  const loungeWalk = createBeachBoardwalk(18, 2.4);
  loungeWalk.position.set(-25, 0.02, pavilionZ);
  loungeWalk.rotation.y = Math.PI / 2;
  beachGroup.add(loungeWalk);

  // Clusters of Striped Umbrellas & Loungers (Spaced every 45m)
  for (let z = 20; z > -roadLength + 80; z -= 45) {
    const nearTower = towerPositions.some(tp => Math.abs(z - tp.z) < 24);
    const nearPavilion = Math.abs(z - pavilionZ) < 28;
    const nearCourt = courtPositions.some(cz => Math.abs(z - cz) < 24);

    if (!nearTower && !nearPavilion && !nearCourt) {
      const set = createBeachLoungerSet(Math.floor(Math.abs(z / 45)));
      const xPos = -35 + (Math.sin(z * 0.04) * 5);
      set.position.set(xPos, -0.15, z);
      beachGroup.add(set);
    }
  }

  return beachGroup;
}
