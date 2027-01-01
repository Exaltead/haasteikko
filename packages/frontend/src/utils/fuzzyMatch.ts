// Fuzzy matching of library items by name, used to warn about likely duplicates while a new item
// is being added. Runs in memory over the user's whole library, which is at most a few thousand
// items, so plain trigram sets are fast enough.

/** Lowercases, folds diacritics (ä -> a) and collapses punctuation/whitespace to single spaces. */
export function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()
}

function trigrams(normalized: string): Set<string> {
  const padded = `  ${normalized} `
  const grams = new Set<string>()
  for (let i = 0; i < padded.length - 2; i++) {
    grams.add(padded.slice(i, i + 3))
  }
  return grams
}

function intersectionSize(a: Set<string>, b: Set<string>): number {
  let count = 0
  for (const gram of a) {
    if (b.has(gram)) count++
  }
  return count
}

/** Dice coefficient of the trigram sets: 1 for identical strings, 0 for nothing in common. */
function dice(a: string, b: string): number {
  if (a.length === 0 || b.length === 0) return 0
  const ga = trigrams(a)
  const gb = trigrams(b)
  return (2 * intersectionSize(ga, gb)) / (ga.size + gb.size)
}

/** Share of the query's trigrams found in the target; suits a query that is still being typed. */
function containment(query: string, target: string): number {
  if (query.length === 0) return 0
  const gq = trigrams(query)
  return intersectionSize(gq, trigrams(target)) / gq.size
}

function tokenMatches(queryToken: string, targetToken: string): boolean {
  return targetToken.startsWith(queryToken) || dice(queryToken, targetToken) >= 0.5
}

/** Share of query words that start a target word, or nearly match one (typos). */
function tokenScore(query: string, target: string): number {
  const queryTokens = query.split(" ")
  const targetTokens = target.split(" ")
  const matched = queryTokens.filter((q) => targetTokens.some((t) => tokenMatches(q, t)))
  return matched.length / queryTokens.length
}

/**
 * How well a partially typed name matches an existing name, between 0 and 1. Weighs "the target
 * contains what was typed so far" most, so "kuolleet siel" scores high against "Kuolleet sielut".
 */
export function nameSimilarity(query: string, target: string): number {
  const q = normalize(query)
  const t = normalize(target)
  if (q.length === 0 || t.length === 0) return 0
  if (q === t) return 1
  return 0.5 * containment(q, t) + 0.3 * tokenScore(q, t) + 0.2 * dice(q, t)
}

/** True when any word of one name equals a word of the other ("Gogol" vs "Nikolai Gogol"). */
export function authorsOverlap(a: string, b: string): boolean {
  const tokensA = normalize(a).split(" ").filter((t) => t.length > 1)
  const tokensB = new Set(normalize(b).split(" "))
  return tokensA.some((t) => tokensB.has(t))
}

/**
 * Whether a fully entered name (and author) is almost certainly an item that already exists.
 * Stricter than the typing-time suggestions, since it interrupts the save.
 */
export function isLikelySameItem(
  title: string,
  author: string,
  existingTitle: string,
  existingAuthor: string,
): boolean {
  const t = normalize(title)
  const e = normalize(existingTitle)
  if (t.length === 0) return false
  if (t === e) return true
  const titleDice = dice(t, e)
  if (titleDice >= 0.8) return true
  return titleDice >= 0.6 && author.trim().length > 0 && authorsOverlap(author, existingAuthor)
}

export type HighlightSegment = { text: string; match: boolean }

/** Splits a title into segments, marking word prefixes that match a word of the query. */
export function highlightMatches(title: string, query: string): HighlightSegment[] {
  const queryTokens = normalize(query).split(" ").filter((t) => t.length > 0)
  const segments: HighlightSegment[] = []
  for (const part of title.split(/(\s+)/)) {
    const normalizedPart = normalize(part)
    const token = queryTokens
      .filter((q) => normalizedPart.startsWith(q))
      .sort((a, b) => b.length - a.length)[0]
    if (token && part.trim().length > 0) {
      // Folding diacritics keeps the character count, so the prefix length carries over
      const offset = part.search(/[\p{L}\p{N}]/u)
      segments.push({ text: part.slice(0, offset), match: false })
      segments.push({ text: part.slice(offset, offset + token.length), match: true })
      segments.push({ text: part.slice(offset + token.length), match: false })
    } else {
      segments.push({ text: part, match: false })
    }
  }
  return segments.filter((s) => s.text.length > 0)
}
