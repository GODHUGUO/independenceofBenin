<script setup lang="ts">
import { timeline } from '~/data/benin'

/**
 * Frise transversale : la bande glisse horizontalement au fil du scroll
 * vertical, dans un bloc épinglé le temps que les treize dates défilent.
 * Même mise en scène à toutes les largeurs, téléphone compris.
 */
const root = ref<HTMLElement | null>(null)
const stage = ref<HTMLElement | null>(null)
const track = ref<HTMLElement | null>(null)
const rail = ref<HTMLElement | null>(null)

onMounted(() => {
  const { gsap } = useAnim()
  if (!root.value || !stage.value || !track.value) return

  drawRules(root.value)
  revealOnScroll(root.value, '.tl__head > *', { y: 20, stagger: 0.1 })

  if (reducedMotion()) return

  const overflow = () => Math.max(0, track.value!.scrollWidth - window.innerWidth)
  const mm = gsap.matchMedia()

  mm.add('all', () => {
    const tween = gsap.fromTo(
      track.value,
      { x: 0 },
      {
        x: () => -overflow(),
        ease: 'none',
        scrollTrigger: {
          trigger: stage.value,
          start: 'top top',
          // le défilement horizontal est cadencé 1:1 avec le scroll : sans
          // épinglage, la course complète ne s'achevait qu'une fois la
          // section sortie du champ, donc les dernières dates ne se
          // voyaient jamais.
          end: () => `+=${overflow()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          // second bloc épinglé de la page : se recalcule après celui du
          // chapitre 03 (priorité 2) et avant la barre de nav (-1).
          refreshPriority: 1,
          onUpdate: (self) => {
            if (rail.value) gsap.set(rail.value, { scaleX: self.progress })
          }
        }
      }
    )
    return () => tween.scrollTrigger?.kill()
  })

  onBeforeUnmount(() => mm.revert())
})
</script>

<template>
  <section ref="root" class="tl" data-nav="dark">
    <div ref="stage" class="tl__stage">
      <div class="wrap tl__head">
        <div class="tl__head-top">
          <p class="eyebrow eyebrow--accent">Frise</p>
        </div>
        <h2 class="h2">Quatre siècles en treize dates</h2>
        <span class="rule-line" />
      </div>

      <div class="tl__viewport">
        <ol ref="track" class="tl__track">
          <li v-for="t in timeline" :key="t.year" class="tl__item">
            <span class="tl__year num">{{ t.year }}</span>
            <span class="tl__tick" />
            <span class="tl__label">{{ t.label }}</span>
          </li>
        </ol>
      </div>

      <div class="wrap tl__foot">
        <span class="tl__rail"><span ref="rail" class="tl__rail-fill" /></span>
        <span class="tl__foot-years num">1600 — 2026</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.tl {
  position: relative;
  background: var(--ink);
  color: var(--paper);
  --muted: rgba(244, 236, 225, 0.55);
  --rule: rgba(244, 236, 225, 0.2);
  /* pas de clipping ici : le bloc épinglé passe en position fixed et serait
     rogné par un ancêtre en overflow hidden */
}

.tl__stage {
  padding-block: clamp(3rem, 8vw, 7rem);
}

.tl__head {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: clamp(2rem, 5vw, 4rem);
}

.tl__head-top {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 1rem;
}

.tl__viewport {
  overflow: hidden;
}

.tl__track {
  list-style: none;
  margin: 0;
  padding-inline: var(--gutter);
  display: flex;
  gap: clamp(1.5rem, 4vw, 4rem);
  width: max-content;
  will-change: transform;
}

.tl__item {
  flex: 0 0 auto;
  width: clamp(13rem, 20vw, 18rem);
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.tl__year {
  font-size: clamp(2.75rem, 6vw, 5.5rem);
  line-height: 0.85;
  color: transparent;
  -webkit-text-stroke: 1px var(--paper);
  transition: color 0.5s var(--ease);
}

.tl__item:hover .tl__year {
  color: var(--red);
  -webkit-text-stroke-color: var(--red);
}

.tl__tick {
  display: block;
  width: 100%;
  height: 1px;
  background: var(--rule);
  position: relative;
}

.tl__tick::before {
  content: '';
  position: absolute;
  left: 0;
  top: -3px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--red);
}

.tl__label {
  font-size: 0.84rem;
  line-height: 1.6;
  color: var(--muted);
}

/* jauge de la course horizontale : la bande épinglée ne dit pas d'elle-même
   où l'on en est dans les quatre siècles */
.tl__foot {
  display: flex;
  align-items: center;
  gap: clamp(1rem, 3vw, 2rem);
  margin-top: clamp(2rem, 5vw, 4rem);
}

.tl__rail {
  position: relative;
  flex: 1 1 auto;
  height: 2px;
  background: var(--rule);
  overflow: hidden;
}

.tl__rail-fill {
  position: absolute;
  inset: 0;
  background: var(--red);
  transform: scaleX(0);
  transform-origin: 0 50%;
}

.tl__foot-years {
  flex: 0 0 auto;
  font-size: 0.85rem;
  letter-spacing: 0.08em;
  color: var(--muted);
}

/* épinglée, la scène occupe tout l'écran : sinon le chapitre suivant
   resterait figé sous la bande pendant toute la course horizontale */
@media (prefers-reduced-motion: no-preference) {
  .tl__stage {
    min-height: 100svh;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
}

@media (max-width: 860px) {
  .tl__item {
    width: 62vw;
    max-width: 16rem;
  }
}

/* sans animation, rien ne fait avancer la bande : elle redevient scrollable */
@media (prefers-reduced-motion: reduce) {
  .tl__viewport {
    overflow-x: auto;
  }

  .tl__foot {
    display: none;
  }
}
</style>
