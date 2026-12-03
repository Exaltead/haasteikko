// Documentation mirror of the @theme tokens in src/style.css, rendered by Foundations.stories.ts.
// Keep in sync with style.css when adding or changing a token.

export type TokenGroup = { group: string; tokens: { name: string; usage: string }[] }

export const colorTokens: TokenGroup[] = [
  {
    group: "Brand",
    tokens: [
      { name: "primary", usage: "Primary actions, accents, active tabs, input borders" },
      { name: "primary-strong", usage: "Icons and text accents on light surfaces (AA contrast)" },
      { name: "primary-subtle", usage: "App background" },
      { name: "primary-disabled", usage: "Disabled primary button background" },
      { name: "on-primary", usage: "Text and icons placed on primary (dark: primary is light)" },
      { name: "on-danger", usage: "Text and icons placed on danger" },
    ],
  },
  {
    group: "Surfaces",
    tokens: [
      { name: "surface", usage: "Cards, modals, popovers" },
      { name: "surface-muted", usage: "Input fields, nested panels" },
      { name: "surface-warm", usage: "Page cards, secondary buttons, filters" },
      { name: "overlay", usage: "Modal backdrop" },
    ],
  },
  {
    group: "Text",
    tokens: [
      { name: "ink", usage: "Body text" },
      { name: "ink-muted", usage: "Secondary text, metadata, placeholders" },
      { name: "ink-disabled", usage: "Disabled text" },
    ],
  },
  {
    group: "Lines",
    tokens: [
      { name: "strong", usage: "Strong outlines (buttons, search bar)" },
      { name: "divider", usage: "Section dividers" },
      { name: "track", usage: "Progress bar track" },
    ],
  },
  {
    group: "Status",
    tokens: [
      { name: "success", usage: "Solved / completed" },
      { name: "success-subtle", usage: "Success badge background" },
      { name: "warning", usage: "Partially solved / attention" },
      { name: "warning-subtle", usage: "Warning badge background" },
      { name: "danger", usage: "Errors, failed state" },
      { name: "danger-subtle", usage: "Error banner background" },
      { name: "danger-border", usage: "Error banner border" },
    ],
  },
]

export const containerTokens = [
  { name: "page", usage: "max-w-page: page content column" },
  { name: "content", usage: "max-w-content: ResponsiveCardWrapper default" },
  { name: "card", usage: "max-w-card: listing cards (library items, challenges)" },
]
