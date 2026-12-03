<script lang="ts" setup>
import type { IconName } from "@/models/iconName"
import BaseIcon from "@/components/Icons/BaseIcon.vue"
import type { Size } from "./variants"

withDefaults(
  defineProps<{
    /** Visible label text. With only an `icon`, `label` is still used as the accessible name. */
    label?: string
    icon?: IconName
    /** Hide the text label visually (e.g. icon-only filters); it stays the accessible name. */
    hideLabel?: boolean
    disabled?: boolean
    size?: Size
  }>(),
  { size: "md" },
)

const model = defineModel<boolean>({ default: false })

const boxClasses: Record<Size, string> = { sm: "w-4 h-4", md: "w-5 h-5" }
const textClasses: Record<Size, string> = { sm: "text-sm", md: "text-base" }
</script>

<template>
  <label
    class="inline-flex flex-row items-center gap-2"
    :class="[disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer', textClasses[size]]"
  >
    <input
      v-model="model"
      type="checkbox"
      :disabled="disabled"
      class="accent-primary"
      :class="[boxClasses[size], disabled ? 'cursor-not-allowed' : 'cursor-pointer']"
    />
    <BaseIcon v-if="icon" :name="icon" class="text-primary-strong" :class="boxClasses[size]" />
    <span v-if="label" :class="hideLabel ? 'sr-only' : ''">{{ label }}</span>
    <slot></slot>
  </label>
</template>
