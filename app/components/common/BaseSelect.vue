<script generic="T extends string | number" lang="ts" setup>
import { computed, nextTick, ref, watch } from 'vue'
import type { SelectOption } from '~/types/common'

const props = withDefaults(
  defineProps<{
    options: SelectOption<T>[]
    label?: string
    placeholder?: string
    prependIcon?: string
    ariaLabel?: string
    disabled?: boolean
  }>(),
  {
    placeholder: 'انتخاب کنید',
  },
)

const model = defineModel<T | null>({ required: true })

const OPTION_HEIGHT = 44
const MAX_PANEL_HEIGHT = 288

const id = useId()
const listId = `${id}-list`
const optionId = (index: number) => `${id}-option-${index}`

const { root, isOpen, placement, open, close, toggle } = useDropdown(() =>
  Math.min(props.options.length * OPTION_HEIGHT + 8, MAX_PANEL_HEIGHT),
)

const selectedIndex = computed(() =>
  props.options.findIndex((option) => option.value === model.value),
)
const selectedOption = computed(() => props.options[selectedIndex.value])
// the option the keyboard or the mouse is on
const activeIndex = ref(0)

watch(isOpen, async (value) => {
  if (!value) return
  activeIndex.value = Math.max(selectedIndex.value, 0)
  await nextTick()
  scrollToActive()
})

function scrollToActive() {
  document.getElementById(optionId(activeIndex.value))?.scrollIntoView({ block: 'nearest' })
}

function select(index: number) {
  const option = props.options[index]
  if (!option) return
  model.value = option.value
  close()
}

function moveActive(step: number) {
  const last = props.options.length - 1
  activeIndex.value = Math.min(Math.max(activeIndex.value + step, 0), last)
  nextTick(scrollToActive)
}

function onKeydown(event: KeyboardEvent) {
  switch (event.key) {
    case 'ArrowDown':
    case 'ArrowUp':
      event.preventDefault()
      if (!isOpen.value) open()
      else moveActive(event.key === 'ArrowDown' ? 1 : -1)
      break
    case 'Home':
    case 'End':
      if (!isOpen.value) return
      event.preventDefault()
      activeIndex.value = event.key === 'Home' ? 0 : props.options.length - 1
      nextTick(scrollToActive)
      break
    case 'Enter':
    case ' ':
      event.preventDefault()
      if (isOpen.value) select(activeIndex.value)
      else open()
      break
    case 'Escape':
      if (isOpen.value) {
        event.preventDefault()
        close()
      }
      break
    case 'Tab':
      close()
      break
  }
}
</script>

<template>
  <div ref="root" class="relative">
    <label v-if="label" :for="id" class="mb-1.5 block text-sm font-medium text-gray-700">
      {{ label }}
    </label>

    <button
      :id="id"
      :aria-activedescendant="isOpen ? optionId(activeIndex) : undefined"
      :aria-controls="listId"
      :aria-expanded="isOpen"
      :aria-label="ariaLabel"
      :class="disabled && 'pointer-events-none opacity-50'"
      :disabled="disabled"
      aria-haspopup="listbox"
      class="field-box text-start text-sm"
      role="combobox"
      type="button"
      @click="toggle"
      @keydown="onKeydown"
    >
      <Icon v-if="prependIcon" :name="prependIcon" class="shrink-0 text-base text-gray-500" />
      <span :class="!selectedOption && 'text-gray-500'" class="min-w-0 flex-1 truncate">
        {{ selectedOption?.label ?? placeholder }}
      </span>
      <Icon
        :class="isOpen && 'rotate-180'"
        class="shrink-0 text-base text-gray-500 transition-transform"
        name="lucide:chevron-down"
      />
    </button>

    <!-- opens below the field, or above it when there is no space below -->
    <ul
      v-if="isOpen"
      :id="listId"
      :aria-label="label ?? ariaLabel"
      :class="placement === 'top' ? 'bottom-full mb-2' : 'top-full mt-2'"
      class="absolute inset-x-0 z-30 max-h-72 overflow-y-auto overscroll-contain rounded-xl border border-main-border bg-surface p-1 shadow-popover"
      role="listbox"
    >
      <li
        v-for="(option, index) in options"
        :id="optionId(index)"
        :key="option.value"
        :aria-selected="option.value === model"
        :class="[
          option.value === model ? 'bg-primary/10 font-semibold text-primary' : 'text-main-text',
          index === activeIndex && option.value !== model && 'bg-gray-100',
        ]"
        class="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors"
        role="option"
        @click="select(index)"
        @pointermove="activeIndex = index"
      >
        <Icon v-if="option.icon" :name="option.icon" class="shrink-0 text-base" />
        <span class="flex-1">{{ option.label }}</span>
        <Icon v-if="option.value === model" class="shrink-0 text-base" name="lucide:check" />
      </li>
    </ul>
  </div>
</template>
