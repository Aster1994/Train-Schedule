<script lang="ts" setup>
import type { TrainOption } from '~/types/train'

defineProps<{
  options: TrainOption[]
}>()

const emit = defineEmits<{
  select: [option: TrainOption]
}>()
</script>

<template>
  <ul class="grid gap-4">
    <TicketCard
      v-for="option in options"
      :key="option.id"
      :option="option"
      @select="emit('select', $event)"
    />
  </ul>
</template>
