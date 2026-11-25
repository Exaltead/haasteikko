<script lang="ts" setup>
defineProps<{
  /** Show a close button that emits `dismiss`. */
  dismissible?: boolean
}>()

defineEmits<{ dismiss: [] }>()
</script>

<template>
  <div
    role="alert"
    class="flex flex-row items-start justify-between gap-2 bg-danger-subtle border
      border-danger-border text-danger px-4 py-2 rounded"
  >
    <span><slot></slot></span>
    <button
      v-if="dismissible"
      type="button"
      class="font-bold cursor-pointer"
      aria-label="Sulje"
      @click="$emit('dismiss')"
    >×</button>
  </div>
</template>
