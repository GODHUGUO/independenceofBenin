<script setup lang="ts">
import { beninOutline, cities, kingdomFacts } from '~/data/benin'

/** Chapitre 01 : le Danxomè, Béhanzin, la conquête. La carte se trace au scroll. */
const root = ref<HTMLElement | null>(null)

onMounted(() => {
  const { gsap } = useAnim()
  if (!root.value) return

  drawRules(root.value)
  revealOnScroll(root.value, '.kg__fact', { y: 30, stagger: 0.1 })

  const path = root.value.querySelector<SVGPathElement>('.kg__path')
  const dots = root.value.querySelectorAll('.kg__city')

  if (path) {
    const len = path.getTotalLength()
    gsap.set(path, { strokeDasharray: len, strokeDashoffset: reducedMotion() ? 0 : len })
    gsap.set(dots, { opacity: reducedMotion() ? 1 : 0, scale: reducedMotion() ? 1 : 0.4 })

    if (!reducedMotion()) {
      gsap
        .timeline({
          scrollTrigger: { trigger: '.kg__map', start: 'top 78%', once: true }
        })
        .to(path, { strokeDashoffset: 0, duration: 2.6, ease: 'power2.inOut' })
        .to(dots, { opacity: 1, scale: 1, duration: 0.7, ease: 'back.out(2)', stagger: 0.09 }, '-=1.5')
    }
  }

  const map = root.value.querySelector<HTMLElement>('.kg__map')
  if (map) parallax(map, 90)
})
</script>

<template>
  <section id="royaume" ref="root" class="section kg">
    <div class="wrap">
      <ChapterHead
        no="01"
        title="Le royaume du Danxomè"
        period="1600-1900"
        kicker="Avant le Dahomey colonial, une puissance régionale née sur le plateau d’Abomey."
      />

      <div class="kg__body">
        <div class="kg__text">
          <RevealText
            class="lead kg__lead"
            :lines="[
              'Selon la tradition orale, le nom',
              'viendrait de <em>« Dan-xo-mè »</em>,',
              'dans le ventre de Dan, en référence',
              'à un chef local tué par un prince fon.'
            ]"
          />

          <div class="prose dropcap">
            <p>
              Le royaume du Dahomey se développe à partir du début des années 1600, fondé par le
              peuple fon. Il devient une puissance régionale au XVIII<sup>e</sup> siècle après la
              conquête de villes côtières clés, dont le port de <strong>Ouidah en 1727</strong>, et
              se pose en centre majeur de la traite transatlantique. Il est célèbre pour son armée,
              dont un corps d’élite féminin, les <em>N’Nonmiton</em>, que les Européens appelleront
              les « Amazones ».
            </p>
            <p>
              <strong>Béhanzin</strong>, onzième et dernier souverain du Dahomey indépendant, devient
              roi en 1889 à la mort de son père Glèlè. Face à l’expansionnisme français, il mène une
              résistance armée contre les colonnes du colonel Alfred-Amédée Dodds. Après la bataille
              d’Atchoukpa en 1890 et une seconde expédition, les Français prennent Abomey le 17
              novembre 1892, que Béhanzin fait incendier avant de fuir.
            </p>
            <p>
              Il se rend le 15 janvier 1894, est exilé en Martinique puis en Algérie, où il meurt en
              1906. Son frère Agoli-agbo est installé comme « chef traditionnel ». L’administration
              directe française devient effective le 12 février 1900 ; le territoire prend alors le
              nom de <strong>Dahomey</strong>. L’historien Robert Cornevin y voit le seul exemple
              connu en Afrique d’une toponymie donnée en souvenir d’une campagne militaire : le
              royaume d’Abomey ne représentant qu’un cinquième de la superficie du futur territoire.
            </p>
          </div>
        </div>

        <figure class="kg__map">
          <svg viewBox="-14 -10 128 180" role="img" aria-label="Carte simplifiée du Bénin et de ses villes historiques">
            <path class="kg__path" :d="beninOutline" />
            <g v-for="c in cities" :key="c.name" class="kg__city" :style="{ transformOrigin: `${c.x}px ${c.y}px` }">
              <circle :cx="c.x" :cy="c.y" r="1.8" />
              <text :x="c.x + 4" :y="c.y + 1.6">{{ c.name }}</text>
            </g>
          </svg>
          <figcaption class="eyebrow">Repères · territoire actuel du Bénin</figcaption>
        </figure>
      </div>

      <span class="rule-line kg__sep" />

      <ol class="kg__facts">
        <li v-for="f in kingdomFacts" :key="f.value" class="kg__fact">
          <b class="num">{{ f.value }}</b>
          <span class="kg__fact-label">{{ f.label }}</span>
          <span class="kg__fact-note">{{ f.note }}</span>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.kg__body {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: clamp(2rem, 5vw, 5rem);
  align-items: start;
}

.kg__lead {
  margin-bottom: clamp(1.25rem, 3vw, 2.5rem);
  /* assez large pour que les coupes écrites à la main tiennent sans re-wrapper */
  max-width: 40ch;
}

.kg__lead :deep(em) {
  color: var(--red);
}

.kg__map {
  position: relative;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  align-items: center;
}

.kg__map svg {
  width: 100%;
  max-width: 30rem;
  height: auto;
  overflow: visible;
}

.kg__path {
  fill: none;
  stroke: var(--fg);
  stroke-width: 0.9;
  stroke-linejoin: round;
}

.kg__city circle {
  fill: var(--red);
}

.kg__city text {
  font-family: var(--sans);
  font-size: 4px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  fill: var(--fg);
}

.kg__sep {
  margin: clamp(2.5rem, 7vw, 6rem) 0 clamp(1.5rem, 3vw, 2.5rem);
}

.kg__facts {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(1.25rem, 3vw, 3rem);
}

.kg__fact {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  border-top: 1px solid var(--rule);
  padding-top: 1rem;
}

.kg__fact b {
  font-size: clamp(2.25rem, 4.4vw, 4rem);
  color: var(--red);
}

.kg__fact-label {
  font-family: var(--display);
  font-size: clamp(0.95rem, 1.2vw, 1.15rem);
  line-height: 1.2;
}

.kg__fact-note {
  font-size: 0.8rem;
  line-height: 1.5;
  color: var(--muted);
}

@media (max-width: 1024px) {
  .kg__body {
    grid-template-columns: 1fr;
  }

  .kg__map {
    order: -1;
  }

  .kg__facts {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 560px) {
  .kg__facts {
    grid-template-columns: 1fr;
  }
}
</style>
