import type { Meta, StoryObj } from "@storybook/vue3-vite"
import DatePicker from "./DatePicker.vue"

const meta = {
  title: "Basics/DatePicker",
  tags: ["autodocs"],
  component: DatePicker,
  args: { label: "Päivämäärä", modelValue: new Date(2026, 0, 15) },
} satisfies Meta<typeof DatePicker>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const WithIcon: Story = { args: { icon: "Calendar" } }
