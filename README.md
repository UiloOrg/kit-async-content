# UAsyncContent 异步内容

> 自动生成，请修改 `src/*.types.ts` 的 TSDoc 或 `src/meta.ts` 后运行 `pnpm docs:gen`。

为异步页面或区块编排加载、成功与错误三态，并提供统一重试入口。

- 分类：反馈
- 起始版本：0.1.1

## 安装

```bash
pnpm add @uilo/kit-async-content
```

按需引入样式：

```ts
import '@uilo/kit-async-content/style.css';
```

## 使用

```vue
<script setup lang="ts">
import { UAsyncContent } from '@uilo/kit-async-content';

const load = async (): Promise<string> => '内容加载完成';
</script>

<template>
  <UAsyncContent :action="load" error-text="加载失败" error-button-text="重试">
    <p class="async-content-demo__text">内容加载完成</p>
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

### 属性

| 属性                  | 类型               | 默认值      | 说明                                                  |
| --------------------- | ------------------ | ----------- | ----------------------------------------------------- |
| `action?`             | `() => Promise<T>` | `undefined` | 主接口，成功后渲染默认插槽。                          |
| `mode?`               | `AsyncContentMode` | `'page'`    | 加载展示形态。                                        |
| `errorText?`          | `string`           | `—`         | 错误说明；为空时使用异常信息。                        |
| `errorButtonText?`    | `string`           | `—`         | 错误操作按钮文案；为空时不显示按钮。                  |
| `errorImage?`         | `string`           | `—`         | 错误态图片地址。                                      |
| `autoLoad?`           | `boolean`          | `true`      | 是否挂载后自动执行。                                  |
| `refreshOnActivated?` | `boolean`          | `false`     | keep-alive 恢复时是否重新执行（首次激活不重复执行）。 |

### 事件

| 事件      | 参数               | 说明                                       |
| --------- | ------------------ | ------------------------------------------ |
| `success` | `[payload: T]`     | 主接口成功。                               |
| `error`   | `[error: unknown]` | 主接口失败。                               |
| `retry`   | `[]`               | 触发重试（含按钮点击与 `reload()` 调用）。 |

### 插槽

| 插槽      | 说明           |
| --------- | -------------- |
| `default` | 成功内容。     |
| `loading` | 自定义加载态。 |
| `error`   | 自定义错误态。 |

## 示例

- `BasicDemo.vue`：基础用法
- `ManualDemo.vue`：ManualDemo
