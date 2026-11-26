import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { 
  createSportsCar, 
  createInstancedStreetLamps, 
  createRoadIntersectionsAndCrosswalks,
  createArtDecoBuilding, 
  createDestinationBuilding,
  createCheckpointGantry
} from './CityAssets';
import { createRealisticPalmTrees } from './PalmTreeGenerator';
import { createCompleteBeachEnvironment } from './BeachAssets';
import { createTropicalOceanMaterial } from './OceanShader';
import { DESTINATIONS, CITY_CONFIG, MIAMI_PALETTE } from '../data/destinations';
import { sound } from '../utils/audio';

export const ThreeCityScene = ({
  activeDestination,
  onDestinationReach,
  cameraMode = 'chase', // 'chase' | 'cinematic' | 'close'
  themeMode = 'light',   // 'light' (Tropical Day) | 'dark' (Neon Night)
  quality = 'high',      // 'low' | 'medium' | 'high'
  onTelemetryUpdate,
  autopilotTarget,
  isIntroPlaying = false,
  onIntroComplete,
  onJourneyReset,
  isModalOpen = false
}) => {
  const mountRef = useRef(null);

  // References to keep scene alive without re-creating on prop changes
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const cameraRef = useRef(null);
  const carDataRef = useRef(null);
  const oceanRef = useRef(null);
  const oceanMaterialRef = useRef(null);
  const roadMatRef = useRef(null);
  const sandMatRef = useRef(null);
  const wetSandMatRef = useRef(null);
  const sidewalkMatRef = useRef(null);
  const sunLightRef = useRef(null);
  const ambientLightRef = useRef(null);
  const hemiLightRef = useRef(null);
  const palmAssetsRef = useRef(null);
  const lampAssetsRef = useRef(null);
  const buildingsRef = useRef([]);

  // Parking state refs
  const parkingState = useRef({
    isParkingSequence: false,
    isParked: false
  });

  // Live state refs updated by props
  const propsRef = useRef({
    cameraMode,
    themeMode,
    quality,
    autopilotTarget,
    isIntroPlaying,
    isModalOpen
  });

  useEffect(() => {
    propsRef.current.cameraMode = cameraMode;
    propsRef.current.themeMode = themeMode;
    propsRef.current.quality = quality;
    propsRef.current.autopilotTarget = autopilotTarget;
    propsRef.current.isIntroPlaying = isIntroPlaying;
    propsRef.current.isModalOpen = isModalOpen;
    if (isModalOpen) {
      keys.current = {};
    }
  }, [cameraMode, themeMode, quality, autopilotTarget, isIntroPlaying, isModalOpen]);

  // Vehicle physics state — tuned for realistic, smooth muscle car acceleration & handling
  const vehicleState = useRef({
    x: 0,
    y: 0,
    z: 15,
    speed: 0,
    maxSpeed: 1.55,       // ~140 MPH top speed
    accel: 0.0072,       // Realistic, smooth torque curve (prevents instant speed jumping)
    decel: 0.0028,       // Natural engine braking & coasting rolling resistance
    brakeDecel: 0.016,   // Responsive hydraulic disc brakes
    lateralSpeed: 0,     // Responsive lateral velocity across lanes
    maxLateralSpeed: 0.65,
    lateralAccel: 0.055,
    heading: 0,          // Body yaw rotation
    steerAngle: 0,       // Wheel turn angle
    isBraking: false,
    isAccelerating: false,
    inAutopilot: false,
    autopilotZ: null
  });

  const keys = useRef({});
  const lastTelemetryTime = useRef(0);

  // Reset Function
  const handleResetCar = () => {
    const v = vehicleState.current;
    v.x = 0;
    v.z = 15;
    v.speed = 0;
    v.lateralSpeed = 0;
    v.heading = 0;
    v.steerAngle = 0;
    v.inAutopilot = false;
    v.autopilotZ = null;
    parkingState.current.isParkingSequence = false;
    parkingState.current.isParked = false;
    sound.playClick();
    if (onJourneyReset) onJourneyReset();
  };

  // Input Listeners
  useEffect(() => {
    const onKeyDown = (e) => {
      // Ignore driving keys when any modal/navbar page is open
      if (propsRef.current.isModalOpen) {
        return;
      }

      const k = e.key.toLowerCase();
      keys.current[k] = true;

      // If parked, any key other than 'r' is ignored until restarted
      if (parkingState.current.isParked && k !== 'r') {
        return;
      }

      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 's', 'a', 'd', ' '].includes(k)) {
        sound.ensureContext();
      }
      // Interrupt autopilot on manual control
      if (['w', 's', 'arrowup', 'arrowdown', 'a', 'd'].includes(k)) {
        vehicleState.current.inAutopilot = false;
      }
      // Reset vehicle shortcut [R]
      if (k === 'r') {
        handleResetCar();
      }
    };

    const onKeyUp = (e) => {
      keys.current[e.key.toLowerCase()] = false;
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  // Set Autopilot Target
  useEffect(() => {
    if (autopilotTarget) {
      sound.ensureContext();
      vehicleState.current.inAutopilot = true;
      vehicleState.current.autopilotZ = autopilotTarget.targetZ;
    }
  }, [autopilotTarget]);

  // ==========================================================================
  // INITIALIZE THREE.JS SCENE ONCE ON MOUNT
  // ==========================================================================
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    const isStartDark = propsRef.current.themeMode === 'dark';
    const currentTheme = isStartDark ? CITY_CONFIG.themes.dark : CITY_CONFIG.themes.light;

    // 1. Scene & Atmospheric Fog
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(currentTheme.skyTop);
    scene.fog = new THREE.FogExp2(currentTheme.fogColor, currentTheme.fogDensity);
    sceneRef.current = scene;

    // 2. Camera with cinematic focal length
    const camera = new THREE.PerspectiveCamera(56, width / height, 0.2, 1400);
    camera.position.set(0, 16, 42);
    cameraRef.current = camera;

    // 3. Renderer with ACES Tone Mapping
    const renderer = new THREE.WebGLRenderer({
      antialias: propsRef.current.quality !== 'low',
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, propsRef.current.quality === 'high' ? 2 : 1.25));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = isStartDark ? 1.10 : 1.25;
    renderer.shadowMap.enabled = propsRef.current.quality !== 'low';
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // 4. Lighting System
    const ambientLight = new THREE.AmbientLight(currentTheme.ambientColor, currentTheme.ambientIntensity);
    scene.add(ambientLight);
    ambientLightRef.current = ambientLight;

    const hemiLight = new THREE.HemisphereLight(
      currentTheme.hemiSky,
      currentTheme.hemiGround,
      currentTheme.hemiIntensity
    );
    scene.add(hemiLight);
    hemiLightRef.current = hemiLight;

    const sunLight = new THREE.DirectionalLight(currentTheme.sunColor, currentTheme.sunIntensity);
    sunLight.position.set(...currentTheme.sunPosition);
    if (propsRef.current.quality !== 'low') {
      sunLight.castShadow = true;
      sunLight.shadow.mapSize.width = propsRef.current.quality === 'high' ? 1024 : 512;
      sunLight.shadow.mapSize.height = propsRef.current.quality === 'high' ? 1024 : 512;
      sunLight.shadow.camera.near = 10;
      sunLight.shadow.camera.far = 280;
      sunLight.shadow.camera.left = -60;
      sunLight.shadow.camera.right = 60;
      sunLight.shadow.camera.top = 60;
      sunLight.shadow.camera.bottom = -60;
    }
    scene.add(sunLight);
    sunLightRef.current = sunLight;

    // 5. Road System (Coastal Boulevard along Z: +40 to -1150)
    const roadWidth = CITY_CONFIG.roadWidth;
    const roadLength = CITY_CONFIG.roadLength;

    // Asphalt Surface
    const roadGeom = new THREE.PlaneGeometry(roadWidth, roadLength, 1, 30);
    roadGeom.rotateX(-Math.PI / 2);
    const roadMat = new THREE.MeshStandardMaterial({
      color: currentTheme.roadColor,
      roughness: isStartDark ? 0.32 : 0.65,
      metalness: isStartDark ? 0.45 : 0.1
    });
    const road = new THREE.Mesh(roadGeom, roadMat);
    road.position.set(0, 0, -roadLength / 2 + 50);
    road.receiveShadow = propsRef.current.quality !== 'low';
    scene.add(road);
    roadMatRef.current = roadMat;

    // Double Centerline (Vibrant Gold)
    const centerLineMat = new THREE.MeshBasicMaterial({ color: 0xFFB300 });
    const dashLineMat = new THREE.MeshBasicMaterial({ color: 0xE2E8F0 });

    const centerLineGeom = new THREE.PlaneGeometry(0.3, roadLength);
    centerLineGeom.rotateX(-Math.PI / 2);
    const centerLineL = new THREE.Mesh(centerLineGeom, centerLineMat);
    centerLineL.position.set(-0.25, 0.02, -roadLength / 2 + 50);
    const centerLineR = new THREE.Mesh(centerLineGeom, centerLineMat);
    centerLineR.position.set(0.25, 0.02, -roadLength / 2 + 50);
    scene.add(centerLineL, centerLineR);

    // Dashed Lane Dividers
    for (let z = 40; z > -roadLength + 50; z -= 14) {
      const dashGeom = new THREE.PlaneGeometry(0.2, 5);
      dashGeom.rotateX(-Math.PI / 2);
      const dash1 = new THREE.Mesh(dashGeom, dashLineMat);
      dash1.position.set(-6, 0.02, z);
      const dash2 = new THREE.Mesh(dashGeom, dashLineMat);
      dash2.position.set(6, 0.02, z);
      scene.add(dash1, dash2);
    }

    // Curbs & Sidewalks
    const curbGeom = new THREE.BoxGeometry(3.6, 0.35, roadLength);
    const curbMat = new THREE.MeshStandardMaterial({
      color: currentTheme.curbColor,
      roughness: 0.7
    });
    sidewalkMatRef.current = curbMat;

    const sidewalkL = new THREE.Mesh(curbGeom, curbMat);
    sidewalkL.position.set(-roadWidth / 2 - 1.8, 0.17, -roadLength / 2 + 50);
    sidewalkL.receiveShadow = propsRef.current.quality !== 'low';
    const sidewalkR = new THREE.Mesh(curbGeom, curbMat);
    sidewalkR.position.set(roadWidth / 2 + 1.8, 0.17, -roadLength / 2 + 50);
    sidewalkR.receiveShadow = propsRef.current.quality !== 'low';
    scene.add(sidewalkL, sidewalkR);

    // 6. Road Intersections, Zebra Crosswalks, Curb Seams & Planters
    const roadDecor = createRoadIntersectionsAndCrosswalks(roadLength, roadWidth);
    scene.add(roadDecor);

    // 7. Natural Sloped Sandy Beach with Wet Sheen Strip (Left Side, x < -15)
    // Sloped sand mesh (slopes smoothly from 0.08m at sidewalk down to -0.55m at shore)
    const sandWidth = 48;
    const sandGeom = new THREE.PlaneGeometry(sandWidth, roadLength, 12, 40);
    sandGeom.rotateX(-Math.PI / 2);

    const sandPos = sandGeom.attributes.position;
    for (let i = 0; i < sandPos.count; i++) {
      const localX = sandPos.getX(i); // ranges -24 to +24
      // Placed at center x = -39, so worldX goes from -63 to -15
      const normFromWater = (localX + sandWidth / 2) / sandWidth; // 0 at deep water, 1 at sidewalk
      const yElevation = (normFromWater - 1.0) * 0.65 + 0.08;
      sandPos.setY(i, yElevation);
    }
    sandGeom.computeVertexNormals();

    const sandMat = new THREE.MeshStandardMaterial({
      color: currentTheme.sandColor,
      roughness: 0.92,
      metalness: 0.04
    });
    const sandMesh = new THREE.Mesh(sandGeom, sandMat);
    sandMesh.position.set(-39, 0, -roadLength / 2 + 50);
    sandMesh.receiveShadow = propsRef.current.quality !== 'low';
    scene.add(sandMesh);
    sandMatRef.current = sandMat;

    // Wet Sand Sheen Strip along the waterline (x = -45 to -51)
    const wetSandGeom = new THREE.PlaneGeometry(6.5, roadLength);
    wetSandGeom.rotateX(-Math.PI / 2);
    const wetSandMat = new THREE.MeshStandardMaterial({
      color: isStartDark ? 0x483222 : 0xC29F68,
      roughness: 0.18, // High specular gloss
      metalness: 0.35,
      transparent: true,
      opacity: 0.88
    });
    const wetSand = new THREE.Mesh(wetSandGeom, wetSandMat);
    wetSand.position.set(-47.5, -0.48, -roadLength / 2 + 50);
    scene.add(wetSand);
    wetSandMatRef.current = wetSandMat;

    // 8. Dynamic Tropical Ocean (Custom Wave Displacement Shader & Multi-Depth Gradient)
    const oceanGeom = new THREE.PlaneGeometry(600, roadLength + 400, 64, 128);
    oceanGeom.rotateX(-Math.PI / 2);
    const oceanMaterial = createTropicalOceanMaterial(propsRef.current.themeMode);
    const ocean = new THREE.Mesh(oceanGeom, oceanMaterial);
    ocean.position.set(-330, -0.65, -roadLength / 2 + 50);
    scene.add(ocean);
    oceanRef.current = ocean;
    oceanMaterialRef.current = oceanMaterial;

    // 9. Procedural Realistic Feathered Palm Trees (4 Species with Dynamic Wind Sway)
    const palmAssets = createRealisticPalmTrees(roadLength, roadWidth);
    scene.add(palmAssets.group);
    palmAssetsRef.current = palmAssets;

    // 10. Ornate Art Deco Streetlamps on BOTH SIDES + Asphalt Light Pools
    const lampAssets = createInstancedStreetLamps(roadLength, roadWidth);
    scene.add(lampAssets.group);
    lampAssetsRef.current = lampAssets;

    // 11. Complete Beach Environment (Lifeguard Towers, Volleyball, Tiki Lounge, Umbrellas, Boardwalks)
    const beachEnvironment = createCompleteBeachEnvironment(roadLength, roadWidth);
    scene.add(beachEnvironment);

    // 12. Authentic Miami Art Deco Hotel Strip (East side, x > 38)
    const buildingsList = [];
    for (let z = 30; z > -roadLength + 120; z -= 44) {
      const w = 18 + Math.random() * 8;
      const h = 34 + Math.random() * 42;
      const d = 18 + Math.random() * 8;

      const bldgObj = createArtDecoBuilding(w, h, d, propsRef.current.themeMode);
      bldgObj.group.position.set(38 + Math.random() * 8, 0, z);
      scene.add(bldgObj.group);
      buildingsList.push(bldgObj);
    }
    buildingsRef.current = buildingsList;

    // 13. Landmarks and 3D Checkpoint Gantries for active destinations
    DESTINATIONS.forEach((dest) => {
      const gantry = createCheckpointGantry(dest, roadWidth);
      scene.add(gantry);

      const landmarkBldg = createDestinationBuilding(dest);
      landmarkBldg.position.set(30, 0, dest.targetZ);
      scene.add(landmarkBldg);
      buildingsList.push(landmarkBldg);
    });

    // 15. Stylized Retro Red Sports Car (Matches User Reference Image)
    const sportsCar = createSportsCar(propsRef.current.quality);
    sportsCar.group.position.set(0, 0, 15);
    scene.add(sportsCar.group);
    carDataRef.current = sportsCar;

    // Resize Handler
    const handleResize = () => {
      if (!container || !rendererRef.current || !cameraRef.current) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      cameraRef.current.aspect = w / h;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // ==========================================================================
    // MAIN ANIMATION & FIXED-TIMESTEP AUTHORITATIVE PHYSICS LOOP
    // ==========================================================================
    let clock = new THREE.Clock();
    let animId;
    let frameCount = 0;
    let lastFpsTime = performance.now();
    let currentFps = 60;

    // Fixed 60Hz physics timestep to completely eliminate acceleration jitter
    const FIXED_DT = 1 / 60; // 0.016667s
    let physicsAccumulator = 0;

    // Previous physics state for sub-frame visual transform interpolation
    const prevPhys = {
      x: 0,
      z: 15,
      heading: 0,
      steerAngle: 0
    };

    // Reusable objects for allocation-free render loop
    const skyDay = new THREE.Color(CITY_CONFIG.themes.light.skyTop);
    const skyNight = new THREE.Color(CITY_CONFIG.themes.dark.skyTop);
    const fogDay = new THREE.Color(CITY_CONFIG.themes.light.fogColor);
    const fogNight = new THREE.Color(CITY_CONFIG.themes.dark.fogColor);
    const sunDay = new THREE.Color(CITY_CONFIG.themes.light.sunColor);
    const sunNight = new THREE.Color(CITY_CONFIG.themes.dark.sunColor);
    const ambDay = new THREE.Color(CITY_CONFIG.themes.light.ambientColor);
    const ambNight = new THREE.Color(CITY_CONFIG.themes.dark.ambientColor);
    const hemiSkyDay = new THREE.Color(CITY_CONFIG.themes.light.hemiSky);
    const hemiSkyNight = new THREE.Color(CITY_CONFIG.themes.dark.hemiSky);
    const hemiGndDay = new THREE.Color(CITY_CONFIG.themes.light.hemiGround);
    const hemiGndNight = new THREE.Color(CITY_CONFIG.themes.dark.hemiGround);
    const roadDay = new THREE.Color(CITY_CONFIG.themes.light.roadColor);
    const roadNight = new THREE.Color(CITY_CONFIG.themes.dark.roadColor);
    const sandDay = new THREE.Color(CITY_CONFIG.themes.light.sandColor);
    const sandNight = new THREE.Color(CITY_CONFIG.themes.dark.sandColor);
    const wetSandDay = new THREE.Color(0xC29F68);
    const wetSandNight = new THREE.Color(0x483222);

    const reusableCamPos = new THREE.Vector3();
    const reusableLookAt = new THREE.Vector3();

    // Centralized continuous environment transition progress (0.0 = Day, 1.0 = Night)
    let themeProgress = isStartDark ? 1.0 : 0.0;

    const animate = () => {
      animId = requestAnimationFrame(animate);

      const rawDelta = clock.getDelta();
      const delta = Math.min(rawDelta, 0.05);
      const time = clock.getElapsedTime();

      // FPS Measurement
      frameCount++;
      const now = performance.now();
      if (now - lastFpsTime >= 1000) {
        currentFps = Math.round((frameCount * 1000) / (now - lastFpsTime));
        frameCount = 0;
        lastFpsTime = now;
      }

      // ======================================================================
      // 1. CENTRALIZED ENVIRONMENT STATE & SEAMLESS 1.8s TRANSITION
      // Smooth continuous Day <-> Night progress. Reversible anytime with zero scene reload.
      // ======================================================================
      const targetThemeProgress = propsRef.current.themeMode === 'dark' ? 1.0 : 0.0;
      themeProgress = THREE.MathUtils.damp(themeProgress, targetThemeProgress, 2.2, delta);

      if (sceneRef.current) {
        sceneRef.current.background.copy(skyDay).lerp(skyNight, themeProgress);
        sceneRef.current.fog.color.copy(fogDay).lerp(fogNight, themeProgress);
        sceneRef.current.fog.density = THREE.MathUtils.lerp(0.0022, 0.0026, themeProgress);
      }
      if (sunLightRef.current) {
        sunLightRef.current.color.copy(sunDay).lerp(sunNight, themeProgress);
        sunLightRef.current.intensity = THREE.MathUtils.lerp(2.4, 1.25, themeProgress);
      }
      if (ambientLightRef.current) {
        ambientLightRef.current.color.copy(ambDay).lerp(ambNight, themeProgress);
        ambientLightRef.current.intensity = THREE.MathUtils.lerp(1.35, 0.95, themeProgress);
      }
      if (hemiLightRef.current) {
        hemiLightRef.current.color.copy(hemiSkyDay).lerp(hemiSkyNight, themeProgress);
        hemiLightRef.current.groundColor.copy(hemiGndDay).lerp(hemiGndNight, themeProgress);
        hemiLightRef.current.intensity = THREE.MathUtils.lerp(0.85, 0.75, themeProgress);
      }
      if (rendererRef.current) {
        rendererRef.current.toneMappingExposure = THREE.MathUtils.lerp(1.25, 1.10, themeProgress);
      }
      if (roadMatRef.current) {
        roadMatRef.current.color.copy(roadDay).lerp(roadNight, themeProgress);
        roadMatRef.current.roughness = THREE.MathUtils.lerp(0.65, 0.32, themeProgress);
      }
      if (sandMatRef.current) {
        sandMatRef.current.color.copy(sandDay).lerp(sandNight, themeProgress);
      }
      if (wetSandMatRef.current) {
        wetSandMatRef.current.color.copy(wetSandDay).lerp(wetSandNight, themeProgress);
      }

      // Update Ocean Shader Waves & Theme
      if (oceanMaterialRef.current) {
        oceanMaterialRef.current.uniforms.uTime.value = time;
        if (oceanMaterialRef.current.updateThemeProgress) {
          oceanMaterialRef.current.updateThemeProgress(themeProgress);
        }
      }

      // Update Streetlights & Asphalt Light Pools for Night Mode
      if (lampAssetsRef.current && lampAssetsRef.current.updateThemeProgress) {
        lampAssetsRef.current.updateThemeProgress(themeProgress);
      }

      // Update Palm Trees Wind Sway & Theme
      if (palmAssetsRef.current) {
        if (palmAssetsRef.current.updateWind) palmAssetsRef.current.updateWind(time);
        if (palmAssetsRef.current.updateThemeProgress) palmAssetsRef.current.updateThemeProgress(themeProgress);
      }

      // Update Buildings Window Illumination, Neon signs & Façades
      buildingsRef.current.forEach(b => {
        if (b.updateThemeProgress) b.updateThemeProgress(themeProgress);
      });

      // ======================================================================
      // 2. FIXED-TIMESTEP AUTHORITATIVE VEHICLE PHYSICS (ZERO JITTER)
      // Accumulator-based fixed 60Hz step completely isolates physics from frame delta spikes
      // ======================================================================
      const car = carDataRef.current;
      const v = vehicleState.current;
      const parking = parkingState.current;

      if (car) {
        // Trigger parking sequence when approaching end of highway
        if (!parking.isParkingSequence && v.z <= -1075) {
          parking.isParkingSequence = true;
        }

        physicsAccumulator += delta;
        if (physicsAccumulator > 0.1) physicsAccumulator = 0.1; // Clamp accumulator

        while (physicsAccumulator >= FIXED_DT) {
          // Record previous physics state for sub-frame visual interpolation
          prevPhys.x = v.x;
          prevPhys.z = v.z;
          prevPhys.heading = v.heading;
          prevPhys.steerAngle = v.steerAngle;

          // ── A. FINAL PARKING SEQUENCE ──
          if (parking.isParked) {
            v.speed = 0;
            v.lateralSpeed = 0;
            v.heading = 0;
            v.steerAngle = 0;
            v.x = 0;
            v.z = -1118;

          } else if (parking.isParkingSequence) {
            const distToBay = -1118 - v.z;
            const deltaX = 0 - v.x;

            const parkSteer = Math.max(-0.24, Math.min(0.24, (deltaX / 3.0) * 0.24));
            v.steerAngle = THREE.MathUtils.lerp(v.steerAngle, parkSteer, 0.15);
            v.heading = -v.steerAngle * 0.18;
            v.lateralSpeed = (v.steerAngle / 0.24) * 0.32;

            if (v.z <= -1117.5 || Math.abs(distToBay) < 1.2) {
              v.speed = 0;
              v.lateralSpeed = 0;
              v.heading = 0;
              v.steerAngle = 0;
              v.x = 0;
              v.z = -1118;
              v.isBraking = false;
              parking.isParked = true;
            } else {
              v.isBraking = true;
              const targetSpeed = Math.max(0.12, Math.min(0.85, Math.abs(distToBay) * 0.04));
              if (v.speed > targetSpeed) {
                v.speed = Math.max(targetSpeed, v.speed - v.brakeDecel * 0.8);
              } else {
                v.speed = targetSpeed;
              }
            }
          } else if (v.inAutopilot && v.autopilotZ !== null) {
            // Autopilot Mode
            const distToTarget = v.autopilotZ - v.z;
            v.isAccelerating = true;
            v.isBraking = false;

            const targetX = 3.5;
            const deltaX = targetX - v.x;
            const autoSteer = Math.max(-0.24, Math.min(0.24, (deltaX / 3.5) * 0.24));
            v.steerAngle = THREE.MathUtils.lerp(v.steerAngle, autoSteer, 0.15);
            v.heading = -v.steerAngle * 0.18;
            v.lateralSpeed = (v.steerAngle / 0.24) * 0.34;

            const cruiseSpeed = Math.abs(distToTarget) < 35 ? 0.45 : 1.25;
            if (v.speed < cruiseSpeed) v.speed += v.accel;
            else v.speed -= v.decel;

            if (Math.abs(distToTarget) < 14) {
              v.inAutopilot = false;
              v.speed *= 0.8;
            }
          } else {
            // Manual Arcade Driving
            const forward = keys.current['w'] || keys.current['arrowup'];
            const backward = keys.current['s'] || keys.current['arrowdown'];
            const left = keys.current['a'] || keys.current['arrowleft'];
            const right = keys.current['d'] || keys.current['arrowright'];
            const handbrake = keys.current[' '];

            v.isAccelerating = forward;
            v.isBraking = backward || handbrake;

            // Speed Accel / Decel with realistic progressive torque curve
            if (forward) {
              const currentRatio = Math.max(0, v.speed / v.maxSpeed);
              // Aero resistance naturally builds as speed approaches 140 MPH
              const aeroFactor = Math.max(0.30, 1.0 - Math.pow(currentRatio, 1.5) * 0.70);
              const effectiveAccel = v.accel * aeroFactor;
              v.speed = Math.min(v.maxSpeed, v.speed + effectiveAccel);
            } else if (backward) {
              v.speed = Math.max(-0.45, v.speed - v.brakeDecel);
            } else {
              if (v.speed > 0) v.speed = Math.max(0, v.speed - v.decel);
              else if (v.speed < 0) v.speed = Math.min(0, v.speed + v.decel);
            }

            if (handbrake) {
              v.speed = Math.max(0, v.speed - v.brakeDecel * 1.5);
            }

            // Controlled Steering
            let targetSteer = 0.0;
            if (left && !right) targetSteer = -0.26;
            else if (right && !left) targetSteer = 0.26;

            const steerLerpSpeed = targetSteer === 0.0 ? 0.20 : 0.12;
            v.steerAngle = THREE.MathUtils.lerp(v.steerAngle, targetSteer, steerLerpSpeed);

            const driftMultiplier = handbrake ? 0.42 : 0.18;
            v.heading = THREE.MathUtils.lerp(v.heading, -v.steerAngle * driftMultiplier, 0.18);

            const speedFactor = Math.min(1.0, Math.abs(v.speed) / 0.35);
            const maxLat = handbrake ? 0.46 : 0.32;
            const forwardSign = v.speed >= 0 ? 1 : -1;
            const targetLatSpeed = (v.steerAngle / 0.26) * maxLat * speedFactor * forwardSign;
            v.lateralSpeed = THREE.MathUtils.lerp(v.lateralSpeed, targetLatSpeed, 0.20);
          }

          // Apply fixed displacement
          if (!parking.isParked) {
            v.z -= v.speed;
            v.x += v.lateralSpeed;

            const halfRoad = roadWidth / 2 - 1.8;
            if (v.x < -halfRoad) {
              v.x = -halfRoad;
              v.lateralSpeed = 0;
            } else if (v.x > halfRoad) {
              v.x = halfRoad;
              v.lateralSpeed = 0;
            }

            if (v.z > 30) v.z = 30;
            if (v.z < -1118) v.z = -1118;
          }

          physicsAccumulator -= FIXED_DT;
        }

        // ======================================================================
        // 3. SUB-FRAME VISUAL STATE INTERPOLATION & SINGLE TRANSFORM OWNERSHIP
        // Interpolate between previous and current physics ticks for buttery 60+ FPS motion
        // ======================================================================
        const alpha = Math.min(1.0, Math.max(0.0, physicsAccumulator / FIXED_DT));
        const visualX = THREE.MathUtils.lerp(prevPhys.x, v.x, alpha);
        const visualZ = THREE.MathUtils.lerp(prevPhys.z, v.z, alpha);
        const visualHeading = THREE.MathUtils.lerp(prevPhys.heading, v.heading, alpha);
        const visualSteer = THREE.MathUtils.lerp(prevPhys.steerAngle, v.steerAngle, alpha);

        // Single authoritative transform update to the car mesh
        car.group.position.set(visualX, v.y, visualZ);
        car.group.rotation.y = visualHeading + Math.PI;
        car.group.rotation.z = -visualSteer * 0.12;

        // Synchronized wheel rotation
        car.wheels.forEach(w => {
          w.mesh.rotation.x += v.speed * 0.8;
          if (w.isFront) {
            w.mesh.rotation.y = visualSteer;
          }
        });

        // Vehicle lighting smoothly responds to theme and inputs
        if (car.updateThemeProgress) {
          car.updateThemeProgress(themeProgress, v.isBraking || parking.isParked, v.speed < -0.05);
        }

        // Engine Audio: throttle load, RPM and parking silence
        const isModalOpen = Boolean(propsRef.current.isModalOpen);
        if (isModalOpen) {
          v.speed = 0;
          v.isAccelerating = false;
        }
        const speedNorm = isModalOpen ? 0 : Math.abs(v.speed) / v.maxSpeed;
        sound.updateEngineRPM(speedNorm, !isModalOpen && v.isAccelerating && !parking.isParked, parking.isParked || isModalOpen);

        // Destination Proximity Detection
        let nearestDest = null;
        let minDistance = 999;
        DESTINATIONS.forEach((dest) => {
          const dist = Math.abs(visualZ - dest.targetZ);
          if (dist < minDistance) {
            minDistance = dist;
            if (dist < dest.triggerRadius) {
              nearestDest = dest;
            }
          }
        });

        // Telemetry update to React (Smooth 45ms update rate for fluid digital speedometer readout)
        const currentTime = performance.now();
        if (onTelemetryUpdate && (currentTime - lastTelemetryTime.current > 45 || parking.isParked)) {
          lastTelemetryTime.current = currentTime;
          const currentMph = Math.round(speedNorm * 140);
          const currentGear = parking.isParked ? 'P' : (v.speed < -0.05 ? 'R' : (Math.abs(v.speed) < 0.05 ? 'N' : (currentMph < 35 ? '1' : currentMph < 65 ? '2' : currentMph < 98 ? '3' : '4')));

          onTelemetryUpdate({
            mph: currentMph,
            gear: currentGear,
            zPos: Math.round(visualZ),
            nearestDest,
            inRange: nearestDest !== null,
            fps: currentFps,
            isParked: parking.isParked
          });
        }

        // ======================================================================
        // 4. ROCK-SOLID CHASE CAMERA (LOCKED IN LOCKSTEP WITH INTERPOLATED CAR)
        // Zero longitudinal lag or pullback vibration
        // ======================================================================
        if (cameraRef.current) {
          const cam = cameraRef.current;
          const targetCamPos = reusableCamPos;
          const targetLookAt = reusableLookAt;

          if (parking.isParked) {
            targetCamPos.set(0, 8.2, -1094);
            targetLookAt.set(0, 3.2, -1128);
            cam.position.lerp(targetCamPos, 0.05);
            cam.lookAt(targetLookAt);
          } else if (propsRef.current.isIntroPlaying && time < 7.0) {
            const introProgress = Math.min(1.0, time / 7.0);
            const smoothProgress = 0.5 - 0.5 * Math.cos(introProgress * Math.PI);
            const aerialY = 30 - smoothProgress * 24;
            const aerialZ = visualZ + 48 - smoothProgress * 38;
            cam.position.set(0, aerialY, aerialZ);
            cam.lookAt(visualX, v.y + 0.8, visualZ);

            if (time > 6.8 && onIntroComplete) {
              onIntroComplete();
            }
          } else {
            switch (propsRef.current.cameraMode) {
              case 'cinematic':
                // High-angle 3/4 cinematic camera — rock-solid lockstep on Z to eliminate all jitter!
                const cinematicDistZ = 15.5;
                const cinematicHeight = 6.8;
                const cinematicSideOffset = -8.5;

                const targetCinematicX = visualX + cinematicSideOffset;
                const targetCinematicY = v.y + cinematicHeight;
                const targetCinematicZ = visualZ + cinematicDistZ;

                // Smooth lateral & vertical tracking; exact synchronous Z tracking
                cam.position.x = THREE.MathUtils.lerp(cam.position.x, targetCinematicX, 0.22);
                cam.position.y = THREE.MathUtils.lerp(cam.position.y, targetCinematicY, 0.22);
                cam.position.z = targetCinematicZ;

                targetLookAt.set(visualX, v.y + 0.9, visualZ - 3.0);
                break;

              case 'close':
                // Close chase camera — synchronous Z tracking
                const closeCamDist = 4.4;
                const closeCamHeight = 1.65;
                const targetCloseX = visualX + Math.sin(visualHeading * 0.3) * 1.2;
                const targetCloseY = v.y + closeCamHeight;
                const targetCloseZ = visualZ + closeCamDist;

                cam.position.x = THREE.MathUtils.lerp(cam.position.x, targetCloseX, 0.28);
                cam.position.y = THREE.MathUtils.lerp(cam.position.y, targetCloseY, 0.28);
                cam.position.z = targetCloseZ;

                targetLookAt.set(visualX, v.y + 0.85, visualZ - 3.8);
                break;

              case 'chase':
              default:
                const camDist = 6.2;
                const camHeight = 2.4;
                const targetZ = visualZ + Math.cos(visualHeading * 0.4) * camDist;
                const targetX = visualX + Math.sin(visualHeading * 0.4) * camDist;
                const targetY = v.y + camHeight;

                // Lateral and vertical smoothing for organic cornering feel
                cam.position.x = THREE.MathUtils.lerp(cam.position.x, targetX, 0.25);
                cam.position.y = THREE.MathUtils.lerp(cam.position.y, targetY, 0.25);
                // Longitudinal Z moves in exact synchronization with visualZ: ZERO pullback jitter!
                cam.position.z = targetZ;

                targetLookAt.set(visualX, v.y + 0.95, visualZ - 4.2);
                break;
            }

            cam.lookAt(targetLookAt);
          }
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      if (rendererRef.current && rendererRef.current.domElement && container) {
        container.removeChild(rendererRef.current.domElement);
        rendererRef.current.dispose();
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 w-full h-full overflow-hidden select-none cursor-grab active:cursor-grabbing"
    />
  );
};
