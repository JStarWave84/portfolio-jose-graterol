<template>
  <header
    class="fixed left-0 right-0 top-0 z-50 border-b border-line/60 bg-bg/80 backdrop-blur-md"
  >
    <nav class="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
      <router-link to="/" class="link-underline font-mono text-sm text-ink">
        jose.g<span class="text-accent">_</span>
      </router-link>

      <div class="hidden items-center gap-7 sm:flex">
        <router-link
          v-for="(label, i) in t.nav"
          :key="i"
          :to="{ path: '/', hash: '#' + sectionOrder[i] }"
          class="link-underline font-mono text-xs tracking-wide text-muted transition-colors hover:text-ink"
        >
          {{ label }}
        </router-link>
      </div>

      <div class="flex items-center gap-3">
        <button
          class="font-mono text-xs text-muted transition-colors hover:text-ink"
          :aria-label="lang === 'es' ? 'Switch to English' : 'Cambiar a español'"
          @click="toggleLang"
        >
          {{ lang === 'es' ? 'ES' : 'EN' }}
          <span class="text-accent">/</span>
          {{ lang === 'es' ? 'EN' : 'ES' }}
        </button>

        <router-link
          :to="{ path: '/', hash: '#contact' }"
          class="rounded-full border border-line px-4 py-2 font-mono text-xs text-ink transition-all duration-300 hover:border-accent hover:bg-accent hover:text-bg"
        >
          {{ isEs ? 'Hablemos' : "Let's talk" }}
        </router-link>
      </div>

      <!-- Mobile menu button -->
      <button
        class="font-mono text-xs text-ink sm:hidden"
        @click="open = !open"
        aria-label="Menú"
      >
        {{ t.menu }}
      </button>
    </nav>

    <!-- Mobile menu -->
    <transition name="slide">
      <div v-if="open" class="border-t border-line/60 bg-bg sm:hidden">
        <div class="flex flex-col gap-1 px-5 py-4">
          <router-link
            v-for="(label, i) in t.nav"
            :key="i"
            :to="{ path: '/', hash: '#' + sectionOrder[i] }"
            class="py-2 font-mono text-sm text-muted"
            @click="open = false"
          >
            {{ label }}
          </router-link>
        </div>
      </div>
    </transition>
  </header>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useI18n } from '@/composables/useI18n'

const { lang, t, toggleLang, sectionOrder } = useI18n()
const isEs = computed(() => lang.value === 'es')
const open = ref(false)
</script>

<style scoped>
.slide-enter-active,
.slide-leave-active {
  transition: all 0.3s ease;
}
.slide-enter-from,
.slide-leave-to {
  opacity: 0;
  max-height: 0;
}
.slide-enter-to,
.slide-leave-from {
  opacity: 1;
}
</style>