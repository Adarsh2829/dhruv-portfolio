// ==========================================================================
// NORTH STAR - AUDIO CONTROLLER
// V8 MUSCLE CAR ACOUSTIC ENGINE SYNTHESIZER
// Crossplane V8 Firing Rhythms, Cam Lope Idle Burble, Throaty Chambered Exhaust
// Balanced presence: "not too strong, not too subtle"
// UI Click Audio preserved. All unwanted audio removed.
// ==========================================================================

class AudioController {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.initialized = false;

    // V8 Muscle Engine Synthesis Nodes
    this.engineMasterGain = null;
    this.v8CylinderOsc = null;     // Primary V8 firing pulses (crossplane low-rumble)
    this.v8ExhaustOsc = null;      // Secondary exhaust manifold harmonic
    this.v8SubOsc = null;          // Deep sub-bass iron block rumble

    // V8 Cam Lope (Idle burble / chop modulation)
    this.camLopeOsc = null;        // LFO (~6.2 Hz) for iconic uneven V8 idle chop
    this.camLopeGain = null;
    this.v8CylinderGain = null;

    // Resonant Exhaust Acoustics (Dual Chambered Muscle Mufflers)
    this.exhaustMufflerFilter = null; // Warm lowpass chamber
    this.throatyBodyFilter = null;    // Resonant baritone throat
    this.tubeSaturation = null;       // Analog tube warmth

    // Engine Telemetry
    this.currentRPM = 750;
    this.currentGear = 1;
    this.lastClickTime = 0;
    this.engineSilenced = false; // Silences car engine while on modal/navbar pages
  }

  silenceEngine(silenced = true) {
    this.engineSilenced = silenced;
    if (this.engineMasterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.engineMasterGain.gain.setTargetAtTime(silenced ? 0.0 : (this.muted ? 0.0 : 0.048), now, 0.06);
    }
  }

  init() {
    if (this.initialized) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this.initialized = true;
        this.setupMuscleCarEngine();
      }
    } catch (e) {
      console.warn('Web Audio API not supported', e);
    }
  }

  ensureContext() {
    this.init();
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.engineMasterGain && this.ctx) {
      this.engineMasterGain.gain.setTargetAtTime(this.muted ? 0 : 0.07, this.ctx.currentTime, 0.05);
    }
    return this.muted;
  }

  // Soft analog tube saturation curve — produces warm muscle car throatiness without harsh digital buzz
  createDistortionCurve(amount = 14) {
    const n_samples = 44100;
    const curve = new Float32Array(n_samples);
    const deg = Math.PI / 180;
    for (let i = 0; i < n_samples; ++i) {
      const x = (i * 2) / n_samples - 1;
      curve[i] = ((3 + amount) * x * 20 * deg) / (Math.PI + amount * Math.abs(x));
    }
    return curve;
  }

  setupMuscleCarEngine() {
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime;

      // ── MASTER ENGINE GAIN (BALANCED: NOT TOO STRONG, NOT TOO SUBTLE) ──
      this.engineMasterGain = this.ctx.createGain();
      this.engineMasterGain.gain.setValueAtTime(this.muted ? 0 : 0.055, now);

      // ── 1. PRIMARY V8 FIRING PULSES ──
      // V8 fires 4 cylinders per crankshaft revolution. At 750 RPM idle = ~50 Hz
      this.v8CylinderOsc = this.ctx.createOscillator();
      this.v8CylinderOsc.type = 'sawtooth';
      this.v8CylinderOsc.frequency.setValueAtTime(48, now);

      this.v8CylinderGain = this.ctx.createGain();
      this.v8CylinderGain.gain.setValueAtTime(0.65, now);

      // ── 2. CAM LOPE (IDLE BURBLE LFO) ──
      // 6.2 Hz subtle LFO that modulates the cylinder amplitude at idle to create the classic V8 muscle "cam chop"
      this.camLopeOsc = this.ctx.createOscillator();
      this.camLopeOsc.type = 'sine';
      this.camLopeOsc.frequency.setValueAtTime(6.2, now);

      this.camLopeGain = this.ctx.createGain();
      this.camLopeGain.gain.setValueAtTime(0.24, now); // 24% depth at idle
      this.camLopeOsc.connect(this.camLopeGain);
      this.camLopeGain.connect(this.v8CylinderGain.gain);

      this.v8CylinderOsc.connect(this.v8CylinderGain);

      // ── 3. SECONDARY EXHAUST MANIFOLD GROWL ──
      // Triangle wave for smooth, throaty exhaust drone (~96 Hz at idle)
      this.v8ExhaustOsc = this.ctx.createOscillator();
      this.v8ExhaustOsc.type = 'triangle';
      this.v8ExhaustOsc.frequency.setValueAtTime(96, now);

      // ── 4. SUB-BASS DISPLACEMENT RUMBLE ──
      // Sine wave delivering deep mechanical body presence (~32 Hz at idle)
      this.v8SubOsc = this.ctx.createOscillator();
      this.v8SubOsc.type = 'sine';
      this.v8SubOsc.frequency.setValueAtTime(32, now);

      // ── 5. RESONANT CHAMBERED EXHAUST FILTERS ──
      // Filter 1: Lowpass Chamber (Tuned to deep bass resonance)
      this.exhaustMufflerFilter = this.ctx.createBiquadFilter();
      this.exhaustMufflerFilter.type = 'lowpass';
      this.exhaustMufflerFilter.frequency.setValueAtTime(175, now);
      this.exhaustMufflerFilter.Q.setValueAtTime(3.2, now);

      // Filter 2: Baritone Throat Bandpass (Gives the hollow, guttural V8 growl)
      this.throatyBodyFilter = this.ctx.createBiquadFilter();
      this.throatyBodyFilter.type = 'bandpass';
      this.throatyBodyFilter.frequency.setValueAtTime(190, now);
      this.throatyBodyFilter.Q.setValueAtTime(2.2, now);

      // ── 6. ANALOG TUBE SATURATION ──
      this.tubeSaturation = this.ctx.createWaveShaper();
      this.tubeSaturation.curve = this.createDistortionCurve(14);
      this.tubeSaturation.oversample = '4x';

      // ── ROUTING GRAPH ──
      // Cylinders -> Muffler Lowpass
      this.v8CylinderGain.connect(this.exhaustMufflerFilter);
      // Sub -> Muffler Lowpass
      this.v8SubOsc.connect(this.exhaustMufflerFilter);
      // Exhaust Manifold -> Throaty Bandpass
      this.v8ExhaustOsc.connect(this.throatyBodyFilter);

      // Both filters feed into the saturation stage
      this.exhaustMufflerFilter.connect(this.tubeSaturation);
      this.throatyBodyFilter.connect(this.tubeSaturation);

      // Saturated signal feeds to master output
      this.tubeSaturation.connect(this.engineMasterGain);
      this.engineMasterGain.connect(this.ctx.destination);

      // Start all oscillators
      this.v8CylinderOsc.start(now);
      this.v8ExhaustOsc.start(now);
      this.v8SubOsc.start(now);
      this.camLopeOsc.start(now);
    } catch (e) {
      console.warn('Muscle engine audio setup warning:', e);
    }
  }

  // Dynamic Muscle Car RPM, Throttle Load & Powerband Control
  updateEngineRPM(speedNormalized, isAccelerating, isParked = false) {
    if (this.muted || !this.ctx || !this.v8CylinderOsc || !this.engineMasterGain) return;
    try {
      const now = this.ctx.currentTime;

      // If parked or engine is silenced (user is on navbar pages/modals), silence engine
      if (this.engineSilenced || isParked) {
        this.engineMasterGain.gain.setTargetAtTime(0.0, now, 0.08);
        return;
      }

      const speed = Math.max(0, Math.min(1.0, speedNormalized));

      // ── 4-SPEED TORQUE-HEAVY MUSCLE CAR GEAR SPREAD ──
      // Wide gears with heavy low-end pull (tall ratios typical of big-block V8s)
      const gearSpread = 3.6;
      const rawGear = Math.floor(speed * gearSpread);
      this.currentGear = Math.min(4, Math.max(1, rawGear + 1));

      // RPM climbs with heavy torque curve, dropping on upshifts
      const gearProgress = (speed * gearSpread) % 1.0;
      // Idle at 720 RPM up to 5200 RPM redline (classic American V8 range)
      const baseRPM = 720 + speed * 950;
      const revRPM = gearProgress * 2900;
      this.currentRPM = baseRPM + revRPM + (isAccelerating ? 420 : 0);

      // ── ACOUSTIC FREQUENCIES FOR A CROSSPLANE V8 ──
      // 4 cylinder firings per rev: (RPM / 60) * 4
      const firingFreq = (this.currentRPM / 60) * 3.8;   // ~46Hz at idle to ~330Hz redline
      const exhaustFreq = firingFreq * 2.0;               // ~92Hz to ~660Hz harmonic
      const subFreq = Math.max(26, firingFreq * 0.65);    // ~30Hz to ~210Hz deep mechanical sub

      // Exhaust resonance opens up under throttle load
      const mufflerCutoff = 150 + firingFreq * 2.8 + (isAccelerating ? 120 : 0);
      const throatCutoff = 175 + firingFreq * 2.2 + (isAccelerating ? 160 : 0);

      // Cam Lope chop is prominent at idle and smooths out under throttle
      const idleWeight = Math.max(0.0, 1.0 - speed * 4.5);
      const lopeDepth = isAccelerating ? 0.05 : (0.22 * idleWeight);

      // ── MASTER VOLUME DYNAMICS: "NOT TOO STRONG, NOT TOO SUBTLE" ──
      // Idle: 0.048 (gentle, relaxing burble)
      // Cruise: 0.068 (satisfying, deep baritone purr)
      // Hard Accel: 0.092 (authoritative throaty muscle roar without distortion or loudness spikes)
      const targetVolume = 0.048 + speed * 0.026 + (isAccelerating ? 0.020 : 0.0);

      // Smooth audio parameter transitions
      this.v8CylinderOsc.frequency.setTargetAtTime(firingFreq, now, 0.05);
      this.v8ExhaustOsc.frequency.setTargetAtTime(exhaustFreq, now, 0.05);
      this.v8SubOsc.frequency.setTargetAtTime(subFreq, now, 0.05);

      this.camLopeGain.gain.setTargetAtTime(this.muted ? 0 : lopeDepth, now, 0.08);

      this.exhaustMufflerFilter.frequency.setTargetAtTime(mufflerCutoff, now, 0.06);
      this.throatyBodyFilter.frequency.setTargetAtTime(throatCutoff, now, 0.06);

      this.engineMasterGain.gain.setTargetAtTime(this.muted ? 0 : targetVolume, now, 0.05);
    } catch (e) {}
  }

  // ========================================================================
  // 2. HIGH-QUALITY UI INTERACTION CLICK AUDIO
  // Crisp, tactile mechanical click
  // ========================================================================
  playClick() {
    if (this.muted) return;
    this.ensureContext();
    if (!this.ctx) return;

    // Debounce rapid duplicate clicks (< 40ms)
    const nowMs = performance.now();
    if (nowMs - this.lastClickTime < 40) return;
    this.lastClickTime = nowMs;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1450, now);
      osc.frequency.exponentialRampToValueAtTime(320, now + 0.032);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2600, now);

      gain.gain.setValueAtTime(0.045, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.034);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.036);
    } catch (e) {}
  }

  // All non-conforming sound effects safely disabled
  playTireDrift() {}
  playLaser() {}
  playArrivalChime() {}
  playPowerup() {}
}

export const sound = new AudioController();
