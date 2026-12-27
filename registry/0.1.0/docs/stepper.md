# Wizard Stepper

Presents a linear workflow with a completion rail and Back and Next controls.

## Install

```sh
npx webxui add stepper
```

## Imports

```tsx
import { Stepper } from 'webxui/stepper'
```

## Example

```tsx
import { Stepper } from 'webxui/stepper'
import 'webxui/styles.css'

export function Example() {
  return (
    <Stepper steps={[{"value":"account","label":"Account","content":"Set up your account."},{"value":"workspace","label":"Workspace","content":"Configure your workspace."}]} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| steps | readonly { value: string; label: ReactNode; content?: ReactNode; }[] |  | Supplies the ordered workflow stages. |
| value | string \| undefined |  | Sets the active stage when controlled. |
| defaultValue | string \| undefined |  | Sets the initial stage when uncontrolled. |
| onValueChange | ((value: string) => void) \| undefined |  | Receives the requested stage after navigation. |
| canAdvance | boolean \| undefined | true | Prevents proceeding from a stage until its form is valid. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
