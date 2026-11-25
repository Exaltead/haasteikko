import type { Meta, StoryObj } from "@storybook/vue3-vite"
import ProgressBar from "./ProgressBar.vue"

const meta = {
  title: "Basics/ProgressBar",
  tags: ["autodocs"],
  component: ProgressBar,
  args: { progress: 60 },
} satisfies Meta<typeof ProgressBar>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const PartlySolved: Story = { args: { progress: 60, solvedProgress: 35 } }
export const Complete: Story = { args: { progress: 100, solvedProgress: 100 } }
