# Sidebars (6 Styles)

Hosts supporting navigation in the persistent reference sidebar.

## Install

```sh
npx webxui add sidebar
```

## Imports

```tsx
import { Sidebar } from 'webxui/sidebar'
```

## Example

```tsx
import { Sidebar } from 'webxui/sidebar'
import 'webxui/styles.css'

export function Example() {
  return (
    <Sidebar>Sidebars (6 Styles)</Sidebar>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| open | boolean \| undefined | false | Shows the sidebar when it is collapsed at a narrow viewport. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |

