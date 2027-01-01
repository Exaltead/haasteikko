<script lang="ts" setup>
import BaseIcon from "@/components/Icons/BaseIcon.vue"
import { authorOf } from "@/composables/useDuplicateSearch"
import type { LibraryItemWithCompletion } from "@/composables/useEventSummary"
import { highlightMatches } from "@/utils/fuzzyMatch"
import { computed } from "vue"

// Existing items that look like the one being typed, shown right under the name field
const props = defineProps<{
  suggestions: LibraryItemWithCompletion[]
  query: string
}>()

const emit = defineEmits<{
  select: [item: LibraryItemWithCompletion]
  dismiss: []
}>()

const completedVerb = computed(() =>
  props.suggestions[0]?.kind === "Game" ? "pelattu" : "luettu",
)

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("fi-FI")
}

function details(item: LibraryItemWithCompletion): string {
  const parts = [authorOf(item)]
  if (item.lastCompletedAt) parts.push(`${completedVerb.value} ${formatDate(item.lastCompletedAt)}`)
  return parts.filter(Boolean).join(" · ")
}
</script>

<template>
  <div>
    <p class="sr-only" aria-live="polite">
      {{ suggestions.length > 0 ? `Kirjastossasi on jo ${suggestions.length} samankaltaista` : "" }}
    </p>
    <div
      v-if="suggestions.length > 0"
      data-testid="duplicate-suggestions"
      class="flex flex-col rounded-b border border-t-0 border-warning bg-warning-subtle"
    >
      <div class="flex flex-row items-center gap-1.5 px-3 py-2 text-sm font-semibold text-warning">
        <BaseIcon name="Warning" class="w-4 h-4" />
        Kirjastossasi on jo samankaltaisia ({{ suggestions.length }})
      </div>
      <ul>
        <li v-for="item in suggestions" :key="item.id" class="border-t border-divider">
          <button
            type="button"
            class="flex w-full min-h-11 flex-row items-center justify-between gap-2 bg-surface px-3
              py-2 text-left hover:bg-primary-subtle focus-visible:outline-2
              focus-visible:outline-primary-strong cursor-pointer"
            @click="emit('select', item)"
          >
            <span class="flex min-w-0 flex-col">
              <span class="font-semibold">
                <template v-for="(segment, i) in highlightMatches(item.title, query)" :key="i">
                  <mark v-if="segment.match" class="rounded-sm bg-primary-subtle text-primary-strong">{{
                    segment.text }}</mark>
                  <template v-else>{{ segment.text }}</template>
                </template>
              </span>
              <span class="text-xs text-ink-muted">{{ details(item) }}</span>
            </span>
            <BaseIcon name="ChevronRight" class="w-6 h-6 shrink-0 text-primary-strong" />
          </button>
        </li>
      </ul>
      <div class="rounded-b border-t border-divider bg-surface px-3 py-2 text-sm text-ink-muted">
        Ei mikään näistä?
        <button
          type="button"
          class="text-primary-strong underline underline-offset-2 cursor-pointer"
          @click="emit('dismiss')"
        >
          Jatka uutena
        </button>
      </div>
    </div>
  </div>
</template>
