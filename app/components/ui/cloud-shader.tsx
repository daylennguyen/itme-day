import clsx from 'clsx'
import { useEffect, useRef } from 'react'

import { hexToRgb } from '@/lib/sky'
import { gsap } from '@/motion/gsap'

/**
 * Procedural clouds drawn by a WebGL fragment shader: layered fbm clouds over a sky gradient,
 * a soft sun glow and thin cirrus streaks. Same props as Aceternity's cloud-shader, plus
 * `progress`: when given, cloud movement follows that scroll position (any range) instead of the clock,
 * so nothing moves unless the reader scrolls.
 */
export function CloudShader({
  speed = 1,
  count = 6,
  cloudColor = '#fbf8f2',
  skyTopColor = '#3876ba',
  skyBottomColor = '#8cbfe8',
  sunColor = '#fff4e0',
  stars = 0,
  progress,
  travel = 1,
  drift,
  className,
  children,
}: {
  /** Movement multiplier. */
  speed?: number
  /** Cloud layers, 1 to 6. */
  count?: number
  cloudColor?: string
  skyTopColor?: string
  skyBottomColor?: string
  sunColor?: string
  /** Star field strength, 0 (day) to 1 (night). */
  stars?: number
  /** Scroll position (e.g. viewport heights scrolled). Leave out to animate with time. */
  progress?: React.RefObject<number>
  /** Shader time per unit of `progress`. At 1, the nearest clouds rise ~1.6 screens per screen scrolled. */
  travel?: number
  /** Sideways offset in screen widths (positive moves clouds left); near layers move further than far ones. */
  drift?: React.RefObject<number>
  className?: string
  children?: React.ReactNode
}) {
  let canvasRef = useRef<HTMLCanvasElement>(null)
  // Props are read each frame through a ref, so changing them never rebuilds the GL context.
  let props = useRef({
    speed,
    count,
    cloudColor,
    skyTopColor,
    skyBottomColor,
    sunColor,
    stars,
    travel,
  })
  props.current = { speed, count, cloudColor, skyTopColor, skyBottomColor, sunColor, stars, travel }
  // A prop change (theme switch) needs a redraw even when scroll hasn't moved.
  let redraw = useRef<() => void>(() => {})
  // biome-ignore lint/correctness/useExhaustiveDependencies: these props are the redraw triggers.
  useEffect(
    () => redraw.current(),
    [cloudColor, skyTopColor, skyBottomColor, sunColor, stars, count],
  )
  let scrollDriven = progress !== undefined

  useEffect(() => {
    let canvas = canvasRef.current
    if (!canvas) return
    let gl = canvas.getContext('webgl', { antialias: false, premultipliedAlpha: false })
    if (!gl) return

    let program = createProgram(gl, VERTEX, FRAGMENT)
    if (!program) return
    // biome-ignore lint/correctness/useHookAtTopLevel: WebGL's useProgram, not a React hook.
    gl.useProgram(program)

    let buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    let position = gl.getAttribLocation(program, 'position')
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)

    let u = {
      resolution: gl.getUniformLocation(program, 'uResolution'),
      time: gl.getUniformLocation(program, 'uTime'),
      count: gl.getUniformLocation(program, 'uCount'),
      cloud: gl.getUniformLocation(program, 'uCloud'),
      skyTop: gl.getUniformLocation(program, 'uSkyTop'),
      skyBottom: gl.getUniformLocation(program, 'uSkyBottom'),
      sun: gl.getUniformLocation(program, 'uSun'),
      stars: gl.getUniformLocation(program, 'uStars'),
      drift: gl.getUniformLocation(program, 'uDrift'),
    }

    let width = 0
    let height = 0
    let dirty = true
    let resize = () => {
      if (!canvas) return
      // Clouds are soft, so a capped DPR keeps the fill rate low without visible loss.
      let dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = Math.max(1, Math.round(canvas.clientWidth * dpr))
      height = Math.max(1, Math.round(canvas.clientHeight * dpr))
      canvas.width = width
      canvas.height = height
      dirty = true
    }
    resize()
    redraw.current = () => {
      dirty = true
    }
    let observer = new ResizeObserver(resize)
    observer.observe(canvas)

    // Scroll mode eases toward the scroll position so wheel steps glide instead of jumping.
    let eased = progress?.current ?? 0
    let lastDrawn = Number.NaN
    let lastDrift = Number.NaN
    let clock = 0

    let tick = (_time: number, deltaMs: number) => {
      let p = props.current
      let t: number
      if (progress) {
        let target = progress.current ?? 0
        eased += (target - eased) * Math.min(1, deltaMs / 140)
        if (Math.abs(target - eased) < 1e-5) eased = target
        t = eased * p.travel * p.speed
      } else {
        clock += (deltaMs / 1000) * p.speed
        t = clock
      }
      let d = drift?.current ?? 0
      if (!dirty && t === lastDrawn && d === lastDrift) return
      lastDrawn = t
      lastDrift = d
      dirty = false
      if (canvas) canvas.dataset.time = t.toFixed(3)

      gl.viewport(0, 0, width, height)
      gl.uniform2f(u.resolution, width, height)
      gl.uniform1f(u.time, t)
      gl.uniform1f(u.count, Math.max(1, Math.min(6, Math.round(p.count))))
      gl.uniform3fv(u.cloud, hexToRgb(p.cloudColor))
      gl.uniform3fv(u.skyTop, hexToRgb(p.skyTopColor))
      gl.uniform3fv(u.skyBottom, hexToRgb(p.skyBottomColor))
      gl.uniform3fv(u.sun, hexToRgb(p.sunColor))
      gl.uniform1f(u.stars, p.stars)
      gl.uniform1f(u.drift, d)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }

    gsap.ticker.add(tick)
    return () => {
      gsap.ticker.remove(tick)
      observer.disconnect()
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
    }
  }, [progress, drift])

  return (
    <div className={clsx('relative overflow-hidden', className)}>
      <div aria-hidden="true" className="absolute inset-0">
        <canvas
          ref={canvasRef}
          data-scroll-driven={scrollDriven || undefined}
          className="h-full w-full"
          style={{ background: `linear-gradient(${skyTopColor}, ${skyBottomColor})` }}
        />
      </div>
      {children ? <div className="relative">{children}</div> : null}
    </div>
  )
}

function createProgram(gl: WebGLRenderingContext, vertex: string, fragment: string) {
  let compile = (type: number, source: string) => {
    let shader = gl.createShader(type)
    if (!shader) return null
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.warn(gl.getShaderInfoLog(shader))
      gl.deleteShader(shader)
      return null
    }
    return shader
  }
  let vs = compile(gl.VERTEX_SHADER, vertex)
  let fs = compile(gl.FRAGMENT_SHADER, fragment)
  if (!vs || !fs) return null
  let program = gl.createProgram()
  if (!program) return null
  gl.attachShader(program, vs)
  gl.attachShader(program, fs)
  gl.linkProgram(program)
  gl.deleteShader(vs)
  gl.deleteShader(fs)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program)
    return null
  }
  return program
}

const VERTEX = /* glsl */ `
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`

const FRAGMENT = /* glsl */ `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uResolution;
uniform float uTime;
uniform float uCount;
uniform vec3 uCloud;
uniform vec3 uSkyTop;
uniform vec3 uSkyBottom;
uniform vec3 uSun;
uniform float uStars;
uniform float uDrift;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 w = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, w.x), mix(c, d, w.x), w.y);
}

float fbm(vec2 p) {
  float sum = 0.0;
  float amp = 0.5;
  mat2 rot = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 5; i++) {
    sum += amp * noise(p);
    p = rot * p * 2.03 + 11.7;
    amp *= 0.5;
  }
  return sum;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  float aspect = uResolution.x / uResolution.y;
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y);

  // Sky: gradient plus a warm glow low on the horizon.
  vec3 color = mix(uSkyBottom, uSkyTop, smoothstep(0.0, 1.0, uv.y));
  vec2 sunPos = vec2(0.35 * aspect, 0.22);
  float sun = exp(-length(p - sunPos) * 3.2);
  color += uSun * sun * 0.45;

  // Stars: one per grid cell at most, far away, so they rise only slightly with scroll.
  if (uStars > 0.0) {
    vec2 sp = (p - vec2(0.0, uTime * 0.06)) * 90.0;
    vec2 cell = floor(sp);
    float h = hash(cell);
    vec2 offset = vec2(hash(cell + 7.1), hash(cell + 3.3)) - 0.5;
    float dist = length(fract(sp) - 0.5 - offset * 0.7);
    float size = mix(0.05, 0.14, hash(cell + 1.9));
    float star = step(0.93, h) * smoothstep(size, 0.0, dist);
    star *= 0.6 + 0.4 * sin(h * 600.0 + uTime * 0.8);
    color += vec3(0.9, 0.93, 1.0) * star * uStars * smoothstep(0.15, 0.6, uv.y);
  }

  // Cirrus: stretched, faint streaks high in the sky.
  float cirrus = fbm(vec2((p.x + uDrift * 0.5) * 0.6, (p.y - uTime * 0.12) * 6.0));
  color = mix(color, uCloud, smoothstep(0.55, 0.85, cirrus) * 0.18);

  // Cloud layers, far to near. Scrolling down moves every layer up the screen, near layers
  // faster and larger, so it reads as falling past the clouds.
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    if (fi >= uCount) break;
    float depth = (fi + 1.0) / 6.0;
    float scale = mix(2.8, 0.75, depth);
    float rise = uTime * mix(0.25, 1.6, depth);
    vec2 q = vec2(p.x + rise * 0.04 + uDrift * mix(0.35, 1.5, depth), p.y - rise) * scale + vec2(fi * 5.3, fi * 3.7);
    q.y *= 1.5;
    float d = fbm(q + fbm(q * 0.5) * 0.8);
    // Broad gaps between banks, so there is open sky to fall through.
    float banks = smoothstep(0.5, 0.78, noise(q * 0.3 + fi * 1.7));
    float edge = mix(0.06, 0.16, depth);
    float density = smoothstep(0.56 - edge, 0.66 + edge, d) * banks;
    // Lit tops, shaded bellies, tinted by the sky so far layers sit back.
    float shade = smoothstep(0.45, 0.95, d);
    vec3 lit = mix(mix(uSkyBottom, uCloud, 0.55), uCloud + uSun * sun * 0.4, shade);
    lit = mix(mix(uSkyTop, uSkyBottom, 0.5), lit, mix(0.5, 1.0, depth));
    color = mix(color, lit, density * mix(0.35, 0.95, depth));
  }

  gl_FragColor = vec4(color, 1.0);
}
`
