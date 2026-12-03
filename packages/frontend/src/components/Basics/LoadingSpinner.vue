<script lang="ts" setup>
import type { Size } from "./variants"

withDefaults(
  defineProps<{
    size?: Size
    /** `primary` on light surfaces, `on-primary` on primary/danger backgrounds. */
    tone?: "primary" | "on-primary"
  }>(),
  { size: "md", tone: "primary" },
)

const sizeClasses: Record<Size, string> = {
  sm: "size-4 border-2",
  md: "size-5 border-4",
}

const toneClasses = {
  primary: "border-primary",
  "on-primary": "border-on-primary",
} as const
</script>

<template>
  <span
    role="status"
    aria-label="Ladataan"
    class="inline-block shrink-0 animate-spin rounded-full border-t-transparent"
    :class="[sizeClasses[size], toneClasses[tone]]"
  ></span>
</template>
