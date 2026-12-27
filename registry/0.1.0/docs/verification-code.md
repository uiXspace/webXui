# Two-factor verification code

Enter a one-time verification code and hand the completed digits to the consumer.

## Install

```sh
npx webxui add verification-code
```

## Imports

```tsx
import { VerificationCode } from 'webxui/verification-code'
```

## Example

```tsx
import { VerificationCode } from 'webxui/verification-code'
import 'webxui/styles.css'

export function Example() {
  return (
    <VerificationCode />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| length | 6 \| 4 \| 5 \| 7 \| 8 \| undefined | 6 |  |
| onSubmit | ((code: string) => void) \| undefined |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
