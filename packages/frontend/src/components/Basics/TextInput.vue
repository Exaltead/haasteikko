<script lang="ts" setup>
import type { IconName } from "@/models/iconName"
import BaseIcon from "@/components/Icons/BaseIcon.vue"
import { computed, useId } from "vue"
import { controlBorderClasses, controlClasses, controlSizeClasses, type Size } from "./variants"

const props = withDefaults(
  defineProps<{
    label: string
    /** Used as the input id; a generated id is used when omitted. */
    name?: string
    icon?: IconName
    type?: "text" | "number" | "search"
    placeholder?: string
    required?: boolean
    disabled?: boolean
    /** Error message shown under the field; also switches the border to the danger tone. */
    error?: string
    size?: Size
  }>(),
  { type: "text", size: "md" },
)

const model = defineModel<string | number | null>()
const generatedId = useId()
const inputId = computed(() => props.name ?? generatedId)
const errorId = computed(() => `${inputId.value}-error`)
</script>

<template>
  <div class="flex flex-col gap-2">
    <div class="flex flex-row items-center gap-2">
      <BaseIcon v-if="icon" :name="icon" class="text-primary-strong" />
      <label :for="inputId">{{ label }}</label>
    </div>
    <input
      :id="inputId"
      v-model="model"
      :type="type"
      :placeholder="placeholder"
      :required="required"
      :disabled="disabled"
      :aria-invalid="error ? true : undefined"
      :aria-describedby="error ? errorId : undefined"
      :class="[
        controlClasses,
        controlSizeClasses[size],
        error ? controlBorderClasses.error : controlBorderClasses.default,
      ]"
    />
    <span v-if="error" :id="errorId" class="text-sm text-danger">{{ error }}</span>
  </div>
</template>
