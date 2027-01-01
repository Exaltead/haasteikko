import { computed, ref, watch, type Ref } from "vue"
import type { LibraryItem } from "@/models/LibraryItem"
import type { LibraryItemWithCompletion } from "@/composables/useEventSummary"
import { isLikelySameItem, nameSimilarity, normalize, authorsOverlap } from "@/utils/fuzzyMatch"

const MIN_QUERY_LENGTH = 3
const MAX_SUGGESTIONS = 3
const MIN_SCORE = 0.45
const AUTHOR_BOOST = 0.15
const DEBOUNCE_MS = 150

export function authorOf(item: LibraryItem): string {
  return item.kind === "Book" ? item.author : item.creator
}

/**
 * Finds existing library items that look like the one being added: ranked suggestions while the
 * name is typed, and the single most likely duplicate to confirm on save.
 */
export function useDuplicateSearch(
  items: Ref<LibraryItemWithCompletion[]>,
  kind: Ref<LibraryItem["kind"]>,
  title: Ref<string>,
  author: Ref<string>,
) {
  // Items the user said are different ("Tämä on eri kirja", or "Jatka uutena" for all shown)
  const rejectedIds = ref(new Set<string>())
  // Query at the time "Jatka uutena" was pressed; the panel stays hidden while the user keeps
  // typing on from it, and comes back once the name is edited into something else
  const dismissedQuery = ref<string | null>(null)

  const debouncedTitle = ref(title.value)
  let timer: ReturnType<typeof setTimeout> | undefined
  watch(title, (value) => {
    clearTimeout(timer)
    timer = setTimeout(() => (debouncedTitle.value = value), DEBOUNCE_MS)
  })

  const candidates = computed(() =>
    items.value.filter((item) => item.kind === kind.value && !rejectedIds.value.has(item.id)),
  )

  const suggestions = computed<LibraryItemWithCompletion[]>(() => {
    const query = normalize(debouncedTitle.value)
    if (query.length < MIN_QUERY_LENGTH) return []
    if (dismissedQuery.value !== null && query.startsWith(dismissedQuery.value)) return []

    return candidates.value
      .map((item) => {
        let score = nameSimilarity(query, item.title)
        if (author.value.trim() && authorsOverlap(author.value, authorOf(item))) {
          score += AUTHOR_BOOST
        }
        return { item, score }
      })
      .filter(({ score }) => score >= MIN_SCORE)
      .sort((a, b) => b.score - a.score)
      .slice(0, MAX_SUGGESTIONS)
      .map(({ item }) => item)
  })

  /** The existing item to ask about on save, if the entered name is almost surely a duplicate. */
  const likelyDuplicate = computed<LibraryItemWithCompletion | undefined>(() =>
    candidates.value.find((item) =>
      isLikelySameItem(title.value, author.value, item.title, authorOf(item)),
    ),
  )

  function reject(itemId: string) {
    rejectedIds.value = new Set([...rejectedIds.value, itemId])
  }

  function dismissSuggestions() {
    for (const item of suggestions.value) reject(item.id)
    dismissedQuery.value = normalize(debouncedTitle.value)
  }

  watch(debouncedTitle, (value) => {
    if (dismissedQuery.value !== null && !normalize(value).startsWith(dismissedQuery.value)) {
      dismissedQuery.value = null
    }
  })

  return { suggestions, likelyDuplicate, reject, dismissSuggestions, query: debouncedTitle }
}
