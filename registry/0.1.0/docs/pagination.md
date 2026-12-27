# Pagination

Navigates pages with previous and next actions and a bounded set of numbered controls.

## Install

```sh
npx webxui add pagination
```

## Imports

```tsx
import { Pagination } from 'webxui/pagination'
```

## Example

```tsx
import { Pagination } from 'webxui/pagination'
import 'webxui/styles.css'

export function Example() {
  return (
    <Pagination count={8} defaultPage={1} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| count | number |  | Supplies the total number of pages. |
| page | number \| undefined |  | Sets the active page, starting at one. |
| defaultPage | number \| undefined | 1 | Sets the initial page in uncontrolled mode. |
| onPageChange | ((page: number) => void) \| undefined |  | Receives the newly selected page. |
| pageSize | number \| undefined |  | Provides a fixed page size to display the results range. |
| totalItems | number \| undefined |  | Provides the overall result count for the last page readout. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- Status changes are presented in a live region. Use short text that makes sense on its own.
