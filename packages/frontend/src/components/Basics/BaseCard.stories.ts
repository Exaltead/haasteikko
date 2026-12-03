import type { Meta, StoryObj } from "@storybook/vue3-vite"
import BaseCard from "./BaseCard.vue"
import BaseIcon from "@/components/Icons/BaseIcon.vue"

const meta = {
  title: "Basics/BaseCard",
  tags: ["autodocs"],
  component: BaseCard,
  render: (args) => ({
    components: { BaseCard, BaseIcon },
    setup: () => ({ args }),
    template: `
      <BaseCard v-bind="args">
        <template #header>
          <div class="flex items-center gap-2">
            <BaseIcon name="Book" class="text-primary-strong h-6 w-6" />
            <h3 class="font-bold text-lg">Kortin otsikko</h3>
          </div>
          <BaseIcon name="ChevronRight" class="text-primary-strong h-6 w-6" />
        </template>
        <p class="text-sm">Kortin sisältö tulee oletusslottiin.</p>
        <template #footer>
          <p class="text-xs text-ink-muted text-right">Alatunniste</p>
        </template>
      </BaseCard>`,
  }),
} satisfies Meta<typeof BaseCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Warm: Story = { args: { variant: "warm" } }
export const Muted: Story = { args: { variant: "muted" } }
export const CompactPadding: Story = { args: { padding: "sm" } }
export const FullWidth: Story = { args: { width: "full" } }
export const BodyOnly: Story = {
  render: (args) => ({
    components: { BaseCard },
    setup: () => ({ args }),
    template: `<BaseCard v-bind="args"><p>Pelkkä sisältö ilman otsikkoa.</p></BaseCard>`,
  }),
}
