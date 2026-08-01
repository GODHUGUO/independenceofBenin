<script setup lang="ts">
import { todayStats } from '~/data/benin'

/** Chapitre 08 : la présidence Wadagni et le contexte de 2026. */
const root = ref<HTMLElement | null>(null)

onMounted(() => {
  const { gsap } = useAnim()
  if (!root.value) return

  drawRules(root.value)
  revealOnScroll(root.value, '.td__stat', { y: 30, stagger: 0.12 })

  const portrait = root.value.querySelector<HTMLElement>('.td__plate')
  if (!portrait) return

  if (reducedMotion()) {
    gsap.set(portrait.querySelector('.plate__veil'), { scaleY: 0 })
    return
  }

  gsap.fromTo(
    portrait.querySelector('.plate__veil'),
    { scaleY: 1 },
    {
      scaleY: 0,
      duration: 1.3,
      ease: EASE,
      scrollTrigger: { trigger: portrait, start: 'top 85%', once: true }
    }
  )
  parallax(portrait, 60)
})
</script>

<template>
  <section id="aujourdhui" ref="root" class="section td">
    <div class="wrap">
      <ChapterHead
        no="08"
        title="Aujourd’hui"
        period="2026"
        kicker="Une continuité économique revendiquée, dans un contexte sécuritaire tendu."
      />

      <div class="td__hero">
        <figure class="plate td__plate td__plate--photo">
          <img
            src="/images/romulad.jpeg"
            alt="Portrait de Romuald Wadagni"
            loading="lazy"
            decoding="async"
          />
          <span class="td__plate-tag num">19</span>
          <span class="td__plate-year num">2026</span>
          <span class="plate__veil" />
        </figure>

        <div class="td__intro">
          <p class="eyebrow eyebrow--accent">Président en exercice</p>
          <RevealText
            class="h1 td__name"
            :lines="['Romuald', 'Wadagni']"
          />
          <p class="prose">
            Kossi Mbueke Romuald Wadagni, né le 20 juin 1976 à Lokossa, expert-comptable formé à
            Grenoble École de Management et à la Harvard Business School, ancien de Deloitte, a été
            ministre de l’Économie et des Finances de 2016 à 2026, architecte des réformes
            budgétaires de l’ère Talon. Candidat de la majorité présidentielle, il est élu au premier
            tour le 12 avril 2026 et investi le 24 mai au Palais des Congrès de Cotonou, aux côtés
            de la vice-présidente Mariam Chabi Talata.
          </p>
          <p class="prose">
            Priorités affichées : <strong>continuité économique</strong>, emploi des jeunes,
            <strong>sécurité dans le nord</strong> et réconciliation avec les voisins sahéliens.
          </p>
        </div>
      </div>

      <ul class="td__stats">
        <li v-for="s in todayStats" :key="s.label" class="td__stat">
          <b class="num">
            <StatCounter :value="s.value" :decimals="s.decimals" :suffix="s.suffix" />
          </b>
          <span class="td__stat-label">{{ s.label }}</span>
          <span class="td__stat-note">{{ s.note }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.td__hero {
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
  gap: clamp(1.5rem, 4vw, 4rem);
  align-items: start;
}

.td__plate {
  position: relative;
  margin: 0;
  aspect-ratio: 3 / 4;
  display: grid;
  place-items: center;
  background: var(--yellow);
  color: var(--ink);
  overflow: hidden;
}

.td__plate::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(120% 80% at 50% 0%, rgba(255, 255, 255, 0.3), transparent 70%);
}

.td__plate-tag {
  position: absolute;
  top: 0.9rem;
  left: 1rem;
  font-size: 1rem;
  opacity: 0.7;
}

.td__plate-year {
  position: absolute;
  right: 1rem;
  bottom: 0.75rem;
  font-size: clamp(2rem, 4vw, 3.5rem);
  opacity: 0.3;
}

.td__initials {
  font-family: var(--display);
  font-size: clamp(4rem, 9vw, 8rem);
  line-height: 1;
  letter-spacing: -0.04em;
}

/* Portrait du président en exercice, même traitement que la galerie */
.td__plate img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(1) contrast(1.06);
}

.td__plate--photo::after {
  background:
    linear-gradient(180deg, rgba(11, 11, 12, 0.5), transparent 24%),
    linear-gradient(0deg, rgba(11, 11, 12, 0.55), transparent 30%);
}

.td__plate--photo .td__plate-tag,
.td__plate--photo .td__plate-year {
  color: var(--paper);
  opacity: 0.85;
}

.plate__veil {
  background: var(--bg);
}

.td__intro {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}

.td__name {
  color: var(--fg);
}

.td__stats {
  list-style: none;
  margin: clamp(2.5rem, 6vw, 5rem) 0 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(1.5rem, 3vw, 3rem);
}

.td__stat {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  border-top: 1px solid var(--rule);
  padding-top: 1rem;
}

.td__stat b {
  font-size: clamp(2.5rem, 5.5vw, 5rem);
  color: var(--red);
  line-height: 0.9;
}

.td__stat-label {
  font-family: var(--display);
  font-size: clamp(1rem, 1.3vw, 1.2rem);
}

.td__stat-note {
  font-size: 0.78rem;
  line-height: 1.55;
  color: var(--muted);
}

@media (max-width: 1024px) {
  /* la plaque rétrécit avant de passer sous le texte, pour ne pas laisser
     une colonne vide à côté d'elle */
  .td__hero {
    grid-template-columns: minmax(0, 15rem) minmax(0, 1fr);
  }
}

@media (max-width: 720px) {
  .td__hero {
    grid-template-columns: 1fr;
  }

  .td__plate {
    max-width: 18rem;
  }

  .td__stats {
    grid-template-columns: 1fr;
  }
}
</style>
