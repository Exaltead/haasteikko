import type { Meta, StoryObj } from "@storybook/vue3-vite"
import BrandedSelect from "./BrandedSelect.vue"

const meta = {
  title: "Basics/BrandedSelect",
  tags: ["autodocs"],
  component: BrandedSelect,
  args: {
    label: "Tyyppi",
    modelValue: "book",
    options: [
      { name: "Kirja", value: "book" },
      { name: "Peli", value: "game" },
    ],
  },
} satisfies Meta<typeof BrandedSelect>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Stacked: Story = { args: { layout: "stacked" } }
export const Small: Story = { args: { size: "sm" } }
export const Disabled: Story = { args: { disabled: true } }
export const WithoutLabel: Story = { args: { label: undefined } }
