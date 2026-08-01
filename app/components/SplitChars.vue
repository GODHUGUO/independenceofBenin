<script setup lang="ts">
/**
 * Titre découpé lettre par lettre, chacune dans son propre masque.
 * Les lettres sont regroupées par mot pour que le retour à la ligne
 * se fasse entre les mots et jamais au milieu.
 */
const props = withDefaults(
  defineProps<{
    text: string
    delay?: number
    stagger?: number
    manual?: boolean
    start?: string
  }>(),
  { delay: 0, stagger: 0.055, manual: false, start: 'top 88%' }
)

const words = computed(() =>
  props.text
    .split(' ')
    .filter(Boolean)
    .map((w) => Array.from(w))
)

const root = ref<HTMLElement | null>(null)

function play(delay = props.delay) {
  const { gsap } = useAnim()
  if (!root.value) return
  gsap.to(root.value.querySelectorAll('.sc-i'), {
    yPercent: 0,
    rotate: 0,
    duration: 1.35,
    ease: EASE,
    delay,
    stagger: props.stagger
  })
}

defineExpose({ play })

onMounted(() => {
  const { gsap } = useAnim()
  if (!root.value) return
  const items = root.value.querySelectorAll('.sc-i')

  if (reducedMotion()) {
    gsap.set(items, { yPercent: 0, rotate: 0 })
    return
  }

  gsap.set(items, { yPercent: 112, rotate: 6 })
  if (props.manual) return

  gsap.to(items, {
    yPercent: 0,
    rotate: 0,
    duration: 1.35,
    ease: EASE,
    delay: props.delay,
    stagger: props.stagger,
    scrollTrigger: { trigger: root.value, start: props.start, once: true }
  })
})
</script>

<template>
  <span ref="root" class="sc" :aria-label="props.text">
    <span v-for="(w, wi) in words" :key="wi" class="sc-w" aria-hidden="true">
      <span v-for="(c, ci) in w" :key="ci" class="sc-l">
        <span class="sc-i">{{ c }}</span>
      </span>
    </span>
  </span>
</template>

<style scoped>
.sc {
  display: flex;
  flex-wrap: wrap;
}

.sc-w {
  display: flex;
}

.sc-w:not(:last-child) {
  margin-right: 0.26em;
}

.sc-l {
  display: block;
  overflow: hidden;
  padding-bottom: 0.09em;
  margin-bottom: -0.09em;
}

.sc-i {
  display: block;
  will-change: transform;
}
</style>
