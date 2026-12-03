<script lang="ts" setup>
import type { IconName } from "@/models/iconName"
import BaseIcon from "@/components/Icons/BaseIcon.vue"

withDefaults(
  defineProps<{
    message: string
    size?: "sm" | "md" | "lg"
    icon?: IconName
  }>(),
  { size: "md" },
)

const textClasses = { sm: "text-sm", md: "text-base", lg: "text-lg" } as const
const iconClasses = { sm: "w-6 h-6", md: "w-8 h-8", lg: "w-12 h-12" } as const
</script>

<template>
  <div class="flex flex-col items-center gap-3 py-8 text-center">
    <BaseIcon v-if="icon" :name="icon" class="text-primary-strong" :class="iconClasses[size]" />
    <p class="text-ink" :class="textClasses[size]">{{ message }}</p>
    <div v-if="$slots.default"><slot></slot></div>
  </div>
</template>
