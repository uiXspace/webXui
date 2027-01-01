# Table

Render a semantic table or supply rows and columns for sorting and on-demand filters.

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
    <Table
      aria-label={"Project status"}
      columns={[{"key":"id","label":"ID","width":"15%"},{"key":"title","label":"Suite","width":"30%"},{"key":"owner","label":"Owner","width":"18%"},{"key":"status","label":"Status","width":"20%","filter":"select"},{"key":"score","label":"Score","width":"17%","filter":"minimum"}]}
      rows={[{"id":"SH-101","title":"BaseSchedule Create Rules","owner":"Shannu","status":"Done","score":98},{"id":"SH-102","title":"XCL Parameter Override Suite","owner":"Anem","status":"Done","score":94},{"id":"SH-103","title":"XTL Transition Determinism","owner":"QA Bot","status":"Review","score":86},{"id":"SH-104","title":"Stop Record DB Integrity","owner":"Shannu","status":"In Progress","score":78},{"id":"SH-105","title":"Arrow Message Parser Guard","owner":"Priya","status":"Backlog","score":62},{"id":"SH-106","title":"Tonal Theme Export Pipeline","owner":"QA Bot","status":"Backlog","score":71}]}
    />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| caption | ReactNode |  |  |
| wrapperClassName | string \| undefined |  |  |
| columns | readonly TableColumn[] \| undefined |  | Provide columns and rows instead of children for sortable headers. |
| rows | readonly RecordRow[] \| undefined | [] |  |
| filters | "combined" \| "global-pills" \| "col-filters" \| "plain" \| undefined | 'combined' |  |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- Associate each editable control with a visible label or an accessible name.
