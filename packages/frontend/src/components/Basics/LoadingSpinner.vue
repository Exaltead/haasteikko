<script lang="ts" setup>
import { computed } from 'vue';

const props = defineProps<{
  backgroundColor?: string
}>()

const spinnerClass = computed(() => {
  const bgColor = props.backgroundColor ? props.backgroundColor : 'bg-primary'

  return `${bgColor} text-ink mr-3 size-5 animate-spin rounded-full border-4 border-on-primary border-t-transparent`
})
</script>

<template>
  <div :class="spinnerClass"></div>

</template>
