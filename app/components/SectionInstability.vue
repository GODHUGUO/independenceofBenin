<script setup lang="ts">
import { coups, poles } from '~/data/benin'

/**
 * Chapitre 03 : les douze années de putschs.
 * La série défile horizontalement dans un bloc épinglé, à toutes les largeurs :
 * le mouvement est piloté par le scroll vertical, jamais par un balayage.
 */
const root = ref<HTMLElement | null>(null)
const stage = ref<HTMLElement | null>(null)
const track = ref<HTMLElement | null>(null)

onMounted(() => {
  const { gsap } = useAnim()
  if (!root.value) return

  drawRules(root.value)
  revealOnScroll(root.value, '.in__pole', { y: 30, stagger: 0.12 })

  if (reducedMotion()) return

  const mm = gsap.matchMedia()

  mm.add('all', () => {
    if (!stage.value || !track.value) return

    const distance = () => Math.max(0, track.value!.scrollWidth - window.innerWidth * 0.92)

    const tween = gsap.to(track.value, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: {
        trigger: stage.value,
        start: 'top top',
        end: () => `+=${distance()}`,
        pin: true,
        scrub: 0.6,
        invalidateOnRefresh: true,
        anticipatePin: 1,
        // Doit se recalculer avant les déclencheurs de la barre de nav :
        // sans ça, ils mesurent la page sans le pin-spacer et tout ce qui suit
        // ce chapitre est décalé d'une section. Priorité la plus haute de la
        // page : c'est le premier des deux blocs épinglés (l'autre est la frise).
        refreshPriority: 2
      }
    })

    return () => tween.scrollTrigger?.kill()
  })

  onBeforeUnmount(() => mm.revert())
})
</script>

<template>
  <section id="instabilite" ref="root" class="section section--flow is-dark in" data-nav="dark">
    <div class="wrap">
      <ChapterHead
        no="03"
        title="L’enfant malade de l’Afrique"
        period="1960-1972"
        kicker="Cinq à six coups d’État réussis en douze ans, un record africain."
      />

      <div class="in__poles">
        <p class="in__poles-intro prose">
          La vie politique dahoméenne des années 1960 est structurée par un régionalisme à trois
          pôles. Chacun tient une base électorale, une langue et une capitale ; aucun ne peut
          gouverner seul, et aucun n’accepte durablement de gouverner avec les autres.
        </p>

        <ul class="in__poles-list">
          <li v-for="p in poles" :key="p.name" class="in__pole" :data-tone="p.tone">
            <span class="in__pole-bar" />
            <p class="eyebrow">{{ p.zone }}</p>
            <h3 class="h3">{{ p.name }}</h3>
            <p class="in__pole-meta">{{ p.people }}</p>
            <p class="in__pole-meta in__pole-city">{{ p.city }}</p>
          </li>
        </ul>
      </div>
    </div>

    <div ref="stage" class="in__stage">
      <div class="in__stage-head wrap">
        <p class="eyebrow eyebrow--accent">La série</p>
      </div>

      <div class="in__viewport">
        <div ref="track" class="in__track">
          <article v-for="(c, i) in coups" :key="c.date" class="in__card">
            <header class="in__card-head">
              <span class="in__card-no num">{{ String(i + 1).padStart(2, '0') }}</span>
              <span class="in__card-date">{{ c.date }}</span>
            </header>
            <h3 class="in__card-title">{{ c.title }}</h3>
            <p class="in__card-text">{{ c.text }}</p>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section--flow {
  overflow: visible;
}

.in__poles {
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
  gap: clamp(1.5rem, 4vw, 4rem);
  align-items: start;
}

.in__poles-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(1rem, 2.5vw, 2.5rem);
}

.in__pole {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.in__pole-bar {
  display: block;
  height: 4px;
  width: 100%;
  margin-bottom: 0.6rem;
  background: var(--green);
}

.in__pole[data-tone='yellow'] .in__pole-bar {
  background: var(--yellow);
}

.in__pole[data-tone='red'] .in__pole-bar {
  background: var(--red);
}

.in__pole-meta {
  font-size: 0.78rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--muted);
}

.in__pole-city {
  font-family: var(--display);
  font-size: 0.95rem;
  letter-spacing: 0;
  text-transform: none;
}

.in__stage {
  margin-top: clamp(3rem, 9vw, 8rem);
  padding-block: clamp(2rem, 6vh, 4rem);
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: clamp(1.25rem, 3vw, 2.5rem);
}

.in__stage-head {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
}

.in__viewport {
  overflow: hidden;
}

.in__track {
  display: flex;
  gap: clamp(1rem, 2vw, 2rem);
  padding-inline: var(--gutter);
  width: max-content;
  will-change: transform;
}

.in__card {
  flex: 0 0 auto;
  width: clamp(17rem, 26vw, 24rem);
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: clamp(1.25rem, 2vw, 2rem);
  border: 1px solid var(--rule);
  background: rgba(244, 236, 225, 0.03);
  min-height: clamp(19rem, 42vh, 26rem);
}

.in__card-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  padding-bottom: 0.85rem;
  border-bottom: 1px solid var(--rule);
}

.in__card-no {
  font-size: 2rem;
  color: var(--red);
}

.in__card-date {
  font-size: 0.7rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--muted);
}

.in__card-title {
  font-family: var(--display);
  font-size: clamp(1.4rem, 2.2vw, 2rem);
  line-height: 1.06;
  letter-spacing: -0.02em;
}

.in__card-text {
  font-size: 0.88rem;
  line-height: 1.65;
  color: var(--muted);
}

/* La scène est épinglée sur toute la hauteur d'écran, à toutes les largeurs :
   c'est elle qui convertit le scroll vertical en course horizontale. */
@media (prefers-reduced-motion: no-preference) {
  .in__stage {
    height: 100svh;
  }
}

@media (min-width: 861px) {
  .in__stage {
    margin-top: clamp(4rem, 10vw, 9rem);
  }

  /* les fiches remplissent la hauteur épinglée plutôt que de flotter au centre */
  .in__card {
    min-height: clamp(20rem, 56vh, 34rem);
  }
}

@media (max-width: 1024px) {
  .in__poles {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 860px) {
  /* la scène étant épinglée plein écran, les fiches la remplissent
     au lieu de flotter au centre d'un grand vide */
  .in__card {
    width: min(78vw, 22rem);
    min-height: clamp(17rem, 66vh, 40rem);
  }
}

@media (max-width: 560px) {
  .in__poles-list {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
}

/* Sans animation il n'y a pas de bloc épinglé, donc rien ne fait avancer la
   piste : elle redevient un carrousel qu'on balaie au doigt. */
@media (prefers-reduced-motion: reduce) {
  .in__viewport {
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
  }

  .in__viewport::-webkit-scrollbar {
    display: none;
  }

  .in__card {
    scroll-snap-align: center;
  }
}
</style>
