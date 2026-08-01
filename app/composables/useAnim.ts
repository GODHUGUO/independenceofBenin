import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

let registered = false

/** Courbe éditoriale, équivalent GSAP du cubic-bezier(.23, 1, .32, 1). */
export const EASE = 'expo.out'

/** Enregistre ScrollTrigger une seule fois puis renvoie les deux instances. */
export function useAnim() {
  if (import.meta.client && !registered) {
    gsap.registerPlugin(ScrollTrigger)
    registered = true
  }
  return { gsap, ScrollTrigger }
}

/** L'utilisateur a-t-il demandé moins d'animation ? */
export function reducedMotion() {
  return (
    import.meta.client &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

/** Vrai au-dessus de 861px : les mises en scène lourdes (pin, horizontal) y sont réservées. */
export function isDesktop() {
  return import.meta.client && window.matchMedia('(min-width: 861px)').matches
}

/**
 * Révélation générique au scroll : translation + fondu, une seule fois.
 * `selector` est relatif à `root`.
 */
export function revealOnScroll(
  root: HTMLElement,
  selector: string,
  options: { y?: number; stagger?: number; delay?: number; start?: string; duration?: number } = {}
) {
  const { gsap } = useAnim()
  const targets = root.querySelectorAll<HTMLElement>(selector)
  if (!targets.length) return

  if (reducedMotion()) {
    gsap.set(targets, { y: 0, opacity: 1 })
    return
  }

  gsap.fromTo(
    targets,
    { y: options.y ?? 32, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: options.duration ?? 1.1,
      ease: EASE,
      delay: options.delay ?? 0,
      stagger: options.stagger ?? 0.08,
      scrollTrigger: { trigger: root, start: options.start ?? 'top 82%', once: true }
    }
  )
}

/** Trace un filet horizontal (`.rule-line`) quand il entre dans le champ. */
export function drawRules(root: HTMLElement, selector = '.rule-line') {
  const { gsap } = useAnim()
  const targets = root.querySelectorAll<HTMLElement>(selector)
  if (!targets.length) return

  if (reducedMotion()) {
    gsap.set(targets, { scaleX: 1 })
    return
  }

  targets.forEach((line) => {
    gsap.fromTo(
      line,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 1.4,
        ease: EASE,
        scrollTrigger: { trigger: line, start: 'top 92%', once: true }
      }
    )
  })
}

/** Parallaxe verticale douce, pilotée par le scroll. */
export function parallax(el: HTMLElement, distance = 80) {
  const { gsap } = useAnim()
  if (reducedMotion()) return

  gsap.fromTo(
    el,
    { y: -distance / 2 },
    {
      y: distance / 2,
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true }
    }
  )
}
