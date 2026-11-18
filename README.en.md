# UAsyncContent Async Content

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Orchestrates loading, success and error states for async pages or blocks.

- Category：Feedback
- Since：0.1.1

## Install

```bash
pnpm add @uilo/kit-async-content
```

Import styles：

```ts
import '@uilo/kit-async-content/style.css';
```

## Usage

```vue
<script setup lang="ts">
import { UAsyncContent } from '@uilo/kit-async-content';

const load = async (): Promise<string> => 'Content loaded';
</script>

<template>
  <UAsyncContent :action="load" error-text="Failed to load" error-button-text="Retry">
    <p class="async-content-demo__text">Content loaded</p>
  </UAsyncContent>
</template>

<style scoped>
.async-content-demo__text {
  margin: 0;
  color: var(--uilo-color-text);
}
</style>
```

## API

### Props

| Prop                  | Type               | Default     | Description                                                             |
| --------------------- | ------------------ | ----------- | ----------------------------------------------------------------------- |
| `action?`             | `() => Promise<T>` | `undefined` | Main action; renders the default slot after it resolves.                |
| `mode?`               | `AsyncContentMode` | `'page'`    | Loading presentation.                                                   |
| `errorText?`          | `string`           | `—`         | Error description; falls back to the thrown error message.              |
| `errorButtonText?`    | `string`           | `—`         | Error action label; empty hides the button.                             |
| `errorImage?`         | `string`           | `—`         | Image URL for the error state.                                          |
| `autoLoad?`           | `boolean`          | `true`      | Whether to run the action on mount.                                     |
| `refreshOnActivated?` | `boolean`          | `false`     | Whether to rerun on keep-alive activation (skips the first activation). |

### Events

| Event     | Payload            | Description                        |
| --------- | ------------------ | ---------------------------------- |
| `success` | `[payload: T]`     | Emitted when the action resolves.  |
| `error`   | `[error: unknown]` | Emitted when the action rejects.   |
| `retry`   | `[]`               | Emitted when a retry is triggered. |

### Slots

| Slot      | Description           |
| --------- | --------------------- |
| `default` | Success content.      |
| `loading` | Custom loading state. |
| `error`   | Custom error state.   |

## Examples

- `BasicDemo.en-US.vue`: Basic usage
- `ManualDemo.en-US.vue`: Manual loading
