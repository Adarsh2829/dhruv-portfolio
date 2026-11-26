import * as THREE from 'three';
import * as BufferGeometryUtils from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// ==========================================================================
// PROCEDURAL REALISTIC MIAMI PALM TREE GENERATOR
// 4 Species: Tall Coastal Palm, Curved Beach Palm, Short Ornamental, Hotel Royal
// Feathered fronds with individual drooping leaflets, tapered segmented trunks,
// dynamic wind sway, and 100% collision-free placement off the road.
// ==========================================================================

// ── 1. PROCEDURAL FEATHERED PALM FROND GEOMETRY ────────────────────────────
function buildFeatheredFrondGeometry(length = 4.0, maxLeafWidth = 1.0, leafPairs = 12) {
  const vertices = [];
  const indices = [];
  const uvs = [];

  const segments = leafPairs;
  let vIdx = 0;

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const z = t * length;
    // Arch upward first, then droop down gracefully
    const y = Math.sin(t * Math.PI * 0.75) * 0.9 - Math.pow(t, 2) * 1.5;
    const w = Math.sin(t * Math.PI) * maxLeafWidth;

    // Center rachis point
    const cIdx = vIdx++;
    vertices.push(0, y, z);
    uvs.push(0.5, t);

    // Left leaflet tip
    const lIdx = vIdx++;
    vertices.push(-w, y - 0.3 * t, z + 0.1);
    uvs.push(0.0, t);

    // Right leaflet tip
    const rIdx = vIdx++;
    vertices.push(w, y - 0.3 * t, z + 0.1);
    uvs.push(1.0, t);

    if (i > 0) {
      const prevC = cIdx - 3;
      const prevL = cIdx - 2;
      const prevR = cIdx - 1;

      // Left leaflet quad (two triangles, double-sided)
      indices.push(prevC, lIdx, cIdx);
      indices.push(prevC, prevL, lIdx);
      indices.push(cIdx, lIdx, prevC);
      indices.push(lIdx, prevL, prevC);

      // Right leaflet quad (two triangles, double-sided)
      indices.push(prevC, cIdx, rIdx);
      indices.push(prevC, rIdx, prevR);
      indices.push(cIdx, prevC, rIdx);
      indices.push(rIdx, prevC, prevR);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setIndex(indices);
  geom.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.computeVertexNormals();
  return geom;
}

// ── 2. PALM CROWN GENERATOR (RADIAL FROND CLUSTERS + COCONUTS) ─────────────
function buildCrownGeometry(frondBaseGeom, frondCount = 13, crownScale = 1.0) {
  const crownGeoms = [];

  // Radial distribution across 3 vertical tiers (upper upright, middle spread, lower droop)
  for (let i = 0; i < frondCount; i++) {
    const angle = (i / frondCount) * Math.PI * 2 + (i % 2) * 0.2;
    const fg = frondBaseGeom.clone();

    // Scale variation per frond
    const scale = crownScale * (0.85 + (i % 3) * 0.12);
    fg.scale(scale, scale, scale);

    // Determine tier pitch
    let pitch = 0;
    let yOffset = 0;
    if (i % 3 === 0) {
      // Upper tier: angled upward
      pitch = THREE.MathUtils.degToRad(-24 + (i % 2) * 6);
      yOffset = 0.25;
    } else if (i % 3 === 1) {
      // Middle tier: spreading horizontally
      pitch = THREE.MathUtils.degToRad(-5 + (i % 2) * 4);
      yOffset = 0.05;
    } else {
      // Lower tier: drooping heavily
      pitch = THREE.MathUtils.degToRad(22 + (i % 2) * 6);
      yOffset = -0.15;
    }

    // Apply rotation: first pitch around X, then yaw around Y
    fg.rotateX(pitch);
    fg.rotateY(angle);
    fg.translate(0, yOffset, 0);

    crownGeoms.push(fg);
  }

  // Cluster of coconuts at base of crown
  const coconutGeom = new THREE.SphereGeometry(0.2, 6, 6);
  for (let c = 0; c < 5; c++) {
    const cg = coconutGeom.clone();
    const cAngle = (c / 5) * Math.PI * 2;
    cg.translate(Math.cos(cAngle) * 0.28, -0.22, Math.sin(cAngle) * 0.28);
    crownGeoms.push(cg);
  }

  return BufferGeometryUtils.mergeGeometries(crownGeoms, false);
}

// ── 3. PROCEDURAL TAPERED TRUNK GEOMETRY WITH BARK RINGS ───────────────────
function buildTrunkGeometry(species = 0) {
  let height = 11.5;
  let baseRadius = 0.38;
  let points = [];

  if (species === 0) {
    // Tall Coastal Palm (graceful gentle arch)
    height = 12.0;
    baseRadius = 0.40;
    points = [
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.3, height * 0.3, 0.1),
      new THREE.Vector3(0.8, height * 0.65, 0.3),
      new THREE.Vector3(1.3, height, 0.5)
    ];
  } else if (species === 1) {
    // Curved Beach Palm (pronounced tropical lean toward ocean)
    height = 9.2;
    baseRadius = 0.36;
    points = [
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.5, height * 0.25, 0.2),
      new THREE.Vector3(1.4, height * 0.6, 0.5),
      new THREE.Vector3(2.2, height, 0.8)
    ];
  } else if (species === 2) {
    // Short Ornamental Palm (thick stocky tapered base)
    height = 5.8;
    baseRadius = 0.52;
    points = [
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.1, height * 0.35, 0.05),
      new THREE.Vector3(0.25, height * 0.7, 0.12),
      new THREE.Vector3(0.35, height, 0.18)
    ];
  } else {
    // Hotel Royal Palm (tall stately columnar with smooth green crownshaft)
    height = 14.5;
    baseRadius = 0.46;
    points = [
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.1, height * 0.3, 0.05),
      new THREE.Vector3(0.2, height * 0.65, 0.1),
      new THREE.Vector3(0.25, height, 0.12)
    ];
  }

  const curve = new THREE.CatmullRomCurve3(points);
  const segments = species === 2 ? 14 : 18;
  const radialSegments = 7;
  
  const vertices = [];
  const indices = [];
  const normals = [];
  const uvs = [];

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const center = curve.getPoint(t);
    const tangent = curve.getTangent(t);
    const normal = new THREE.Vector3(-tangent.y, tangent.x, 0).normalize();
    const binormal = new THREE.Vector3().crossVectors(tangent, normal).normalize();

    let r = baseRadius * (1 - t * 0.48);
    // Subtle growth ring bumps
    r += Math.sin(t * segments * Math.PI) * 0.02;

    for (let j = 0; j <= radialSegments; j++) {
      const theta = (j / radialSegments) * Math.PI * 2;
      const cos = Math.cos(theta);
      const sin = Math.sin(theta);

      const vx = center.x + (normal.x * cos + binormal.x * sin) * r;
      const vy = center.y + (normal.y * cos + binormal.y * sin) * r;
      const vz = center.z + (normal.z * cos + binormal.z * sin) * r;

      vertices.push(vx, vy, vz);
      normals.push(normal.x * cos + binormal.x * sin, normal.y * cos + binormal.y * sin, normal.z * cos + binormal.z * sin);
      uvs.push(j / radialSegments, t);
    }
  }

  for (let i = 0; i < segments; i++) {
    for (let j = 0; j < radialSegments; j++) {
      const a = i * (radialSegments + 1) + j;
      const b = (i + 1) * (radialSegments + 1) + j;
      const c = (i + 1) * (radialSegments + 1) + (j + 1);
      const d = i * (radialSegments + 1) + (j + 1);

      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  const trunkGeom = new THREE.BufferGeometry();
  trunkGeom.setIndex(indices);
  trunkGeom.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  trunkGeom.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  trunkGeom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));

  const crownTopPoint = points[points.length - 1];

  return {
    geometry: trunkGeom,
    crownOffset: crownTopPoint,
    height
  };
}

// ── 4. MAIN EXPORT: CREATE REALISTIC INSTANCED MIAMI PALM TREES ────────────
export function createRealisticPalmTrees(roadLength = 1350, roadWidth = 26) {
  const masterGroup = new THREE.Group();

  // Create base frond geometry
  const baseFrondGeom = buildFeatheredFrondGeometry(4.2, 1.1, 14);
  const shortFrondGeom = buildFeatheredFrondGeometry(3.2, 0.9, 10);

  // Generate the 4 tree types (Trunk + Crown)
  const treeSpeciesData = [
    {
      trunk: buildTrunkGeometry(0),
      crownGeom: buildCrownGeometry(baseFrondGeom, 14, 1.05)
    },
    {
      trunk: buildTrunkGeometry(1),
      crownGeom: buildCrownGeometry(baseFrondGeom, 13, 0.95)
    },
    {
      trunk: buildTrunkGeometry(2),
      crownGeom: buildCrownGeometry(shortFrondGeom, 11, 0.85)
    },
    {
      trunk: buildTrunkGeometry(3),
      crownGeom: buildCrownGeometry(baseFrondGeom, 15, 1.18)
    }
  ];

  // Materials
  const trunkMaterial = new THREE.MeshStandardMaterial({
    color: 0x6E5136, // Warm coconut palm wood
    roughness: 0.88,
    metalness: 0.08
  });

  const frondMaterial = new THREE.MeshStandardMaterial({
    color: 0x187848, // Vibrant tropical palm green
    roughness: 0.55,
    metalness: 0.12,
    side: THREE.DoubleSide
  });

  // Calculate layout positions across the entire coastal strip
  // ABSOLUTELY ZERO TREES ON THE ROAD (Road spans x = -13 to +13)
  const allPositions = [];

  // A. Sidewalk Boulevard Palms (Left & Right sidewalks)
  for (let z = 35; z > -roadLength + 60; z -= 30) {
    // Left sidewalk (x <= -16.2, between road and sand)
    allPositions.push({
      x: -roadWidth / 2 - 3.4,
      y: 0.12,
      z: z + (Math.sin(z) * 1.5),
      species: Math.floor(Math.random() * 3),
      scale: 0.92 + Math.random() * 0.2,
      rotY: Math.random() * Math.PI * 2
    });

    // Right sidewalk (x >= +16.2, in front of Art Deco hotels)
    allPositions.push({
      x: roadWidth / 2 + 3.4,
      y: 0.12,
      z: z + 15 + (Math.cos(z) * 1.5),
      species: (z % 60 === 0) ? 3 : Math.floor(Math.random() * 3),
      scale: 0.92 + Math.random() * 0.25,
      rotY: Math.random() * Math.PI * 2
    });
  }

  // B. Beach clusters (deep on the sand: x = -28 to -44)
  for (let z = 10; z > -roadLength + 80; z -= 55) {
    const clusterCount = 2 + Math.floor(Math.random() * 2);
    for (let c = 0; c < clusterCount; c++) {
      allPositions.push({
        x: -28 - Math.random() * 12,
        y: -0.15,
        z: z + (c * 5) + (Math.random() - 0.5) * 4,
        species: 1,
        scale: 0.85 + Math.random() * 0.3,
        rotY: (Math.random() * 0.6) + Math.PI * 0.8
      });
    }
  }

  // Safety filter: ensure zero instances ever exist on the road!
  const safePositions = allPositions.filter(p => Math.abs(p.x) >= roadWidth / 2 + 1.2);

  // Group positions by species
  const speciesGroups = [[], [], [], []];
  safePositions.forEach(p => {
    speciesGroups[p.species].push(p);
  });

  const instancedSpecies = [];
  const dummy = new THREE.Object3D();
  const dummyCrown = new THREE.Object3D();

  speciesGroups.forEach((groupPositions, specIdx) => {
    const count = groupPositions.length;
    if (count === 0) return;

    const data = treeSpeciesData[specIdx];

    // Trunk InstancedMesh
    const trunkMesh = new THREE.InstancedMesh(data.trunk.geometry, trunkMaterial, count);
    trunkMesh.castShadow = true;
    trunkMesh.receiveShadow = true;

    // Crown InstancedMesh
    const crownMesh = new THREE.InstancedMesh(data.crownGeom, frondMaterial, count);
    crownMesh.castShadow = true;

    groupPositions.forEach((p, idx) => {
      // 1. Position Trunk
      dummy.position.set(p.x, p.y, p.z);
      dummy.rotation.set(0, p.rotY, 0);
      dummy.scale.set(p.scale, p.scale, p.scale);
      dummy.updateMatrix();
      trunkMesh.setMatrixAt(idx, dummy.matrix);

      // 2. Position Crown atop trunk
      const rotatedOffset = data.trunk.crownOffset.clone()
        .applyAxisAngle(new THREE.Vector3(0, 1, 0), p.rotY)
        .multiplyScalar(p.scale);

      dummyCrown.position.set(
        p.x + rotatedOffset.x,
        p.y + rotatedOffset.y,
        p.z + rotatedOffset.z
      );
      dummyCrown.rotation.set(0, p.rotY, 0);
      dummyCrown.scale.set(p.scale, p.scale, p.scale);
      dummyCrown.updateMatrix();
      crownMesh.setMatrixAt(idx, dummyCrown.matrix);
    });

    trunkMesh.instanceMatrix.needsUpdate = true;
    crownMesh.instanceMatrix.needsUpdate = true;

    masterGroup.add(trunkMesh);
    masterGroup.add(crownMesh);

    instancedSpecies.push({
      specIdx,
      crownMesh,
      trunkMesh,
      positions: groupPositions,
      crownOffset: data.trunk.crownOffset
    });
  });

  // Dynamic wind sway animation update
  let windTime = 0;

  const frondDay = new THREE.Color(0x187848);
  const frondNight = new THREE.Color(0x0E4C2C);
  const trunkDay = new THREE.Color(0x6E5136);
  const trunkNight = new THREE.Color(0x3E2D1E);

  return {
    group: masterGroup,
    updateWind: (time = 0) => {
      windTime = time;
      const swayAmplitude = 0.055;
      const swayFreq = 1.6;

      instancedSpecies.forEach((spec) => {
        const dummyC = new THREE.Object3D();
        spec.positions.forEach((p, idx) => {
          const sway = Math.sin(windTime * swayFreq + p.z * 0.03 + p.x * 0.04) * swayAmplitude;
          const rotatedOffset = spec.crownOffset.clone()
            .applyAxisAngle(new THREE.Vector3(0, 1, 0), p.rotY)
            .multiplyScalar(p.scale);

          dummyC.position.set(
            p.x + rotatedOffset.x + sway * 0.4,
            p.y + rotatedOffset.y,
            p.z + rotatedOffset.z
          );
          dummyC.rotation.set(sway * 0.6, p.rotY, sway * 0.4);
          dummyC.scale.set(p.scale, p.scale, p.scale);
          dummyC.updateMatrix();
          spec.crownMesh.setMatrixAt(idx, dummyC.matrix);
        });
        spec.crownMesh.instanceMatrix.needsUpdate = true;
      });
    },
    updateThemeProgress: (progress) => {
      const p = Math.max(0, Math.min(1.0, progress));
      frondMaterial.color.copy(frondDay).lerp(frondNight, p);
      trunkMaterial.color.copy(trunkDay).lerp(trunkNight, p);
    },
    updateTheme: (isDark) => {
      const p = isDark ? 1.0 : 0.0;
      frondMaterial.color.copy(frondDay).lerp(frondNight, p);
      trunkMaterial.color.copy(trunkDay).lerp(trunkNight, p);
    }
  };
}
