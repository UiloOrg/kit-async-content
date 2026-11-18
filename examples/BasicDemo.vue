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
