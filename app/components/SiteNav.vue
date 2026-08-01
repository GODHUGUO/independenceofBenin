<script setup lang="ts">
import { chapters } from '~/data/benin'

/** Barre fixe : signature, chapitre courant, bouton menu. */
const menuOpen = useMenuOpen()
const active = useActiveChapter()
const loaded = useLoaded()

const current = computed(() => chapters.find((c) => c.id === active.value) ?? chapters[0]!)

const root = ref<HTMLElement | null>(null)
/** vrai quand la barre survole une section à fond sombre */
const onDark = ref(false)
/** vrai dès qu'on a quitté le haut de page : la barre prend alors un fond */
const scrolled = ref(false)

/** scroll natif : on lit scrollY directement, sans dépendre du refresh des pins */
function readScroll() {
  scrolled.value = window.scrollY > 24
}

watch(loaded, (v) => {
  if (!v || !root.value) return
  const { gsap } = useAnim()
  if (reducedMotion()) {
    gsap.set(root.value, { opacity: 1 })
    return
  }
  gsap.to(root.value.querySelectorAll('.nv-i'), {
    yPercent: 0,
    duration: 1.1,
    ease: EASE,
    stagger: 0.08,
    delay: 0.35
  })
  gsap.to(root.value, { opacity: 1, duration: 0.4 })
})

onMounted(() => {
  const { gsap, ScrollTrigger } = useAnim()

  readScroll()
  window.addEventListener('scroll', readScroll, { passive: true })

  if (!reducedMotion() && root.value) {
    gsap.set(root.value.querySelectorAll('.nv-i'), { yPercent: 130 })
  } else if (root.value) {
    gsap.set(root.value, { opacity: 1 })
  }

  // Chapitre courant
  chapters.forEach((c) => {
    const el = document.getElementById(c.id)
    if (!el) return
    ScrollTrigger.create({
      trigger: el,
      start: 'top 45%',
      end: 'bottom 45%',
      // se recalcule après les blocs épinglés, dont le spacer déplace tout ce qui suit
      refreshPriority: -1,
      onToggle: (self) => {
        if (self.isActive) active.value = c.id
      }
    })
  })

  // couleur de la barre : on tient l'ensemble des sections sombres actuellement
  // sous la barre, pour que deux blocs sombres adjacents ne fassent pas clignoter
  const darkUnderNav = new Set<Element>()
  document.querySelectorAll('[data-nav="dark"]').forEach((el) => {
    ScrollTrigger.create({
      trigger: el,
      start: 'top 44px',
      end: 'bottom 44px',
      refreshPriority: -1,
      onToggle: (self) => {
        if (self.isActive) darkUnderNav.add(el)
        else darkUnderNav.delete(el)
        onDark.value = darkUnderNav.size > 0
      }
    })
  })
})

onBeforeUnmount(() => window.removeEventListener('scroll', readScroll))
</script>

<template>
  <header
    ref="root"
    class="nv"
    :class="{ 'is-inverted': menuOpen, 'is-on-dark': onDark, 'is-scrolled': scrolled }"
  >
    <div class="nv__row">
      <a class="nv__brand" href="#ouverture">
        <span class="nv__mask"><span class="nv-i">Bénin</span></span>
        <span class="nv__mask nv__brand-sub"><span class="nv-i">ex-Dahomey</span></span>
      </a>

      <p class="nv__chapter">
        <span class="nv__mask"><span class="nv-i num nv__chapter-no">{{ current.no }}</span></span>
        <span class="nv__mask"><span class="nv-i nv__chapter-title">{{ current.title }}</span></span>
      </p>

      <button
        class="nv__toggle"
        type="button"
        :aria-expanded="menuOpen"
        aria-controls="site-menu"
        @click="menuOpen = !menuOpen"
      >
        <span class="nv__mask"><span class="nv-i">{{ menuOpen ? 'Fermer' : 'Chapitres' }}</span></span>
        <span class="nv__burger" :class="{ 'is-open': menuOpen }" aria-hidden="true">
          <i /><i /><i />
        </span>
      </button>
    </div>
  </header>
</template>

<style scoped>
.nv {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 60;
  opacity: 0;
  pointer-events: none;
}

/* Fond de barre en calque séparé : il apparaît au scroll et change de teinte
   selon la section survolée, sans toucher au fondu d'entrée porté par .nv */
.nv::before {
  content: '';
  position: absolute;
  inset: 0;
  /* teinte prise sur --paper-2, plus sourde que le fond de page : sur du
     --paper le bandeau se distingue au lieu de se confondre */
  background: color-mix(in srgb, var(--paper-2) 92%, transparent);
  border-bottom: 1px solid rgba(11, 11, 12, 0.14);
  box-shadow: 0 1px 26px -14px rgba(11, 11, 12, 0.55);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  opacity: 0;
  transition:
    opacity 0.45s var(--ease),
    background 0.5s var(--ease),
    border-color 0.5s var(--ease);
}

.nv.is-scrolled::before {
  opacity: 1;
}

/* même logique en négatif : un ink plus clair que le fond de section */
.nv.is-on-dark::before {
  background: color-mix(in srgb, var(--ink-3) 88%, transparent);
  border-bottom-color: rgba(244, 236, 225, 0.16);
  box-shadow: none;
}

/* menu ouvert : l'écran rouge fait déjà le fond, pas de bandeau par-dessus */
.nv.is-inverted::before {
  opacity: 0;
}

.nv__row {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: clamp(0.9rem, 2vw, 1.5rem) var(--gutter);
  color: var(--ink);
  transition: color 0.5s var(--ease);
}

/* la barre passe en clair au-dessus des sections à fond encre et du menu */
.nv.is-on-dark .nv__row,
.nv.is-inverted .nv__row {
  color: var(--paper);
}

.nv__row a,
.nv__row button {
  pointer-events: auto;
}

.nv__mask {
  display: block;
  overflow: hidden;
}

.nv-i {
  display: block;
  will-change: transform;
}

.nv__brand {
  display: flex;
  align-items: baseline;
  gap: 0.55rem;
  font-family: var(--display);
  font-size: clamp(1rem, 1.5vw, 1.35rem);
  letter-spacing: -0.01em;
}

.nv__brand-sub .nv-i {
  font-family: var(--sans);
  font-size: 0.62rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  opacity: 0.65;
}

.nv__chapter {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  font-size: 0.7rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.nv__chapter-no {
  font-size: 0.85rem;
  color: var(--red);
}

.nv__toggle {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  font-size: 0.7rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  /* zone de clic confortable sans décaler la barre */
  padding: 0.5rem 0;
  margin: -0.5rem 0;
}

.nv__burger {
  position: relative;
  display: block;
  width: 24px;
  height: 14px;
  flex: none;
}

.nv__burger i {
  position: absolute;
  left: 0;
  width: 100%;
  height: 2px;
  background: currentColor;
  border-radius: 2px;
  transform-origin: center;
  transition:
    transform 0.55s var(--ease),
    width 0.45s var(--ease),
    opacity 0.25s var(--ease);
}

.nv__burger i:nth-child(1) {
  top: 0;
}

.nv__burger i:nth-child(2) {
  top: 6px;
}

.nv__burger i:nth-child(3) {
  top: 12px;
}

/* la barre du milieu se rétracte au survol, façon trait de plume */
.nv__toggle:hover .nv__burger:not(.is-open) i:nth-child(2) {
  width: 60%;
}

.nv__burger.is-open i:nth-child(1) {
  transform: translateY(6px) rotate(45deg);
}

.nv__burger.is-open i:nth-child(2) {
  opacity: 0;
  transform: scaleX(0.2);
}

.nv__burger.is-open i:nth-child(3) {
  transform: translateY(-6px) rotate(-45deg);
}

@media (prefers-reduced-motion: reduce) {
  .nv__burger i {
    transition-duration: 0.01ms;
  }
}

@media (max-width: 860px) {
  .nv__chapter {
    display: none;
  }
}
</style>
