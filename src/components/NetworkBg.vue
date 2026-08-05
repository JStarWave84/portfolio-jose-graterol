<template>
  <div class="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
    <svg
      class="absolute inset-0 h-full w-full opacity-60"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      fill="none"
    >
      <line
        v-for="(l, i) in linkSegments"
        :key="'l' + i"
        :x1="l.x1" :y1="l.y1" :x2="l.x2" :y2="l.y2"
        class="network-line"
      />
    </svg>
    <div v-for="(n, i) in nodes" :key="'n' + i" class="network-node" :style="nodeStyle(n)" />
    <div v-for="(s, i) in signals" :key="'s' + i" class="signal-ping" :style="signalStyle(s)" />
    <div class="grid-lines absolute inset-0 opacity-60" />
  </div>
</template>

<script setup>
import { computed } from 'vue'

const nodes = [
  { x: 8, y: 22 }, { x: 16, y: 70 }, { x: 24, y: 38 },
  { x: 45, y: 10 }, { x: 40, y: 80 }, { x: 62, y: 30 },
  { x: 70, y: 65 }, { x: 85, y: 18 }, { x: 90, y: 78 },
  { x: 30, y: 92 }, { x: 78, y: 45 }, { x: 55, y: 55 },
]

const links = [
  [0, 1], [0, 2], [1, 2], [2, 4], [1, 5], [5, 6],
  [4, 7], [6, 8], [7, 8], [7, 10], [8, 10], [3, 6],
  [3, 9], [9, 11], [10, 11], [11, 4],
]

const signals = [
  { x: 20, y: 30, d: 0 }, { x: 55, y: 42, d: 1.1 }, { x: 80, y: 60, d: 2.2 },
]

const linkSegments = computed(() =>
  links.map(([a, b]) => ({
    x1: nodes[a].x, y1: nodes[a].y, x2: nodes[b].x, y2: nodes[b].y,
  })),
)

function nodeStyle(n) {
  return { left: n.x + '%', top: n.y + '%', animationDelay: (n.x % 5) * 0.4 + 's' }
}
function signalStyle(s) {
  return { left: s.x + '%', top: s.y + '%', animationDelay: s.d + 's' }
}
</script>