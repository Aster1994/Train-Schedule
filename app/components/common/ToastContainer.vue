<script lang="ts" setup>
import type { ToastType } from '~/types/common'

const { toasts, remove } = useToast()

const styles: Record<ToastType, { icon: string; classes: string }> = {
  success: { icon: 'lucide:circle-check', classes: 'border-success text-success' },
  info: { icon: 'lucide:info', classes: 'border-primary text-primary' },
  warning: { icon: 'lucide:triangle-alert', classes: 'border-warning text-warning' },
  error: { icon: 'lucide:circle-alert', classes: 'border-danger text-danger' },
}
</script>

<template>
  <div
    aria-live="polite"
    class="pointer-events-none fixed inset-x-4 top-4 z-50 flex flex-col gap-2 sm:inset-x-auto sm:start-4 sm:w-96"
  >
    <TransitionGroup class="flex flex-col gap-2" name="toast" tag="div">
      <div
        v-for="toast in toasts"
        :key="toast.id"
        :class="styles[toast.type].classes"
        :role="toast.type === 'error' ? 'alert' : 'status'"
        class="pointer-events-auto flex w-full max-w-md items-start gap-3 rounded-xl border-s-4 bg-surface p-3 shadow-popover ring-1 ring-main-border sm:w-96"
      >
        <button
          aria-label="بستن پیام"
          class="grid size-7 shrink-0 place-items-center rounded-full text-gray-500 hover:bg-gray-100"
          type="button"
          @click="remove(toast.id)"
        >
          <Icon class="text-sm" name="lucide:x" />
        </button>
        <p class="flex-1 text-xs sm:text-sm leading-6 text-main-text">
          {{ toast.message }}
        </p>
        <Icon :name="styles[toast.type].icon" class="mt-0.5 shrink-0 text-2xl" />
      </div>
    </TransitionGroup>
  </div>
</template>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: all 0.2s ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
