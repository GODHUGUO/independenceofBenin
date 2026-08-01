<script setup lang="ts">
import { nameChanges, roadToIndependence } from '~/data/benin'

/** Chapitre 02 : de la loi-cadre à la proclamation, puis les trois noms du pays. */
const root = ref<HTMLElement | null>(null)

onMounted(() => {
  const { gsap } = useAnim()
  if (!root.value) return

  drawRules(root.value)

  root.value.querySelectorAll<HTMLElement>('.id__step').forEach((step) => {
    revealOnScroll(step, '.id__step-in', { y: 26, stagger: 0.06, start: 'top 84%' })
    if (reducedMotion()) return
    gsap.fromTo(
      step.querySelector('.id__step-no'),
      { opacity: 0.15 },
      {
        opacity: 1,
        duration: 0.6,
        scrollTrigger: { trigger: step, start: 'top 70%', end: 'bottom 55%', toggleActions: 'play reverse play reverse' }
      }
    )
  })

  revealOnScroll(root.value, '.id__name', { y: 34, stagger: 0.12, start: 'top 85%' })

  const swatches = root.value.querySelectorAll('.id__swatch i')
  if (!reducedMotion()) {
    gsap.fromTo(
      swatches,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 1.1,
        ease: EASE,
        stagger: 0.05,
        scrollTrigger: { trigger: '.id__names', start: 'top 82%', once: true }
      }
    )
  }
})
</script>

<template>
  <section id="independance" ref="root" class="section id">
    <div class="wrap">
      <ChapterHead
        no="02"
        title="La marche vers 1960"
        period="1944-1960"
        kicker="Quatre ans entre la loi-cadre et les 101 coups de canon de Porto-Novo."
      />

      <div class="id__body">
        <aside class="id__aside">
          <div class="id__sticky">
            <p class="eyebrow">Le référendum du 28 septembre 1958</p>
            <p class="id__big num">
              <StatCounter :value="97.84" :decimals="2" suffix=" %" />
            </p>
            <p class="prose id__aside-note">
              de « oui » à l’entrée dans la Communauté française : 418 963 voix contre 9 246, pour
              une participation de 55,65 %. La République du Dahomey est proclamée le 4 décembre
              1958.
            </p>
            <span class="rule-line rule-line--accent" />
            <p class="id__date">
              <span class="num">01</span>
              <span class="num">08</span>
              <span class="num">1960</span>
            </p>
            <p class="eyebrow">Proclamation de l’indépendance</p>
          </div>
        </aside>

        <ol class="id__steps">
          <li v-for="(s, i) in roadToIndependence" :key="s.date" class="id__step">
            <span class="id__step-no num">{{ String(i + 1).padStart(2, '0') }}</span>
            <div class="id__step-body">
              <p class="eyebrow eyebrow--accent id__step-in">{{ s.date }}</p>
              <h3 class="h2 id__step-in">{{ s.title }}</h3>
              <p class="prose id__step-in">{{ s.text }}</p>
            </div>
          </li>
        </ol>
      </div>
    </div>

    <ScrollMarquee
      class="id__marquee"
      :items="['République du Dahomey', 'République populaire du Bénin', 'République du Bénin']"
    />

    <div class="wrap id__names">
      <div v-for="n in nameChanges" :key="n.year" class="id__name">
        <span class="id__swatch" aria-hidden="true">
          <i v-for="(c, k) in n.swatch" :key="k" :style="{ background: c }" />
        </span>
        <p class="id__name-year num">{{ n.year }}</p>
        <h3 class="h3">{{ n.name }}</h3>
        <p class="prose">{{ n.note }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.id__body {
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
  gap: clamp(2rem, 5vw, 5rem);
  align-items: start;
}

.id__sticky {
  position: sticky;
  top: clamp(5rem, 14vh, 8rem);
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.id__big {
  font-size: clamp(3rem, 6.5vw, 6rem);
  color: var(--red);
  line-height: 0.9;
}

.id__aside-note {
  font-size: 0.85rem;
}

.id__date {
  display: flex;
  align-items: baseline;
  gap: 0.6rem;
  font-size: clamp(1.75rem, 3.6vw, 3.25rem);
}

.id__date span:last-child {
  color: var(--red);
}

.id__steps {
  list-style: none;
  margin: 0;
  padding: 0;
  counter-reset: step;
}

.id__step {
  display: grid;
  grid-template-columns: 4.5rem minmax(0, 1fr);
  gap: clamp(1rem, 2.5vw, 2.5rem);
  padding: clamp(1.5rem, 3.5vw, 3rem) 0;
  border-top: 1px solid var(--rule);
}

.id__step:last-child {
  border-bottom: 1px solid var(--rule);
}

.id__step-no {
  font-size: clamp(1.5rem, 2.6vw, 2.5rem);
  color: var(--red);
  opacity: 0.15;
}

.id__step-body {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.id__marquee {
  margin: clamp(3rem, 8vw, 7rem) 0 clamp(2.5rem, 6vw, 5rem);
  color: var(--fg);
}

.id__names {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(1.5rem, 4vw, 4rem);
}

.id__name {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.id__swatch {
  display: flex;
  height: 2.25rem;
  margin-bottom: 0.4rem;
}

.id__swatch i {
  flex: 1;
  transform-origin: 0 50%;
}

.id__name-year {
  font-size: clamp(1.75rem, 3vw, 2.75rem);
}

@media (max-width: 1024px) {
  .id__body {
    grid-template-columns: 1fr;
  }

  .id__sticky {
    position: static;
  }

  .id__names {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .id__step {
    grid-template-columns: 2.75rem minmax(0, 1fr);
    gap: 1rem;
  }
}
</style>
