<script lang="ts" setup>
import type { Challenge } from '@/models/challenge'
import BaseIcon from '@/components/Icons/BaseIcon.vue'
import ProgressBar from '@/components/Basics/ProgressBar.vue'
import BaseCard from '@/components/Basics/BaseCard.vue'
import StatusBadge from '@/components/Basics/StatusBadge.vue'

defineProps<{
  challenge: Challenge
  completedCount: number
  solvedCount: number
  totalCount: number
  attachedItemCount: number
}>()

</script>

<template>
  <RouterLink :to="{ name: 'challengeSolution', params: { id: challenge.id } }" class="w-full">
    <BaseCard>
      <template #header>
        <div class="flex flex-row items-center gap-2">
          <BaseIcon :name="challenge.targetMedia" class="text-primary-strong h-6 w-6" />
          <h3 class="font-bold text-lg">{{ challenge.name }}</h3>
        </div>
        <BaseIcon name="ChevronRight" class="text-primary-strong h-6 w-6" />
      </template>

      <div class="flex flex-row items-center gap-3">
        <div class="flex-1">
          <ProgressBar
            :progress="totalCount > 0 ? (completedCount / totalCount) * 100 : 0"
            :solved-progress="totalCount > 0 ? (solvedCount / totalCount) * 100 : 0"
          />
        </div>
        <span class="text-sm font-medium whitespace-nowrap">
          {{ completedCount }} / {{ totalCount }}
        </span>
      </div>

      <div class="flex flex-row items-center justify-between gap-2 text-sm text-ink-muted">
        <div class="flex flex-row items-center gap-2">
          <BaseIcon :name="challenge.targetMedia" class="h-4 w-4 text-primary-strong" />
          <span>{{ attachedItemCount }} {{ challenge.targetMedia === 'Book' ? 'kirjaa' : 'peliä' }}</span>
        </div>
        <div class="flex flex-row items-center gap-1">
          <StatusBadge dot tone="success" />
          <span>{{ solvedCount }} ratkaistu</span>
        </div>
      </div>
    </BaseCard>
  </RouterLink>
</template>
