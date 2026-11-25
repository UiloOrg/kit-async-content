# UAsyncContent 异步内容

[English](https://github.com/UiloOrg/kit-async-content/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

为异步页面或区块编排加载、成功与错误三态，并提供统一重试入口。

- 分类：反馈
- 起始版本：0.1.1
- 仓库：[UiloOrg/kit-async-content](https://github.com/UiloOrg/kit-async-content)

## 安装

```bash
pnpm add @uilo/kit-async-content
```

## 使用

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

## 示例

- `BasicDemo.vue`：基础用法
- `ManualDemo.vue`：手动加载
- `SkeletonDemo.vue`：骨架屏
- `InnerDemo.vue`：内部状态配置
- `SlotDemo.vue`：属性插槽

## API

### 属性

| 属性                  | 类型               | 默认值      | 说明                                                  |
| --------------------- | ------------------ | ----------- | ----------------------------------------------------- |
| `action?`             | `() => Promise<T>` | `undefined` | 主接口，成功后渲染默认插槽。                          |
| `mode?`               | `AsyncContentMode` | `'page'`    | 加载展示形态。                                        |
| `errorTitle?`         | `string`           | `—`         | 错误标题。                                            |
| `errorText?`          | `string`           | `—`         | 错误说明；为空时使用异常信息。                        |
| `errorButtonText?`    | `string`           | `—`         | 错误操作按钮文案；为空时不显示按钮。                  |
| `errorImage?`         | `string`           | `—`         | 错误态图片地址。                                      |
| `autoLoad?`           | `boolean`          | `true`      | 是否挂载后自动执行。                                  |
| `refreshOnActivated?` | `boolean`          | `false`     | keep-alive 恢复时是否重新执行（首次激活不重复执行）。 |
| `subComponents?`      | `SubComponents`    | `—`         | 内部组件配置。                                        |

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
