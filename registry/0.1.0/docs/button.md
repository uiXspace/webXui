# Button

Triggers an action. Set type to submit explicitly to submit a form.

## Install

```sh
npx webxui add button
```

## Imports

```tsx
import { Button } from 'webxui/button'
```

## Example

```tsx
import { Button } from 'webxui/button'
import 'webxui/styles.css'

export function Example() {
  return (
    <Button
      variant={"primary"}
      size={"md"}
      disabled={false}
      pill={false}
    >Save changes</Button>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| variant | ButtonVariant \| undefined | 'primary' | Uses a semantic tone from the active theme. |
| size | ButtonSize \| undefined | 'md' | Selects the button dimensions. |
| pill | boolean \| undefined |  | Uses the pill radius regardless of the default shape. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |
| disabled | boolean \| undefined |  |  |
| type | "button" \| "submit" \| "reset" \| undefined | 'button' |  |

- A native button supports Enter and Space.
- Provide an accessible name for icon-only actions.
- Native disabled buttons are skipped during keyboard navigation.
