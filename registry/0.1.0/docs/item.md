# Item

Align a media slot, content, and actions across one tonal row.

## Install

```sh
npx webxui add item
```

## Imports

```tsx
import { Item } from 'webxui/item'
```

## Example

```tsx
import { Item } from 'webxui/item'
import 'webxui/styles.css'

export function Example() {
  return (
    <Item>Item</Item>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| leading | ReactNode |  |  |
| trailing | ReactNode |  |  |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |

