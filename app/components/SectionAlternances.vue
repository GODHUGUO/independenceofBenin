<script setup lang="ts">
import { alternances } from '~/data/benin'

/** Chapitre 06 : quatre présidences élues, de Soglo à Talon. */
const root = ref<HTMLElement | null>(null)
const open = ref(0)

onMounted(() => {
  const { gsap } = useAnim()
  if (!root.value) return

  drawRules(root.value)

  root.value.querySelectorAll<HTMLElement>('.al__row').forEach((row) => {
    revealOnScroll(row, '.al__row-in', { y: 24, stagger: 0.07, start: 'top 86%' })
    if (reducedMotion()) return
    gsap.fromTo(
      row.querySelector('.al__years'),
      { xPercent: -8, opacity: 0 },
      {
        xPercent: 0,
        opacity: 1,
        duration: 1.1,
        ease: EASE,
        scrollTrigger: { trigger: row, start: 'top 86%', once: true }
      }
    )
  })
})
</script>

<template>
  <section id="alternances" ref="root" class="section al">
    <div class="wrap">
      <ChapterHead
        no="06"
        title="Les alternances"
        period="1991-2026"
        kicker="Le Bénin devient l’un des héritages démocratiques les plus durables d’Afrique francophone."
      />

      <ul class="al__list">
        <li
          v-for="(a, i) in alternances"
          :key="a.name"
          class="al__row"
          :class="{ 'is-open': open === i }"
          @pointerenter="open = i"
          @focusin="open = i"
        >
          <button class="al__btn" type="button" :aria-expanded="open === i" @click="open = i">
            <span class="al__years num">{{ a.years }}</span>
            <span class="al__name al__row-in">{{ a.name }}</span>
            <span class="al__headline al__row-in">{{ a.headline }}</span>
          </button>
          <div class="al__panel">
            <p class="prose al__text">{{ a.text }}</p>
          </div>
        </li>
      </ul>

      <p class="al__note prose">
        Le 24 mars 1991, Nicéphore Soglo l’emporte sur Mathieu Kérékou avec 67,73 % des voix : la
        première fois qu’un opposant remporte une élection en Afrique francophone postcoloniale.
      </p>
    </div>
  </section>
</template>

<style scoped>
.al__list {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--rule);
}

.al__row {
  border-bottom: 1px solid var(--rule);
}

.al__btn {
  display: grid;
  grid-template-columns: 9rem minmax(0, 1fr) auto;
  align-items: baseline;
  gap: clamp(1rem, 2.5vw, 2.5rem);
  width: 100%;
  padding: clamp(1rem, 2.4vw, 2rem) 0;
  text-align: left;
}

.al__years {
  font-size: clamp(0.9rem, 1.2vw, 1.1rem);
  color: var(--muted);
  white-space: nowrap;
}

.al__name {
  font-family: var(--display);
  font-size: clamp(1.6rem, 4.4vw, 3.75rem);
  line-height: 1;
  letter-spacing: -0.025em;
  transition: color 0.5s var(--ease), transform 0.7s var(--ease);
}

.al__row.is-open .al__name {
  color: var(--red);
  transform: translateX(clamp(0.35rem, 1vw, 1rem));
}

.al__headline {
  font-family: var(--display);
  font-style: italic;
  font-size: clamp(0.95rem, 1.6vw, 1.5rem);
  color: var(--muted);
  white-space: nowrap;
}

.al__panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.8s var(--ease), opacity 0.6s var(--ease);
  opacity: 0;
}

.al__row.is-open .al__panel {
  grid-template-rows: 1fr;
  opacity: 1;
}

.al__text {
  overflow: hidden;
  margin-left: clamp(0rem, 9rem, 9rem);
  padding-bottom: clamp(1rem, 2.4vw, 2rem);
  max-width: 64ch;
}

.al__note {
  margin-top: clamp(2rem, 5vw, 4rem);
  margin-left: auto;
  max-width: 52ch;
  font-family: var(--display);
  font-size: clamp(1rem, 1.5vw, 1.35rem);
  line-height: 1.45;
  color: var(--fg);
}

@media (max-width: 860px) {
  .al__btn {
    grid-template-columns: 1fr;
    gap: 0.4rem;
  }

  .al__headline {
    white-space: normal;
  }

  .al__text {
    margin-left: 0;
  }

  /* pas de survol au doigt : tous les textes restent lisibles */
  .al__panel {
    grid-template-rows: 1fr;
    opacity: 1;
  }
}
</style>
