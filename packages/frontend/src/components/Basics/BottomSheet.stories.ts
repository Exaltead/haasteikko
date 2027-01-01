import type { Meta, StoryObj } from "@storybook/vue3-vite"
import { fn } from "storybook/test"
import BottomSheet from "./BottomSheet.vue"
import BrandedButton from "./BrandedButton.vue"

const meta = {
  title: "Basics/BottomSheet",
  tags: ["autodocs"],
  component: BottomSheet,
  args: { open: true, title: "Kuolleet sielut on jo kirjastossasi", onClose: fn() },
  render: (args) => ({
    components: { BottomSheet, BrandedButton },
    setup: () => ({ args }),
    template: `
      <BottomSheet v-bind="args">
        <p class="text-sm">Sheet content goes in the default slot.</p>
        <template #actions>
          <BrandedButton text="Luin tämän uudelleen" icon="Plus" :is-pill="true" :bold="true" />
          <BrandedButton text="Tämä on eri kirja" variant="ghost" :is-pill="true" />
        </template>
      </BottomSheet>`,
  }),
} satisfies Meta<typeof BottomSheet>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithSubtitle: Story = {
  args: { subtitle: "Lisätty 3.8.2023" },
}

export const Closed: Story = {
  args: { open: false },
}
