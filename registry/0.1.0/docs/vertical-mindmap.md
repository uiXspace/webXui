# Vertical Node Layout

Explore a mind map organized from top to bottom.

## Install

```sh
npx webxui add vertical-mindmap
```

## Imports

```tsx
import { VerticalMindmap } from 'webxui/vertical-mindmap'
```

## Example

```tsx
import { VerticalMindmap } from 'webxui/vertical-mindmap'
import 'webxui/styles.css'

export function Example() {
  return (
    <VerticalMindmap
      root={{"id":"root","label":"Design system","children":[{"id":"tokens","label":"Tokens"},{"id":"components","label":"Components"}]}}
      line={"solid"}
      shape={"circle"}
    />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| label | string \| undefined |  |  |
| line | MindMapLine \| undefined |  |  |
| onSelect | ((id: string \| null) => void) \| undefined |  |  |
| root | MindMapNode \| undefined |  |  |
| shape | MindMapShape \| undefined |  |  |
| defaultShape | MindMapShape \| undefined |  |  |
| onShapeChange | ((shape: MindMapShape) => void) \| undefined |  |  |
| defaultLine | MindMapLine \| undefined |  |  |
| onLineChange | ((line: MindMapLine) => void) \| undefined |  |  |
| appearanceControls | boolean \| undefined |  | Shows the shape and line options. Defaults to the branch controls setting. |
| controls | boolean \| undefined |  |  |
| selected | string \| null \| undefined |  |  |
| collapsed | ReadonlySet<string> \| undefined |  |  |
| onCollapsedChange | ((ids: ReadonlySet<string>) => void) \| undefined |  |  |

- Use the label property to identify this component in context.
