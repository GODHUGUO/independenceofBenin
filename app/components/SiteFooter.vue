<script setup lang="ts">
import { chapters } from '~/data/benin'

/**
 * Pied de page en révélation : le footer est fixé au fond de la fenêtre,
 * `main` défile par-dessus et le découvre sur sa dernière hauteur d'écran
 * (cf. `--footer-h`, partagé entre la marge de `main` et la hauteur d'ici).
 * Le contenu remonte à des vitesses différentes pour donner la profondeur.
 */
const root = ref<HTMLElement | null>(null)

/* Année du copyright. Rendue côté serveur puis réévaluée au montage : sur un
   site prérendu (`nuxt generate`), la valeur figerait sinon à l'année du build. */
const year = ref(new Date().getFullYear())
onMounted(() => {
  year.value = new Date().getFullYear()
})

function toTop() {
  window.scrollTo({ top: 0, behavior: reducedMotion() ? 'auto' : 'smooth' })
}

onMounted(() => {
  const { gsap } = useAnim()
  if (!root.value || reducedMotion()) return

  const main = document.querySelector('main')
  if (!main) return

  /* la fenêtre de découverte : du moment où le bas de `main` touche le bas de
     l'écran jusqu'à ce qu'il en sorte, soit exactement la hauteur du footer */
  const scrollTrigger = { trigger: main, start: 'bottom bottom', end: 'bottom top', scrub: true }

  gsap.fromTo(
    root.value.querySelector('.ft__word'),
    { yPercent: 42 },
    { yPercent: -6, ease: 'none', scrollTrigger }
  )
  gsap.fromTo(
    root.value.querySelector('.ft__top'),
    { y: 90, opacity: 0.2 },
    { y: 0, opacity: 1, ease: 'none', scrollTrigger }
  )
  gsap.fromTo(
    root.value.querySelectorAll('.ft__col'),
    { y: 130 },
    { y: 0, ease: 'none', stagger: 0.06, scrollTrigger }
  )
  gsap.fromTo(
    root.value.querySelector('.ft__bottom'),
    { y: 60, opacity: 0 },
    { y: 0, opacity: 1, ease: 'none', scrollTrigger }
  )
})
</script>

<template>
  <footer ref="root" class="ft is-dark">
    <span class="ft__word num" aria-hidden="true">1960 — 2026</span>

    <div class="wrap ft__inner">
      <div class="ft__top">
        <p class="eyebrow">Fin de la chronique</p>
        <p class="ft__claim">
          Du plateau d’Abomey à la présidence Wadagni,<br />
          <em>soixante-six ans</em> d’un pays qui a changé
          de nom, de régime et de méthode.
        </p>
      </div>

      <div class="ft__cols">
        <nav class="ft__col" aria-label="Chapitres">
          <p class="eyebrow ft__col-head">Chapitres</p>
          <ul class="ft__links">
            <li v-for="c in chapters" :key="c.id">
              <a :href="`#${c.id}`" class="ft__link">
                <span class="num ft__link-no">{{ c.no }}</span>
                <span>{{ c.title }}</span>
              </a>
            </li>
          </ul>
        </nav>

        <div class="ft__col ft__col--dates">
          <p class="eyebrow ft__col-head">Trois dates</p>
          <ul class="ft__dates">
            <li><b class="num">1727</b><span>Prise du port de Ouidah</span></li>
            <li><b class="num">1960</b><span>Indépendance, le 1ᵉʳ août</span></li>
            <li><b class="num">1990</b><span>La Conférence nationale</span></li>
          </ul>
        </div>

        <div class="ft__col ft__col--credits">
          <p class="eyebrow ft__col-head">Crédits</p>
          <p class="ft__credit">
            Site réalisé par
            <a class="link" href="mailto:jeanhuguesgodonou@gmail.com">
              jeanhuguesgodonou@gmail.com
            </a>
          </p>
          <button type="button" class="ft__top-link" @click="toTop">
            <span>Retour à l’ouverture</span>
            <i />
          </button>
        </div>
      </div>

      <div class="ft__bottom">
        <!-- drapeau béninois : bande verte à la hampe, jaune en haut, rouge en bas -->
        <span class="ft__flag" aria-hidden="true">
          <i class="ft__flag-hoist" />
          <i class="ft__flag-top" />
          <i class="ft__flag-low" />
        </span>
        <p class="ft__copy">&copy; {{ year }} Histoire du Bénin</p>
        <p class="ft__tagline">Bénin · ex-Dahomey</p>
        <p class="ft__tagline">Une page, huit chapitres</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.ft {
  position: fixed;
  left: 0;
  bottom: 0;
  z-index: 0;
  width: 100%;
  height: var(--footer-h);
  display: flex;
  align-items: stretch;
  overflow: clip;
  background: var(--ink);
  color: var(--paper);
  /* le haut doit dégager la barre de nav, qui reste fixée au-dessus */
  padding-block: clamp(6rem, 13vh, 9rem) clamp(2rem, 5vh, 3.5rem);
}

.ft__word {
  position: absolute;
  left: 50%;
  bottom: -0.14em;
  translate: -50% 0;
  white-space: nowrap;
  font-size: clamp(4rem, 13vw, 15rem);
  color: transparent;
  -webkit-text-stroke: 1px rgba(244, 236, 225, 0.16);
  pointer-events: none;
  user-select: none;
}

.ft__inner {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: clamp(2rem, 5vh, 4rem);
  width: 100%;
}

.ft__claim {
  margin-top: clamp(0.75rem, 2vh, 1.25rem);
  font-family: var(--display);
  font-size: clamp(1.25rem, 2.6vw, 2.5rem);
  line-height: 1.18;
  letter-spacing: -0.015em;
  max-width: 24ch;
}

.ft__claim em {
  font-style: italic;
  color: var(--yellow);
}

.ft__cols {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 3fr) minmax(0, 4fr);
  gap: clamp(1.5rem, 4vw, 4rem);
}

.ft__col-head {
  padding-bottom: 0.75rem;
  margin-bottom: 1rem;
  border-bottom: 1px solid var(--rule);
}

.ft__links,
.ft__dates {
  list-style: none;
  margin: 0;
  padding: 0;
}

.ft__links {
  columns: 2;
  column-gap: clamp(1rem, 2vw, 2rem);
}

.ft__link {
  display: flex;
  align-items: baseline;
  gap: 0.6rem;
  padding: 0.18rem 0;
  font-size: 0.86rem;
  color: var(--muted);
  transition: color 0.5s var(--ease);
}

.ft__link:hover {
  color: var(--paper);
}

.ft__link-no {
  font-size: 0.7rem;
  color: var(--red);
}

.ft__dates li {
  display: flex;
  align-items: baseline;
  gap: 0.7rem;
  padding: 0.28rem 0;
}

.ft__dates b {
  font-size: 1.05rem;
  color: var(--yellow);
}

.ft__dates span {
  font-size: 0.8rem;
  color: var(--muted);
}

.ft__credit {
  font-size: 0.8rem;
  line-height: 1.65;
  color: var(--muted);
  max-width: 34ch;
}

.ft__credit a {
  /* l'adresse est longue : on autorise la coupure plutôt que le débordement */
  word-break: break-word;
}

.ft__top-link {
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  margin-top: 1.1rem;
  font-size: 0.66rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
}

.ft__top-link i {
  display: block;
  width: 2.75rem;
  height: 1px;
  background: currentColor;
  transform-origin: 100% 50%;
  transition: transform 0.6s var(--ease);
}

.ft__top-link:hover i {
  transform: scaleX(0.4);
}

.ft__bottom {
  display: flex;
  align-items: center;
  gap: clamp(1rem, 3vw, 2.5rem);
  padding-top: clamp(1rem, 2.5vh, 1.75rem);
  border-top: 1px solid var(--rule);
  font-size: 0.66rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--muted);
}

.ft__bottom p:last-child {
  margin-left: auto;
}

/* Drapeau béninois, ratio 3:2 : la hampe verte occupe les deux cinquièmes
   de la largeur, le jaune et le rouge se partagent le reste en hauteur. */
.ft__flag {
  position: relative;
  display: block;
  width: 1.7rem;
  height: 1.13rem;
  flex: none;
}

.ft__flag i {
  position: absolute;
  display: block;
}

.ft__flag-hoist {
  inset: 0 auto 0 0;
  width: 40%;
  background: var(--green);
}

.ft__flag-top {
  inset: 0 0 auto 40%;
  height: 50%;
  background: var(--yellow);
}

.ft__flag-low {
  inset: auto 0 0 40%;
  height: 50%;
  background: var(--red);
}

@media (max-width: 900px) {
  .ft__cols {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  }

  .ft__col--credits {
    grid-column: 1 / -1;
  }
}

/* Le footer est fixé : il ne peut pas dépasser la hauteur de l'écran, tout
   ce qui déborderait serait coupé. On resserre donc au lieu de rallonger. */
@media (max-width: 560px) {
  .ft {
    padding-block: clamp(4.5rem, 10vh, 6rem) 1.5rem;
  }

  .ft__cols {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  .ft__claim {
    font-size: 1.15rem;
    max-width: none;
  }

  /* les trois dates sont déjà dans le corps de la chronique */
  .ft__col--dates {
    display: none;
  }

  .ft__col-head {
    padding-bottom: 0.5rem;
    margin-bottom: 0.6rem;
  }

  .ft__credit {
    max-width: none;
  }

  /* place comptée : on sacrifie les accroches, jamais la mention de copyright */
  .ft__tagline {
    display: none;
  }

  .ft__copy {
    margin-left: auto;
  }
}
</style>
