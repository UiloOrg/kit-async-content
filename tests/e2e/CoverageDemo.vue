<script setup lang="ts">
import { ref } from 'vue';

import { UAsyncContent, type AsyncContentExpose } from '@uilo/kit-async-content';

const probe = ref<AsyncContentExpose | null>(null);
const errorEvents = ref(0);
const retryEvents = ref(0);
const exposedRoot = ref('');
const exposedParts = ref('');
const exposedStatus = ref('');

const fastAction = (): Promise<string> => Promise.resolve('快速加载完成');
const instantAction = (): Promise<string> => Promise.resolve('即时加载完成');
const errorAction = (): Promise<string> => Promise.reject(new Error('请求失败'));

const manual = ref<AsyncContentExpose | null>(null);
let resolveManual: ((value: string) => void) | null = null;
const manualAction = (): Promise<string> =>
  new Promise<string>((resolve) => {
    resolveManual = resolve;
  });
const startManual = (): void => {
  void manual.value?.reload();
};
const finishManual = (): void => {
  resolveManual?.('手动加载完成');
  resolveManual = null;
};

const keepShow = ref(true);
const keepLoads = ref(0);
const keepAction = (): Promise<string> => {
  keepLoads.value += 1;
  return Promise.resolve('缓存加载完成');
};

const partName = (part: unknown, name: string): string => (part ? name : '-');

const readExposed = (): void => {
  const value = probe.value;
  const parts = value?.subComponents;
  exposedRoot.value = value?.root?.className ?? 'none';
  exposedParts.value = [
    partName(parts?.result, 'result'),
    partName(parts?.loadingBlock, 'block'),
    partName(parts?.loadingOverlay, 'overlay'),
  ].join(',');
  exposedStatus.value = value?.status ?? 'none';
};
</script>

<template>
  <section id="coverage" class="async-content-coverage">
    <div id="cov-no-action">
      <UAsyncContent class="cov-item">无主接口内容</UAsyncContent>
    </div>
    <div id="cov-timed">
      <UAsyncContent :action="fastAction" :delay="400">快速加载完成</UAsyncContent>
    </div>
    <div id="cov-instant">
      <UAsyncContent :action="instantAction">即时加载完成</UAsyncContent>
    </div>
    <div id="cov-error">
      <UAsyncContent
        ref="probe"
        :action="errorAction"
        error-title="加载失败"
        error-button-text="重试"
        @error="errorEvents += 1"
        @retry="retryEvents += 1"
      >
        <template #default>错误后内容</template>
      </UAsyncContent>
      <p id="cov-error-events">{{ errorEvents }}</p>
      <p id="cov-retry-events">{{ retryEvents }}</p>
      <button id="cov-probe" type="button" @click="readExposed">读取暴露信息</button>
      <p id="cov-probe-root">{{ exposedRoot }}</p>
      <p id="cov-probe-parts">{{ exposedParts }}</p>
      <p id="cov-probe-status">{{ exposedStatus }}</p>
    </div>
    <div id="cov-manual">
      <UAsyncContent
        ref="manual"
        mode="block"
        :action="manualAction"
        :auto-load="false"
        :sub-components="{ loadingBlock: { props: { text: '加载中' } } }"
      >
        <template #default>手动加载完成</template>
      </UAsyncContent>
      <button id="cov-manual-start" type="button" @click="startManual">开始手动加载</button>
      <button id="cov-manual-finish" type="button" @click="finishManual">完成手动加载</button>
    </div>
    <div id="cov-keep">
      <button id="cov-keep-toggle" type="button" @click="keepShow = !keepShow">切换缓存</button>
      <p id="cov-keep-state">{{ keepShow ? 'on' : 'off' }}</p>
      <KeepAlive>
        <UAsyncContent v-if="keepShow" :action="keepAction" :refresh-on-activated="true">
          缓存加载完成
        </UAsyncContent>
      </KeepAlive>
      <p id="cov-keep-loads">{{ keepLoads }}</p>
    </div>
  </section>
</template>

<style scoped>
.async-content-coverage {
  display: grid;
  gap: var(--uilo-space-6);
}
</style>
