# UAsyncContent Async Content

English | [简体中文](https://github.com/UiloOrg/kit-async-content/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Orchestrates loading, success and error states for async pages or blocks.

- Category：Feedback
- Since：0.1.1
- Repository：[UiloOrg/kit-async-content](https://github.com/UiloOrg/kit-async-content)

## Install

```bash
pnpm add @uilo/kit-async-content
```

## Usage

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UAsyncContent } from '@uilo/kit-async-content';

const content = ref<{ reload: () => Promise<void> } | null>(null);

const load = async (): Promise<string> => {
  await new Promise((resolve) => setTimeout(resolve, 800));
  return 'Content loaded';
};
</script>

<template>
  <div class="async-content-demo">
    <UButton size="sm" variant="primary" @click="content?.reload()">Reload</UButton>
    <UAsyncContent
      ref="content"
      :action="load"
      error-title="Load failed"
      error-text="Failed to load"
      error-button-text="Retry"
    >
      <p class="async-content-demo__text">Content loaded</p>
    </UAsyncContent>
  </div>
</template>

<style scoped>
.async-content-demo {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-3);
}

.async-content-demo > .u-button {
  align-self: flex-start;
}

.async-content-demo__text {
  margin: 0;
  color: var(--uilo-color-text-primary);
}
</style>
```

## Examples

- `BasicDemo.en-US.vue`: Basic usage
- `ManualDemo.en-US.vue`: Manual loading
- `SkeletonDemo.en-US.vue`: Skeleton loading slot
- `InnerDemo.en-US.vue`: Inner states
- `SlotDemo.en-US.vue`: Slot via prop

## API

### Props

| Prop                  | Type               | Default     | Description                                                             |
| --------------------- | ------------------ | ----------- | ----------------------------------------------------------------------- |
| `action?`             | `() => Promise<T>` | `undefined` | Main action; renders the default slot after it resolves.                |
| `mode?`               | `AsyncContentMode` | `'page'`    | Loading presentation.                                                   |
| `errorTitle?`         | `string`           | `—`         | Error title.                                                            |
| `errorText?`          | `string`           | `—`         | Error description; falls back to the thrown error message.              |
| `errorButtonText?`    | `string`           | `—`         | Error action label; empty hides the button.                             |
| `errorImage?`         | `string`           | `—`         | Image URL for the error state.                                          |
| `autoLoad?`           | `boolean`          | `true`      | Whether to run the action on mount.                                     |
| `refreshOnActivated?` | `boolean`          | `false`     | Whether to rerun on keep-alive activation (skips the first activation). |
| `subComponents?`      | `SubComponents`    | `—`         | Subcomponent configuration.                                             |

### Events

| Event     | Payload            | Description                        |
| --------- | ------------------ | ---------------------------------- |
| `success` | `[payload: T]`     | Emitted when the action resolves.  |
| `error`   | `[error: unknown]` | Emitted when the action rejects.   |
| `retry`   | `[]`               | Emitted when a retry is triggered. |

### Exposed API

| Method          | Type                                                                                                                                                         | Description |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------- |
| `root`          | `HTMLElement \| null`                                                                                                                                        | —           |
| `subComponents` | `{     result: ComponentPublicInstance \| null;     loadingBlock: ComponentPublicInstance \| null;     loadingOverlay: ComponentPublicInstance \| null;   }` | —           |
| `reload`        | `() => Promise<void>`                                                                                                                                        | —           |
| `status`        | `AsyncContentStatus`                                                                                                                                         | —           |

### Slots

| Slot                          | Payload | Description           |
| ----------------------------- | ------- | --------------------- |
| `default`                     | —       | Success content.      |
| `loading`                     | —       | Custom loading state. |
| `error`                       | —       | Custom error state.   |
| `sub-component-result-action` | —       | Result action area.   |

### Type definitions

#### `AsyncContentMode`

Loading presentation: `page` is a full-screen mask; `block` is a page-centered block without a mask.

```ts
'page' | 'block';
```

#### `SubComponents`

内部组件配置。

| Field             | Type                      | Default | Description              |
| ----------------- | ------------------------- | ------- | ------------------------ |
| `result?`         | `AsyncResultPart`         | `—`     | 内部结果状态（错误态）。 |
| `loadingBlock?`   | `AsyncLoadingBlockPart`   | `—`     | 内部加载块。             |
| `loadingOverlay?` | `AsyncLoadingOverlayPart` | `—`     | 内部加载遮罩。           |

#### `AsyncContentStatus`

异步内容状态。

```ts
'idle' | 'loading' | 'success' | 'error';
```

#### `AsyncResultPart`

Inner result configuration.

| Field     | Type                          | Default | Description    |
| --------- | ----------------------------- | ------- | -------------- |
| `props?`  | `Partial<ResultProps>`        | `—`     | Result props.  |
| `events?` | `EventHandlers<ResultEmits>`  | `—`     | Result events. |
| `slots?`  | `Pick<ResultSlots, 'action'>` | `—`     | Result slots.  |

#### `AsyncLoadingBlockPart`

内部加载块配置。

| Field     | Type                               | Default | Description    |
| --------- | ---------------------------------- | ------- | -------------- |
| `props?`  | `Partial<LoadingBlockProps>`       | `—`     | 加载块 props。 |
| `events?` | `EventHandlers<LoadingBlockEmits>` | `—`     | 加载块事件。   |

#### `AsyncLoadingOverlayPart`

内部加载遮罩配置。

| Field     | Type                                 | Default | Description      |
| --------- | ------------------------------------ | ------- | ---------------- |
| `props?`  | `Partial<LoadingOverlayProps>`       | `—`     | 加载遮罩 props。 |
| `events?` | `EventHandlers<LoadingOverlayEmits>` | `—`     | 加载遮罩事件。   |
