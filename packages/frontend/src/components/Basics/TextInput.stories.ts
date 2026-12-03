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
export const WithPlaceholder: Story = { args: { placeholder: "Esim. Seitsemän veljestä" } }
export const Small: Story = { args: { size: "sm" } }
export const Disabled: Story = { args: { disabled: true, modelValue: "Lukittu" } }
export const WithError: Story = { args: { error: "Nimi on pakollinen" } }
export const NumberInput: Story = { args: { label: "Sivumäärä", type: "number", modelValue: 320 } }
