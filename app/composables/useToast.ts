import type { Toast, ToastType } from '~/types/common'

const MAX_TOASTS = 4

export function useToast() {
  const toasts = useState<Toast[]>('toasts', () => [])

  function remove(id: number) {
    toasts.value = toasts.value.filter((toast) => toast.id !== id)
  }

  function show(type: ToastType, message: string, duration = 5000) {
    const id = Date.now() + Math.random()
    toasts.value = [...toasts.value, { id, type, message }].slice(-MAX_TOASTS)
    if (import.meta.client) setTimeout(() => remove(id), duration)
  }

  return {
    toasts,
    remove,
    success: (message: string) => show('success', message, 3500),
    info: (message: string) => show('info', message),
    warning: (message: string) => show('warning', message),
    error: (message: string) => show('error', message, 7000),
  }
}
