# Floating Speed Dial

Reveals a vertical group of shortcuts from a floating action button.

## Install

```sh
npx webxui add speed-dial
```

## Imports

```tsx
import { SpeedDial } from 'webxui/speed-dial'
```

## Example

```tsx
import { SpeedDial } from 'webxui/speed-dial'
import 'webxui/styles.css'

export function Example() {
  return (
    <SpeedDial actions={[{"value":"document","label":"New document","icon":"✎"},{"value":"link","label":"Add link","icon":"↗"},{"value":"upload","label":"Upload file","icon":"↑"}]} defaultOpen={false} />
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
