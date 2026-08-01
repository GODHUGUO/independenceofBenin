<script setup lang="ts">
import { revolutionPhases } from '~/data/benin'

/** Chapitre 04 : l'ère Kérékou, du marxisme-léninisme à la crise finale. */
const root = ref<HTMLElement | null>(null)

const glorious = [
  { year: '1972', text: 'Discours-programme du 30 novembre : « politique nouvelle d’indépendance nationale ».' },
  { year: '1974', text: 'Discours d’Abomey : proclamation du marxisme-léninisme.' },
  { year: '1975', text: 'Parti unique (PRPB) et naissance de la République populaire du Bénin.' }
]

onMounted(() => {
  const { gsap } = useAnim()
  if (!root.value) return

  drawRules(root.value)
  revealOnScroll(root.value, '.rv__glorious li', { y: 32, stagger: 0.12 })
  revealOnScroll(root.value, '.rv__phase', { y: 28, stagger: 0.1 })
  revealOnScroll(root.value, '.rv__op-in', { y: 24, stagger: 0.08 })

  if (reducedMotion()) return

  gsap.fromTo(
    root.value.querySelectorAll('.rv__phase-bar i'),
    { scaleX: 0 },
    {
      scaleX: 1,
      duration: 1.6,
      ease: EASE,
      stagger: 0.14,
      scrollTrigger: { trigger: '.rv__phases', start: 'top 80%', once: true }
    }
  )

  const star = root.value.querySelector('.rv__star')
  if (star) {
    gsap.to(star, {
      rotate: 120,
      ease: 'none',
      scrollTrigger: { trigger: root.value, start: 'top bottom', end: 'bottom top', scrub: true }
    })
  }
})
</script>

<template>
  <section id="revolution" ref="root" class="section is-dark rv" data-nav="dark">
    <div class="wrap">
      <ChapterHead
        no="04"
        title="La révolution"
        period="1972-1990"
        kicker="Dix-huit ans de parti unique sous « le Caméléon », Mathieu Kérékou."
      />

      <div class="rv__flag" aria-hidden="true">
        <svg class="rv__star" viewBox="-50 -50 100 100" role="presentation">
          <polygon
            fill="var(--red)"
            points="0,-40 9.5,-13 38,-12.4 15.5,4.8 23.6,31.6 0,15.5 -23.6,31.6 -15.5,4.8 -38,-12.4 -9.5,-13"
          />
        </svg>
        <p class="prose rv__flag-note">
          Le 30 novembre 1975, le tricolore vert-jaune-rouge cède la place à un drapeau vert frappé
          d’une étoile rouge. Le 30 novembre devient la fête nationale : les
          <em>Trois Glorieuses</em>.
        </p>
      </div>

      <ol class="rv__glorious">
        <li v-for="g in glorious" :key="g.year">
          <span class="rv__glorious-day eyebrow eyebrow--accent">30 novembre</span>
          <span class="rv__glorious-year num">{{ g.year }}</span>
          <span class="rv__glorious-text">{{ g.text }}</span>
        </li>
      </ol>

      <span class="rule-line rv__sep" />

      <div class="rv__phases">
        <h3 class="h2 rv__phases-title">Trois régimes dans un seul</h3>
        <ul>
          <li v-for="p in revolutionPhases" :key="p.range" class="rv__phase">
            <span class="rv__phase-bar"><i /></span>
            <span class="rv__phase-range num">{{ p.range }}</span>
            <span class="rv__phase-label">{{ p.label }}</span>
            <span class="rv__phase-text">{{ p.text }}</span>
          </li>
        </ul>
      </div>

      <aside class="rv__op">
        <p class="rv__op-year num rv__op-in">1977</p>
        <div class="rv__op-body">
          <p class="eyebrow eyebrow--accent rv__op-in">Opération Crevette · 16 janvier</p>
          <h3 class="h2 rv__op-in">Une centaine de mercenaires à l’aéroport de Cotonou</h3>
          <p class="prose rv__op-in">
            La tentative de coup d’État menée par le mercenaire français Bob Denard échoue : l’armée
            béninoise, appuyée par des conseillers nord-coréens, repousse le débarquement. Un rapport
            de l’ONU évoque le soutien allégué du Gabon, du Maroc et du Togo. Le régime se durcit,
            avant de s’ouvrir progressivement au libéralisme économique au tournant des années 1980.
          </p>
        </div>
      </aside>
    </div>
  </section>
</template>

<style scoped>
.rv__flag {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: center;
  gap: clamp(1.5rem, 4vw, 4rem);
  padding-bottom: clamp(2rem, 5vw, 4rem);
}

.rv__star {
  width: clamp(6rem, 11vw, 11rem);
  height: auto;
  background: var(--green);
  padding: 1rem;
}

.rv__flag-note {
  max-width: 46ch;
}

.rv__flag-note em {
  font-style: italic;
}

.rv__glorious {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(1rem, 3vw, 3rem);
  border-top: 1px solid var(--rule);
  padding-top: clamp(1.25rem, 3vw, 2.5rem);
}

.rv__glorious li {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.rv__glorious-year {
  font-size: clamp(3rem, 7vw, 6.5rem);
  line-height: 0.85;
}

.rv__glorious-text {
  font-size: 0.86rem;
  line-height: 1.6;
  color: var(--muted);
  max-width: 32ch;
}

.rv__sep {
  margin: clamp(2.5rem, 7vw, 6rem) 0 clamp(1.5rem, 4vw, 3rem);
}

.rv__phases {
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
  gap: clamp(1.5rem, 4vw, 4rem);
  align-items: start;
}

.rv__phases-title {
  max-width: 12ch;
}

.rv__phases ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: clamp(1.25rem, 2.5vw, 2rem);
}

.rv__phase {
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(0, 3fr) minmax(0, 6fr);
  grid-template-areas:
    'bar bar bar'
    'range label text';
  align-items: baseline;
  gap: 0.6rem clamp(1rem, 2vw, 2rem);
}

.rv__phase-bar {
  grid-area: bar;
  display: block;
  height: 2px;
  background: var(--rule);
}

.rv__phase-bar i {
  display: block;
  height: 100%;
  background: var(--red);
  transform-origin: 0 50%;
}

.rv__phase-range {
  grid-area: range;
  font-size: clamp(1.1rem, 1.8vw, 1.6rem);
}

.rv__phase-label {
  grid-area: label;
  font-family: var(--display);
  font-size: clamp(1rem, 1.4vw, 1.25rem);
}

.rv__phase-text {
  grid-area: text;
  font-size: 0.86rem;
  line-height: 1.6;
  color: var(--muted);
}

.rv__op {
  margin-top: clamp(3rem, 8vw, 7rem);
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: clamp(1.5rem, 4vw, 4rem);
  align-items: start;
  padding: clamp(1.5rem, 3vw, 3rem);
  border: 1px solid var(--rule);
}

.rv__op-year {
  font-size: clamp(4rem, 12vw, 11rem);
  line-height: 0.8;
  color: transparent;
  -webkit-text-stroke: 1px var(--red);
}

.rv__op-body {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

@media (max-width: 1024px) {
  .rv__phases {
    grid-template-columns: 1fr;
  }

  .rv__phase {
    grid-template-columns: 1fr;
    grid-template-areas:
      'bar'
      'range'
      'label'
      'text';
  }
}

@media (max-width: 860px) {
  .rv__glorious {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .rv__flag,
  .rv__op {
    grid-template-columns: 1fr;
  }
}
</style>
