import type { Meta, StoryObj } from "@storybook/vue3-vite"
import TextArea from "./TextArea.vue"

const meta = {
  title: "Basics/TextArea",
  tags: ["autodocs"],
  component: TextArea,
  args: { label: "Muistiinpanot", modelValue: "" },
} satisfies Meta<typeof TextArea>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const WithIcon: Story = { args: { icon: "Edit" } }
export const Monospace: Story = {
  args: { monospace: true, rows: 6, modelValue: "1. Kirja – Kirjailija\n2. Peli – Tekijä" },
}
export const Small: Story = { args: { size: "sm" } }
export const Disabled: Story = { args: { disabled: true, modelValue: "Lukittu" } }
export const WithError: Story = { args: { error: "Teksti on liian pitkä" } }
