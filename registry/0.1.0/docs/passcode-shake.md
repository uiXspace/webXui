# Passcode Shake Pad

A four-digit entry pad that shows validation feedback from the caller.

## Install

```sh
npx webxui add passcode-shake
```

## Imports

```tsx
import { PasscodeShake } from 'webxui/passcode-shake'
```

## Example

```tsx
import { PasscodeShake } from 'webxui/passcode-shake'
import 'webxui/styles.css'

export function Example() {
  return (
    <PasscodeShake label={"Enter sample passcode"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| label | string \| undefined | 'Enter sample passcode' |  |
| verify | ((digits: string) => boolean) \| undefined | (digits) => digits === '1234' |  |
| onVerified | (() => void) \| undefined |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
