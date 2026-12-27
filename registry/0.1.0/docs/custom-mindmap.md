# Custom Layout Mind Map

Edit a freeform graph with positioned nodes.

## Install

```sh
npx webxui add custom-mindmap
```

## Imports

```tsx
import { CustomMindmap } from 'webxui/custom-mindmap'
```

## Example

```tsx
import { CustomMindmap } from 'webxui/custom-mindmap'
import 'webxui/styles.css'

export function Example() {
  return (
    <CustomMindmap line={"solid"} shape={"circle"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| defaultJson | string \| undefined | sample |  |
| json | string \| undefined |  |  |
| onJsonChange | ((json: string) => void) \| undefined |  |  |
| label | string \| undefined |  |  |
| line | MindMapLine \| undefined |  |  |
| onSelect | ((id: string \| null) => void) \| undefined |  |  |
| shape | MindMapShape \| undefined |  |  |
| defaultShape | MindMapShape \| undefined |  |  |
| onShapeChange | ((shape: MindMapShape) => void) \| undefined |  |  |
| defaultLine | MindMapLine \| undefined |  |  |
| onLineChange | ((line: MindMapLine) => void) \| undefined |  |  |
| appearanceControls | boolean \| undefined | true | Shows the shape and line options. Defaults to the branch controls setting. |
| controls | boolean \| undefined |  |  |
| selected | string \| null \| undefined |  |  |
| collapsed | ReadonlySet<string> \| undefined |  |  |
| onCollapsedChange | ((ids: ReadonlySet<string>) => void) \| undefined |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- Associate each editable control with a visible label or an accessible name.
