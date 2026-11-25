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
export const OnSurfaceWarm: Story = { args: { backgroundColor: "bg-surface-warm" } }
