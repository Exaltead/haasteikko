import type { Meta, StoryObj } from "@storybook/vue3-vite"
import { colorTokens, containerTokens } from "./tokens"

const meta = {
  title: "Foundations",
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const cssVar = (name: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim()

export const Colors: Story = {
  render: () => ({
    setup: () => ({ colorTokens, cssVar }),
    template: `
      <div class="flex flex-col gap-8 p-4 text-ink">
        <section v-for="group in colorTokens" :key="group.group">
          <h2 class="text-lg font-bold mb-3">{{ group.group }}</h2>
          <div class="grid gap-3" style="grid-template-columns: repeat(auto-fill, minmax(220px, 1fr))">
            <div v-for="token in group.tokens" :key="token.name"
              class="rounded border border-divider bg-surface overflow-hidden">
              <div class="h-16 border-b border-divider"
                :style="{ background: 'var(--color-' + token.name + ')' }"></div>
              <div class="p-2 text-sm">
                <div class="font-bold">{{ token.name }}</div>
                <code class="text-ink-muted text-xs">{{ cssVar('--color-' + token.name) }}</code>
                <div class="text-ink-muted">{{ token.usage }}</div>
              </div>
            </div>
          </div>
        </section>
      </div>`,
  }),
}

export const Typography: Story = {
  render: () => ({
    template: `
      <div class="flex flex-col gap-3 p-4 text-ink">
        <p class="text-2xl font-bold">Page title — text-2xl bold</p>
        <p class="text-lg font-bold">Section heading — text-lg bold</p>
        <p class="text-base">Body text — text-base</p>
        <p class="text-sm">Secondary body — text-sm</p>
        <p class="text-sm text-ink-muted">Metadata — text-sm text-ink-muted</p>
        <p class="text-ink-disabled">Disabled — text-ink-disabled</p>
      </div>`,
  }),
}

export const ShapeAndLayout: Story = {
  render: () => ({
    setup: () => ({ containerTokens, cssVar }),
    template: `
      <div class="flex flex-col gap-6 p-4 text-ink bg-primary-subtle">
        <div class="flex flex-row gap-4 flex-wrap">
          <div class="card p-4">.card (bg-surface, rounded, shadow-lg)</div>
          <div class="rounded border border-primary bg-surface-muted px-2 py-1">rounded: inputs, buttons</div>
          <div class="rounded-full bg-primary text-on-primary px-3 py-1">rounded-full: pills</div>
        </div>
        <ul class="text-sm">
          <li v-for="c in containerTokens" :key="c.name">
            <code>{{ cssVar('--container-' + c.name) }}</code> — {{ c.usage }}
          </li>
        </ul>
      </div>`,
  }),
}
