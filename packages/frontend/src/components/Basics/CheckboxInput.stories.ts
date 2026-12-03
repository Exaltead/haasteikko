import type { Meta, StoryObj } from "@storybook/vue3-vite"
import CheckboxInput from "./CheckboxInput.vue"

const meta = {
  title: "Basics/CheckboxInput",
  tags: ["autodocs"],
  component: CheckboxInput,
  args: { label: "Aktiivinen", modelValue: false },
} satisfies Meta<typeof CheckboxInput>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Checked: Story = { args: { modelValue: true } }
export const Small: Story = { args: { size: "sm" } }
export const WithIcon: Story = { args: { label: "Kirjat", icon: "Book" } }
export const IconOnly: Story = { args: { label: "Kirjat", icon: "Book", hideLabel: true } }
export const Disabled: Story = { args: { disabled: true } }
