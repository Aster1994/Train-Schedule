<script lang="ts" setup>
import type { ButtonSize, ButtonVariant } from '~/types/common'

withDefaults(
  defineProps<{
    variant?: ButtonVariant
    size?: ButtonSize
    type?: 'button' | 'submit'
    prependIcon?: string
    appendIcon?: string
    ariaLabel?: string
    loading?: boolean
    disabled?: boolean
    block?: boolean
    iconOnly?: boolean
  }>(),
  {
    variant: 'primary',
    size: 'md',
    type: 'button',
  },
)

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-on-primary shadow-sm hover:bg-primary-hover',
  secondary: 'bg-secondary/10 text-secondary hover:bg-secondary/20',
  outline: 'border border-main-border bg-surface text-main-text hover:bg-gray-100',
  ghost: 'text-gray-700 hover:bg-gray-100 hover:shadow-sm',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-9 px-3 text-xs',
  md: 'h-11 px-4 text-sm',
  lg: 'h-12 px-6 text-base',
}

const iconOnlySizeClasses: Record<ButtonSize, string> = {
  sm: 'size-9',
  md: 'size-11',
  lg: 'size-12',
}
</script>

<template>
  <button
    :aria-busy="loading || undefined"
    :aria-label="ariaLabel"
    :class="[
      variantClasses[variant],
      iconOnly ? iconOnlySizeClasses[size] : sizeClasses[size],
      block && 'w-full',
    ]"
    :disabled="disabled"
    :type="type"
    class="inline-flex select-none items-center justify-center gap-2 rounded-xl font-semibold transition-colors disabled:pointer-events-none disabled:opacity-50"
  >
    <Icon v-if="loading" class="animate-spin" name="lucide:loader-circle" size="18" />
    <Icon v-else-if="prependIcon" :name="prependIcon" size="20" />
    <slot />
    <Icon v-if="appendIcon" :name="appendIcon" size="20" />
  </button>
</template>
