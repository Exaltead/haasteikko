<script lang="ts" setup>
import BrandedSelect from '@/components/Basics/BrandedSelect.vue'
import StatusIcon from './StatusIcon.vue'
import EmptyState from '@/components/Basics/EmptyState.vue'
import type { Question } from '@/models/challenge'

type QuestionStatus = 'warning' | 'selected' | 'unique' | null

interface QuestionSolutionItemProps {
  question: Question
  options: { name: string, title: string, value: string, class?: string }[]
  status: QuestionStatus
  modelValue: string | string[]
  saving: boolean
  questionIndex: number
}

const props = defineProps<QuestionSolutionItemProps>()
const emit = defineEmits(['update:modelValue'])

// The empty option reads as a placeholder when nothing is picked, and as a clear action otherwise.
// The usage marks only help while choosing, so the picked option shows just its title.
function selectOptionsFor(value: string) {
  const emptyOption = { name: value === "" ? "— Ei ratkaisua —" : "— Tyhjennä —", value: "" }
  return [
    emptyOption,
    ...props.options.map(option => option.value === value
      ? { name: option.title, value: option.value }
      : option),
  ]
}

function handleSelectUpdate(value: string | string[]) {
  emit('update:modelValue', value)
}

function handlePartUpdate(index: number, value: string) {
  const parts = props.modelValue as string[]
  // Later parts are hidden once the first part is cleared, so clear them too
  if (index === 0 && value === "") {
    handleSelectUpdate(parts.map(() => ""))
    return
  }
  handleSelectUpdate(parts.map((v, i) => i === index ? value : v))
}
</script>

<template>
  <li class="w-full p-4" :class="questionIndex % 2 === 0 ? 'bg-surface' : 'bg-surface-muted'">
    <div v-if="question.kind === 'Boolean'" class="flex flex-col gap-2 w-full">
      <h2>{{ question.question }}</h2>
      <div class="flex justify-between items-center gap-2">
        <StatusIcon :status="status" />
        <div class="flex items-center gap-2">
          <span v-if="saving" class="loading-spinner"></span>
          <BrandedSelect v-if="options.length > 0" :options="selectOptionsFor(modelValue as string)"
            :model-value="modelValue" 
            @update:model-value="handleSelectUpdate"
            :disabled="saving" />
          <EmptyState v-else message="Ei vastauksia" size="sm" />
        </div>
      </div>
    </div>
    <div v-else-if="question.kind === 'TextInput'" class="flex flex-col gap-2 w-full">
      <h2>{{ question.question }}</h2>
      <div v-if="options.length > 0" class="flex justify-between items-start gap-2">
        <div class="mt-1">
          <StatusIcon :status="status" />
        </div>
        <div class="flex flex-col gap-2 items-end">
          <div v-for="(_, index) in (modelValue as string[])" :key="index">
            <div v-if="index === 0 || (modelValue as string[])[0] !== ''"
              class="flex items-center gap-2">
              <span v-if="saving" class="loading-spinner"></span>
              <BrandedSelect :options="selectOptionsFor((modelValue as string[])[index] ?? '')"
                :model-value="(modelValue as string[])[index]"
                @update:model-value="(val) => handlePartUpdate(index, val as string)"
                :title="`Osa ${index + 1}`"
                :disabled="saving" />
            </div>
          </div>
        </div>
      </div>
      <div v-else class="flex justify-between items-center gap-2">
        <div class="w-5 h-5 flex-shrink-0"></div>
        <EmptyState message="Ei vastauksia" size="sm" />
      </div>
    </div>
  </li>
</template>