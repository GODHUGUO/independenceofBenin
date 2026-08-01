<script setup lang="ts">
/** Rideau d'ouverture : compteur, mots qui défilent, puis levée du voile. */
const loaded = useLoaded()

const root = ref<HTMLElement | null>(null)
const count = ref(0)
const words = ['Danxomè', 'Dahomey', 'République populaire', 'Bénin']
const wordIndex = ref(0)

onMounted(() => {
  const { gsap, ScrollTrigger } = useAnim()

  document.body.classList.add('is-locked')
  window.scrollTo(0, 0)

  const finish = () => {
    document.body.classList.remove('is-locked')
    loaded.value = true
    ScrollTrigger.refresh()
  }

  if (reducedMotion()) {
    count.value = 100
    wordIndex.value = words.length - 1
    gsap.set(root.value, { autoAlpha: 0 })
    finish()
    return
  }

  const state = { n: 0 }
  const tl = gsap.timeline()

  tl.to('.ld__word-i', { yPercent: 0, duration: 1, ease: EASE, stagger: 0.06 })
    .to('.ld__bar-i', { scaleX: 1, duration: 2.2, ease: 'power2.inOut' }, 0)
    .to(
      state,
      {
        n: 100,
        duration: 2.2,
        ease: 'power2.inOut',
        onUpdate: () => {
          count.value = Math.round(state.n)
          wordIndex.value = Math.min(
            words.length - 1,
            Math.floor((state.n / 100) * words.length)
          )
        }
      },
      0
    )
    .to('.ld__line', { yPercent: -110, duration: 0.9, ease: EASE, stagger: 0.05 }, '+=0.15')
    .to('.ld__panel', { yPercent: -100, duration: 1.15, ease: EASE, stagger: 0.06 }, '-=0.5')
    .set(root.value, { autoAlpha: 0 })
    .add(finish, '-=0.7')
})
</script>

<template>
  <div ref="root" class="ld" role="status" aria-live="polite">
    <div class="ld__panels" aria-hidden="true">
      <span v-for="n in 5" :key="n" class="ld__panel" />
    </div>

    <div class="ld__content">
      <div class="ld__line ld__top">
        <span class="ld__word-w">
          <span class="ld__word-i eyebrow">Chronique · Bénin · ex-Dahomey</span>
        </span>
        <span class="ld__word-w">
          <span class="ld__word-i eyebrow">1600-2026</span>
        </span>
      </div>

      <div class="ld__line ld__mid">
        <span class="ld__count num">{{ String(count).padStart(3, '0') }}</span>
        <span class="ld__names">
          <span
            v-for="(w, i) in words"
            :key="w"
            class="ld__name"
            :class="{ 'is-on': i === wordIndex }"
          >{{ w }}</span>
        </span>
      </div>

      <div class="ld__line ld__bar">
        <span class="ld__bar-i" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.ld {
  position: fixed;
  inset: 0;
  z-index: 100;
  background: var(--ink);
  color: var(--paper);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: var(--gutter);
}

.ld__panels {
  position: absolute;
  inset: 0;
  display: flex;
}

.ld__panel {
  flex: 1;
  background: var(--ink);
  will-change: transform;
}

.ld__content {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: clamp(1rem, 2.5vw, 2rem);
}

.ld__line {
  will-change: transform;
}

.ld__top {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
}

.ld__word-w {
  display: block;
  overflow: hidden;
}

.ld__word-i {
  display: block;
  transform: translateY(110%);
  color: rgba(244, 236, 225, 0.6);
}

.ld__mid {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1rem;
}

.ld__count {
  font-size: clamp(4rem, 17vw, 15rem);
  color: var(--red);
  font-variant-numeric: tabular-nums;
}

.ld__names {
  position: relative;
  display: block;
  min-width: 12ch;
  height: 1.4em;
  text-align: right;
  font-family: var(--display);
  font-size: clamp(1rem, 2.2vw, 2rem);
  line-height: 1.4;
}

.ld__name {
  position: absolute;
  right: 0;
  bottom: 0;
  white-space: nowrap;
  opacity: 0;
  transform: translateY(0.35em);
  transition: opacity 0.45s var(--ease), transform 0.45s var(--ease);
}

.ld__name.is-on {
  opacity: 1;
  transform: translateY(0);
}

.ld__bar {
  height: 2px;
  background: rgba(244, 236, 225, 0.16);
}

.ld__bar-i {
  display: block;
  height: 100%;
  background: var(--red);
  transform: scaleX(0);
  transform-origin: 0 50%;
}

@media (max-width: 640px) {
  .ld__names {
    font-size: 1rem;
    min-width: 9ch;
  }
}
</style>
