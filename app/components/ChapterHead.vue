<script setup lang="ts">
/** Ouverture de chapitre : numéro géant, filet, titre découpé, période. */
const props = defineProps<{
  no: string
  title: string
  period: string
  kicker?: string
}>()

const root = ref<HTMLElement | null>(null)

onMounted(() => {
  const { gsap } = useAnim()
  if (!root.value) return

  drawRules(root.value)
  revealOnScroll(root.value, '.ch__meta > *', { y: 18, stagger: 0.1 })

  const no = root.value.querySelector('.ch__no')
  if (no && !reducedMotion()) {
    gsap.fromTo(
      no,
      { yPercent: 40, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 1.4,
        ease: EASE,
        scrollTrigger: { trigger: root.value, start: 'top 85%', once: true }
      }
    )
    gsap.to(no, {
      yPercent: -22,
      ease: 'none',
      scrollTrigger: { trigger: root.value, start: 'top bottom', end: 'bottom top', scrub: true }
    })
  }
})
</script>

<template>
  <header ref="root" class="ch">
    <div class="ch__no-wrap">
      <span class="ch__no num">{{ props.no }}</span>
    </div>

    <div class="ch__body">
      <span class="rule-line" />
      <div class="ch__meta">
        <p class="eyebrow eyebrow--accent">{{ props.period }}</p>
      </div>
      <SplitChars :text="props.title" class="ch__title h1" :stagger="0.03" />
      <p v-if="props.kicker" class="ch__kicker lead">{{ props.kicker }}</p>
    </div>
  </header>
</template>

<style scoped>
.ch {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(0, 9fr);
  gap: clamp(1rem, 2.4vw, 2.5rem);
  align-items: start;
  margin-bottom: clamp(2.5rem, 6vw, 6rem);
}

.ch__no-wrap {
  overflow: hidden;
  line-height: 0;
}

.ch__no {
  display: block;
  font-size: clamp(4.5rem, 13vw, 13rem);
  color: transparent;
  -webkit-text-stroke: 1.5px var(--fg);
  opacity: 0.9;
}

.ch__body {
  display: flex;
  flex-direction: column;
  gap: clamp(0.75rem, 1.6vw, 1.5rem);
  padding-top: 0.4rem;
}

.ch__kicker {
  max-width: 34ch;
  color: var(--muted);
}

@media (max-width: 860px) {
  .ch {
    grid-template-columns: 1fr;
    gap: 0.5rem;
  }

  .ch__no {
    -webkit-text-stroke-width: 1px;
  }
}
</style>
