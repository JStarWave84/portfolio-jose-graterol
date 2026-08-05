<template>
  <section id="about" class="relative scroll-mt-20">
    <div class="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-12 lg:py-36">
      <!-- Terminal card -->
      <div v-reveal class="order-2 lg:order-1">
        <div class="overflow-hidden rounded-2xl border border-line bg-surface">
          <div class="flex items-center gap-2 border-b border-line/60 px-4 py-3">
            <span class="h-2.5 w-2.5 rounded-full bg-muted/40" />
            <span class="h-2.5 w-2.5 rounded-full bg-accent/50" />
            <span class="h-2.5 w-2.5 rounded-full bg-signal/60" />
            <span class="ml-3 font-mono text-[10px] tracking-widest text-muted">jose@graterol: ~/about</span>
          </div>
          <div class="space-y-3 p-6 font-mono text-sm leading-relaxed text-muted">
            <p>
              <span class="text-signal">$</span> whoami
            </p>
            <p class="text-ink">{{ t.role }}</p>
            <p>
              <span class="text-signal">$</span> cat education.txt
            </p>
            <p class="text-ink">{{ t.education.degree }}</p>
            <p class="text-muted">{{ t.education.place }} · {{ t.education.meta }}</p>
            <p>
              <span class="text-signal">$</span> cat location.txt
            </p>
            <p class="text-ink">{{ t.located }}</p>
            <p>
              <span class="text-signal">$</span> <span class="signal-ping static inline-block" /> status: available
            </p>
          </div>
        </div>
      </div>

      <!-- Copy -->
      <div class="order-1 lg:order-2">
        <p class="mb-8 font-mono text-xs tracking-[0.3em] text-accent">/ {{ t.section_about }}</p>
        <h2 class="font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
          {{ t.about_heading }}
        </h2>

        <div class="mt-14 space-y-10">
          <div v-for="p in t.pillars" :key="p.id" v-reveal>
            <div class="flex items-baseline gap-5">
              <span class="font-mono text-xs text-accent">{{ p.id }}</span>
              <div>
                <h3 class="font-display text-lg font-bold text-ink">{{ p.title }}</h3>
                <p class="mt-2 font-mono text-sm leading-relaxed text-muted">{{ p.body }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from '@/composables/useI18n'
const { t } = useI18n()
</script>