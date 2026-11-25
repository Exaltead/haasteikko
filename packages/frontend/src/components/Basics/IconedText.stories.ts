import type { Meta, StoryObj } from "@storybook/vue3-vite"
import IconedText from "./IconedText.vue"

const meta = {
  title: "Basics/IconedText",
  tags: ["autodocs"],
  component: IconedText,
  args: { text: "Tove Jansson", iconName: "Author", heading: false },
} satisfies Meta<typeof IconedText>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Heading: Story = { args: { text: "Muumipappa ja meri", iconName: "Book", heading: true } }
