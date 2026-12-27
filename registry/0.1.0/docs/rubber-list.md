# Rubber-Band List

Scrolls a list with native keyboard and wheel input plus elastic pointer overscroll at its boundaries.

## Install

```sh
npx webxui add rubber-list
```

## Imports

```tsx
import { RubberList } from 'webxui/rubber-list'
```

## Example

```tsx
import { RubberList } from 'webxui/rubber-list'
import 'webxui/styles.css'

export function Example() {
  return (
    <RubberList size={"md"}>Rubber-Band List</RubberList>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| size | "sm" \| "md" \| "lg" \| undefined | 'md' | Sets the vertical size of the viewport. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |

