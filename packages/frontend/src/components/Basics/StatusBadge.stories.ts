import type { Meta, StoryObj } from "@storybook/vue3-vite"
import StatusBadge from "./StatusBadge.vue"

const meta = {
  title: "Basics/StatusBadge",
  tags: ["autodocs"],
  component: StatusBadge,
  args: { label: "Ratkaistu", tone: "success" },
} satisfies Meta<typeof StatusBadge>

export default meta
type Story = StoryObj<typeof meta>

export const Neutral: Story = { args: { tone: "neutral", label: "Luonnos" } }
export const Primary: Story = { args: { tone: "primary", label: "Uusi" } }
export const Success: Story = {}
export const Warning: Story = { args: { tone: "warning", label: "Osittain" } }
export const Danger: Story = { args: { tone: "danger", label: "Virhe" } }
export const Small: Story = { args: { size: "sm" } }
export const Dot: Story = { args: { dot: true } }
export const AllTones: Story = {
  render: () => ({
    components: { StatusBadge },
    template: `
      <div class="flex flex-col gap-3">
        <div class="flex gap-2">
          <StatusBadge v-for="t in tones" :key="t" :tone="t" :label="t" />
        </div>
        <div class="flex gap-2 items-center">
          <StatusBadge v-for="t in tones" :key="t" :tone="t" :label="t" dot />
        </div>
      </div>`,
    setup: () => ({ tones: ["neutral", "primary", "success", "warning", "danger"] }),
  }),
}
