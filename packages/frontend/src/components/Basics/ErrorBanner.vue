<script lang="ts" setup>
import IconButton from "./IconButton.vue"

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
    <IconButton
      v-if="dismissible"
      icon="Cross"
      label="Sulje"
      size="sm"
      icon-class="text-danger"
      @click="$emit('dismiss')"
    />
  </div>
</template>
