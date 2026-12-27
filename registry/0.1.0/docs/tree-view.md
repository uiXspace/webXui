# Nested Tree Explorer

Explores a nested tree with aria-expanded branches, roving focus, and keyboard selection.

## Install

```sh
npx webxui add tree-view
```

## Imports

```tsx
import { TreeView } from 'webxui/tree-view'
```

## Example

```tsx
import { TreeView } from 'webxui/tree-view'
import 'webxui/styles.css'

export function Example() {
  return (
    <TreeView items={[{"value":"design","label":"Design resources","children":[{"value":"tokens","label":"Tokens"},{"value":"components","label":"Components"}]},{"value":"guide","label":"Getting started"}]} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| items | readonly TreeNode[] |  | Supplies a tree of uniquely identified items. |
| value | string \| undefined |  | Sets which tree node is selected in controlled mode. |
| defaultValue | string \| undefined |  | Sets the initial selection in uncontrolled mode. |
| onValueChange | ((value: string) => void) \| undefined |  | Receives the selected node's value. |
| defaultExpanded | readonly string[] \| undefined | [] | Sets the initially expanded branches. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |

