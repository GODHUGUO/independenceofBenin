<script setup lang="ts">
import { leaders } from '~/data/benin'

/**
 * Chapitre 07 : les dix-neuf mandats, intérims compris.
 * Chaque fiche montre le portrait daté du mandat ; à défaut de portrait,
 * elle retombe sur une plaque au monogramme.
 */
const root = ref<HTMLElement | null>(null)

onMounted(() => {
  const { gsap } = useAnim()
  if (!root.value) return

  drawRules(root.value)

  const cards = root.value.querySelectorAll<HTMLElement>('.ld__card')

  cards.forEach((card, i) => {
    const veil = card.querySelector('.plate__veil')
    /* absent des fiches à portrait : la plaque au monogramme est un repli */
    const initials = card.querySelector('.ld__initials')

    if (reducedMotion()) {
      gsap.set(veil, { scaleY: 0 })
      gsap.set(card.querySelectorAll('.ld__meta > *'), { opacity: 1, y: 0 })
      return
    }

    const tl = gsap
      .timeline({
        scrollTrigger: { trigger: card, start: 'top 88%', once: true }
      })
      .fromTo(
        veil,
        { scaleY: 1 },
        { scaleY: 0, duration: 1.15, ease: EASE, delay: (i % 4) * 0.07 }
      )

    if (initials) {
      tl.fromTo(
        initials,
        { scale: 1.25, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.2, ease: EASE },
        '-=0.85'
      )
    }

    tl.fromTo(
      card.querySelectorAll('.ld__meta > *'),
      { y: 18, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, ease: EASE, stagger: 0.06 },
      '-=0.8'
    )
  })
})
</script>

<template>
  <section id="galerie" ref="root" class="section is-dark lead-sec" data-nav="dark">
    <div class="wrap">
      <ChapterHead
        no="07"
        title="Les chefs d’État"
        period="19 mandats · 1960-2026"
        kicker="Présidents élus, chefs de junte, directoires et intérims de vingt-quatre heures."
      />

      <ul class="ld__grid">
        <li v-for="l in leaders" :key="l.no + l.name" class="ld__card" :data-tone="l.tone">
          <figure class="plate ld__plate" :class="{ 'ld__plate--photo': l.photo }">
            <img
              v-if="l.photo"
              :src="l.photo"
              :alt="`Portrait de ${l.name}`"
              loading="lazy"
              decoding="async"
            />
            <span v-else class="ld__initials">{{ l.initials }}</span>
            <span class="ld__plate-no num">{{ l.no }}</span>
            <span class="ld__span num">{{ l.span }}</span>
            <span class="plate__veil" />
          </figure>

          <div class="ld__meta">
            <p class="eyebrow">{{ l.kind }}</p>
            <h3 class="ld__name">{{ l.name }}</h3>
            <p class="ld__period">{{ l.period }}</p>
            <p class="ld__note">{{ l.note }}</p>
          </div>
        </li>
      </ul>

      <span class="rule-line ld__sep" />

      <p class="prose ld__legend">
        Les portraits suivent la date du mandat : Mathieu Kérékou en uniforme pour l’ère
        révolutionnaire, en civil pour le retour de 1996 ; Nicéphore Soglo au moment de la
        première alternance. Seul le Conseil présidentiel, organe collégial à trois têtes,
        garde sa plaque au monogramme.
      </p>
    </div>
  </section>
</template>

<style scoped>
.ld__grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(1.25rem, 2.5vw, 2.5rem) clamp(1rem, 2vw, 2rem);
}

.ld__card {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.ld__plate {
  position: relative;
  aspect-ratio: 3 / 4;
  margin: 0;
  display: grid;
  place-items: center;
  background: var(--green);
  color: var(--paper);
  overflow: hidden;
}

.ld__card[data-tone='yellow'] .ld__plate {
  background: var(--yellow);
  color: var(--ink);
}

.ld__card[data-tone='red'] .ld__plate {
  background: var(--red);
}

.ld__card[data-tone='ink'] .ld__plate {
  background: var(--ink-3);
}

.ld__plate::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(120% 80% at 50% 0%, rgba(255, 255, 255, 0.22), transparent 70%);
  pointer-events: none;
}

/* Portrait : noir et blanc pour tenir la série malgré des sources d'époques
   et de qualités très différentes ; un voile sombre en haut et en bas garde
   le numéro et le millésime lisibles quel que soit le cliché. */
.ld__plate img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(1) contrast(1.06);
}

.ld__plate--photo::after {
  background:
    linear-gradient(180deg, rgba(11, 11, 12, 0.55), transparent 26%),
    linear-gradient(0deg, rgba(11, 11, 12, 0.6), transparent 32%);
}

/* sur une photo, le voile ne suffit pas : numéro et millésime remontent en clair */
.ld__plate--photo .ld__plate-no,
.ld__plate--photo .ld__span {
  color: var(--paper);
  opacity: 0.85;
}

.ld__plate-no {
  position: absolute;
  top: 0.75rem;
  left: 0.85rem;
  font-size: 0.9rem;
  opacity: 0.75;
}

.ld__span {
  position: absolute;
  right: 0.85rem;
  bottom: 0.6rem;
  font-size: clamp(1.5rem, 2.4vw, 2.25rem);
  opacity: 0.35;
}

.ld__initials {
  font-family: var(--display);
  font-size: clamp(3rem, 6vw, 5.5rem);
  line-height: 1;
  letter-spacing: -0.03em;
  will-change: transform;
}

.plate__veil {
  background: var(--ink);
}

.ld__meta {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.ld__name {
  font-family: var(--display);
  font-size: clamp(1.15rem, 1.65vw, 1.5rem);
  line-height: 1.08;
  letter-spacing: -0.02em;
}

.ld__period {
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  color: var(--muted);
}

.ld__note {
  font-size: 0.8rem;
  line-height: 1.6;
  color: var(--muted);
}

.ld__sep {
  margin: clamp(2.5rem, 6vw, 5rem) 0 clamp(1.25rem, 2.5vw, 2rem);
}

.ld__legend {
  max-width: 62ch;
  margin-left: auto;
}

@media (max-width: 1100px) {
  .ld__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 780px) {
  .ld__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 460px) {
  .ld__grid {
    grid-template-columns: 1fr;
    gap: 2.25rem;
  }

  .ld__plate {
    aspect-ratio: 4 / 3;
  }
}
</style>
