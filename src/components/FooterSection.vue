<template>
  <footer class="relative border-t border-line/60">
    <div class="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 py-10 font-mono text-[11px] tracking-[0.2em] text-muted sm:flex-row sm:px-8 lg:px-12">
      <p>
        José Graterol <span class="text-accent">.</span> © {{ year }} — {{ t.footer_prefix }}
        <span class="text-ink">JOSÉ GRATEROL</span>
      </p>

      <router-link
        :to="{ path: '/', hash: '#top' }"
        class="link-underline text-muted transition-colors hover:text-ink"
      >
        {{ t.back_to_top }}
      </router-link>
    </div>
  </footer>
</template>

<script setup>
import { useI18n } from '@/composables/useI18n'
const { t } = useI18n()
const year = new Date().getFullYear()
</script>