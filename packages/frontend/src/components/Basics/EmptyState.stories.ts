import type { Meta, StoryObj } from "@storybook/vue3-vite"
import EmptyState from "./EmptyState.vue"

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
