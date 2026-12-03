import type { Meta, StoryObj } from "@storybook/vue3-vite"
import LoadingSpinner from "./LoadingSpinner.vue"

const meta = {
  title: "Basics/LoadingSpinner",
  tags: ["autodocs"],
  component: LoadingSpinner,
} satisfies Meta<typeof LoadingSpinner>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Small: Story = { args: { size: "sm" } }
export const OnPrimary: Story = {
  args: { tone: "on-primary" },
  render: (args) => ({
    components: { LoadingSpinner },
    setup: () => ({ args }),
    template: `<div class="bg-primary p-4 inline-block rounded"><LoadingSpinner v-bind="args" /></div>`,
  }),
}
