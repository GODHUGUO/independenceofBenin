<script setup lang="ts">
/**
 * BÉNIN, chronique visuelle.
 * Une seule page, huit chapitres, scroll natif piloté par ScrollTrigger.
 */
const menuOpen = useMenuOpen()

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape' && menuOpen.value) menuOpen.value = false
}

onMounted(() => {
  const { ScrollTrigger } = useAnim()

  window.addEventListener('keydown', onKey)

  // Les sections s'enregistrent après la barre de nav, et l'épinglage du
  // chapitre 03 insère un pin-spacer : sans ce recalage, les déclencheurs
  // créés en premier gardent des bornes périmées (mauvais chapitre affiché).
  nextTick(() => ScrollTrigger.refresh())

  // les webfonts changent la hauteur des blocs : on recale une seconde fois
  document.fonts?.ready?.then(() => ScrollTrigger.refresh())
  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true })
})

onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <div class="app">
    <ClientOnly>
      <TheLoader />
      <TheCursor />
    </ClientOnly>

    <SiteNav />
    <SiteMenu />

    <main class="app__main">
      <SectionHero />
      <SectionKingdom />
      <SectionIndependence />
      <SectionInstability />
      <SectionRevolution />
      <SectionConference />
      <SectionAlternances />
      <SectionLeaders />
      <SectionTimeline />
      <SectionToday />
    </main>

    <SiteFooter />
  </div>
</template>

<style scoped>
.app {
  position: relative;
}

/* `main` glisse au-dessus du footer fixé et le découvre : sa marge basse
   réserve exactement la hauteur de celui-ci. */
.app__main {
  position: relative;
  z-index: 1;
  background: var(--paper);
  margin-bottom: var(--footer-h);
}
</style>
