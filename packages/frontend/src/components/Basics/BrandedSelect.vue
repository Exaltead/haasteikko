<script lang="ts" setup>
import { useId } from "vue"

const model = defineModel()
const { options, disabled } = defineProps<{
  options: { name: string; value: unknown; class?: string }[]
  title?: string
  disabled?: boolean
}>()
const selectId = useId()


</script>

<template>
  <div class="flex flex-row gap-4 items-center">
    <label v-if="title" :for="selectId" class="font-bold">{{ title }}</label>
    <select :id="selectId" v-model="model" :disabled="disabled" class="rounded border-primary border-1 px-2 py-1 bg-surface-muted disabled:opacity-50 disabled:cursor-not-allowed">
      <option v-for="option in options" :key="option.name" :value="option.value" :class="option.class">
        {{ option.name }}
      </option>
    </select>
  </div>
</template>
