import type { Meta, StoryObj } from "@storybook/vue3-vite"
import IconButton from "./IconButton.vue"
import { fn } from "storybook/test"

const meta = {
  title: "Basics/IconButton",
  tags: ["autodocs"],
  component: IconButton,
  args: { icon: "Menu", label: "Avaa valikko", onClick: fn() },
} satisfies Meta<typeof IconButton>

export default meta
type Story = StoryObj<typeof meta>

export const Ghost: Story = {}
export const Primary: Story = { args: { variant: "primary", icon: "Plus", label: "Lisää" } }
export const Small: Story = { args: { size: "sm" } }
export const Disabled: Story = { args: { disabled: true } }
export const InkIcon: Story = { args: { iconClass: "text-ink" } }
