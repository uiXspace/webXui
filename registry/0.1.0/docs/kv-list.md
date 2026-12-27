# Key-Value Spec List

Lay out key/value facts with aligned values and optional copy actions.

## Install

```sh
npx webxui add kv-list
```

## Imports

```tsx
import { KvList } from 'webxui/kv-list'
```

## Example

```tsx
import { KvList } from 'webxui/kv-list'
import 'webxui/styles.css'

export function Example() {
  return (
    <KvList label={"Specifications"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| entries | readonly KvEntry[] \| undefined | sample |  |
| label | string \| undefined | 'Specifications' |  |

- Use the label property to identify this component in context.
