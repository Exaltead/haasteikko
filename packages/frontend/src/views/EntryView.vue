<script lang="ts" setup>
import { useChallengeApi } from '@/api/challengeApiClient';
import { useLibraryApi } from '@/api/libraryApiClient';
import { useEventApi } from '@/api/eventApiClient';
import { useAnswerApi } from '@/api/answerApiClient';
import EntryBasics from '@/components/Entry/EntryBasics.vue';
import EntryEvent from '@/components/Entry/EntryEvent.vue';
import EventModal from '@/components/Entry/EventModal.vue';
import PageHeader from '@/components/Basics/PageHeader.vue';
import BrandedButton from '@/components/Basics/BrandedButton.vue';
import ErrorBanner from '@/components/Basics/ErrorBanner.vue';
import IconButton from '@/components/Basics/IconButton.vue';
import TabNavigation from '@/components/Basics/TabNavigation.vue';
import ResponsiveCardWrapper from '@/components/Basics/ResponsiveCardWrapper.vue';
import EmptyState from '@/components/Basics/EmptyState.vue';
import { useGoBack } from '@/composables/useGoBack';
import type { Answer, Challenge } from '@/models/challenge';
import type { LibraryItem } from '@/models/LibraryItem';
import type { Event } from '@/models/Event';
import { computed, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { z } from 'zod';

const libraryApi = useLibraryApi()
const challengeApiClient = useChallengeApi()
const eventApi = useEventApi()
const answerApi = useAnswerApi()

const route = useRoute()

const router = useRouter()
const goBack = useGoBack()

function toLibrary() {
  router.push({ name: "home" })
}

const challenges = ref<Challenge[]>([])
const item = ref<LibraryItem | undefined>(undefined)
const events = ref<Event[]>([])
const answers = ref<Answer[]>([])

// Selected tab, kept in this history entry's state: NewEntryView's redirect opens the Events tab,
// and navigating back from a challenge answer page returns to whichever tab was open. One-time
// navigation state only - not meant to survive a refresh or be shareable.
const initialTabIndex = (history.state as { entryTab?: number } | null)?.entryTab ?? 0

function onTabChanged(index: number) {
  history.replaceState({ ...history.state, entryTab: index }, "")
}

// Set by NewEntryView when the item was saved but its first event wasn't
const eventSaveFailed = ref(
  (history.state as { eventSaveFailed?: boolean } | null)?.eventSaveFailed ?? false,
)

function dismissEventSaveError() {
  eventSaveFailed.value = false
  history.replaceState({ ...history.state, eventSaveFailed: false }, "")
}

// Set by NewEntryView when the user picked an existing item instead of adding a duplicate:
// show why they landed here and open a new event right away
const duplicateAvoided = ref(
  (history.state as { duplicateAvoided?: boolean } | null)?.duplicateAvoided ?? false,
)
let openNewEventOnLoad =
  (history.state as { openNewEvent?: boolean } | null)?.openNewEvent ?? false

function dismissDuplicateNotice() {
  duplicateAvoided.value = false
  history.replaceState({ ...history.state, duplicateAvoided: false }, "")
}

async function getChallenges() {
  challenges.value = await challengeApiClient.fetchChallenges()
}
async function getItem() {
  const itemId = z.string().parse(route.params.id)
  const foundItem = await libraryApi.getLibraryItem(itemId)
  item.value = foundItem
}
async function getEvents() {
  const itemId = z.string().parse(route.params.id)
  events.value = await eventApi.fetchEventsForItem(itemId)
}

async function getAnswers() {
  const itemId = z.string().parse(route.params.id)
  answers.value = await answerApi.searchAnswers({ itemId })
}

async function fetchData() {
  await Promise.all([getChallenges(), getItem(), getEvents(), getAnswers()])
}


watch(
  () => route.params.id,
  async () => {
    await fetchData()
    // Challenges must be loaded first: the modal ticks the active ones by default
    if (openNewEventOnLoad) {
      openNewEventOnLoad = false
      history.replaceState({ ...history.state, openNewEvent: false }, "")
      openEventModal()
    }
  },
  { immediate: true },
)



const inEditMode = ref(false)
function setEditingMode(state: boolean) {
  inEditMode.value = state
  if (state === false) {
    // As disabling the edit mode, we need to fetch the item again
    getItem()
  }
}

const showEventModal = ref(false)
const editingEvent = ref<Event | undefined>(undefined)

function openEventModal(event?: Event) {
  editingEvent.value = event
  showEventModal.value = true
}

async function onEventSaved() {
  showEventModal.value = false
  dismissEventSaveError()
  dismissDuplicateNotice()
  await getEvents()
}

const sortedEvents = computed(() => {
  return [...events.value].sort(
    (a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime(),
  )
})

</script>

<template>
  <div>
    <div v-if="!item">
      <h1>Ladataan...</h1>
    </div>
    <div v-else class="flex flex-col items-center px-0 md:px-4">
      <ResponsiveCardWrapper>
        <div class="flex flex-col w-full">
          <PageHeader :title="item.title" :icon="item.kind" @back="goBack({ name: 'library' })" />

          <TabNavigation tab1Label="Tiedot" :tab2Label="`Tapahtumat (${sortedEvents.length})`"
            :default-index="initialTabIndex" @change="onTabChanged">
            <template #tab1>
              <div class="w-full max-w-page mx-auto px-2 md:px-6 py-4">
                <EntryBasics @objectDeleted="toLibrary" @object-edited="getItem" :item="item"
                  @edit-mode-changed="setEditingMode" />
              </div>
            </template>

            <template #tab2>
              <div class="flex flex-col gap-3 w-full max-w-page mx-auto px-2 md:px-6 py-4">
                <ErrorBanner v-if="eventSaveFailed" dismissible data-testid="event-save-error"
                  @dismiss="dismissEventSaveError">
                  Kohde tallennettiin, mutta tapahtuman tallentaminen epäonnistui. Lisää tapahtuma uudelleen.
                </ErrorBanner>
                <div v-if="duplicateAvoided" role="status" data-testid="duplicate-avoided-notice"
                  class="flex flex-row items-start justify-between gap-2 rounded border border-success
                    bg-success-subtle px-4 py-2 text-success">
                  <span>{{ item.title }} oli jo kirjastossasi. Lisää uusi {{ item.kind === 'Book' ? 'lukukerta' : 'pelikerta' }} tähän.</span>
                  <IconButton icon="Cross" label="Sulje" size="sm" icon-class="text-success"
                    @click="dismissDuplicateNotice" />
                </div>
                <div class="flex flex-row justify-start">
                  <BrandedButton
                    text="Lisää uusi"
                    :onClick="() => openEventModal()"
                    icon="Plus"
                    :isPill="true"
                    variant="primary"
                    :bold="true"
                  />
                </div>
                <EmptyState v-if="sortedEvents.length === 0" message="Ei vielä tapahtumia" />
                <EntryEvent
                  v-for="event in sortedEvents"
                  :key="event.id"
                  :event="event"
                  :item="item"
                  :challenges="challenges"
                  :answers="answers"
                  @edit="openEventModal(event)"
                />
              </div>
            </template>
          </TabNavigation>
        </div>
      </ResponsiveCardWrapper>
      <EventModal
        :is-modal-open="showEventModal"
        :item="item"
        :challenges="challenges"
        :event="editingEvent"
        @submit-complete="onEventSaved"
        @close="showEventModal = false"
      />
    </div>
  </div>
</template>
