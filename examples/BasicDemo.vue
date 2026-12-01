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
