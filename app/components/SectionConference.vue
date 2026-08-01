<script setup lang="ts">
/** Chapitre 05 : les dix jours de février 1990 qui rouvrent le jeu politique. */
const root = ref<HTMLElement | null>(null)

const days = Array.from({ length: 10 }, (_, i) => 19 + i)

const facts = [
  { k: 'Le lieu', v: 'Hôtel PLM Aledjo, Cotonou' },
  { k: 'La présidence', v: 'Mgr Isidore de Souza' },
  { k: 'La décision', v: 'La Conférence se déclare souveraine' },
  { k: 'La suite', v: 'Nicéphore Soglo, Premier ministre le 12 mars' }
]

onMounted(() => {
  const { gsap } = useAnim()
  if (!root.value) return

  drawRules(root.value)
  revealOnScroll(root.value, '.cf__fact', { y: 26, stagger: 0.1 })

  if (reducedMotion()) return

  gsap.fromTo(
    root.value.querySelectorAll('.cf__day'),
    { scaleY: 0.15, opacity: 0.25 },
    {
      scaleY: 1,
      opacity: 1,
      duration: 0.8,
      ease: EASE,
      stagger: 0.07,
      scrollTrigger: { trigger: '.cf__days', start: 'top 85%', once: true }
    }
  )
})
</script>

<template>
  <section id="conference" ref="root" class="section cf">
    <div class="wrap">
      <ChapterHead
        no="05"
        title="La Conférence nationale"
        period="du 19 au 28 février 1990"
        kicker="Dix jours qui serviront de modèle aux transitions démocratiques africaines."
      />

      <div class="cf__hero">
        <p class="cf__count num">
          <StatCounter :value="521" />
        </p>
        <RevealText
          class="cf__hero-text lead"
          :lines="[
            'délégués des <em>forces vives</em> se réunissent',
            'et se déclarent souverains : ils instaurent',
            'le libéralisme politique et économique,',
            'l’État de droit, et maintiennent Kérékou',
            'à la présidence en le vidant de ses pouvoirs.'
          ]"
        />
      </div>

      <div class="cf__days" aria-hidden="true">
        <span v-for="d in days" :key="d" class="cf__day">
          <i />
          <b class="num">{{ d }}</b>
        </span>
      </div>

      <span class="rule-line cf__sep" />

      <dl class="cf__facts">
        <div v-for="f in facts" :key="f.k" class="cf__fact">
          <dt class="eyebrow">{{ f.k }}</dt>
          <dd class="h3">{{ f.v }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.cf {
  background: var(--paper-2);
}

.cf__hero {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: clamp(1.5rem, 4vw, 4rem);
  align-items: start;
}

.cf__count {
  font-size: clamp(5rem, 16vw, 15rem);
  line-height: 0.78;
  color: var(--red);
}

.cf__hero-text {
  max-width: 34ch;
  padding-top: 0.4rem;
}

.cf__hero-text :deep(em) {
  font-style: italic;
}

.cf__days {
  display: flex;
  align-items: flex-end;
  gap: clamp(0.35rem, 1vw, 0.9rem);
  margin-top: clamp(2.5rem, 6vw, 5rem);
  height: clamp(4rem, 9vw, 8rem);
}

.cf__day {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 0.5rem;
  height: 100%;
  transform-origin: 50% 100%;
}

.cf__day i {
  display: block;
  flex: 1;
  background: var(--ink);
}

.cf__day:nth-child(odd) i {
  background: var(--green);
}

.cf__day:last-child i {
  background: var(--red);
}

.cf__day b {
  font-size: clamp(0.7rem, 1.2vw, 1rem);
  text-align: center;
}

.cf__sep {
  margin: clamp(2.5rem, 6vw, 5rem) 0 clamp(1.5rem, 3vw, 2.5rem);
}

.cf__facts {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(1.25rem, 3vw, 3rem);
  margin: 0;
}

.cf__fact {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.cf__fact dd {
  margin: 0;
  max-width: 18ch;
}

@media (max-width: 860px) {
  .cf__hero {
    grid-template-columns: 1fr;
  }

  .cf__facts {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 520px) {
  .cf__facts {
    grid-template-columns: 1fr;
  }

  .cf__day b {
    display: none;
  }
}
</style>
