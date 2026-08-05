<template>
  <section id="capabilities" class="relative scroll-mt-20">
    <div class="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
      <p class="mb-14 font-mono text-xs tracking-[0.3em] text-accent">/ {{ t.section_capabilities }}</p>

      <div class="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        <div v-for="c in t.capabilities" :key="c.id" v-reveal>
          <div class="mb-5 flex items-center gap-3">
            <span class="font-mono text-[11px] text-muted">{{ c.id }}</span>
            <h3 class="font-display text-lg font-bold text-ink">{{ c.title }}</h3>
          </div>
          <ul class="space-y-2 font-mono text-sm text-muted">
            <li v-for="item in c.items" :key="item">
              <span class="mr-2 text-signal">+</span>{{ item }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from '@/composables/useI18n'
const { t } = useI18n()
</script>