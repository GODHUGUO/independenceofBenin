<script setup lang="ts">
/** Compteur qui s'incrémente à l'entrée dans le champ, format français. */
const props = withDefaults(
  defineProps<{
    value: number
    decimals?: number
    suffix?: string
    prefix?: string
    duration?: number
  }>(),
  { decimals: 0, suffix: '', prefix: '', duration: 2 }
)

const root = ref<HTMLElement | null>(null)
const shown = ref(0)

const formatted = computed(() =>
  shown.value.toLocaleString('fr-FR', {
    minimumFractionDigits: props.decimals,
    maximumFractionDigits: props.decimals
  })
)

onMounted(() => {
  const { gsap } = useAnim()
  if (!root.value) return

  if (reducedMotion()) {
    shown.value = props.value
    return
  }

  const state = { n: 0 }
  gsap.to(state, {
    n: props.value,
    duration: props.duration,
    ease: 'power3.out',
    onUpdate: () => {
      shown.value = state.n
    },
    scrollTrigger: { trigger: root.value, start: 'top 88%', once: true }
  })
})
</script>

<template>
  <span ref="root" class="counter">
    <span>{{ props.prefix }}{{ formatted }}{{ props.suffix }}</span>
  </span>
</template>

<style scoped>
.counter {
  display: inline-block;
  font-variant-numeric: tabular-nums;
}
</style>
