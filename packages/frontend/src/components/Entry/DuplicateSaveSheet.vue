<script lang="ts" setup>
import BottomSheet from "@/components/Basics/BottomSheet.vue"
import BrandedButton from "@/components/Basics/BrandedButton.vue"
import { authorOf } from "@/composables/useDuplicateSearch"
import type { LibraryItemWithCompletion } from "@/composables/useEventSummary"
import { computed } from "vue"

// Last check on save when the entered item is almost surely one that already exists
const props = defineProps<{
  existing: LibraryItemWithCompletion | undefined
  title: string
  author: string
  isSubmitting: boolean
}>()

const emit = defineEmits<{
  reRead: [item: LibraryItemWithCompletion]
  saveAnyway: []
  close: []
}>()

const isBook = computed(() => props.existing?.kind !== "Game")

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("fi-FI")
}
</script>

<template>
  <BottomSheet
    :open="existing !== undefined"
    title="Tallennetaanko toisena kappaleena?"
    :subtitle="isBook ? 'Kirjastossasi on jo lähes sama kirja.' : 'Kirjastossasi on jo lähes sama peli.'"
    @close="emit('close')"
  >
    <div v-if="existing" class="grid grid-cols-2 gap-2 text-sm">
      <div class="flex min-w-0 flex-col gap-0.5 rounded border border-divider p-2">
        <span class="text-xs font-semibold uppercase tracking-wide text-ink-muted">Olemassa oleva</span>
        <b class="wrap-anywhere">{{ existing.title }}</b>
        <span class="wrap-anywhere">{{ authorOf(existing) }}</span>
        <span class="text-ink-muted">
          {{ existing.lastCompletedAt
            ? `${isBook ? "Luettu" : "Pelattu"} ${formatDate(existing.lastCompletedAt)}`
            : `Lisätty ${formatDate(existing.addedAt)}` }}
        </span>
      </div>
      <div class="flex min-w-0 flex-col gap-0.5 rounded border border-divider p-2">
        <span class="text-xs font-semibold uppercase tracking-wide text-ink-muted">Uusi</span>
        <b class="wrap-anywhere">{{ title }}</b>
        <span class="wrap-anywhere">{{ author }}</span>
      </div>
    </div>
    <template #actions>
      <template v-if="existing">
        <BrandedButton :text="isBook ? 'Lisää lukukerta olemassa olevaan' : 'Lisää pelikerta olemassa olevaan'"
          icon="Plus" :is-pill="true" :bold="true" class="w-full" :disabled="isSubmitting"
          @click="emit('reRead', existing)" />
        <BrandedButton text="Tallenna silti uutena" variant="ghost" :is-pill="true" class="w-full"
          :is-submitting="isSubmitting" :disabled="isSubmitting" @click="emit('saveAnyway')" />
      </template>
    </template>
  </BottomSheet>
</template>
