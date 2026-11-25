import type { Meta, StoryObj } from "@storybook/vue3-vite"
import TextInput from "./TextInput.vue"

const meta = {
  title: "Basics/TextInput",
  tags: ["autodocs"],
  component: TextInput,
  args: { name: "title", label: "Nimi", modelValue: "" },
} satisfies Meta<typeof TextInput>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const WithIcon: Story = { args: { label: "Kirjailija", icon: "Author" } }
