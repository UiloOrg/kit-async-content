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
