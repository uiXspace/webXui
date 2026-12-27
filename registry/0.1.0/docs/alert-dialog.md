# Alert Dialog

Runs a deliberate confirmation without closing on a backdrop click.

## Install

```sh
npx webxui add alert-dialog
```

## Imports

```tsx
import { AlertDialog } from 'webxui/alert-dialog'
```

## Example

```tsx
import { AlertDialog } from 'webxui/alert-dialog'
import 'webxui/styles.css'

export function Example() {
  return (
    <AlertDialog title={"Confirm action"} trigger={"Open alert dialog"}>The change affects all workspace members.</AlertDialog>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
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
