<script setup lang="ts">
import BaseIcon from "@/components/Icons/BaseIcon.vue"

const searchQuery = defineModel<string>({ default: "" })
</script>

<template>
  <div
    class="flex flex-row items-center flex-1 md:flex-initial md:min-w-64 border border-strong rounded-full bg-surface px-3 py-1"
  >
    <BaseIcon name="Search" class="w-5 h-5 text-primary-strong shrink-0" />
    <input
      v-model="searchQuery"
      type="text"
      placeholder="Hae..."
      class="flex-1 ml-2 outline-none bg-transparent text-sm"
    />
  </div>
</template>
