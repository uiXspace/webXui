# Dialog

Opens a modal dialog with native focus containment, Escape, and focus return.

## Install

```sh
npx webxui add dialog
```

## Imports

```tsx
import { Dialog } from 'webxui/dialog'
```

## Example

```tsx
import { Dialog } from 'webxui/dialog'
import 'webxui/styles.css'

export function Example() {
  return (
    <Dialog
      title={"Confirm changes"}
      description={"Review the changes before continuing."}
      trigger={"Open dialog"}
      dismissOutside
      showClose
    >The document has been updated.</Dialog>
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
| defaultOpen | boolean \| undefined | false | Sets initial visibility in uncontrolled mode. |
| onOpenChange | ((open: boolean) => void) \| undefined |  | Receives requests to open or close the dialog. |
| dismissOutside | boolean \| undefined | true | Closes the dialog when a pointer clicks the backdrop. |
| showClose | boolean \| undefined | true | Shows the standard close button in the header. |
| initialFocusRef | RefObject<HTMLElement \| null> \| undefined |  | Focuses a specific element inside the dialog after opening. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |

- The platform dialog contains focus while modal.
- Escape dismisses the modal. Focus returns to the opener when the dialog closes.
- Always provide a visible title.
