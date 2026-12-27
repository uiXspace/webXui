# Timeframe Command Bar

Collects breadcrumb, title, timeframes, search, and actions into a responsive command bar.

## Install

```sh
npx webxui add command-bar
```

## Imports

```tsx
import { CommandBar } from 'webxui/command-bar'
```

## Example

```tsx
import { CommandBar } from 'webxui/command-bar'
import 'webxui/styles.css'

export function Example() {
  return (
    <CommandBar
      title={"Workspace overview"}
      breadcrumb={[{"label":"Workspace"},{"label":"Reports"}]}
      timeframes={[{"value":"week","label":"7 days"},{"value":"month","label":"30 days"}]}
      onSearch={() => console.info('Action completed')}
      shortcut={"⌘K"}
    />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| title | ReactNode |  | Provides the title of the workspace or page. |
| breadcrumb | readonly { label: ReactNode; href?: string; }[] \| undefined |  | Describes the current location above the main title. |
| timeframes | readonly TabItem[] \| undefined |  | Provides the available timeframe choices. |
| timeframe | string \| undefined |  | Sets the current timeframe in controlled mode. |
| onTimeframeChange | ((value: string) => void) \| undefined |  | Receives timeframe changes. |
| onSearch | (() => void) \| undefined |  | Opens the owner's command or search surface. |
| shortcut | string \| undefined |  | Sets the displayed key chord for the search action. |
| actions | ReactNode |  | Supplies the primary action and any secondary commands. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
