# Mind Map

Arrange connected nodes and inspect highlighted paths.

## Install

```sh
npx webxui add mind-map
```

## Imports

```tsx
import { MindMap } from 'webxui/mind-map'
```

## Example

```tsx
import { MindMap } from 'webxui/mind-map'
import 'webxui/styles.css'

export function Example() {
  return (
    <MindMap
      root={{"id":"root","label":"Design system","children":[{"id":"tokens","label":"Tokens"},{"id":"components","label":"Components"}]}}
      label={"Mind map"}
      orientation={"horizontal"}
      shape={"circle"}
      line={"solid"}
    />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| root | MindMapNode \| undefined | example |  |
| label | string \| undefined | 'Mind map' |  |
| orientation | "horizontal" \| "vertical" \| undefined | 'horizontal' |  |
| shape | MindMapShape \| undefined |  |  |
| defaultShape | MindMapShape \| undefined | 'squircle' |  |
| onShapeChange | ((shape: MindMapShape) => void) \| undefined |  |  |
| line | MindMapLine \| undefined |  |  |
| defaultLine | MindMapLine \| undefined | 'solid' |  |
| onLineChange | ((line: MindMapLine) => void) \| undefined |  |  |
| appearanceControls | boolean \| undefined | controls | Shows the shape and line options. Defaults to the branch controls setting. |
| controls | boolean \| undefined | false |  |
| selected | string \| null \| undefined |  |  |
| onSelect | ((id: string \| null) => void) \| undefined |  |  |
| collapsed | ReadonlySet<string> \| undefined |  |  |
| onCollapsedChange | ((ids: ReadonlySet<string>) => void) \| undefined |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- For graphics that communicate data, include a readable label or text summary.
