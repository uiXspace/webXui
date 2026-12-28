# CRM Dashboard

Manage accounts, contacts, sales opportunities, tasks and pipeline value.

## Install

```sh
npx webxui add crm-dashboard
```

## Imports

```tsx
import { CrmDashboard } from 'webxui/crm-dashboard'
```

## Example

```tsx
import { CrmDashboard } from 'webxui/crm-dashboard'
import 'webxui/styles.css'

export function Example() {
  return (
    <CrmDashboard />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| initialDeals | readonly Opportunity[] \| undefined | seed |  |
| currency | string \| undefined | 'USD' |  |
| onDealsChange | ((next: readonly Opportunity[]) => void) \| undefined |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- Associate each editable control with a visible label or an accessible name.
