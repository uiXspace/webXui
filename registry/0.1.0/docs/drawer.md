# Drawer

Opens a modal panel anchored to an edge of the viewport.

## Install

```sh
npx webxui add drawer
```

## Imports

```tsx
import { Drawer } from 'webxui/drawer'
```

## Example

```tsx
import { Drawer } from 'webxui/drawer'
import 'webxui/styles.css'

export function Example() {
  return (
    <Drawer title={"Review activity"} trigger={"Open drawer"}>Review the latest changes in this drawer.</Drawer>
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
