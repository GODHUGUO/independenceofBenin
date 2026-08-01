<script setup lang="ts">
/**
 * Texte en lignes masquées : chaque ligne est coupée par un parent
 * `overflow: hidden` et remonte de 110 % à l'entrée dans le champ.
 * Les lignes acceptent du HTML simple (<em>, <span class="accent">).
 */
const props = withDefaults(
  defineProps<{
    lines: string[]
    tag?: string
    delay?: number
    stagger?: number
    start?: string
    /** Attendre un déclenchement manuel plutôt que le scroll. */
    manual?: boolean
  }>(),
  { tag: 'p', delay: 0, stagger: 0.09, start: 'top 85%', manual: false }
)

const root = ref<HTMLElement | null>(null)

function play(delay = props.delay) {
  const { gsap } = useAnim()
  if (!root.value) return
  const items = root.value.querySelectorAll('.rt-i')
  gsap.to(items, {
    yPercent: 0,
    duration: 1.2,
    ease: EASE,
    delay,
    stagger: props.stagger
  })
}

defineExpose({ play })

onMounted(() => {
  const { gsap } = useAnim()
  if (!root.value) return
  const items = root.value.querySelectorAll('.rt-i')

  if (reducedMotion()) {
    gsap.set(items, { yPercent: 0 })
    return
  }

  gsap.set(items, { yPercent: 110 })
  if (props.manual) return

  gsap.to(items, {
    yPercent: 0,
    duration: 1.2,
    ease: EASE,
    delay: props.delay,
    stagger: props.stagger,
    scrollTrigger: { trigger: root.value, start: props.start, once: true }
  })
})
</script>

<template>
  <component :is="props.tag" ref="root" class="rt">
    <span v-for="(line, i) in props.lines" :key="i" class="rt-l">
      <!-- eslint-disable-next-line vue/no-v-html -- contenu éditorial statique -->
      <span class="rt-i" v-html="line" />
    </span>
  </component>
</template>

<style scoped>
.rt {
  display: block;
}

.rt-l {
  display: block;
  overflow: hidden;
  /* laisse respirer les jambages des grandes fontes */
  padding-bottom: 0.06em;
  margin-bottom: -0.06em;
}

.rt-i {
  display: block;
  will-change: transform;
}
</style>
