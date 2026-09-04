<template>
  <div class="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
    <canvas ref="canvas" class="absolute top-0 left-0" />
    <div class="grid-lines absolute inset-0 opacity-20" />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { gsap } from 'gsap'

const canvas = ref(null)
const COUNT = 110
const LINK_DIST = 130
const MOUSE_RADIUS = 170
const PARALLAX = 14

const theme = {}
let ctx
let W = 0
let H = 0
let dpr = 1
let particles = []
let mouse = { x: -9999, y: -9999, inside: false }
let reduced = false
let tickHandler = null

function readTheme() {
  const cs = getComputedStyle(document.documentElement)
  theme.accent = cs.getPropertyValue('--accent').trim() || '#8b5cf6'
  theme.signal = cs.getPropertyValue('--signal').trim() || '#34d399'
}

function hexToRgba(hex, a) {
  const n = parseInt(hex.slice(1), 16)
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`
}

function radius(p) {
  return p.r * dpr
}

function makeParticle() {
  const depth = Math.random()
  const isSignal = Math.random() < 0.2
  return {
    x: Math.random() * W,
    y: Math.random() * H,
    vx: (Math.random() - 0.5) * 0.35,
    vy: (Math.random() - 0.5) * 0.35,
    drift: 0.5 + Math.random() * 0.8,
    phase: Math.random() * Math.PI * 2,
    r: (isSignal ? 2 : 1) + (1 - depth) * 1.4,
    depth,
    isSignal,
    pulse: Math.random() * Math.PI * 2,
    color: isSignal ? theme.signal : theme.accent,
    opacity: 0.14 + (1 - depth) * 0.3,
  }
}

function populate() {
  particles = Array.from({ length: COUNT }, makeParticle)
}

function resize() {
  const el = canvas.value
  if (!el) return
  dpr = Math.min(window.devicePixelRatio || 1, 2)
  W = window.innerWidth
  H = window.innerHeight
  el.width = Math.round(W * dpr)
  el.height = Math.round(H * dpr)
  el.style.width = W + 'px'
  el.style.height = H + 'px'
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  populate()
}

function onPointerMove(e) {
  mouse.x = e.clientX
  mouse.y = e.clientY
  mouse.inside = true
}

function onPointerLeave() {
  mouse.inside = false
  mouse.x = -9999
  mouse.y = -9999
}

function draw(p) {
  ctx.fillStyle = hexToRgba(p.color, p.opacity)
  ctx.beginPath()
  ctx.arc(p.x, p.y, radius(p), 0, Math.PI * 2)
  ctx.fill()
}

function connect(a, b, alpha) {
  ctx.strokeStyle = hexToRgba(b.color || a.color, alpha)
  ctx.lineWidth = dpr * 0.6
  ctx.beginPath()
  ctx.moveTo(a.x, a.y)
  ctx.lineTo(b.x, b.y)
  ctx.stroke()
}

function onTick(time) {
  if (!W || !H) return
  const t = time / 1000
  const px = !reduced && mouse.inside ? ((mouse.x / W) - 0.5) * 2 * PARALLAX : 0
  const py = !reduced && mouse.inside ? ((mouse.y / H) - 0.5) * 2 * PARALLAX : 0

  ctx.clearRect(0, 0, W, H)
  ctx.save()
  ctx.translate(px, py)

  for (let i = 0; i < particles.length; i++) {
    const p = particles[i]

    p.x += p.vx + Math.sin(t * p.drift + p.phase) * 0.12
    p.y += p.vy + Math.cos(t * p.drift + p.phase * 1.3) * 0.12

    if (p.x < -20) p.x = W + 20
    if (p.x > W + 20) p.x = -20
    if (p.y < -20) p.y = H + 20
    if (p.y > H + 20) p.y = -20
  }

  if (!reduced) {
    const m = mouse
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i]
      const dx = p.x - m.x
      const dy = p.y - m.y
      const dist = Math.hypot(dx, dy)
      if (dist < MOUSE_RADIUS && dist > 0.001) {
        const f = (1 - dist / MOUSE_RADIUS) * 0.6
        p.x += (dx / dist) * f
        p.y += (dy / dist) * f
      }
    }
  }

  for (let i = 0; i < particles.length; i++) {
    const a = particles[i]
    for (let j = i + 1; j < particles.length; j++) {
      const b = particles[j]
      const dx = a.x - b.x
      const dy = a.y - b.y
      const dist = Math.hypot(dx, dy)
      const limit = LINK_DIST * (0.7 + a.depth * 0.6)
      if (dist < limit) {
        const alpha = (1 - dist / limit) * 0.28
        connect(a, b, alpha)
      }
    }
  }

  if (!reduced && mouse.inside) {
    const m = mouse
    let linked = 0
    for (let i = 0; i < particles.length && linked < 4; i++) {
      const p = particles[i]
      const dist = Math.hypot(p.x - m.x, p.y - m.y)
      if (dist < MOUSE_RADIUS && dist > 0.001) {
        connect(m, p, (1 - dist / MOUSE_RADIUS) * 0.35)
        linked++
      }
    }
  }

  for (let i = 0; i < particles.length; i++) {
    const p = particles[i]
    if (p.isSignal) {
      const k = 0.8 + 0.2 * Math.sin(t * 3 + p.pulse)
      ctx.fillStyle = hexToRgba(p.color, p.opacity * k)
    }
    draw(p)
  }

  ctx.restore()
}

onMounted(() => {
  readTheme()
  reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ctx = canvas.value.getContext('2d')
  resize()
  tickHandler = onTick
  gsap.ticker.add(tickHandler)
  window.addEventListener('resize', resize)
  window.addEventListener('pointermove', onPointerMove)
  window.addEventListener('pointerleave', onPointerLeave)
})

onUnmounted(() => {
  gsap.ticker.remove(tickHandler)
  window.removeEventListener('resize', resize)
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerleave', onPointerLeave)
})
</script>