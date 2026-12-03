<script lang="ts" setup>
import { computed, useId } from "vue"
import { controlBorderClasses, controlClasses, controlSizeClasses, type Size } from "./variants"

const model = defineModel()
const props = withDefaults(
  defineProps<{
    options: { name: string; value: unknown; class?: string }[]
    label?: string
    /** @deprecated use `label` */
    title?: string
    layout?: "inline" | "stacked"
    disabled?: boolean
    size?: Size
  }>(),
  { layout: "inline", size: "md" },
)
const selectId = useId()
const labelText = computed(() => props.label ?? props.title)

const layoutClasses = {
  inline: "flex flex-row gap-4 items-center",
  stacked: "flex flex-col gap-2",
} as const
</script>

<template>
  <div :class="layoutClasses[layout]">
    <label v-if="labelText" :for="selectId" class="font-bold">{{ labelText }}</label>
    <select
      :id="selectId"
      v-model="model"
      :disabled="disabled"
      :class="[controlClasses, controlSizeClasses[size], controlBorderClasses.default]"
    >
      <option
        v-for="option in options"
        :key="option.name"
        :value="option.value"
        :class="option.class"
      >
        {{ option.name }}
      </option>
    </select>
  </div>
</template>
