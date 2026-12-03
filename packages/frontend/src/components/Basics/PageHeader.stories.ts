import type { Meta, StoryObj } from "@storybook/vue3-vite"
import PageHeader from "./PageHeader.vue"
import IconButton from "./IconButton.vue"
import { fn } from "storybook/test"

const meta = {
  title: "Basics/PageHeader",
  tags: ["autodocs"],
  component: PageHeader,
  args: { title: "Seitsemän veljestä", sticky: false },
} satisfies Meta<typeof PageHeader>

export default meta
type Story = StoryObj<typeof meta>

export const TitleOnly: Story = {}
export const WithBack: Story = { args: { onBack: fn() } }
export const WithIcon: Story = { args: { onBack: fn(), icon: "Book" } }
export const WithSubtitle: Story = {
  args: { onBack: fn(), icon: "Book", subtitle: "Lukuhaaste 2026" },
}
export const WithEndAction: Story = {
  args: { onBack: fn(), icon: "Game", title: "Haaste" },
  render: (args) => ({
    components: { PageHeader, IconButton },
    setup: () => ({ args }),
    template: `
      <PageHeader v-bind="args">
        <template #end><IconButton icon="Edit" label="Muokkaa" /></template>
      </PageHeader>`,
  }),
}
