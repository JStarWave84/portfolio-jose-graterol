<template>
  <section class="relative overflow-hidden border-y border-line/60 py-10" aria-hidden="true">
    <div class="marquee-track">
      <div v-for="(set, s) in 2" :key="s" class="flex shrink-0 items-center">
        <div
          v-for="i in 6"
          :key="i"
          class="flex items-center whitespace-nowrap font-display text-5xl font-bold tracking-tight"
        >
          <span class="text-stroke">{{ t.marquee[0] }}</span>
          <span class="mx-6 text-accent">{{ t.signature_star }}</span>
          <span class="text-ink">{{ t.marquee[1] }}</span>
          <span class="mx-6 text-line">✳</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from '@/composables/useI18n'
const { t } = useI18n()
</script>