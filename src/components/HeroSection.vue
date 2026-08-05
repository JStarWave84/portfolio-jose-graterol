<template>
  <section id="top" class="relative flex min-h-screen flex-col justify-center overflow-hidden">
    <div class="mx-auto w-full max-w-7xl px-5 pt-28 pb-20 sm:px-8 lg:px-12">
      <div class="hero-enter mb-6 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] tracking-[0.3em] text-muted" style="animation-delay: 0.1s">
        <span>{{ t.role }}</span>
        <span class="hidden text-accent sm:inline">—</span>
        <span class="hidden sm:inline">{{ t.available }}</span>
      </div>

      <h1
        class="hero-enter hero-text-flicker font-display text-[18vw] font-bold leading-[0.9] tracking-tight sm:text-[15vw] md:text-[13vw] lg:text-[11rem]"
        style="animation-delay: 0.22s"
      >
        <span class="text-stroke">JOSÉ</span>
        <br>
        <span class="text-ink">GRATEROL</span>
      </h1>

      <div class="hero-enter mt-8 max-w-xl" style="animation-delay: 0.4s">
        <p class="font-mono text-sm leading-relaxed text-muted sm:text-base">
          {{ t.intro }}
        </p>

        <div class="mt-10 flex flex-wrap items-center gap-5">
          <router-link
            :to="{ path: '/', hash: '#work' }"
            class="rounded-full bg-ink px-7 py-3.5 font-mono text-xs text-bg transition-all duration-300 hover:bg-accent hover:shadow-[0_0_40px_rgba(139,92,246,0.45)] hover:scale-[1.02] active:scale-95"
          >
            {{ t.cta_work }} →
          </router-link>
          <router-link
            :to="{ path: '/', hash: '#contact' }"
            class="link-underline font-mono text-xs text-ink"
          >
            {{ t.cta_talk }} <span class="text-accent">↗</span>
          </router-link>
        </div>
      </div>
    </div>

    <div class="absolute bottom-8 left-5 flex items-center gap-2 font-mono text-[10px] tracking-[0.3em] text-muted sm:left-8 lg:left-12">
      <span class="signal-ping static inline-block" />
      <span>● ONLINE</span>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from '@/composables/useI18n'
const { t } = useI18n()
</script>