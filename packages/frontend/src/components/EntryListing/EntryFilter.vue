<script lang="ts" setup>
import { computed } from "vue"
import BrandedSelect from "@/components/Basics/BrandedSelect.vue"
import CheckboxInput from "@/components/Basics/CheckboxInput.vue"
import type { YearFilterOption, EntryTypeFilter } from "@/api/preferencesApiClient"

const props = defineProps<{
  availableYears: number[]
}>()

const yearFilter = defineModel<YearFilterOption>("yearFilter", { required: true })
const typeFilter = defineModel<EntryTypeFilter[]>("typeFilter", { required: true })

const currentYear = new Date().getFullYear()

const yearFilterOptions = computed(() => {
  const options: { name: string; value: YearFilterOption }[] = [{ name: "Kaikki", value: "all" }]

  // Always include current year first
  options.push({ name: `Nykyinen(${currentYear})`, value: currentYear })

  // Add other years from library (excluding current year to avoid duplicate)
  for (const year of props.availableYears) {
    if (year !== currentYear) {
      options.push({ name: String(year), value: year })
    }
  }

  return options
})

function isTypeSelected(type: EntryTypeFilter): boolean {
  return typeFilter.value.includes(type)
}

function toggleType(type: EntryTypeFilter): void {
  if (isTypeSelected(type)) {
    typeFilter.value = typeFilter.value.filter((t) => t !== type)
  } else {
    typeFilter.value = [...typeFilter.value, type]
  }
}
</script>

<template>
  <div class="flex flex-col gap-2 px-4 md:px-15 py-2 bg-surface-warm">
    <BrandedSelect v-model="yearFilter" :options="yearFilterOptions" label="Vuosi" />

    <div class="flex flex-row gap-4">
      <CheckboxInput
        :model-value="isTypeSelected('Book')"
        label="Kirjat"
        icon="Book"
        hide-label
        @update:model-value="toggleType('Book')"
      />
      <CheckboxInput
        :model-value="isTypeSelected('Game')"
        label="Pelit"
        icon="Game"
        hide-label
        @update:model-value="toggleType('Game')"
      />
    </div>
  </div>
</template>
