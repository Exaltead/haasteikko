<script lang="ts" setup>
import type { IconName } from '@/models/iconName';
import BaseIcon from '@/components/Icons/BaseIcon.vue';

defineProps<{
  name: string,
  label: string,
  icon?: IconName
}>()

const model = defineModel()
</script>

<template>
  <div class="flex flex-col gap-2">
    <div class="flex flex-row items-center gap-2">
      <BaseIcon v-if="icon" :name="icon" class="text-primary" />
      <label :for="name"> {{ label }}</label>
    </div>
    <input :id="name" type="text" v-model="model" class="rounded border border-primary bg-surface-muted px-2 py-1" />
  </div>
</template>
