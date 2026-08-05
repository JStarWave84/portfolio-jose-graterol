<template>
  <section class="relative flex min-h-screen flex-col">
    <div class="mx-auto w-full max-w-5xl px-5 pt-28 pb-24 sm:px-8 lg:px-12">
      <router-link :to="{ path: '/', hash: '#work' }" class="link-underline font-mono text-xs text-muted">
        ← {{ t.backToHome }}
      </router-link>

      <div v-if="project">
        <div class="mt-12 mb-6 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] tracking-[0.3em] text-muted">
          <span>{{ t.section_work }}</span>
          <span class="text-accent">/</span>
          <span>{{ project.id }}</span>
        </div>

        <h1 class="hero-enter font-display text-5xl font-bold leading-[0.95] tracking-tight sm:text-7xl">
          {{ project.title }}
        </h1>

        <div class="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] tracking-[0.2em] text-muted">
          <span>{{ project.category }}</span>
          <span class="text-line">/</span>
          <span>{{ project.year }}</span>
        </div>

        <p class="mt-8 max-w-2xl font-mono text-sm leading-relaxed text-ink sm:text-base">
          {{ project.body }}
        </p>

        <div class="mt-6 flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs text-muted">
          <span>{{ project.org }}</span>
        </div>
        <div class="mt-2 font-mono text-xs text-accent">{{ project.period }}</div>

        <div class="mt-10 flex flex-wrap gap-2">
          <span
            v-for="tech in project.stack"
            :key="tech"
            class="rounded-full border border-line px-4 py-1.5 font-mono text-[11px] text-muted"
          >
            {{ tech }}
          </span>
        </div>

        <h2 class="mt-14 font-display text-2xl font-bold">{{ t.section_detail }}</h2>
        <ul class="mt-6 space-y-4 font-mono text-sm leading-relaxed text-muted">
          <li v-for="(d, i) in project.detail" :key="i" class="flex gap-4">
            <span class="text-signal">+</span>
            <span>{{ d }}</span>
          </li>
        </ul>

        <div class="mt-14">
          <a
            :href="project.repo"
            target="_blank"
            rel="noopener"
            class="inline-flex items-center gap-3 rounded-full bg-ink px-8 py-4 font-mono text-xs text-bg transition-all duration-300 hover:bg-accent hover:shadow-[0_0_40px_rgba(139,92,246,0.45)] hover:scale-[1.02] active:scale-95"
          >
            <span class="h-2 w-2 rounded-full bg-signal" />
            {{ t.viewRepo }}
          </a>
        </div>
      </div>

      <div v-else class="mt-20">
        <p class="font-mono text-sm text-muted">{{ t.notFound }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from '@/composables/useI18n'

const route = useRoute()
const { t, getProjectBySlug } = useI18n()

const project = computed(() => getProjectBySlug(route.params.slug))
</script>