<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://uiloorg.github.io/kit/brand/uilo-kit-lockup-dark.svg" />
    <img src="https://uiloorg.github.io/kit/brand/uilo-kit-lockup.svg" alt="Uilo Kit" width="168" />
  </picture>
</p>

# UAsyncContent Async Content

English | [简体中文](https://github.com/UiloOrg/kit-async-content/blob/main/README.zh-CN.md)

Orchestrates loading, success and error states for async pages or blocks.

- Category: Feedback
- Repository: [UiloOrg/kit-async-content](https://github.com/UiloOrg/kit-async-content)
- Documentation: [uiloorg.github.io/kit/components/async-content](https://uiloorg.github.io/kit/components/async-content)

## Install

```bash
pnpm add @uilo/kit-async-content
```

## Usage

```ts
import { UAsyncContent } from '@uilo/kit-async-content';
```

## Examples

### Basic usage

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
      :delay="300"
      error-title="Load failed"
      error-text="Check your network and try again"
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

### Manual loading

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UAsyncContent } from '@uilo/kit-async-content';

const content = ref<{ reload: () => Promise<void> } | null>(null);

const load = async (): Promise<string> => {
  await new Promise((resolve) => setTimeout(resolve, 800));
  return 'Manually loaded';
};
</script>

<template>
  <div class="async-content-demo">
    <UButton size="sm" variant="primary" @click="content?.reload()">Start loading</UButton>
    <UAsyncContent ref="content" :action="load" :auto-load="false" mode="block">
      <p class="async-content-demo__text">Manually loaded</p>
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

### Skeleton loading slot

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { USkeleton } from '@uilo/kit-skeleton';
import { ref } from 'vue';

import { UAsyncContent } from '@uilo/kit-async-content';

const content = ref<{ reload: () => Promise<void> } | null>(null);

const load = (): Promise<string> =>
  new Promise((resolve) => setTimeout(() => resolve('Content loaded'), 1200));
</script>

<template>
  <div class="async-content-demo">
    <UButton size="sm" variant="primary" @click="content?.reload()">Reload</UButton>
    <UAsyncContent
      ref="content"
      :action="load"
      mode="block"
      error-text="Failed to load"
      error-button-text="Retry"
    >
      <template #loading>
        <USkeleton :rows="3" />
      </template>
      <p class="async-content-skeleton__text">Content loaded</p>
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

.async-content-skeleton__text {
  margin: 0;
  color: var(--uilo-color-text-primary);
}
</style>
```

### Inner states

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UAsyncContent, type AsyncContentExpose } from '@uilo/kit-async-content';

const content = ref<AsyncContentExpose | null>(null);
const lastEvent = ref('');
const load = (): Promise<void> => Promise.reject(new Error('Request failed'));
</script>

<template>
  <UAsyncContent
    ref="content"
    mode="block"
    :action="load"
    :sub-components="{
      result: { props: { title: 'Could not load' } },
      loadingBlock: { events: { closed: () => (lastEvent = 'closed') } },
    }"
  >
    <template #default>Content</template>
    <template #sub-component-result-action>
      <UButton size="sm" @click="content?.reload()">Contact support</UButton>
    </template>
  </UAsyncContent>
  <p v-if="lastEvent" class="async-inner__hint">Inner event: {{ lastEvent }}</p>
</template>

<style scoped>
.u-async-content {
  min-height: var(--uilo-size-220);
}

.async-inner__hint {
  margin: var(--uilo-space-2) 0 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### Slot via prop

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { h, ref } from 'vue';

import { UAsyncContent, type AsyncContentExpose } from '@uilo/kit-async-content';

const content = ref<AsyncContentExpose | null>(null);
const load = (): Promise<void> => Promise.reject(new Error('Request failed'));

const resultAction = () =>
  h(UButton, { size: 'sm', onClick: () => void content.value?.reload() }, () => 'Retry');
</script>

<template>
  <UAsyncContent
    ref="content"
    mode="block"
    :action="load"
    :sub-components="{
      result: {
        props: { title: 'Could not load' },
        slots: { action: resultAction },
      },
    }"
  >
    <template #default>Content</template>
  </UAsyncContent>
</template>

<style scoped>
.u-async-content {
  min-height: var(--uilo-size-220);
}
</style>
```

## API

### Props

| Prop                  | Type               | Default     | Description                                                                                          |
| --------------------- | ------------------ | ----------- | ---------------------------------------------------------------------------------------------------- |
| `action?`             | `() => Promise<T>` | `undefined` | Main action; renders the default slot after it resolves.                                             |
| `mode?`               | `AsyncContentMode` | `'page'`    | Loading presentation: page uses a full-screen mask, block uses a page-centered block without a mask. |
| `errorTitle?`         | `string`           | `''`        | Error title.                                                                                         |
| `errorText?`          | `string`           | `''`        | Error description; falls back to the thrown error message.                                           |
| `errorButtonText?`    | `string`           | `''`        | Error action label; empty hides the button.                                                          |
| `errorImage?`         | `string`           | `—`         | Image URL for the error state.                                                                       |
| `delay?`              | `number`           | `0`         | Delay before showing the loading state; fast requests never flash it.                                |
| `autoLoad?`           | `boolean`          | `true`      | Whether to run the action on mount.                                                                  |
| `refreshOnActivated?` | `boolean`          | `false`     | Whether to rerun on keep-alive activation (skips the first activation).                              |
| `subComponents?`      | `SubComponents`    | `{}`        | Subcomponent configuration.                                                                          |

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

Internal component configuration.

| Field             | Type                      | Default | Description                    |
| ----------------- | ------------------------- | ------- | ------------------------------ |
| `result?`         | `AsyncResultPart`         | `—`     | Internal result state (error). |
| `loadingBlock?`   | `AsyncLoadingBlockPart`   | `—`     | Internal loading block.        |
| `loadingOverlay?` | `AsyncLoadingOverlayPart` | `—`     | Internal loading overlay.      |

#### `AsyncContentStatus`

Async content status.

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

Internal loading block configuration.

| Field     | Type                               | Default | Description           |
| --------- | ---------------------------------- | ------- | --------------------- |
| `props?`  | `Partial<LoadingBlockProps>`       | `—`     | Loading block props.  |
| `events?` | `EventHandlers<LoadingBlockEmits>` | `—`     | Loading block events. |

#### `AsyncLoadingOverlayPart`

Internal loading overlay configuration.

| Field     | Type                                 | Default | Description             |
| --------- | ------------------------------------ | ------- | ----------------------- |
| `props?`  | `Partial<LoadingOverlayProps>`       | `—`     | Loading overlay props.  |
| `events?` | `EventHandlers<LoadingOverlayEmits>` | `—`     | Loading overlay events. |

#### `EventHandlers`

```ts
{
  [K in keyof E]?: (...args: E[K] extends unknown[] ? E[K] : never) => void;
}
```
