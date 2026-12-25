<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://uiloorg.github.io/kit/brand/uilo-kit-lockup-dark.svg" />
    <img src="https://uiloorg.github.io/kit/brand/uilo-kit-lockup.svg" alt="Uilo Kit" width="168" />
  </picture>
</p>

# UAsyncContent 异步内容

[English](https://github.com/UiloOrg/kit-async-content/blob/main/README.md) | 简体中文

为异步页面或区块编排加载、成功与错误三态，并提供统一重试入口。

- 分类：反馈
- 仓库：[UiloOrg/kit-async-content](https://github.com/UiloOrg/kit-async-content)
- 文档：[uiloorg.github.io/kit/zh-CN/components/async-content](https://uiloorg.github.io/kit/zh-CN/components/async-content)

## 安装

```bash
pnpm add @uilo/kit-async-content
```

## 使用

```ts
import { UAsyncContent } from '@uilo/kit-async-content';
```

## 示例

### 基础用法

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UAsyncContent } from '@uilo/kit-async-content';

const content = ref<{ reload: () => Promise<void> } | null>(null);

const load = async (): Promise<string> => {
  await new Promise((resolve) => setTimeout(resolve, 800));
  return '内容加载完成';
};
</script>

<template>
  <div class="async-content-demo">
    <UButton size="sm" variant="primary" @click="content?.reload()">重新加载</UButton>
    <UAsyncContent
      ref="content"
      :action="load"
      :delay="300"
      error-title="加载失败"
      error-text="请检查网络后重试"
      error-button-text="重试"
    >
      <p class="async-content-demo__text">内容加载完成</p>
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

### 手动加载

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UAsyncContent } from '@uilo/kit-async-content';

const content = ref<{ reload: () => Promise<void> } | null>(null);

const load = async (): Promise<string> => {
  await new Promise((resolve) => setTimeout(resolve, 800));
  return '手动加载完成';
};
</script>

<template>
  <div class="async-content-demo">
    <UButton size="sm" variant="primary" @click="content?.reload()">开始加载</UButton>
    <UAsyncContent ref="content" :action="load" :auto-load="false" mode="block">
      <p class="async-content-demo__text">手动加载完成</p>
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

### 骨架屏

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { USkeleton } from '@uilo/kit-skeleton';
import { ref } from 'vue';

import { UAsyncContent } from '@uilo/kit-async-content';

const content = ref<{ reload: () => Promise<void> } | null>(null);

const load = (): Promise<string> =>
  new Promise((resolve) => setTimeout(() => resolve('内容加载完成'), 1200));
</script>

<template>
  <div class="async-content-demo">
    <UButton size="sm" variant="primary" @click="content?.reload()">重新加载</UButton>
    <UAsyncContent
      ref="content"
      :action="load"
      mode="block"
      error-text="加载失败"
      error-button-text="重试"
    >
      <template #loading>
        <USkeleton :rows="3" />
      </template>
      <p class="async-content-skeleton__text">内容加载完成</p>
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

### 内部状态配置

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UAsyncContent, type AsyncContentExpose } from '@uilo/kit-async-content';

const content = ref<AsyncContentExpose | null>(null);
const lastEvent = ref('');
const load = (): Promise<void> => Promise.reject(new Error('请求失败'));
</script>

<template>
  <UAsyncContent
    ref="content"
    mode="block"
    :action="load"
    :sub-components="{
      result: { props: { title: '加载没有成功' } },
      loadingBlock: { events: { closed: () => (lastEvent = 'closed') } },
    }"
  >
    <template #default>内容</template>
    <template #sub-component-result-action>
      <UButton size="sm" @click="content?.reload()">联系支持</UButton>
    </template>
  </UAsyncContent>
  <p v-if="lastEvent" class="async-inner__hint">内部事件：{{ lastEvent }}</p>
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

### 属性插槽

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { h, ref } from 'vue';

import { UAsyncContent, type AsyncContentExpose } from '@uilo/kit-async-content';

const content = ref<AsyncContentExpose | null>(null);
const load = (): Promise<void> => Promise.reject(new Error('请求失败'));

const resultAction = () =>
  h(UButton, { size: 'sm', onClick: () => void content.value?.reload() }, () => '重试');
</script>

<template>
  <UAsyncContent
    ref="content"
    mode="block"
    :action="load"
    :sub-components="{
      result: {
        props: { title: '加载没有成功' },
        slots: { action: resultAction },
      },
    }"
  >
    <template #default>内容</template>
  </UAsyncContent>
</template>

<style scoped>
.u-async-content {
  min-height: var(--uilo-size-220);
}
</style>
```

## API

### 属性

| 属性                  | 类型               | 默认值      | 说明                                                     |
| --------------------- | ------------------ | ----------- | -------------------------------------------------------- |
| `action?`             | `() => Promise<T>` | `undefined` | 主接口，成功后渲染默认插槽。                             |
| `mode?`               | `AsyncContentMode` | `'page'`    | 加载展示形态。                                           |
| `errorTitle?`         | `string`           | `''`        | 错误标题。                                               |
| `errorText?`          | `string`           | `''`        | 错误说明；为空时使用异常信息。                           |
| `errorButtonText?`    | `string`           | `''`        | 错误操作按钮文案；为空时不显示按钮。                     |
| `errorImage?`         | `string`           | `—`         | 错误态图片地址。                                         |
| `delay?`              | `number`           | `0`         | 加载态延迟显示（毫秒）；请求在此时间内完成时不闪加载态。 |
| `autoLoad?`           | `boolean`          | `true`      | 是否挂载后自动执行。                                     |
| `refreshOnActivated?` | `boolean`          | `false`     | keep-alive 恢复时是否重新执行（首次激活不重复执行）。    |
| `subComponents?`      | `SubComponents`    | `{}`        | 内部组件配置。                                           |

### 事件

| 事件      | 参数               | 说明                                       |
| --------- | ------------------ | ------------------------------------------ |
| `success` | `[payload: T]`     | 主接口成功。                               |
| `error`   | `[error: unknown]` | 主接口失败。                               |
| `retry`   | `[]`               | 触发重试（含按钮点击与 `reload()` 调用）。 |

### 实例方法

| 方法            | 类型                                                                                                                                                         | 说明             |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------- |
| `root`          | `HTMLElement \| null`                                                                                                                                        | 根元素。         |
| `subComponents` | `{     result: ComponentPublicInstance \| null;     loadingBlock: ComponentPublicInstance \| null;     loadingOverlay: ComponentPublicInstance \| null;   }` | 内部组件实例。   |
| `reload`        | `() => Promise<void>`                                                                                                                                        | 重新执行主接口。 |
| `status`        | `AsyncContentStatus`                                                                                                                                         | 当前状态。       |

### 插槽

| 插槽                          | 参数 | 说明                         |
| ----------------------------- | ---- | ---------------------------- |
| `default`                     | —    | 成功内容。                   |
| `loading`                     | —    | 自定义加载态，可传骨架屏等。 |
| `error`                       | —    | 自定义错误态。               |
| `sub-component-result-action` | —    | 内部结果状态操作区。         |

### 类型定义

#### `AsyncContentMode`

加载展示形态：`page` 全屏遮罩，`block` 无遮罩的页面居中加载块。

```ts
'page' | 'block';
```

#### `SubComponents`

内部组件配置。

| 字段              | 类型                      | 默认值 | 说明                     |
| ----------------- | ------------------------- | ------ | ------------------------ |
| `result?`         | `AsyncResultPart`         | `—`    | 内部结果状态（错误态）。 |
| `loadingBlock?`   | `AsyncLoadingBlockPart`   | `—`    | 内部加载块。             |
| `loadingOverlay?` | `AsyncLoadingOverlayPart` | `—`    | 内部加载遮罩。           |

#### `AsyncContentStatus`

异步内容状态。

```ts
'idle' | 'loading' | 'success' | 'error';
```

#### `AsyncResultPart`

内部结果状态配置。

| 字段      | 类型                          | 默认值 | 说明             |
| --------- | ----------------------------- | ------ | ---------------- |
| `props?`  | `Partial<ResultProps>`        | `—`    | 结果状态 props。 |
| `events?` | `EventHandlers<ResultEmits>`  | `—`    | 结果状态事件。   |
| `slots?`  | `Pick<ResultSlots, 'action'>` | `—`    | 结果状态插槽。   |

#### `AsyncLoadingBlockPart`

内部加载块配置。

| 字段      | 类型                               | 默认值 | 说明           |
| --------- | ---------------------------------- | ------ | -------------- |
| `props?`  | `Partial<LoadingBlockProps>`       | `—`    | 加载块 props。 |
| `events?` | `EventHandlers<LoadingBlockEmits>` | `—`    | 加载块事件。   |

#### `AsyncLoadingOverlayPart`

内部加载遮罩配置。

| 字段      | 类型                                 | 默认值 | 说明             |
| --------- | ------------------------------------ | ------ | ---------------- |
| `props?`  | `Partial<LoadingOverlayProps>`       | `—`    | 加载遮罩 props。 |
| `events?` | `EventHandlers<LoadingOverlayEmits>` | `—`    | 加载遮罩事件。   |

#### `EventHandlers`

事件处理器映射：把 emits 声明转换为同名处理函数的可选集合。

```ts
{
  [K in keyof E]?: (...args: E[K] extends unknown[] ? E[K] : never) => void;
}
```
