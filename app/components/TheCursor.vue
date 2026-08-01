<script setup lang="ts">
/** Curseur suiveur, uniquement sur pointeur fin. Grossit sur les éléments interactifs. */
const dot = ref<HTMLElement | null>(null)
const ring = ref<HTMLElement | null>(null)
const enabled = ref(false)

onMounted(() => {
  const { gsap } = useAnim()

  if (!window.matchMedia('(pointer: fine)').matches || reducedMotion()) return
  enabled.value = true

  const xTo = gsap.quickTo(ring.value!, 'x', { duration: 0.5, ease: 'power3' })
  const yTo = gsap.quickTo(ring.value!, 'y', { duration: 0.5, ease: 'power3' })
  const xDot = gsap.quickTo(dot.value!, 'x', { duration: 0.12, ease: 'power3' })
  const yDot = gsap.quickTo(dot.value!, 'y', { duration: 0.12, ease: 'power3' })

  const move = (e: PointerEvent) => {
    xTo(e.clientX)
    yTo(e.clientY)
    xDot(e.clientX)
    yDot(e.clientY)
  }

  const over = (e: PointerEvent) => {
    const target = (e.target as HTMLElement)?.closest('a, button, [data-cursor]')
    gsap.to(ring.value!, {
      scale: target ? 2.2 : 1,
      borderColor: target ? 'var(--red)' : 'currentColor',
      duration: 0.5,
      ease: EASE
    })
  }

  window.addEventListener('pointermove', move, { passive: true })
  window.addEventListener('pointerover', over, { passive: true })

  onBeforeUnmount(() => {
    window.removeEventListener('pointermove', move)
    window.removeEventListener('pointerover', over)
  })
})
</script>

<template>
  <div v-show="enabled" class="cur" aria-hidden="true">
    <span ref="ring" class="cur__ring" />
    <span ref="dot" class="cur__dot" />
  </div>
</template>

<style scoped>
.cur {
  position: fixed;
  inset: 0;
  z-index: 90;
  pointer-events: none;
  mix-blend-mode: difference;
  color: #fff;
}

.cur__ring,
.cur__dot {
  position: absolute;
  top: 0;
  left: 0;
  border-radius: 50%;
  will-change: transform;
}

.cur__ring {
  width: 34px;
  height: 34px;
  margin: -17px 0 0 -17px;
  border: 1px solid currentColor;
}

.cur__dot {
  width: 5px;
  height: 5px;
  margin: -2.5px 0 0 -2.5px;
  background: currentColor;
}
</style>
