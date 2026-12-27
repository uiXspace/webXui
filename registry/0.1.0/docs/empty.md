# Empty

Helps users understand an empty region and provides an optional way forward.

## Install

```sh
npx webxui add empty
```

## Imports

```tsx
import { Empty } from 'webxui/empty'
```

## Example

```tsx
import { Empty } from 'webxui/empty'
import 'webxui/styles.css'

export function Example() {
  return (
    <Empty title={"No matching projects"} description={"Change the filters to see more results."} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| title | ReactNode |  | Names the missing content. |
| description | ReactNode |  | Explains why the content is missing or how to proceed. |
| icon | ReactNode |  | Supplies a leading visual identifier. |
| action | ReactNode |  | Supplies an action for resolving the empty state. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |

