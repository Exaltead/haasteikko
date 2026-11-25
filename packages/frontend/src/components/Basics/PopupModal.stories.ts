import type { Meta, StoryObj } from "@storybook/vue3-vite"
import PopupModal from "./PopupModal.vue"

const meta = {
  title: "Basics/PopupModal",
  tags: ["autodocs"],
  component: PopupModal,
  args: { showModal: true },
  render: (args) => ({
    components: { PopupModal },
    setup: () => ({ args }),
    template: `
      <PopupModal v-bind="args">
        <div class="p-4 flex flex-col gap-2">
          <h2 class="text-lg font-bold">Lisää tapahtuma</h2>
          <p class="text-sm text-ink-muted">Modal content goes in the default slot.</p>
        </div>
      </PopupModal>`,
  }),
} satisfies Meta<typeof PopupModal>

export default meta
type Story = StoryObj<typeof meta>

export const Open: Story = {}
