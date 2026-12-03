<script lang="ts" setup>
import type { IconName } from "@/models/iconName"
import BaseIcon from "@/components/Icons/BaseIcon.vue"
import BrandedButton from "./BrandedButton.vue"

withDefaults(
  defineProps<{
    title: string
    subtitle?: string
    /** Media/type icon shown before the title. */
    icon?: IconName
    sticky?: boolean
    /** Back handler; listen with `@back`. The back button is shown only when it is set. */
    onBack?: () => void
  }>(),
  { sticky: true },
)
</script>

<template>
  <header
    class="flex items-center justify-between gap-2 w-full p-2 md:px-6 md:py-4 border-b
      border-primary bg-surface"
    :class="sticky ? 'sticky top-0 z-10' : ''"
  >
    <div class="flex flex-1 basis-0 min-w-fit justify-start">
      <slot name="start">
        <BrandedButton
          v-if="onBack"
          icon="Back"
          aria-label="Takaisin"
          data-testid="back-button"
          class="ml-2 md:ml-0"
          @click="onBack"
        />
      </slot>
    </div>

    <div class="flex flex-col items-center min-w-0 text-center">
      <div class="flex items-center gap-2">
        <BaseIcon v-if="icon" :name="icon" class="w-6 h-6 md:w-8 md:h-8 text-primary-strong" />
        <h1 class="text-lg md:text-xl font-bold whitespace-normal">{{ title }}</h1>
      </div>
      <span v-if="subtitle" class="text-sm text-ink-muted">{{ subtitle }}</span>
    </div>

    <div class="flex flex-1 basis-0 min-w-fit justify-end">
      <slot name="end"></slot>
    </div>
  </header>
</template>
