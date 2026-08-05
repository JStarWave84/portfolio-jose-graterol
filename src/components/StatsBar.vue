<template>
  <section class="relative border-y border-line/60">
    <div class="mx-auto grid max-w-7xl grid-cols-2 overflow-hidden lg:grid-cols-4">
      <div
        v-for="(s, i) in t.stats"
        :key="i"
        class="flex flex-col items-center gap-2 border-b border-line/60 px-4 py-14 text-center lg:border-b-0 lg:border-r lg:last:border-r-0"
      >
        <span class="font-display text-5xl font-bold text-accent sm:text-6xl">{{ s.value }}</span>
        <span class="font-mono text-[10px] tracking-[0.3em] text-muted">{{ s.label }}</span>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from '@/composables/useI18n'
const { t } = useI18n()
</script>