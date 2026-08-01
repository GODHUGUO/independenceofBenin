<script setup lang="ts">
/**
 * Bandeau défilant en boucle : la vitesse de base est constante,
 * le scroll ajoute une poussée et inverse le sens quand on remonte.
 */
const props = withDefaults(
  defineProps<{ items: string[]; speed?: number; separator?: string }>(),
  { speed: 60, separator: '✳' }
)

const root = ref<HTMLElement | null>(null)

onMounted(() => {
  const { gsap, ScrollTrigger } = useAnim()
  const track = root.value?.querySelector<HTMLElement>('.mq__track')
  if (!track) return

  if (reducedMotion()) return

  const loop = gsap.to(track, {
    xPercent: -50,
    duration: props.speed,
    ease: 'none',
    repeat: -1
  })

  let direction = 1
  const st = ScrollTrigger.create({
    onUpdate: (self) => {
      const d = self.direction
      if (d !== direction) {
        direction = d
        gsap.to(loop, { timeScale: d, duration: 0.4, overwrite: true })
      }
      gsap.to(loop, { timeScale: d * (1 + Math.min(Math.abs(self.getVelocity()) / 900, 5)), duration: 0.3, overwrite: 'auto' })
    }
  })

  onBeforeUnmount(() => {
    st.kill()
    loop.kill()
  })
})
</script>

<template>
  <div ref="root" class="mq" aria-hidden="true">
    <div class="mq__track">
      <span v-for="n in 2" :key="n" class="mq__set">
        <span v-for="(item, i) in props.items" :key="`${n}-${i}`" class="mq__item">
          {{ item }}
          <i class="mq__sep">{{ props.separator }}</i>
        </span>
      </span>
    </div>
  </div>
</template>

<style scoped>
.mq {
  overflow: hidden;
  border-block: 1px solid var(--rule);
  padding-block: clamp(0.6rem, 1.4vw, 1.1rem);
}

.mq__track {
  display: flex;
  width: max-content;
  will-change: transform;
}

.mq__set {
  display: flex;
}

.mq__item {
  display: inline-flex;
  align-items: center;
  gap: clamp(1rem, 3vw, 3rem);
  padding-right: clamp(1rem, 3vw, 3rem);
  white-space: nowrap;
  font-family: var(--display);
  font-size: clamp(1.25rem, 3vw, 2.75rem);
  line-height: 1.1;
}

.mq__sep {
  font-family: var(--sans);
  font-style: normal;
  font-size: 0.4em;
  color: var(--accent);
}
</style>
