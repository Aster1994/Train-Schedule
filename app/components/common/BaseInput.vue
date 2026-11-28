<script lang="ts" setup>
const props = withDefaults(
  defineProps<{
    label?: string
    placeholder?: string
    type?: 'text' | 'search' | 'email' | 'tel' | 'number'
    prependIcon?: string
    appendIcon?: string
    ariaLabel?: string
    // shows a clear button when there is text
    clearable?: boolean
    disabled?: boolean
  }>(),
  {
    type: 'text',
  },
)

const model = defineModel<string>({ required: true })
const id = useId()
</script>

<template>
  <div>
    <label v-if="label" :for="id" class="mb-1.5 block text-sm font-medium text-gray-700">
      {{ label }}
    </label>

    <div :class="disabled && 'pointer-events-none opacity-50'" class="field-box">
      <Icon v-if="prependIcon" :name="prependIcon" class="shrink-0 text-gray-500" size="16" />

      <input
        :id="id"
        v-model="model"
        :aria-label="props.ariaLabel"
        :disabled="disabled"
        :placeholder="placeholder"
        :type="type"
        autocomplete="off"
        class="min-w-0 flex-1 bg-transparent py-2.5 text-base outline-none placeholder:text-gray-500"
      />

      <button
        v-if="clearable && model"
        aria-label="پاک کردن"
        class="grid size-4 shrink-0 place-items-center rounded-full hover:bg-gray-100"
        type="button"
        @click="model = ''"
      >
        <Icon class="text-gray-500" name="lucide:circle-x" size="16" />
      </button>
      <Icon v-else-if="appendIcon" :name="appendIcon" class="shrink-0 text-gray-500" size="16" />
    </div>
  </div>
</template>
