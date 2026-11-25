import type { Meta, StoryObj } from "@storybook/vue3-vite"
import BrandedSelect from "./BrandedSelect.vue"

const meta = {
  title: "Basics/BrandedSelect",
  tags: ["autodocs"],
  component: BrandedSelect,
  args: {
    title: "Tyyppi",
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
export const Disabled: Story = { args: { disabled: true } }
export const WithoutTitle: Story = { args: { title: undefined } }
