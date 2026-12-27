# Breadcrumb

Shows the current location within a hierarchy of links.

## Install

```sh
npx webxui add breadcrumb
```

## Imports

```tsx
import { Breadcrumb } from 'webxui/breadcrumb'
```

## Example

```tsx
import { Breadcrumb } from 'webxui/breadcrumb'
import 'webxui/styles.css'

export function Example() {
  return (
    <Breadcrumb items={[{"label":"Components","href":"#components/actions"},{"label":"Navigation"}]} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| items | readonly { label: ReactNode; href?: string; }[] |  | Orders ancestor destinations from the broadest to the current location. |
| separator | ReactNode | '/' | Changes the visual separator between destinations. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |

- Give links a descriptive destination name and retain visible keyboard focus.
