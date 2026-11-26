import * as THREE from 'three';

// ==========================================================================
// PROCEDURAL STYLIZED-REALISTIC MIAMI TROPICAL OCEAN SHADER
// Multi-depth gradient (shallow turquoise -> deep cobalt), vertex wave animation,
// Fresnel sky reflection, and animated shore foam crests.
// ==========================================================================
export function createTropicalOceanMaterial(theme = 'light') {
  const isDark = theme === 'dark';

  const uniforms = {
    uTime: { value: 0 },
    uShallowColor: { value: new THREE.Color(isDark ? 0x07355A : 0x00E5FF) }, // Bright turquoise in day
    uDeepColor: { value: new THREE.Color(isDark ? 0x031024 : 0x07548A) },    // Deep cobalt
    uFoamColor: { value: new THREE.Color(isDark ? 0x8AE8F2 : 0xFFFFFF) },
    uSunDirection: { value: new THREE.Vector3(-0.6, 0.7, 0.4).normalize() },
    uSunColor: { value: new THREE.Color(isDark ? 0x48D8FF : 0xFFF6E5) },
    uOpacity: { value: isDark ? 0.94 : 0.92 }
  };

  const vertexShader = `
    uniform float uTime;
    varying vec2 vUv;
    varying vec3 vWorldPosition;
    varying vec3 vNormal;
    varying float vWaveHeight;

    void main() {
      vUv = uv;
      
      // Dual-frequency procedural wave displacement
      float wave1 = sin(position.x * 0.035 + uTime * 1.6) * cos(position.y * 0.025 + uTime * 1.2) * 0.45;
      float wave2 = sin(position.x * 0.08 - uTime * 2.2 + position.y * 0.05) * 0.18;
      float totalWave = wave1 + wave2;

      vWaveHeight = totalWave;

      vec3 displaced = position;
      displaced.z += totalWave; // Plane is rotated, so z is upward before world rotation

      vec4 worldPos = modelMatrix * vec4(displaced, 1.0);
      vWorldPosition = worldPos.xyz;

      // Approximate wave normal
      vec3 norm = normalize(vec3(
        -cos(position.x * 0.035 + uTime * 1.6) * 0.08,
        -cos(position.y * 0.025 + uTime * 1.2) * 0.08,
        1.0
      ));
      vNormal = normalize(normalMatrix * norm);

      gl_Position = projectionMatrix * viewMatrix * worldPos;
    }
  `;

  const fragmentShader = `
    uniform float uTime;
    uniform vec3 uShallowColor;
    uniform vec3 uDeepColor;
    uniform vec3 uFoamColor;
    uniform vec3 uSunDirection;
    uniform vec3 uSunColor;
    uniform float uOpacity;

    varying vec2 vUv;
    varying vec3 vWorldPosition;
    varying vec3 vNormal;
    varying float vWaveHeight;

    void main() {
      // Shoreline depth gradient: vUv.x runs from beach (1.0) towards horizon (0.0)
      // or based on world position X: x > -50 is near beach, x < -300 is deep ocean
      float depthFactor = smoothstep(-45.0, -260.0, vWorldPosition.x);
      vec3 waterColor = mix(uShallowColor, uDeepColor, depthFactor);

      // Fresnel reflection factor
      vec3 viewDir = normalize(cameraPosition - vWorldPosition);
      float fresnel = pow(1.0 - max(0.0, dot(viewDir, vNormal)), 3.5);

      // Specular sun highlight (sun glint on waves)
      vec3 halfVec = normalize(uSunDirection + viewDir);
      float specular = pow(max(0.0, dot(vNormal, halfVec)), 64.0) * 1.4;

      // Animated Shoreline Foam & wave crest highlights
      float foamFactor = smoothstep(0.32, 0.55, vWaveHeight);
      
      // Shoreline surf strip where water hits the beach (near x = -48.0)
      float shoreSurf = smoothstep(-60.0, -42.0, vWorldPosition.x);
      float surfNoise = sin(vWorldPosition.z * 0.2 + uTime * 3.0) * 0.5 + 0.5;
      float totalFoam = clamp(foamFactor * 0.6 + shoreSurf * surfNoise * 0.5, 0.0, 1.0);

      // Combine color
      vec3 finalColor = mix(waterColor, uFoamColor, totalFoam);
      finalColor += uSunColor * (specular + fresnel * 0.35);

      gl_FragColor = vec4(finalColor, uOpacity);
    }
  `;

  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader,
    fragmentShader,
    transparent: true,
    side: THREE.DoubleSide,
    depthWrite: true
  });

  const shallowDay = new THREE.Color(0x00E5FF);
  const shallowNight = new THREE.Color(0x07355A);
  const deepDay = new THREE.Color(0x07548A);
  const deepNight = new THREE.Color(0x031024);
  const foamDay = new THREE.Color(0xFFFFFF);
  const foamNight = new THREE.Color(0x8AE8F2);
  const sunDay = new THREE.Color(0xFFF6E5);
  const sunNight = new THREE.Color(0x48D8FF);

  material.updateThemeProgress = (progress) => {
    const p = Math.max(0, Math.min(1.0, progress));
    material.uniforms.uShallowColor.value.copy(shallowDay).lerp(shallowNight, p);
    material.uniforms.uDeepColor.value.copy(deepDay).lerp(deepNight, p);
    material.uniforms.uFoamColor.value.copy(foamDay).lerp(foamNight, p);
    material.uniforms.uSunColor.value.copy(sunDay).lerp(sunNight, p);
    material.uniforms.uOpacity.value = THREE.MathUtils.lerp(0.92, 0.94, p);
  };

  material.updateTheme = (isNight) => {
    material.updateThemeProgress(isNight ? 1.0 : 0.0);
  };

  return material;
}

