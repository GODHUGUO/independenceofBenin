<script setup lang="ts">
import { chapters } from '~/data/benin'

/** Sommaire plein écran, panneau rouge poussé depuis la gauche. */
const menuOpen = useMenuOpen()
const active = useActiveChapter()

const root = ref<HTMLElement | null>(null)
const hovered = ref<string | null>(null)

let tl: GSAPTimeline | null = null

onMounted(() => {
  const { gsap } = useAnim()
  if (!root.value) return

  gsap.set(root.value, { autoAlpha: 0 })
  gsap.set('.mn__bg', { xPercent: -101 })
  gsap.set('.mn__i', { yPercent: 110 })

  tl = gsap
    .timeline({ paused: true })
    .set(root.value, { autoAlpha: 1 })
    .to('.mn__bg', { xPercent: 0, duration: 1, ease: EASE })
    .to('.mn__i', { yPercent: 0, duration: 1, ease: EASE, stagger: 0.045 }, '-=0.6')
})

watch(menuOpen, (open) => {
  if (!tl) return
  document.body.classList.toggle('is-locked', open)
  if (open) tl.timeScale(1).play()
  else tl.timeScale(1.9).reverse()
})

function go(id: string) {
  menuOpen.value = false
  // laisse le panneau se refermer avant de sauter à l'ancre
  window.setTimeout(() => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, 380)
}

onBeforeUnmount(() => {
  document.body.classList.remove('is-locked')
})
</script>

<template>
  <nav
    id="site-menu"
    ref="root"
    class="mn"
    :aria-hidden="!menuOpen"
    :inert="!menuOpen || undefined"
  >
    <div class="mn__bg" />

    <div class="mn__inner">
      <p class="mn__label"><span class="mn__i">Sommaire</span></p>

      <ul class="mn__list">
        <li
          v-for="c in chapters"
          :key="c.id"
          class="mn__li"
          :class="{ 'is-active': c.id === active, 'is-dim': hovered !== null && hovered !== c.id }"
          @pointerenter="hovered = c.id"
          @pointerleave="hovered = null"
        >
          <button class="mn__btn" type="button" @click="go(c.id)">
            <span class="mn__mask mn__no-w"><span class="mn__i num">{{ c.no }}</span></span>
            <span class="mn__mask mn__name-w"><span class="mn__i">{{ c.title }}</span></span>
            <span class="mn__mask mn__period-w"><span class="mn__i">{{ c.period }}</span></span>
          </button>
        </li>
      </ul>

      <p class="mn__foot">
        <span class="mn__mask"><span class="mn__i">Une chronique visuelle · 1600-2026</span></span>
      </p>
    </div>
  </nav>
</template>

<style scoped>
.mn {
  position: fixed;
  inset: 0;
  z-index: 55;
  color: var(--paper);
  overflow: hidden;
}

.mn__bg {
  position: absolute;
  inset: 0;
  background: var(--red);
  will-change: transform;
}

.mn__inner {
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: clamp(0.75rem, 2.4vh, 2rem);
  padding: clamp(4.5rem, 10vh, 7rem) var(--gutter) clamp(1.25rem, 4vh, 2.5rem);
  overflow-y: auto;
}

.mn__label,
.mn__foot {
  font-size: 0.68rem;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  opacity: 0.75;
  overflow: hidden;
}

.mn__mask {
  display: block;
  overflow: hidden;
}

.mn__i {
  display: block;
  will-change: transform;
}

.mn__list {
  list-style: none;
  padding: 0;
  margin: 0;
  border-top: 1px solid rgba(244, 236, 225, 0.28);
}

.mn__li {
  border-bottom: 1px solid rgba(244, 236, 225, 0.28);
  transition: opacity 0.5s var(--ease);
}

.mn__li.is-dim {
  opacity: 0.42;
}

.mn__btn {
  display: grid;
  grid-template-columns: 4rem minmax(0, 1fr) auto;
  align-items: center;
  gap: clamp(0.75rem, 2vw, 2rem);
  width: 100%;
  padding: clamp(0.3rem, 0.8vh, 0.9rem) 0;
  text-align: left;
  transition: transform 0.7s var(--ease);
}

.mn__li:hover .mn__btn {
  transform: translateX(clamp(0.5rem, 1.5vw, 1.5rem));
}

.mn__no-w .mn__i {
  font-size: 0.9rem;
  opacity: 0.8;
}

.mn__name-w .mn__i {
  font-family: var(--display);
  /* borné aussi par la hauteur : les dix chapitres doivent tenir sans scroll */
  font-size: clamp(1.35rem, min(4.6vw, 5vh), 3.25rem);
  line-height: 1.06;
  letter-spacing: -0.02em;
}

.mn__li.is-active .mn__name-w .mn__i {
  font-style: italic;
}

.mn__period-w .mn__i {
  font-size: 0.68rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  /* les millésimes tranchent en encre sur le rouge, pas en crème */
  color: var(--ink);
  white-space: nowrap;
}

@media (max-width: 640px) {
  .mn__btn {
    grid-template-columns: 2.5rem minmax(0, 1fr);
  }

  .mn__period-w {
    display: none;
  }

  .mn__inner {
    justify-content: flex-start;
  }
}
</style>
