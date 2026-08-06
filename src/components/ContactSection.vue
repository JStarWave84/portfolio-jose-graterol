<template>
  <section id="contact" class="relative scroll-mt-20">
    <div class="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
      <p class="mb-14 font-mono text-xs tracking-[0.3em] text-accent">/ {{ t.section_contact }}</p>

      <h2 class="max-w-3xl font-display text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
        {{ t.contact_heading }}
      </h2>
      <p class="mt-5 max-w-xl font-mono text-sm leading-relaxed text-muted sm:text-base">
        {{ t.contact_sub }}
      </p>

      <div class="mt-16 grid gap-14 lg:grid-cols-2 lg:gap-20">
        <!-- Links + form -->
        <div v-reveal>
          <a
            href="https://wa.me/584262617824"
            target="_blank"
            rel="noopener"
            class="group flex flex-col gap-2 border-b border-line/60 py-8 font-mono text-2xl text-ink transition-colors hover:text-signal sm:text-3xl"
          >
            <span>+58 426 261 7824</span>
            <span class="text-[11px] tracking-[0.2em] text-muted">WHATSAPP · {{ t.whatsapp_label }}</span>
          </a>

          <div class="flex flex-wrap gap-x-8 gap-y-4 py-8 font-mono text-xs tracking-[0.2em]">
            <a href="https://github.com/JStarWave84" target="_blank" rel="noopener" class="link-underline text-muted transition-colors hover:text-ink">GITHUB</a>
            <a href="https://www.linkedin.com/in/jos%C3%A9-manuel-graterol-rodriguez-856788249/" target="_blank" rel="noopener" class="link-underline text-muted transition-colors hover:text-ink">LINKEDIN</a>
            <a :href="t.resumeUrl" target="_blank" rel="noopener" class="link-underline text-muted transition-colors hover:text-ink">{{ t.resume }}</a>
            <a href="mailto:josemanuelgraterolrodriguez@gmail.com" class="link-underline text-muted transition-colors hover:text-ink">EMAIL</a>
          </div>

          <form class="mt-6" @submit.prevent="submit">
            <div class="space-y-6">
              <div>
                <label class="font-mono text-[11px] tracking-[0.2em] text-muted">/ {{ t.form.name }}</label>
                <input
                  v-model="name"
                  name="name"
                  type="text"
                  required
                  :placeholder="t.form.name_ph"
                  class="mt-2 w-full border-b border-line/60 bg-transparent py-2 font-mono text-sm text-ink outline-none transition-colors placeholder:text-muted/50 focus:border-accent"
                >
              </div>

              <div>
                <label class="font-mono text-[11px] tracking-[0.2em] text-muted">/ {{ t.form.email }}</label>
                <input
                  v-model="email"
                  name="email"
                  type="email"
                  required
                  :placeholder="t.form.email_ph"
                  class="mt-2 w-full border-b border-line/60 bg-transparent py-2 font-mono text-sm text-ink outline-none transition-colors placeholder:text-muted/50 focus:border-accent"
                >
              </div>

              <div>
                <label class="font-mono text-[11px] tracking-[0.2em] text-muted">/ {{ t.form.details }}</label>
                <textarea
                  v-model="details"
                  name="details"
                  required
                  rows="4"
                  :placeholder="t.form.details_ph"
                  class="mt-2 w-full resize-none border-b border-line/60 bg-transparent py-2 font-mono text-sm text-ink outline-none transition-colors placeholder:text-muted/50 focus:border-accent"
                />
              </div>

              <div class="pt-2">
                <button
                  type="submit"
                  :disabled="status === 'sending'"
                  class="rounded-full bg-ink px-8 py-3.5 font-mono text-xs text-bg transition-all duration-300 hover:bg-accent hover:shadow-[0_0_40px_rgba(139,92,246,0.45)] disabled:opacity-60"
                >
                  {{ btnText }}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useI18n } from '@/composables/useI18n'
const { t } = useI18n()

const name = ref('')
const email = ref('')
const details = ref('')
const status = ref('idle')

const btnText = computed(() => {
  if (status.value === 'sending') return t.value.form.sending
  if (status.value === 'sent') return t.value.form.sent
  return t.value.form.send
})

function submit() {
  status.value = 'sending'
  const wa = 'https://wa.me/584262617824'
  const text = encodeURIComponent(
    `Hola José, soy ${name.value} (${email.value}). ${details.value}`,
  )
  window.open(`${wa}?text=${text}`, '_blank')
  setTimeout(() => {
    status.value = 'sent'
    name.value = ''
    email.value = ''
    details.value = ''
    setTimeout(() => (status.value = 'idle'), 5000)
  }, 600)
}
</script>