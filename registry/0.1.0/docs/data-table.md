# Data Table

Browse and update one dataset through a synced table, board, card, list, or insights view.

## Install

```sh
npx webxui add data-table
```

## Imports

```tsx
import { DataTable } from 'webxui/data-table'
```

## Example

```tsx
import { DataTable } from 'webxui/data-table'
import 'webxui/styles.css'

export function Example() {
  return (
    <DataTable label={"Workspace"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| rows | readonly DataTableRow[] \| undefined |  |  |
| defaultRows | readonly DataTableRow[] \| undefined | sample |  |
| statuses | readonly string[] \| undefined | defaultStatuses |  |
| defaultColumns | readonly DataTableColumn[] \| undefined | [] |  |
| defaultView | View \| undefined | 'table' |  |
| onRowsChange | ((rows: readonly DataTableRow[]) => void) \| undefined |  |  |
| label | string \| undefined | 'Workspace' |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- Associate each editable control with a visible label or an accessible name.
- For graphics that communicate data, include a readable label or text summary.
