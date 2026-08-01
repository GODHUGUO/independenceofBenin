<script setup lang="ts">
/** Ouverture : le mot-titre se lève, les bandes du drapeau se déploient. */
const loaded = useLoaded()

/** Contrat minimal exposé par SplitChars / RevealText en mode `manual`. */
type Player = { play: (delay?: number) => void }

const root = ref<HTMLElement | null>(null)
const word = ref<Player | null>(null)
const sub = ref<Player | null>(null)

function intro() {
  const { gsap } = useAnim()
  if (!root.value) return

  word.value?.play(0.1)
  sub.value?.play(0.5)

  if (reducedMotion()) {
    gsap.set('.hr-fade, .hr__bar, .hr__cue', { opacity: 1, scaleY: 1, y: 0 })
    return
  }

  gsap.to(root.value.querySelectorAll('.hr-fade'), {
    y: 0,
    opacity: 1,
    duration: 1.2,
    ease: EASE,
    stagger: 0.09,
    delay: 0.45
  })
  gsap.to(root.value.querySelectorAll('.hr__bar'), {
    scaleY: 1,
    duration: 1.3,
    ease: EASE,
    stagger: 0.1,
    delay: 0.7
  })
  gsap.to(root.value.querySelector('.hr__cue'), {
    opacity: 1,
    duration: 1,
    delay: 1.3
  })
}

onMounted(() => {
  const { gsap } = useAnim()
  if (!root.value) return

  gsap.set(root.value.querySelectorAll('.hr-fade'), { y: 26, opacity: 0 })
  gsap.set(root.value.querySelectorAll('.hr__bar'), { scaleY: 0 })
  gsap.set(root.value.querySelector('.hr__cue'), { opacity: 0 })

  const ghost = root.value.querySelector<HTMLElement>('.hr__ghost')
  if (ghost && !reducedMotion()) {
    gsap.to(ghost, {
      yPercent: 18,
      ease: 'none',
      scrollTrigger: { trigger: root.value, start: 'top top', end: 'bottom top', scrub: true }
    })
  }

  const title = root.value.querySelector<HTMLElement>('.hr__title')
  if (title && !reducedMotion()) {
    gsap.to(title, {
      yPercent: -14,
      opacity: 0.25,
      ease: 'none',
      scrollTrigger: { trigger: root.value, start: 'top top', end: 'bottom top', scrub: true }
    })
  }

  if (loaded.value) intro()
  else watch(loaded, (v) => v && intro(), { once: true })
})
</script>

<template>
  <section id="ouverture" ref="root" class="section hr">
    <!-- Millésime en contour : trois calques superposés dessinent le drapeau
         sur le filet — vert sur le « 1 », jaune en haut / rouge en bas sur « 960 ». -->
    <span class="hr__ghost num" aria-hidden="true">
      <span class="hr__ghost-line hr__ghost-line--g"><i>1</i><i class="is-off">960</i></span>
      <span class="hr__ghost-line hr__ghost-line--y"><i class="is-off">1</i><i>960</i></span>
      <span class="hr__ghost-line hr__ghost-line--r"><i class="is-off">1</i><i>960</i></span>
    </span>

    <div class="wrap hr__inner">
      <div class="hr__top">
        <p class="eyebrow hr-fade">Une chronique visuelle</p>
        <p class="eyebrow hr-fade">depuis le 01.08.1960</p>
      </div>

      <div class="hr__title">
        <SplitChars ref="word" text="BÉNIN" class="display hr__word" manual :stagger="0.07" />
        <RevealText
          ref="sub"
          class="hr__sub"
          tag="p"
          manual
          :lines="['<em>ex-Dahomey</em> · l’indépendance et ses chefs d’État']"
        />
      </div>

      <div class="hr__bottom">
        <div class="hr__flag" aria-hidden="true">
          <span class="hr__bar hr__bar--hoist" style="--c: var(--green)" />
          <span class="hr__bar hr__bar--top" style="--c: var(--yellow)" />
          <span class="hr__bar hr__bar--bottom" style="--c: var(--red)" />
        </div>

        <p class="prose hr-fade hr__intro">
          Du plateau d’Abomey au 1ᵉʳ août 1960 : la longue marche du Dahomey vers
          l’indépendance, puis douze années d’instabilité chronique, dix-huit ans de
          révolution marxiste-léniniste et une transition démocratique devenue modèle
          continental.
        </p>

        <ul class="hr__keys">
          <li class="hr-fade"><b class="num">19</b><span>chefs d’État et intérims</span></li>
          <li class="hr-fade"><b class="num">05</b><span>coups d’État réussis en 12 ans</span></li>
          <li class="hr-fade"><b class="num">521</b><span>délégués en février 1990</span></li>
        </ul>
      </div>

      <p class="hr__cue" aria-hidden="true">
        <span>Faire défiler</span>
        <i />
      </p>
    </div>
  </section>
</template>

<style scoped>
.hr {
  min-height: 100svh;
  display: flex;
  align-items: stretch;
  padding-block: clamp(5rem, 12vh, 9rem) clamp(2rem, 5vh, 4rem);
}

.hr__inner {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: clamp(2rem, 6vh, 5rem);
  width: 100%;
}

/* Le millésime en fond, en contour seul : trois calques identiques et
   superposés portent chacun une couleur du drapeau. */
.hr__ghost {
  position: absolute;
  right: -0.08em;
  bottom: -0.16em;
  font-size: clamp(9rem, 27vw, 29rem);
  pointer-events: none;
  user-select: none;
}

.hr__ghost-line {
  display: block;
  color: transparent;
  white-space: nowrap;
}

/* le premier calque donne sa taille au bloc, les suivants se calent dessus */
.hr__ghost-line + .hr__ghost-line {
  position: absolute;
  inset: 0;
}

.hr__ghost-line i {
  font-style: normal;
}

/* chiffres neutralisés : masqués mais leur chasse est conservée,
   ce qui garde les trois calques parfaitement alignés */
.hr__ghost-line .is-off {
  visibility: hidden;
}

.hr__ghost-line--g {
  -webkit-text-stroke: 1.5px color-mix(in srgb, var(--green) 90%, transparent);
}

.hr__ghost-line--y {
  -webkit-text-stroke: 1.5px var(--yellow);
  clip-path: inset(0 0 50% 0);
}

.hr__ghost-line--r {
  -webkit-text-stroke: 1.5px color-mix(in srgb, var(--red) 68%, transparent);
  clip-path: inset(50% 0 0 0);
}

.hr__top {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
}

.hr__word {
  letter-spacing: -0.035em;
}

.hr__sub {
  margin-top: clamp(0.5rem, 1.4vw, 1rem);
  font-family: var(--display);
  font-size: clamp(1rem, 2.1vw, 1.9rem);
  line-height: 1.25;
  max-width: 26ch;
}

.hr__sub :deep(em) {
  font-style: italic;
  color: var(--red);
}

.hr__bottom {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: end;
  gap: clamp(1.25rem, 3vw, 3.5rem);
}

/* Drapeau du Bénin à ses proportions officielles : rapport 2:3, bande verte
   au guindant sur 2/5 de la longueur, jaune au-dessus du rouge au battant. */
.hr__flag {
  display: grid;
  grid-template-columns: 2fr 3fr;
  grid-template-rows: 1fr 1fr;
  height: clamp(4rem, 9vw, 8rem);
  aspect-ratio: 3 / 2;
}

.hr__bar {
  display: block;
  background: var(--c);
  transform-origin: 50% 100%;
}

.hr__bar--hoist {
  grid-area: 1 / 1 / 3 / 2;
}

.hr__bar--top {
  grid-area: 1 / 2 / 2 / 3;
}

.hr__bar--bottom {
  grid-area: 2 / 2 / 3 / 3;
}

.hr__intro {
  max-width: 46ch;
  color: var(--ink);
}

.hr__keys {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  text-align: right;
}

.hr__keys li {
  display: grid;
  grid-template-columns: 3.6rem auto;
  align-items: baseline;
  gap: 0.75rem;
  justify-content: end;
}

.hr__keys b {
  font-size: 1.6rem;
  color: var(--red);
  text-align: right;
}

.hr__keys span {
  font-size: 0.72rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ink);
  text-align: left;
}

.hr__cue {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.66rem;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: var(--muted);
}

.hr__cue i {
  display: block;
  width: 3.5rem;
  height: 1px;
  background: currentColor;
  animation: cue 2.4s var(--ease) infinite;
  transform-origin: 0 50%;
}

@keyframes cue {
  0%,
  100% {
    transform: scaleX(0.35);
  }
  50% {
    transform: scaleX(1);
  }
}

@media (max-width: 1024px) {
  .hr__bottom {
    grid-template-columns: auto minmax(0, 1fr);
  }

  .hr__keys {
    grid-column: 1 / -1;
    flex-direction: row;
    flex-wrap: wrap;
    gap: 1.5rem;
    text-align: left;
  }

  .hr__keys li {
    justify-content: start;
    grid-template-columns: auto auto;
  }

  .hr__keys span {
    max-width: 14ch;
  }
}

/* Le repère de défilement ne sert qu'au pointeur : au doigt, le geste va de
   soi et la place gagnée profite au contenu. */
@media (max-width: 860px) {
  .hr__cue {
    display: none;
  }
}

@media (max-width: 640px) {
  .hr__bottom {
    grid-template-columns: 1fr;
    align-items: start;
  }

  .hr__flag {
    height: 3.5rem;
  }
}
</style>
