import type { Meta, StoryObj } from "@storybook/vue3-vite"
import BrandedButton from "./BrandedButton.vue"
import { fn } from "storybook/test"

const meta = {
  title: "Basics/BrandedButton",
  tags: ["autodocs"],
  component: BrandedButton,
  args: {
    onClick: fn(),
    text: "Branded Button",
    isSubmitting: false,
    icon: "Author",
    disabled: false,
    variant: "primary",
    size: "md",
  },
} satisfies Meta<typeof BrandedButton>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {}
export const PrimaryDisabled: Story = { args: { disabled: true } }
export const PrimaryWithIconOnly: Story = { args: { text: "", icon: "Plus" } }
export const PrimarySubmitting: Story = { args: { isSubmitting: true } }
export const PillButton: Story = { args: { isPill: true } }
export const PillIconOnly: Story = { args: { isPill: true, text: "", icon: "Plus" } }
export const BoldTextButton: Story = { args: { bold: true } }
export const Small: Story = { args: { size: "sm" } }
export const Secondary: Story = { args: { variant: "secondary" } }
export const SecondaryDisabled: Story = { args: { variant: "secondary", disabled: true } }
export const Ghost: Story = { args: { variant: "ghost" } }
export const GhostDisabled: Story = { args: { variant: "ghost", disabled: true } }
export const Danger: Story = { args: { variant: "danger", text: "Poista", icon: "Delete" } }
export const DangerSubmitting: Story = {
  args: { variant: "danger", text: "Poista", icon: "Delete", isSubmitting: true },
}
