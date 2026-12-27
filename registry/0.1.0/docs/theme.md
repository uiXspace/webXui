# Theme Provider

Apply the same palette, shape, motion and material settings as the explorer.

## Install

```sh
npx webxui add theme
```

## Imports

```tsx
import { ThemeProvider } from 'webxui/theme'
```

## Example

```tsx
import { ThemeProvider } from 'webxui/theme'
import 'webxui/styles.css'

export function Example() {
  return (
    <ThemeProvider>Application content</ThemeProvider>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children | ReactNode |  |  |
| initial | Partial<ThemeConfig> \| undefined |  |  |
| storageKey | string \| false \| undefined | 'webxui.theme.v1' |  |

