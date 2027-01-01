<script lang="ts" setup>
import BottomSheet from "@/components/Basics/BottomSheet.vue"
import BrandedButton from "@/components/Basics/BrandedButton.vue"
import IconedText from "@/components/Basics/IconedText.vue"
import StatusBadge from "@/components/Basics/StatusBadge.vue"
import type { LibraryItem } from "@/models/LibraryItem"
import type { Challenge } from "@/models/challenge"
import type { Event } from "@/models/Event"
import { computed } from "vue"

// Details of an existing item the user tapped in the duplicate suggestions, so they can tell
// whether it's the one they're adding
const props = defineProps<{
  item: LibraryItem | undefined
  events: Event[]
  challenges: Challenge[]
}>()

const emit = defineEmits<{
  reRead: [item: LibraryItem]
  open: [item: LibraryItem]
  reject: [item: LibraryItem]
  close: []
}>()

const isBook = computed(() => props.item?.kind !== "Game")

const itemEvents = computed(() =>
  props.events
    .filter((event) => event.itemId === props.item?.id)
    .sort((a, b) => b.completedAt.localeCompare(a.completedAt)),
)

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("fi-FI")
}

function challengeNames(event: Event): string[] {
  return event.activatedChallengeIds
    .map((id) => props.challenges.find((challenge) => challenge.id === id)?.name)
    .filter((name): name is string => name !== undefined)
}
</script>

<template>
  <BottomSheet
    :open="item !== undefined"
    :title="item ? `${item.title} on jo kirjastossasi` : ''"
    :subtitle="item ? `Lisätty ${formatDate(item.addedAt)}` : undefined"
    @close="emit('close')"
  >
    <template v-if="item">
      <div class="flex flex-col gap-1 text-sm">
        <IconedText v-if="item.kind === 'Book'" :text="item.author" icon-name="Author" :heading="false" />
        <IconedText v-if="item.kind === 'Book' && item.translator" :text="item.translator"
          icon-name="Translator" :heading="false" />
        <IconedText v-if="item.kind === 'Game'" :text="item.creator" icon-name="Author" :heading="false" />
      </div>
      <div class="rounded border border-divider overflow-hidden text-sm">
        <div class="bg-surface-muted px-3 py-1.5 text-xs font-semibold text-ink-muted">
          <template v-if="itemEvents.length > 0">
            {{ isBook ? "Luettu" : "Pelattu" }} {{ itemEvents.length }}
            {{ itemEvents.length === 1 ? "kerran" : "kertaa" }}
          </template>
          <template v-else>Ei tapahtumia</template>
        </div>
        <ul class="max-h-36 overflow-y-auto">
          <li v-for="event in itemEvents" :key="event.id"
            class="flex flex-row flex-wrap items-center justify-between gap-2 border-t border-divider px-3 py-1.5 tabular-nums">
            <span>{{ formatDate(event.completedAt) }}</span>
            <span class="flex flex-row flex-wrap justify-end gap-1">
              <StatusBadge v-for="name in challengeNames(event)" :key="name" tone="success" size="sm">
                {{ name }}
              </StatusBadge>
            </span>
          </li>
        </ul>
      </div>
    </template>
    <template #actions>
      <template v-if="item">
        <BrandedButton :text="isBook ? 'Luin tämän uudelleen' : 'Pelasin tämän uudelleen'" icon="Plus"
          :is-pill="true" :bold="true" class="w-full" @click="emit('reRead', item)" />
        <BrandedButton :text="isBook ? 'Avaa kirja' : 'Avaa peli'" variant="secondary" :is-pill="true"
          class="w-full" @click="emit('open', item)" />
        <BrandedButton :text="isBook ? 'Tämä on eri kirja' : 'Tämä on eri peli'" variant="ghost"
          :is-pill="true" class="w-full" @click="emit('reject', item)" />
      </template>
    </template>
  </BottomSheet>
</template>
