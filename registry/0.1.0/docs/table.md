# Table

Wraps a semantic table so columns can scroll on narrow viewports.

## Install

```sh
npx webxui add table
```

## Imports

```tsx
import { Table } from 'webxui/table'
```

## Example

```tsx
import { Table } from 'webxui/table'
import 'webxui/styles.css'

export function Example() {
  return (
    <Table caption={"Project status"} children={<>
        <thead><tr><th scope="col">Project</th><th scope="col">Status</th></tr></thead>
        <tbody>
          <tr><th scope="row">Design tokens</th><td>Ready</td></tr>
          <tr><th scope="row">Form patterns</th><td>Pending review</td></tr>
        </tbody>
      </>} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| caption | ReactNode |  | Supplies a caption that identifies the table to assistive technologies. |
| wrapperClassName | string \| undefined |  | Adds a class to the horizontal scroll container. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |

