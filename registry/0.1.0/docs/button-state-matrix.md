# Button Sizing & 6-State Matrix

Displays the six interaction states of a primary or secondary button.

## Install

```sh
npx webxui add button-state-matrix
```

## Imports

```tsx
import { ButtonStateMatrix } from 'webxui/button-state-matrix'
```

## Example

```tsx
import { ButtonStateMatrix } from 'webxui/button-state-matrix'
import 'webxui/styles.css'

export function Example() {
  return (
    <ButtonStateMatrix variant={"primary"}>Button Sizing & 6-State Matrix</ButtonStateMatrix>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| variant | "primary" \| "secondary" \| undefined | 'primary' | Chooses the reference's primary or secondary control dimensions. |
| label | ReactNode | 'Continue' | Supplies the action text repeated across the specimens. |
| onActivate | ((state: (typeof states)[number]) => void) \| undefined |  | Receives activation of an enabled specimen. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
