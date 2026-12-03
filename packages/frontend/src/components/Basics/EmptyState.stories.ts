import type { Meta, StoryObj } from "@storybook/vue3-vite"
import EmptyState from "./EmptyState.vue"
import BrandedButton from "./BrandedButton.vue"

const meta = {
  title: "Basics/EmptyState",
  tags: ["autodocs"],
  component: EmptyState,
  args: { message: "Ei vielä merkintöjä" },
} satisfies Meta<typeof EmptyState>

export default meta
type Story = StoryObj<typeof meta>

export const Small: Story = { args: { size: "sm" } }
export const Medium: Story = { args: { size: "md" } }
export const Large: Story = { args: { size: "lg" } }
export const WithIcon: Story = { args: { icon: "Book" } }
export const WithAction: Story = {
  args: { icon: "Book" },
  render: (args) => ({
    components: { EmptyState, BrandedButton },
    setup: () => ({ args }),
    template: `
      <EmptyState v-bind="args">
        <BrandedButton text="Lisää uusi" icon="Plus" />
      </EmptyState>`,
  }),
}
