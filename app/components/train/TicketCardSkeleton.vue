<template>
  <ul class="grid gap-4 2xl:grid-cols-2" aria-hidden="true">
    <li
      v-for="n in 4"
      :key="n"
      class="card flex animate-pulse flex-col overflow-hidden md:flex-row"
    >
      <div class="flex-1 space-y-4 p-5">
        <div class="flex items-center gap-3">
          <div class="size-11 rounded-xl bg-gray-100" />
          <div class="space-y-2">
            <div class="h-4 w-32 rounded bg-gray-100" />
            <div class="h-3 w-20 rounded bg-gray-100" />
          </div>
        </div>
        <div class="h-12 rounded bg-gray-100" />
        <div class="flex gap-2">
          <div class="h-6 w-20 rounded-full bg-gray-100" />
          <div class="h-6 w-16 rounded-full bg-gray-100" />
        </div>
      </div>
      <div class="space-y-3 border-t border-dashed border-main-border p-5 md:w-60">
        <div class="h-7 w-28 rounded bg-gray-100" />
        <div class="h-11 rounded-xl bg-gray-100" />
      </div>
    </li>
  </ul>
</template>
