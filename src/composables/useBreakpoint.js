import { computed, onMounted, onUnmounted, ref } from 'vue'

export function useBreakpoint() {
  const width = ref(typeof window === 'undefined' ? 1024 : window.innerWidth)
  const mobileQuery = typeof window === 'undefined' ? null : window.matchMedia('(max-width: 767px)')
  const tabletQuery = typeof window === 'undefined' ? null : window.matchMedia('(min-width: 768px) and (max-width: 1023px)')

  function updateFromWindow() {
    width.value = window.innerWidth
  }

  onMounted(() => {
    updateFromWindow()
    window.addEventListener('resize', updateFromWindow, { passive: true })
    window.addEventListener('orientationchange', updateFromWindow, { passive: true })
    window.visualViewport?.addEventListener('resize', updateFromWindow, { passive: true })
    mobileQuery?.addEventListener('change', updateFromWindow)
    tabletQuery?.addEventListener('change', updateFromWindow)
  })

  onUnmounted(() => {
    window.removeEventListener('resize', updateFromWindow)
    window.removeEventListener('orientationchange', updateFromWindow)
    window.visualViewport?.removeEventListener('resize', updateFromWindow)
    mobileQuery?.removeEventListener('change', updateFromWindow)
    tabletQuery?.removeEventListener('change', updateFromWindow)
  })

  const isMobile = computed(() => width.value < 768)
  const isTablet = computed(() => width.value >= 768 && width.value < 1024)
  const isDesktop = computed(() => width.value >= 1024)

  return {
    width,
    isMobile,
    isTablet,
    isDesktop,
  }
}
