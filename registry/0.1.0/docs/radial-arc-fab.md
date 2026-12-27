# Curved Radial Arc FAB

Fans shortcuts outward along curved paths from a compact floating action button.

## Install

```sh
npx webxui add radial-arc-fab
```

## Imports

```tsx
import { RadialArcFab } from 'webxui/radial-arc-fab'
```

## Example

```tsx
import { RadialArcFab } from 'webxui/radial-arc-fab'
import 'webxui/styles.css'

export function Example() {
  return (
    <RadialArcFab actions={[{"value":"document","label":"New document","icon":"✎"},{"value":"link","label":"Add link","icon":"↗"},{"value":"upload","label":"Upload file","icon":"↑"}]} defaultOpen={false} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| actions | readonly DialAction[] |  | Supplies the actions revealed by the trigger. |
| onSelect | ((value: string) => void) \| undefined |  | Receives the action selected by the user. |
| open | boolean \| undefined |  | Sets controlled visibility for the action options. |
| defaultOpen | boolean \| undefined |  | Opens the actions initially when uncontrolled. |
| onOpenChange | ((open: boolean) => void) \| undefined |  | Receives open or close requests. |
| label | string \| undefined |  | Names the trigger and the revealed group of actions. |
| className | string \| undefined |  | Supplies a class for a composition to position the dial. |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
