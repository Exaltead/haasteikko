<script setup lang="ts">
import LoadingSpinner from '@/components/Basics/LoadingSpinner.vue'

type AnswerSaveState = 'idle' | 'saving' | 'success' | 'error'

defineProps<{
  state: AnswerSaveState
}>()
</script>

<template>
  <LoadingSpinner v-if="state === 'saving'" size="sm" />
  <span v-else-if="state === 'success'" class="text-success">✓</span>
  <span v-else-if="state === 'error'" class="text-danger">✗</span>
</template>