<script lang="ts" setup>
withDefaults(
  defineProps<{
    variant?: "default" | "warm" | "muted"
    padding?: "none" | "sm" | "md"
    /** `card` caps the width at max-w-card on md+ (listing cards); `full` fills the parent. */
    width?: "card" | "full"
  }>(),
  { variant: "default", padding: "md", width: "card" },
)

const variantClasses = {
  default: "bg-surface",
  warm: "bg-surface-warm",
  muted: "bg-surface-muted",
} as const

const paddingClasses = {
  none: "p-0 gap-0",
  sm: "p-2.5 gap-2",
  md: "p-4 gap-3",
} as const

const widthClasses = {
  card: "w-full min-w-[250px] md:max-w-card",
  full: "w-full",
} as const
</script>

<template>
  <div
    class="card flex flex-col"
    :class="[variantClasses[variant], paddingClasses[padding], widthClasses[width]]"
  >
    <div
      v-if="$slots.header"
      class="flex flex-row justify-between items-center gap-2 w-full border-b border-primary pb-2"
    >
      <slot name="header"></slot>
    </div>
    <slot></slot>
    <div v-if="$slots.footer" class="w-full">
      <slot name="footer"></slot>
    </div>
  </div>
</template>
