<script setup lang="ts">
import type { IconName } from '@/models/iconName';
import BaseIcon from '@/components/Icons/BaseIcon.vue';


defineProps<{ text: string, iconName: IconName, heading: boolean }>();

</script>

<template>

  <div class="flex flex-row items-center justify-start gap-2">
    <BaseIcon :name="iconName" class="text-primary-strong"/>
    <div v-if="heading" class="text-ink text-lg font-bold wrap-anywhere">
      {{ text }}
    </div>
    <div v-else class="text-ink text-sm font-normal wrap-anywhere">
      {{ text }}
    </div>
  </div>

</template>
