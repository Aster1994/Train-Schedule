<template>
  <header
    class="sticky top-0 z-20 border-b border-main-border bg-surface/90 pt-[env(safe-area-inset-top)] backdrop-blur"
  >
    <div class="container-main flex items-center justify-between py-2.5">
      <NuxtLink class="flex items-center gap-3 rounded-lg" to="/">
        <NuxtImg
          alt=""
          class="size-10"
          fetchpriority="high"
          height="40"
          preload
          src="/assets/images/logo.svg"
          width="40"
        />
        <span class="text-lg font-bold md:text-xl">بلیط قطار</span>
      </NuxtLink>

      <ThemeToggle />
    </div>
  </header>
</template>
