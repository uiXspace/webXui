# Auto-layout Mind Map

Explore a radial mind-map layout.

## Install

```sh
npx webxui add auto-mindmap
```

## Imports

```tsx
import { AutoMindmap } from 'webxui/auto-mindmap'
```

## Example

```tsx
import { AutoMindmap } from 'webxui/auto-mindmap'
import 'webxui/styles.css'

export function Example() {
  return (
    <AutoMindmap
      line={"solid"}
      orientation={"horizontal"}
      shape={"circle"}
    />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| defaultOutline | string \| undefined | sampleOutline |  |
| outline | string \| undefined |  |  |
| onOutlineChange | ((outline: string) => void) \| undefined |  |  |
| label | string \| undefined |  |  |
| line | MindMapLine \| undefined |  |  |
| onSelect | ((id: string \| null) => void) \| undefined |  |  |
| orientation | "horizontal" \| "vertical" \| undefined |  |  |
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
