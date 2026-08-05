<template>
  <section id="work" class="relative scroll-mt-20">
    <div class="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
      <div class="mb-6 flex items-center justify-between">
        <p class="font-mono text-xs tracking-[0.3em] text-accent">/ {{ t.section_work }}</p>
        <p class="font-mono text-[11px] tracking-[0.3em] text-muted">{{ t.work_period }}</p>
      </div>

      <div class="divide-y divide-line/60 border-t border-line/60">
        <router-link
          v-for="p in t.projects"
          :key="p.id"
          :to="'/project/' + p.slug"
          class="group flex items-center gap-6 py-8 sm:gap-10"
          v-reveal
        >
          <span class="font-mono text-xs text-muted transition-colors group-hover:text-accent">
            {{ p.id }}
          </span>

          <div class="flex-1">
            <h3 class="font-display text-2xl font-bold text-ink transition-colors sm:text-3xl lg:text-4xl">
              {{ p.title }}
            </h3>
            <div class="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] tracking-[0.2em] text-muted">
              <span>{{ p.category }}</span>
              <span class="text-line">/</span>
              <span>{{ p.year }}</span>
            </div>
          </div>

          <span
            class="hidden font-mono text-xs text-accent transition-transform duration-300 group-hover:translate-x-1 sm:block"
          >
            {{ t.projectView }} ↗
          </span>
        </router-link>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from '@/composables/useI18n'
const { t } = useI18n()
</script>