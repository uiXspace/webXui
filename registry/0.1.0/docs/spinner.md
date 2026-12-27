# Spinner

Shows an activity indicator with an optional accessible label.

## Install

```sh
npx webxui add spinner
```

## Imports

```tsx
import { Spinner } from 'webxui/spinner'
```

## Example

```tsx
import { Spinner } from 'webxui/spinner'
import 'webxui/styles.css'

export function Example() {
  return (
    <Spinner size={"md"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| label | string \| undefined |  | Names an independently accessible loading indicator. |
| size | "sm" \| "md" \| "lg" \| undefined | 'md' | Chooses the indicator dimensions. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| type | string \| undefined |  |  |

- For graphics that communicate data, include a readable label or text summary.
