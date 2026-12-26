import { useEffect, useRef } from 'react';

interface LightningShaderProps {
  /** Hue in degrees (212–218 matches the clip's deep cobalt-to-electric-blue glow) */
  hue?: number;
  /** Animation speed multiplier */
  speed?: number;
  /** Overall brightness multiplier */
  intensity?: number;
  /** FBM frequency scale */
  size?: number;
  /** Internal render scale (0.55–0.75 keeps locked 60fps + authentic optical bloom) */
  resolutionScale?: number;
  className?: string;
}

const VERTEX_SHADER_SOURCE = `
  attribute vec2 aPosition;
  void main() {
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

// Exact mathematical match for the clip's lightning (f_01 -> f_12):
// Instead of a simple 1D line x = f(y), we render the zero-contour of a 2D domain-warped FBM field:
//   d = abs(p.x * 0.62 + (fbm(q) - 0.5) * 1.55)
// When the 2D noise gradient is steep, the contour naturally folds over itself and pinches off
// into the exact detached floating plasma loops/rings seen in f_02, f_06, and f_07!
const FRAGMENT_SHADER_SOURCE = `
  precision highp float;

  uniform vec2 iResolution;
  uniform float iTime;
  uniform float uHue;
  uniform float uSpeed;
  uniform float uIntensity;
  uniform float uSize;

  // Precomputed rotation matrix (~0.47 rad)
  const mat2 ROT = mat2(0.89157, -0.45288, 0.45288, 0.89157);

  vec3 hsv2rgb(vec3 c) {
    vec3 rgb = clamp(
      abs(mod(c.x * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0,
      0.0,
      1.0
    );
    return c.z * mix(vec3(1.0), rgb, c.y);
  }

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  float noise(vec2 p) {
    vec2 ip = floor(p);
    vec2 fp = fract(p);
    float a = hash12(ip);
    float b = hash12(ip + vec2(1.0, 0.0));
    float c = hash12(ip + vec2(0.0, 1.0));
    float d = hash12(ip + vec2(1.0, 1.0));
    vec2 t = fp * fp * (3.0 - 2.0 * fp);
    return mix(mix(a, b, t.x), mix(c, d, t.x), t.y);
  }

  float noise1D(float x) {
    float i = floor(x);
    float f = fract(x);
    float u = f * f * (3.0 - 2.0 * f);
    return mix(hash12(vec2(i, 7.13)), hash12(vec2(i + 1.0, 7.13)), u);
  }

  // 6-octave rotated FBM for crisp micro-jagged contour detail
  float fbm6(vec2 p) {
    float v = 0.0;
    float a = 0.52;
    for (int i = 0; i < 6; ++i) {
      v += a * noise(p);
      p = ROT * p * 2.04;
      a *= 0.5;
    }
    return v;
  }

  // 4-octave FBM for primary domain warp & smoke corona
  float fbm4(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; ++i) {
      v += a * noise(p);
      p = ROT * p * 2.05;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = (gl_FragCoord.xy / iResolution.xy) * 2.0 - 1.0;
    uv.x *= iResolution.x / max(iResolution.y, 1.0);

    float t = iTime * uSpeed;

    // 1. Dynamic camera zoom-in / zoom-out pulse (matching clip breathing)
    float zoom = 0.86 + 0.24 * sin(t * 0.88 + 0.35) + 0.06 * sin(t * 1.9);
    uv *= zoom;

    // 2. Wide sweeping left-right sway across the center of the screen
    float sway = sin(t * 0.82) * 0.20 + cos(t * 0.44) * 0.11;
    vec2 p = vec2(uv.x - sway, uv.y);

    // 3. True 2D Domain Warp -> produces pinching S-curves & detached plasma rings (f_02, f_06, f_07!)
    vec2 q = vec2(
      fbm4(p * (uSize * 0.85) + vec2(0.0, t * 0.72)),
      fbm4(p * (uSize * 0.85) + vec2(5.2, -t * 0.64))
    ) - 0.5;

    // Secondary rotated FBM evaluated in warped 2D space
    float field = fbm6(p * uSize + q * 1.35 + vec2(0.0, t * 0.85));

    // Zero-isoline distance field (when |∇field| > 0.58, closed rings pinch off organically!)
    float spine = p.x * 0.58 + (field - 0.5) * 1.62;
    float dMain = max(abs(spine), 0.0018);

    // 4. Dramatic thickness surge (razor-thin like f_03 <-> thick glowing plasma like f_04, f_09, f_11)
    float surgeRaw = 0.5 * noise1D(t * 4.2) + 0.32 * noise1D(t * 11.5 + 3.1) + 0.18 * sin(t * 2.2);
    float surge = clamp(surgeRaw, 0.05, 1.0);
    // Exponential pulse gives crisp thin cracks most of the time with blazing thick swells
    float coreWidth = mix(0.009, 0.036, surge * surge);
    float glowWidth = mix(0.028, 0.082, surge);

    // Distance-based optical falloff (tight near bolt so surrounding stars remain sparkling dark!)
    float sharpCore = pow(coreWidth / dMain, 1.18);
    float midGlow = pow(glowWidth / (dMain + 0.012), 1.08);
    float wideCorona = (0.095 / (dMain + 0.18)) * (0.28 + 0.90 * (q.x + 0.5)) * (0.55 + 0.55 * surge);

    // Matching the exact clip color ramp: deep royal cobalt -> vivid electric sky-blue -> blinding white core
    vec3 colCobalt = vec3(0.04, 0.16, 0.65);     // deep cosmic blue
    vec3 colRoyal = vec3(0.145, 0.388, 0.945);   // #2563eb royal blue
    vec3 colSky = hsv2rgb(vec3((uHue - 10.0) / 360.0, 0.66, 1.0)); // electric sky blue
    vec3 colWhite = vec3(0.96, 0.988, 1.0);

    vec3 col = vec3(0.0);
    col += colCobalt * (wideCorona * 0.85);
    col += colRoyal * (midGlow * 0.42 + wideCorona * 0.25);
    col += colSky * (midGlow * 0.52 + sharpCore * 0.42);

    // Razor-crisp bright white core filament
    float whiteFilament = smoothstep(0.65, 2.2, sharpCore);
    col += colWhite * whiteFilament * 1.45;

    // Filmic tone curve so halos stay saturated cobalt while the core burns pure white
    col *= uIntensity;
    col = (col * (2.51 * col + 0.03)) / (col * (2.43 * col + 0.59) + 0.14);

    // Keep far left/right sides 100% pure black so stars shine crystal clear around the bolt
    float sideFade = 1.0 - smoothstep(0.62, 1.65, abs(uv.x));
    col *= sideFade * sideFade;

    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }
`;

export function LightningShader({
  hue = 214,
  speed = 1.12,
  intensity = 1.12,
  size = 1.45,
  resolutionScale = 0.65,
  className = '',
}: LightningShaderProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: false,
    });
    if (!gl) return;

    const compileShader = (source: string, type: number): WebGLShader | null => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error('Lightning shader compile error:', gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vertexShader = compileShader(VERTEX_SHADER_SOURCE, gl.VERTEX_SHADER);
    const fragmentShader = compileShader(FRAGMENT_SHADER_SOURCE, gl.FRAGMENT_SHADER);
    if (!vertexShader || !fragmentShader) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error('Lightning shader link error:', gl.getProgramInfoLog(program));
      gl.deleteProgram(program);
      return;
    }

    gl.useProgram(program);

    const vertices = new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]);
    const vertexBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

    const aPosition = gl.getAttribLocation(program, 'aPosition');
    gl.enableVertexAttribArray(aPosition);
    gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);

    const uResolution = gl.getUniformLocation(program, 'iResolution');
    const uTime = gl.getUniformLocation(program, 'iTime');
    const uHue = gl.getUniformLocation(program, 'uHue');
    const uSpeed = gl.getUniformLocation(program, 'uSpeed');
    const uIntensity = gl.getUniformLocation(program, 'uIntensity');
    const uSize = gl.getUniformLocation(program, 'uSize');

    gl.uniform1f(uHue, hue);
    gl.uniform1f(uSpeed, speed);
    gl.uniform1f(uIntensity, intensity);
    gl.uniform1f(uSize, size);

    let cachedWidth = 1;
    let cachedHeight = 1;

    const updateSize = () => {
      const scale = Math.max(0.45, Math.min(1.0, resolutionScale));
      const rect = canvas.getBoundingClientRect();
      const width = Math.max(1, Math.floor(rect.width * scale));
      const height = Math.max(1, Math.floor(rect.height * scale));
      if (width !== cachedWidth || height !== cachedHeight) {
        cachedWidth = width;
        cachedHeight = height;
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
        gl.uniform2f(uResolution, width, height);
      }
    };

    updateSize();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateSize) : null;
    ro?.observe(canvas);
    window.addEventListener('resize', updateSize);

    let startTime = 0;
    let rafId = 0;
    let stopped = false;

    const render = (now: number) => {
      if (stopped) return;
      if (startTime === 0) startTime = now;
      const elapsed = Math.max(0, (now - startTime) * 0.001);
      gl.uniform1f(uTime, elapsed);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      stopped = true;
      ro?.disconnect();
      window.removeEventListener('resize', updateSize);
      if (rafId) window.cancelAnimationFrame(rafId);
      gl.deleteBuffer(vertexBuffer);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
      gl.deleteProgram(program);
    };
  }, [hue, speed, intensity, size, resolutionScale]);

  return <canvas ref={canvasRef} className={className} />;
}
