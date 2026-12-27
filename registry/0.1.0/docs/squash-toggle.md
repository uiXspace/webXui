# Hold-Stretch Squash Toggle

A switch with the reference's held and released squish interaction.

## Install

```sh
npx webxui add squash-toggle
```

## Imports

```tsx
import { SquashToggle } from 'webxui/squash-toggle'
```

## Example

```tsx
import { SquashToggle } from 'webxui/squash-toggle'
import 'webxui/styles.css'

export function Example() {
  return (
    <SquashToggle
      label={"Enable squash switch"}
      defaultChecked={false}
      disabled={false}
    />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| label | ReactNode | 'Squash switch' | Adds a visible label to the switch. |
| size | "sm" \| "md" \| "lg" \| undefined |  | Chooses a switch track size. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |
| disabled | boolean \| undefined |  |  |

- Use the label property to identify this component in context.
