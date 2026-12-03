import type { Meta, StoryObj } from "@storybook/vue3-vite"
import BaseIcon from "./BaseIcon.vue"
import { icons } from "./icons"

const meta = {
  title: "Basics/BaseIcon",
  tags: ["autodocs"],
  component: BaseIcon,
  args: { name: "Book" },
} satisfies Meta<typeof BaseIcon>

export default meta
type Story = StoryObj<typeof meta>

export const Single: Story = {
  render: (args) => ({
    components: { BaseIcon },
    setup: () => ({ args }),
    template: `<BaseIcon v-bind="args" class="w-6 text-primary-strong" />`,
  }),
}

export const Gallery: Story = {
  render: () => ({
    components: { BaseIcon },
    setup: () => ({ names: Object.keys(icons) }),
    template: `
      <div class="grid gap-4 p-4 text-ink" style="grid-template-columns: repeat(auto-fill, minmax(110px, 1fr))">
        <div v-for="name in names" :key="name" class="flex flex-col items-center gap-1 text-xs">
          <BaseIcon :name="name" class="w-6 text-primary-strong" />
          <span>{{ name }}</span>
        </div>
      </div>`,
  }),
}
