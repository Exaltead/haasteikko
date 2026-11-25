import type { Meta, StoryObj } from "@storybook/vue3-vite"
import { fn } from "storybook/test"
import ErrorBanner from "./ErrorBanner.vue"

const meta = {
  title: "Basics/ErrorBanner",
  tags: ["autodocs"],
  component: ErrorBanner,
  args: { onDismiss: fn() },
  render: (args) => ({
    components: { ErrorBanner },
    setup: () => ({ args }),
    template: `<ErrorBanner v-bind="args">Tallentaminen epäonnistui.</ErrorBanner>`,
  }),
} satisfies Meta<typeof ErrorBanner>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Dismissible: Story = { args: { dismissible: true } }
