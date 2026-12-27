# Star Rating

A keyboard-operable star rating with a hover preview and textual sentiment.

## Install

```sh
npx webxui add star-rating
```

## Imports

```tsx
import { StarRating } from 'webxui/star-rating'
```

## Example

```tsx
import { StarRating } from 'webxui/star-rating'
import 'webxui/styles.css'

export function Example() {
  return (
    <StarRating label={"Rating"} disabled={false} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| value | number \| undefined |  |  |
| defaultValue | number \| undefined | 0 |  |
| onValueChange | ((value: number) => void) \| undefined |  |  |
| label | string \| undefined | 'Rating' |  |
| disabled | boolean \| undefined | false |  |

- Associate each editable control with a visible label or an accessible name.
