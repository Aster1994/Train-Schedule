import { onBeforeUnmount, ref, watch } from 'vue'

// The panel opens below the field. If there is not enough space below and more space above, it opens above.
export function useDropdown(panelHeight: () => number) {
  const root = ref<HTMLElement | null>(null)
  const isOpen = ref(false)
  const placement = ref<'bottom' | 'top'>('bottom')

  function updatePlacement() {
    if (!root.value) return
    const rect = root.value.getBoundingClientRect()
    // visualViewport follows the real visible area on iPhone (address bar, keyboard)
    const viewportHeight = window.visualViewport?.height ?? window.innerHeight
    const spaceBelow = viewportHeight - rect.bottom
    const spaceAbove = rect.top
    const needed = panelHeight() + 16

    placement.value = spaceBelow < needed && spaceAbove > spaceBelow ? 'top' : 'bottom'
  }

  function open() {
    updatePlacement()
    isOpen.value = true
  }

  function close() {
    isOpen.value = false
  }

  function toggle() {
    if (isOpen.value) close()
    else open()
  }

  function closeOnOutsideClick(event: PointerEvent) {
    if (root.value && !root.value.contains(event.target as Node)) close()
  }

  watch(isOpen, (value) => {
    if (value) {
      document.addEventListener('pointerdown', closeOnOutsideClick)
      window.addEventListener('resize', updatePlacement)
    } else {
      document.removeEventListener('pointerdown', closeOnOutsideClick)
      window.removeEventListener('resize', updatePlacement)
    }
  })

  onBeforeUnmount(() => {
    document.removeEventListener('pointerdown', closeOnOutsideClick)
    window.removeEventListener('resize', updatePlacement)
  })

  return { root, isOpen, placement, open, close, toggle }
}
