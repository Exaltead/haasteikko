<script lang="ts" setup>
import { TabGroup, TabList, Tab, TabPanels, TabPanel } from '@headlessui/vue'

withDefaults(defineProps<{
  tab1Label: string
  tab2Label: string
  defaultIndex?: number
}>(), {
  defaultIndex: 0,
})

const emit = defineEmits<{
  (e: "change", index: number): void
}>()

function makeTabStyle(selected: boolean) {
  return selected
    ? "bg-primary text-on-primary"
    : "bg-transparent text-ink hover:bg-primary/10"
}
</script>

<template>
  <TabGroup as="div" class="w-full" :default-index="defaultIndex"
    @change="(index: number) => emit('change', index)">
    <TabList as="div"
      class="bg-surface-warm border-b border-primary/20 h-[50px] md:h-[72px] flex flex-row items-center justify-between gap-4 md:gap-8">
        <!-- First Tab -->
        <div class="flex flex-1 justify-center items-center h-full">
          <Tab v-slot="{ selected }">
            <button :class="makeTabStyle(selected)"
              class="px-3 py-1 md:px-6 md:py-3 rounded text-sm md:text-base whitespace-nowrap">
              <span>{{ tab1Label }}</span>
            </button>
          </Tab>
        </div>

        <!-- Vertical Divider -->
        <div class="h-full w-px bg-primary/50"></div>

        <!-- Second Tab -->
        <div class="flex flex-1 justify-center items-center h-full">
          <Tab v-slot="{ selected }">
            <button :class="makeTabStyle(selected)"
              class="px-3 py-1 md:px-6 md:py-3 rounded text-sm md:text-base whitespace-nowrap">
              <span>{{ tab2Label }}</span>
            </button>
          </Tab>
        </div>
    </TabList>

    <TabPanels class="bg-surface">
      <TabPanel>
        <slot name="tab1"></slot>
      </TabPanel>

      <TabPanel>
        <slot name="tab2"></slot>
      </TabPanel>
    </TabPanels>
  </TabGroup>
</template>
