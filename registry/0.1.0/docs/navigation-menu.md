# Navigation Menu

Shows link groups in themed flyouts that preserve native link navigation.

## Install

```sh
npx webxui add navigation-menu
```

## Imports

```tsx
import { NavigationMenu } from 'webxui/navigation-menu'
```

## Example

```tsx
import { NavigationMenu } from 'webxui/navigation-menu'
import 'webxui/styles.css'

export function Example() {
  return (
    <NavigationMenu groups={[{"label":"Explore","items":[{"href":"#components/actions","title":"Actions"},{"href":"#components/dates","title":"Date & Time"}]}]} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| groups | readonly { label: string; items: readonly { href: string; title: ReactNode; description?: ReactNode; }[]; }[] |  | Groups destination links into a set of topic menus. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- Give links a descriptive destination name and retain visible keyboard focus.
