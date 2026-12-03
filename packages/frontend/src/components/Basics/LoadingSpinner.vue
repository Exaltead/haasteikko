<script lang="ts" setup>
import type { Size } from "./variants"

withDefaults(
  defineProps<{
    size?: Size
    /** `primary` on light surfaces, `on-primary` / `on-danger` on those backgrounds. */
    tone?: "primary" | "on-primary" | "on-danger"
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
  "on-danger": "border-on-danger",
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
