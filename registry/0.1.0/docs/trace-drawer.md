# Latency Trace Drawer

Inspect a latency waterfall and copy the raw data for an individual execution span.

## Install

```sh
npx webxui add trace-drawer
```

## Imports

```tsx
import { TraceDrawer } from 'webxui/trace-drawer'
```

## Example

```tsx
import { TraceDrawer } from 'webxui/trace-drawer'
import 'webxui/styles.css'

export function Example() {
  return (
    <TraceDrawer />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| spans | readonly TraceSpan[] \| undefined | preview |  |
| title | ReactNode | 'Trace inspector' |  |
| trigger | ReactNode | 'Inspect trace' |  |
| footer | ReactNode |  | Adds a footer of dialog actions. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| open | boolean \| undefined |  | Sets visibility in controlled mode. |
| defaultOpen | boolean \| undefined |  | Sets initial visibility in uncontrolled mode. |
| onOpenChange | ((open: boolean) => void) \| undefined |  | Receives requests to open or close the dialog. |
| side | "left" \| "right" \| "top" \| "bottom" \| undefined |  | Places the drawer against the requested viewport edge. |
| description | ReactNode |  | Supplies optional instructions or context. |
| dismissOutside | boolean \| undefined |  | Closes the dialog when a pointer clicks the backdrop. |
| showClose | boolean \| undefined |  | Shows the standard close button in the header. |
| initialFocusRef | RefObject<HTMLElement \| null> \| undefined |  | Focuses a specific element inside the dialog after opening. |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- Give the dialog a descriptive title. Keep focusable actions inside the dialog and support Escape dismissal.
