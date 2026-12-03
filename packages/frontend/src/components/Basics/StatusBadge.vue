<script lang="ts" setup>
import { toneBadgeClasses, toneDotClasses, type Size, type Tone } from "./variants"

withDefaults(
  defineProps<{
    tone?: Tone
    /** Render only a small colored dot (pass `label` for screen readers). */
    dot?: boolean
    label?: string
    size?: Size
  }>(),
  { tone: "neutral", size: "md" },
)

const sizeClasses: Record<Size, string> = {
  sm: "text-xs px-1.5 py-0",
  md: "text-sm px-2 py-0.5",
}
const dotSizeClasses: Record<Size, string> = { sm: "h-1.5 w-1.5", md: "h-2 w-2" }
</script>

<template>
  <span
    v-if="dot"
    class="inline-block shrink-0 rounded-full"
    :class="[toneDotClasses[tone], dotSizeClasses[size]]"
    :role="label ? 'img' : undefined"
    :aria-label="label"
    :aria-hidden="label ? undefined : true"
  />
  <span
    v-else
    class="inline-flex items-center gap-1 rounded-full border whitespace-nowrap"
    :class="[toneBadgeClasses[tone], sizeClasses[size]]"
  >
    <slot>{{ label }}</slot>
  </span>
</template>
