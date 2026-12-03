<script lang="ts" setup>
import type { IconName } from "@/models/iconName"
import BaseIcon from "@/components/Icons/BaseIcon.vue"
import { computed } from "vue"
import { buttonVariantClasses, iconButtonSizeClasses, type Size } from "./variants"

type IconButtonVariant = "ghost" | "primary"

const props = withDefaults(
  defineProps<{
    icon: IconName
    /** Accessible name (aria-label); icon-only buttons must have one. */
    label: string
    variant?: IconButtonVariant
    size?: Size
    disabled?: boolean
    /** Icon color override for ghost buttons, e.g. `text-ink` on a light toolbar. */
    iconClass?: string
  }>(),
  { variant: "ghost", size: "md" },
)

const emit = defineEmits<{ click: [event: MouseEvent] }>()

const config = computed(() => buttonVariantClasses[props.variant])
</script>

<template>
  <button
    type="button"
    @click="emit('click', $event)"
    :aria-label="label"
    :title="label"
    :disabled="disabled"
    class="inline-flex items-center justify-center rounded-full"
    :class="[
      disabled ? config.disabled : config.enabled,
      disabled ? 'cursor-not-allowed' : 'cursor-pointer',
      iconButtonSizeClasses[size].padding,
    ]"
  >
    <BaseIcon
      :name="icon"
      :class="[
        iconButtonSizeClasses[size].icon,
        iconClass ?? (disabled ? config.disabledIcon : config.icon),
      ]"
    />
  </button>
</template>
