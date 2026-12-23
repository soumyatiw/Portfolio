import { useEffect, useRef } from 'react'
import { fragment, PALETTE, PALETTES, slope, vertex } from './terrain.js'

const MAX_POINTS = 40
const TRAIL = 70
const PARALLAX = 0.35

function setUpGl(canvas) {
  const gl = canvas.getContext('webgl2', { antialias: false })
  if (!gl) return null
  const program = gl.createProgram()
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
    const shader = gl.createShader(type)
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null
  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const a = gl.getAttribLocation(program, 'a')
  gl.enableVertexAttribArray(a)
  gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0)
  const stops = PALETTES[PALETTE].ground.flatMap((hex) =>
    [1, 3, 5].map((i) => (parseInt(hex.slice(i, i + 2), 16) / 255) ** 2.2))
  gl.uniform3fv(gl.getUniformLocation(program, 'stops'), stops)
  const at = (name) => gl.getUniformLocation(program, name)
  return { gl, size: at('size'), t: at('t'), scroll: at('scroll'), mouse: at('mouse') }
}

export default function Terrain() {
  const surfaceRef = useRef(null)
  const pointsRef = useRef(null)

  useEffect(() => {
    document.documentElement.style.setProperty('--card', PALETTES[PALETTE].card)
    const surface = surfaceRef.current
    const overlay = pointsRef.current
    const view = setUpGl(surface)
    if (!view) {
      surface.style.display = 'none' // the CSS gradient on <body> shows instead
      return
    }
    const { gl } = view
    const ctx = overlay.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    const mouse = { x: 0, y: 0, on: 0 }
    const pointer = { x: 0, y: 0, on: 0 }
    let points = []
    let w, h, frame
    let last = 0
    let t = 4

    const scroll = () => (window.scrollY / h) * PARALLAX
    const drop = (px, py) => {
      points.push({ x: px / h, y: py / h + scroll(), trail: [] })
      points = points.slice(-MAX_POINTS)
    }

    const resize = () => {
      w = window.innerWidth
      h = window.innerHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      for (const c of [surface, overlay]) {
        c.width = Math.round(w * dpr)
        c.height = Math.round(h * dpr)
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      gl.viewport(0, 0, surface.width, surface.height)
      if (still.matches) draw()
    }

    const roll = (dt) => {
      for (const p of points) {
        const [gx, gy] = slope(p.x, p.y, t, mouse)
        p.x -= gx * 0.13 * dt
        p.y -= gy * 0.13 * dt
        p.trail.push([p.x, p.y])
        if (p.trail.length > TRAIL) p.trail.shift()
      }
    }

    const draw = () => {
      const s = scroll()
      gl.uniform2f(view.size, surface.width, surface.height)
      gl.uniform1f(view.t, t)
      gl.uniform1f(view.scroll, s)
      gl.uniform3f(view.mouse, mouse.x, mouse.y, mouse.on)
      gl.drawArrays(gl.TRIANGLES, 0, 3)

      ctx.clearRect(0, 0, w, h)
      ctx.lineCap = 'butt'
      for (const p of points) {
        const y = (p.y - s) * h
        if (y < -60 || y > h + 60) continue
        ctx.strokeStyle = '#024949'
        for (let i = 1; i < p.trail.length; i++) {
          const k = i / p.trail.length
          ctx.globalAlpha = k * 0.75
          ctx.lineWidth = 1 + k * 3
          ctx.beginPath()
          ctx.moveTo(p.trail[i - 1][0] * h, (p.trail[i - 1][1] - s) * h)
          ctx.lineTo(p.trail[i][0] * h, (p.trail[i][1] - s) * h)
          ctx.stroke()
        }
        ctx.globalAlpha = 1
        ctx.beginPath()
        ctx.arc(p.x * h, y, 8, 0, Math.PI * 2)
        ctx.fillStyle = '#024949'
        ctx.fill()
        ctx.lineWidth = 2.5
        ctx.strokeStyle = '#fff'
        ctx.stroke()
      }
    }

    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      t += dt * 0.95
      const ease = Math.min(1, dt * 5)
      mouse.x += (pointer.x - mouse.x) * ease
      mouse.y += (pointer.y + scroll() - mouse.y) * ease
      mouse.on += (pointer.on - mouse.on) * ease
      roll(dt)
      draw()
      frame = requestAnimationFrame(tick)
    }

    // With reduced motion the surface stays still and points jump to their low point.
    const settle = () => {
      if (!still.matches) return
      for (let i = 0; i < 700; i++) roll(0.03)
      draw()
    }
    const start = () => {
      cancelAnimationFrame(frame)
      if (still.matches) draw()
      else if (!document.hidden) {
        last = performance.now()
        frame = requestAnimationFrame(tick)
      }
    }

    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return
      if (!pointer.on) {
        mouse.x = e.clientX / h
        mouse.y = e.clientY / h + scroll()
      }
      pointer.x = e.clientX / h
      pointer.y = e.clientY / h
      pointer.on = 1
    }
    const onLeave = () => { pointer.on = 0 }
    const onClick = (e) => {
      if (e.target.closest('a, button, input, label, .solid') || String(window.getSelection())) return
      drop(e.clientX, e.clientY)
      settle()
    }
    const onDropMany = () => {
      for (let i = 0; i < 10; i++) drop(Math.random() * w, Math.random() * h)
      settle()
    }
    const onScroll = () => { if (still.matches) draw() }

    const listeners = [
      [window, 'resize', resize],
      [window, 'pointermove', onMove],
      [document.documentElement, 'pointerleave', onLeave],
      [document, 'click', onClick],
      [window, 'drop-points', onDropMany],
      [window, 'scroll', onScroll],
      [document, 'visibilitychange', start],
      [still, 'change', start],
    ]
    listeners.forEach(([el, name, fn]) => el.addEventListener(name, fn))
    resize()
    for (const [x, y] of [[0.5, 0.2], [0.36, 0.5], [0.93, 0.62]]) drop(x * w, y * h)
    settle()
    start()

    return () => {
      cancelAnimationFrame(frame)
      listeners.forEach(([el, name, fn]) => el.removeEventListener(name, fn))
    }
  }, [])

  return (
    <div className="terrain" aria-hidden="true">
      <canvas ref={surfaceRef} />
      <canvas ref={pointsRef} />
    </div>
  )
}
