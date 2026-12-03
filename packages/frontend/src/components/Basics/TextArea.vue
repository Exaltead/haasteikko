<script lang="ts" setup>
import type { IconName } from "@/models/iconName"
import BaseIcon from "@/components/Icons/BaseIcon.vue"
import { computed, ref, useId } from "vue"
import { controlBorderClasses, controlClasses, controlSizeClasses, type Size } from "./variants"

const props = withDefaults(
  defineProps<{
    /** Visible label; when omitted pass `aria-label` instead. */
    label?: string
    name?: string
    icon?: IconName
    rows?: number
    placeholder?: string
    required?: boolean
    disabled?: boolean
    readonly?: boolean
    monospace?: boolean
    error?: string
    size?: Size
  }>(),
  { rows: 4, size: "md" },
)

defineOptions({ inheritAttrs: false })

const model = defineModel<string>()
const generatedId = useId()
const inputId = computed(() => props.name ?? generatedId)
const errorId = computed(() => `${inputId.value}-error`)

const textarea = ref<HTMLTextAreaElement>()
defineExpose({ textarea })
</script>

<template>
  <div class="flex flex-col gap-2">
    <div v-if="label" class="flex flex-row items-center gap-2">
      <BaseIcon v-if="icon" :name="icon" class="text-primary-strong" />
      <label :for="inputId">{{ label }}</label>
    </div>
    <textarea
      :id="inputId"
      ref="textarea"
      v-model="model"
      v-bind="$attrs"
      :rows="rows"
      :placeholder="placeholder"
      :required="required"
      :disabled="disabled"
      :readonly="readonly"
      :aria-invalid="error ? true : undefined"
      :aria-describedby="error ? errorId : undefined"
      class="w-full"
      :class="[
        controlClasses,
        controlSizeClasses[size],
        error ? controlBorderClasses.error : controlBorderClasses.default,
        monospace ? 'font-mono' : '',
      ]"
    ></textarea>
    <span v-if="error" :id="errorId" class="text-sm text-danger">{{ error }}</span>
  </div>
</template>
