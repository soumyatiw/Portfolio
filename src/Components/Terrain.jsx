import { useEffect, useRef } from 'react'
import { colourTable, height, PALETTE, PALETTES, tableIndex } from './terrain.js'

const CELL = 16 // grid spacing in pixels
const LINES = 4.5 // contour lines per unit of height
const PARALLAX = 0.35
const FRAME = 1000 / 40

// Plain 2D canvas on purpose: it looks the same in browsers without WebGL.
export default function Terrain() {
  const colourRef = useRef(null)
  const linesRef = useRef(null)

  useEffect(() => {
    const { ground, card } = PALETTES[PALETTE]
    document.documentElement.style.setProperty('--card', card)
    const table = colourTable(ground)
    const colour = colourRef.current
    const lines = linesRef.current
    const paint = colour.getContext('2d')
    const pen = lines.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    const mouse = { x: 0, y: 0, on: 0 }
    const pointer = { x: 0, y: 0, on: 0 }
    let w, h, cols, rows, field, image, frame
    let last = 0
    let t = 4

    const scroll = () => (window.scrollY / h) * PARALLAX

    const draw = () => {
      const s = scroll()
      for (let r = 0, i = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++, i++) {
          const v = height((c * CELL) / h, (r * CELL) / h + s, t, mouse)
          const k = tableIndex(v)
          field[i] = v * LINES
          image.data[i * 4] = table[k]
          image.data[i * 4 + 1] = table[k + 1]
          image.data[i * 4 + 2] = table[k + 2]
          image.data[i * 4 + 3] = 255
        }
      }
      paint.putImageData(image, 0, 0)

      // Contour lines: join the points where each level crosses a cell's edges.
      pen.clearRect(0, 0, w, h)
      pen.beginPath()
      for (let r = 0; r < rows - 1; r++) {
        for (let c = 0; c < cols - 1; c++) {
          const i = r * cols + c
          const a = field[i]
          const b = field[i + 1]
          const d = field[i + cols + 1]
          const e = field[i + cols]
          const top = Math.floor(Math.max(a, b, d, e))
          for (let level = Math.ceil(Math.min(a, b, d, e)); level <= top; level++) {
            const x = c * CELL
            const y = r * CELL
            let n = 0
            const hit = (px, py) => {
              if (n++ % 2) pen.lineTo(px, py)
              else pen.moveTo(px, py)
            }
            if (a < level !== b < level) hit(x + (CELL * (level - a)) / (b - a), y)
            if (b < level !== d < level) hit(x + CELL, y + (CELL * (level - b)) / (d - b))
            if (e < level !== d < level) hit(x + (CELL * (level - e)) / (d - e), y + CELL)
            if (a < level !== e < level) hit(x, y + (CELL * (level - a)) / (e - a))
          }
        }
      }
      pen.stroke()
    }

    const resize = () => {
      w = window.innerWidth
      h = window.innerHeight
      cols = Math.ceil(w / CELL) + 1
      rows = Math.ceil(h / CELL) + 1
      field = new Float32Array(cols * rows)
      image = paint.createImageData(cols, rows)
      colour.width = cols
      colour.height = rows
      // One colour pixel per grid point, stretched so each sits on its point.
      Object.assign(colour.style, {
        left: `${-CELL / 2}px`, top: `${-CELL / 2}px`, width: `${cols * CELL}px`, height: `${rows * CELL}px`,
      })
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      lines.width = Math.round(w * dpr)
      lines.height = Math.round(h * dpr)
      pen.setTransform(dpr, 0, 0, dpr, 0, 0)
      pen.strokeStyle = 'rgb(21 77 52 / 0.16)'
      pen.lineWidth = 1.5
      draw()
    }

    const tick = (now) => {
      frame = requestAnimationFrame(tick)
      if (now - last < FRAME - 4) return
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      t += dt * 0.95
      const ease = Math.min(1, dt * 5)
      mouse.x += (pointer.x - mouse.x) * ease
      mouse.y += (pointer.y + scroll() - mouse.y) * ease
      mouse.on += (pointer.on - mouse.on) * ease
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
    const onScroll = () => { if (still.matches) draw() }

    const listeners = [
      [window, 'resize', resize],
      [window, 'pointermove', onMove],
      [document.documentElement, 'pointerleave', onLeave],
      [window, 'scroll', onScroll],
      [document, 'visibilitychange', start],
      [still, 'change', start],
    ]
    listeners.forEach(([el, name, fn]) => el.addEventListener(name, fn))
    resize()
    start()

    return () => {
      cancelAnimationFrame(frame)
      listeners.forEach(([el, name, fn]) => el.removeEventListener(name, fn))
    }
  }, [])

  return (
    <div className="terrain" aria-hidden="true">
      <canvas ref={colourRef} />
      <canvas className="terrain-lines" ref={linesRef} />
    </div>
  )
}
