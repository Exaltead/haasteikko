import type { Meta, StoryObj } from "@storybook/vue3-vite"
import TabNavigation from "./TabNavigation.vue"

const meta = {
  title: "Basics/TabNavigation",
  tags: ["autodocs"],
  component: TabNavigation,
  args: { tab1Label: "Tiedot", tab2Label: "Tapahtumat" },
  render: (args) => ({
    components: { TabNavigation },
    setup: () => ({ args }),
    template: `
      <TabNavigation v-bind="args">
        <template #tab1><p class="p-4">Tiedot-välilehden sisältö</p></template>
        <template #tab2><p class="p-4">Tapahtumat-välilehden sisältö</p></template>
      </TabNavigation>`,
  }),
} satisfies Meta<typeof TabNavigation>

export default meta
type Story = StoryObj<typeof meta>

export const FirstTab: Story = {}
export const SecondTab: Story = { args: { defaultIndex: 1 } }
