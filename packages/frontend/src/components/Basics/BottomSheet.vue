<script lang="ts" setup>
import { onBeforeUnmount, useId, watch } from "vue"

// A panel that slides up from the bottom of the screen, keeping its actions in thumb reach on
// phones. From the md breakpoint up it becomes a centered dialog instead.
const props = defineProps<{
  open: boolean
  title: string
  subtitle?: string
}>()

const emit = defineEmits<{ close: [] }>()

const titleId = useId()

function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape") emit("close")
}

watch(
  () => props.open,
  (open) => {
    if (open) document.addEventListener("keydown", onKeydown)
    else document.removeEventListener("keydown", onKeydown)
  },
  { immediate: true },
)

onBeforeUnmount(() => document.removeEventListener("keydown", onKeydown))
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition-opacity duration-150 motion-reduce:transition-none"
      enter-from-class="opacity-0"
      leave-active-class="transition-opacity duration-150 motion-reduce:transition-none"
      leave-to-class="opacity-0"
    >
      <div v-if="open" class="fixed inset-0 z-20 bg-overlay" @click="emit('close')"></div>
    </Transition>
    <!-- Positions the panel: docked to the bottom on phones, centered from md up. Lets clicks
      through to the scrim, so the panel's own transform is free for the transition. -->
    <div
      class="pointer-events-none fixed inset-0 z-30 flex items-end justify-center md:items-center md:p-4"
    >
      <Transition
        enter-active-class="transition duration-200 ease-out motion-reduce:transition-none"
        enter-from-class="translate-y-full md:translate-y-0 md:scale-95 md:opacity-0"
        leave-active-class="transition duration-150 ease-in motion-reduce:transition-none"
        leave-to-class="translate-y-full md:translate-y-0 md:scale-95 md:opacity-0"
      >
        <div
          v-if="open"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="titleId"
          class="sheet pointer-events-auto w-full max-w-md flex flex-col gap-3 rounded-t-2xl
            bg-surface px-4 pt-2 shadow-lg md:rounded-2xl md:pt-5"
        >
          <span class="self-center h-1 w-9 rounded-full bg-divider md:hidden" aria-hidden="true"></span>
          <div class="flex flex-col gap-0.5">
            <h2 :id="titleId" class="text-lg font-bold text-balance">{{ title }}</h2>
            <p v-if="subtitle" class="text-sm text-ink-muted">{{ subtitle }}</p>
          </div>
          <slot></slot>
          <div v-if="$slots.actions" class="flex flex-col gap-2 pt-1">
            <slot name="actions"></slot>
          </div>
        </div>
      </Transition>
    </div>
  </Teleport>
</template>

<style scoped>
/* Clears the home indicator on phones; a centered dialog needs only its normal padding */
.sheet {
  padding-bottom: max(1rem, env(safe-area-inset-bottom));
}
@media (min-width: 48rem) {
  .sheet {
    padding-bottom: 1.25rem;
  }
}
</style>
