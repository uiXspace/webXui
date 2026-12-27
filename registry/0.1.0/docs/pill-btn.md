# Tactile Pill Buttons

Renders a material-styled pill with an optional loading state.

## Install

```sh
npx webxui add pill-btn
```

## Imports

```tsx
import { PillButton } from 'webxui/pill-btn'
```

## Example

```tsx
import { PillButton } from 'webxui/pill-btn'
import 'webxui/styles.css'

export function Example() {
  return (
    <PillButton size={"md"} disabled={false}>Tactile Pill Buttons</PillButton>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| material | "obsidian-gloss" \| "ceramic-emboss" \| "neon-lime" \| "frosted-glass" \| "recessed-ghost" \| undefined | 'obsidian-gloss' | Chooses the pill's material treatment. |
| size | ButtonSize \| undefined | 'md' | Selects a compact or enlarged pill size. |
| loading | boolean \| undefined |  | Displays a spinner and prevents repeated activation. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |
| disabled | boolean \| undefined |  |  |
| type | "button" \| "submit" \| "reset" \| undefined |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
