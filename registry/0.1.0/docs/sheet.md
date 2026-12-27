# Sheet

Opens a modal panel anchored to an edge of the viewport.

## Install

```sh
npx webxui add sheet
```

## Imports

```tsx
import { Sheet } from 'webxui/sheet'
```

## Example

```tsx
import { Sheet } from 'webxui/sheet'
import 'webxui/styles.css'

export function Example() {
  return (
    <Sheet title={"Workspace details"} trigger={"Open sheet"}>This panel preserves the surrounding workspace.</Sheet>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| side | "left" \| "right" \| "top" \| "bottom" \| undefined | 'right' | Places the drawer against the requested viewport edge. |
| title | ReactNode |  | Supplies the accessible dialog title. |
| description | ReactNode |  | Supplies optional instructions or context. |
| trigger | ReactNode |  | Supplies the button that opens the dialog. |
| footer | ReactNode |  | Adds a footer of dialog actions. |
| open | boolean \| undefined |  | Sets visibility in controlled mode. |
| defaultOpen | boolean \| undefined |  | Sets initial visibility in uncontrolled mode. |
| onOpenChange | ((open: boolean) => void) \| undefined |  | Receives requests to open or close the dialog. |
| dismissOutside | boolean \| undefined |  | Closes the dialog when a pointer clicks the backdrop. |
| showClose | boolean \| undefined |  | Shows the standard close button in the header. |
| initialFocusRef | RefObject<HTMLElement \| null> \| undefined |  | Focuses a specific element inside the dialog after opening. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |

- Give the dialog a descriptive title. Keep focusable actions inside the dialog and support Escape dismissal.
