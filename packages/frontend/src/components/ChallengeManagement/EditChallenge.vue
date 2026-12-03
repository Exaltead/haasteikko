<script lang="ts" setup>
import type { Challenge, Question } from '@/models/challenge';
import { computed, ref } from 'vue';
import TextInput from '../Basics/TextInput.vue';
import BrandedSelect from '../Basics/BrandedSelect.vue';
import CheckboxInput from '../Basics/CheckboxInput.vue';
import IconButton from '../Basics/IconButton.vue';
import BrandedButton from '../Basics/BrandedButton.vue';
import ErrorBanner from '../Basics/ErrorBanner.vue';
import { useChallengeApi } from '@/api/challengeApiClient';
import ChallengeQuestionCard from './ChallengeQuestionCard.vue';
const challengeApiClient = useChallengeApi()
const { target } = defineProps<{ target: Challenge | undefined }>()

function createEditTarget(target: Challenge | undefined): Challenge {
  if (target === undefined) {
    return {
      id: "",
      name: "",
      questions: [],
      status: "active",
      targetMedia: "Book",
      kind: "shared"
    }
  } else {
    return {
      ...target,
      questions: target.questions.map((question) => ({
        ...question
      })).sort((a, b) => a.number - b.number)
    }

  }
}
const emit = defineEmits<{
  (e: "submitComplete"): void
  (e: "close"): void
}>()

const isSubmitting = ref(false)
const errorMessage = ref<string | null>(null)

const editTarget = ref<Challenge>(createEditTarget(target))
const activeCheckBox = ref(editTarget.value.status === "active")

const targetMediaOptions = [
  { name: "Kirja", value: "Book" },
  { name: "Peli", value: "Game" },
]



function addNewQuestion() {
  const newQuestion: Question = {
    kind: "Boolean",
    id: crypto.randomUUID(),
    question: "",
    number: editTarget.value.questions.length,
    questionClusterSize: 1,
  }
  editTarget.value.questions.push(newQuestion)
  editTarget.value.questions.sort((a, b) => a.number - b.number)
}

function removeQuestion(id: string) {
  if (editTarget.value.questions.length <= 1) {
    return
  }
  const index = editTarget.value.questions.findIndex((question) => question.id === id)
  if (index === -1) {
    return
  }
  editTarget.value.questions.splice(index, 1)
  editTarget.value.questions.forEach((question, i) => {
    question.number = i
  })

}

async function submit() {
  if (editTarget.value === undefined) {
    return
  }

  const toSend: Challenge = {
    ...editTarget.value,
    status: activeCheckBox.value ? "active" : "inactive"
  }

  isSubmitting.value = true
  errorMessage.value = null
  try {
    if (toSend.id === "") {
      await challengeApiClient.addChallenge(toSend)
    }
    else {
      await challengeApiClient.updateChallenge(toSend)
    }
  } catch (error) {
    console.error("Failed to save challenge:", error)
    errorMessage.value = "Tallentaminen epäonnistui. Yritä uudelleen."
    return
  } finally {
    isSubmitting.value = false
  }

  emit("submitComplete")
}

const canSubmit = computed(() => {
  return !isSubmitting.value && editTarget.value.name.length > 0 && editTarget.value.questions.length > 0
})

</script>

<template>
  <div class="p-2">
    <IconButton icon="Back" label="Takaisin" @click="emit('close')" />
    <div class="px-10 bg-surface shadow-lg rounded px-4 py-2 bg-surface-muted">
      <div class="flex flex-col gap-4">
        <div class="flex flex-row gap-4 justify-between items-center">
          <TextInput class="basis-4/5" v-model="editTarget.name" name="Nimi" label="Haasteen nimi" />
          <BrandedButton text="Tallenna" :onClick="submit" class="h-fit" :isSubmitting="isSubmitting"
            :disabled="!canSubmit"  variant="primary"/>
        </div>
        <ErrorBanner v-if="errorMessage">{{ errorMessage }}</ErrorBanner>
        <BrandedSelect v-model="editTarget.targetMedia" :options="targetMediaOptions"
          label="Haasteeseen soveltuvat:" />

        <CheckboxInput v-model="activeCheckBox" label="Aktiivinen" />

        <h2>Kysymykset</h2>
        <ul class="flex flex-col gap-2">
          <li v-for="question, i in editTarget.questions" :key="question.id">
            <ChallengeQuestionCard :questionCount="editTarget.questions.length" :removeQuestion="removeQuestion"
              v-model="editTarget.questions[i]" />
          </li>
          <BrandedButton icon="Plus" aria-label="Lisää tehtävä" class="mt-4 ml-4 w-full"
            @click="addNewQuestion" />
        </ul>
      </div>
    </div>

  </div>

</template>
