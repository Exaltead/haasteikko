<script lang="ts" setup>
import type { IconName } from "@/models/iconName"
import BaseIcon from "@/components/Icons/BaseIcon.vue"
import { computed } from "vue"
import LoadingSpinner from "./LoadingSpinner.vue"
import {
  buttonSizeClasses,
  buttonVariantClasses,
  iconButtonSizeClasses,
  type ButtonVariant,
  type Size,
} from "./variants"

const props = withDefaults(
  defineProps<{
    /** Legacy click handler prop; listening with `@click` works the same. */
    onClick?: () => void
    text?: string
    isSubmitting?: boolean
    icon?: IconName
    disabled?: boolean
    variant?: ButtonVariant
    size?: Size
    isPill?: boolean
    bold?: boolean
    type?: "button" | "submit"
  }>(),
  { variant: "primary", size: "md", type: "button" },
)

const variantConfig = computed(() => buttonVariantClasses[props.variant])
const isIconOnly = computed(() => Boolean(props.icon && !props.text))

const buttonClasses = computed(() => {
  const sizes = buttonSizeClasses[props.size]
  return [
    props.disabled ? variantConfig.value.disabled : variantConfig.value.enabled,
    props.disabled ? "cursor-not-allowed" : "cursor-pointer",
    props.isPill ? "rounded-full" : "rounded",
    isIconOnly.value && props.isPill ? iconButtonSizeClasses[props.size].padding : sizes.padding,
    sizes.text,
    props.bold ? "font-bold" : "",
  ]
})

const iconClasses = computed(() => [
  isIconOnly.value && props.isPill
    ? iconButtonSizeClasses[props.size].icon
    : buttonSizeClasses[props.size].icon,
  props.disabled ? variantConfig.value.disabledIcon : variantConfig.value.icon,
])

const spinnerTone = {
  primary: "on-primary",
  secondary: "primary",
  ghost: "primary",
  danger: "on-danger",
} as const
</script>

<template>
  <button :class="buttonClasses" :type="type" :disabled="disabled" @click="onClick?.()">
    <div class="flex flex-row gap-1 items-center justify-center">
      <LoadingSpinner
        v-if="isSubmitting"
        :size="size"
        :tone="spinnerTone[variant]"
      />
      <BaseIcon v-else-if="icon" :name="icon" :class="iconClasses" />
      <span v-if="text" class="text-nowrap text-center">{{ text }}</span>
    </div>
  </button>
</template>
