<script setup lang="ts">
import IconedText from '@/components/Basics/IconedText.vue';
import BaseCard from '@/components/Basics/BaseCard.vue';
import IconButton from '@/components/Basics/IconButton.vue';
import type { LibraryItemWithCompletion } from '@/composables/useEventSummary';
import BaseIcon from '../Icons/BaseIcon.vue';
import { ref } from 'vue';
import { useLibraryApi } from '@/api/libraryApiClient';

const formatDate = (dateString: string): string => {
  const date = new Date(dateString)
  return date.toLocaleDateString("fi-FI")
}

const libraryApi = useLibraryApi()
const props = defineProps<{
  item: LibraryItemWithCompletion
  orderingNumber: number
}>()

const favorite = ref<boolean>(props.item.favorite)

const emit = defineEmits<{
  (e: "itemUpdated"): void
}>()

async function updateItemFavorite(): Promise<void> {
  favorite.value = !favorite.value
  const newItem = { ...props.item }
  newItem.favorite = !props.item.favorite
  await libraryApi.updateLibraryItem(newItem)
  emit("itemUpdated")
}

</script>

<template>
  <BaseCard padding="sm" class="items-center justify-start pt-2">
    <template #header>
      <div class="flex flex-row justify-between gap-2 items-center pl-2.5 py-1">
        <span class="font-bold">{{ `#${orderingNumber}` }}</span>
        <IconedText v-if="item.kind === 'Book'" :text="` ${item.title}`" :icon-name="'Book'" :heading="true" />
        <IconedText v-if="item.kind === 'Game'" :text="item.title" :icon-name="'Game'" :heading="true" />
      </div>

      <IconButton :icon="favorite ? 'FavoriteSelected' : 'FavoriteEmpty'"
        :label="favorite ? 'Poista suosikeista' : 'Lisää suosikkeihin'" :aria-pressed="favorite"
        class="mr-1.5" @click="updateItemFavorite" />
    </template>
    <RouterLink :to="{ name: 'libraryItem', params: { id: item.id } }" class="w-full">
      <div class="flex flex-row justify-between items-center w-full px-2.5">

        <div v-if="item.kind === 'Book'" class="flex flex-col justify-start w-full h-fit gap-2">
          <IconedText :text="item.author" icon-name="Author" :heading="false" />
          <IconedText v-if="item.translator" :text="item.translator" :icon-name="'Translator'" :heading="false" />
        </div>
        <div v-if="item.kind === 'Game'">
          <IconedText :text="item.creator" icon-name="Author" :heading="false" />
        </div>

        <BaseIcon name="ChevronRight" class="text-primary-strong h-[30px] w-[30px]" />

      </div>
    </RouterLink>
    <div class="w-full text-right px-1 -mt-2">
      <span class="text-xs text-ink-muted">{{ item.lastCompletedAt ? formatDate(item.lastCompletedAt) : "" }}</span>
    </div>
  </BaseCard>
</template>
