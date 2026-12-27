# Link

Provides themed styling for a semantic hyperlink.

## Install

```sh
npx webxui add link
```

## Imports

```tsx
import { Link } from 'webxui/link'
```

## Example

```tsx
import { Link } from 'webxui/link'
import 'webxui/styles.css'

export function Example() {
  return (
    <Link href={"#components/actions"}>Browse the component catalogue</Link>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |
| type | string \| undefined |  |  |

- Give links a descriptive destination name and retain visible keyboard focus.
