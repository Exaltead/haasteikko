<script lang="ts" setup>
import { useChallengeApi } from "@/api/challengeApiClient"
import { useLibraryApi } from "@/api/libraryApiClient"
import { useSolutionsApi } from "@/api/solutionsApiClient"
import PageHeader from "@/components/Basics/PageHeader.vue"
import BrandedButton from "@/components/Basics/BrandedButton.vue"
import ResponsiveCardWrapper from "@/components/Basics/ResponsiveCardWrapper.vue"
import TextArea from "@/components/Basics/TextArea.vue"
import type { Question, Solution } from "@/models/challenge"
import type { LibraryItem } from "@/models/LibraryItem"
import { formatSolutionAsText } from "@/utils/solutionText"
import { onBeforeUnmount, ref, useTemplateRef, watch } from "vue"
import { useRoute } from "vue-router"

const route = useRoute()
const challengeApi = useChallengeApi()
const libraryApi = useLibraryApi()
const solutionsApi = useSolutionsApi()

const loading = ref(false)
const challengeName = ref("")
const challengeMediaType = ref<"Book" | "Game">("Book")
const questions = ref<Question[]>([])
const solutions = ref<Solution[]>([])
const items = ref<LibraryItem[]>([])

// Edited text lives only here; it is never persisted
const text = ref("")
const textArea = useTemplateRef<InstanceType<typeof TextArea>>("textArea")

function generateText() {
  text.value = formatSolutionAsText(challengeName.value, questions.value, solutions.value, items.value)
}

async function loadData() {
  loading.value = true
  const challengeId = route.params.id as string
  const [challenges, serverSolutions, libraryItems] = await Promise.all([
    challengeApi.fetchChallenges(),
    solutionsApi.searchSolutions({ challengeId }),
    libraryApi.fetchLibraryItems(),
  ])
  const challenge = challenges.find((t) => t.id === challengeId)
  if (challenge === undefined) {
    throw new Error("Challenge not found")
  }
  challengeName.value = challenge.name
  challengeMediaType.value = challenge.targetMedia
  questions.value = challenge.questions
  solutions.value = serverSolutions
  items.value = libraryItems
  generateText()
  loading.value = false
}

watch(() => route.params.id, loadData, { immediate: true })

const copied = ref(false)
let copiedTimeout: ReturnType<typeof setTimeout> | undefined

async function copyToClipboard() {
  try {
    await navigator.clipboard.writeText(text.value)
    copied.value = true
    clearTimeout(copiedTimeout)
    copiedTimeout = setTimeout(() => (copied.value = false), 2000)
  } catch {
    // Clipboard access can be denied; leave the text selected so it can be copied by hand
    textArea.value?.textarea?.focus()
    textArea.value?.textarea?.select()
  }
}

onBeforeUnmount(() => clearTimeout(copiedTimeout))
</script>

<template>
  <div>
    <div v-if="loading">
      <h1>Ladataan...</h1>
    </div>
    <div v-else class="flex flex-col items-center px-0 md:px-4">
      <ResponsiveCardWrapper>
        <div class="flex flex-col w-full">
          <PageHeader :title="challengeName" :icon="challengeMediaType" @back="$router.back()" />

          <div class="flex flex-col gap-2 w-full max-w-page mx-auto p-2 md:p-4">
            <p class="text-xs text-ink-muted">
              Muokkaa tekstiä vapaasti ja kopioi se leikepöydälle. Muutoksia ei tallenneta.
            </p>
            <TextArea ref="textArea" v-model="text" aria-label="Ratkaisu tekstinä" :rows="24"
              monospace size="sm" />
            <div class="flex justify-end gap-2">
              <BrandedButton variant="secondary" text="Palauta" :onClick="generateText" />
              <BrandedButton variant="primary" :text="copied ? 'Kopioitu!' : 'Kopioi leikepöydälle'"
                :onClick="copyToClipboard" />
            </div>
          </div>
        </div>
      </ResponsiveCardWrapper>
    </div>
  </div>
</template>
