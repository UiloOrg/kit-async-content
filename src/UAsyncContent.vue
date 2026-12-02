<script lang="ts">
import type { LoadingBlockEmits, LoadingBlockProps } from '@uilo/kit-loading-block';
import type { LoadingOverlayEmits, LoadingOverlayProps } from '@uilo/kit-loading-overlay';
import type { ResultEmits, ResultProps, ResultSlots } from '@uilo/kit-result';
import type { EventHandlers } from '@uilo/kit-sub-components';
import type { ComponentPublicInstance } from 'vue';

/**
 * 异步内容状态。
 * @en Async content status.
 */
export type AsyncContentStatus = 'idle' | 'loading' | 'success' | 'error';

/** 加载展示形态：`page` 全屏遮罩，`block` 无遮罩的页面居中加载块。
 * @en Loading presentation: `page` is a full-screen mask; `block` is a page-centered block without a mask. */
export type AsyncContentMode = 'page' | 'block';

/** 内部结果状态配置。
 * @en Inner result configuration. */
export interface AsyncResultPart {
  /** 结果状态 props。
   * @en Result props. */
  props?: Partial<ResultProps>;
  /** 结果状态事件。
   * @en Result events. */
  events?: EventHandlers<ResultEmits>;
  /** 结果状态插槽。
   * @en Result slots. */
  slots?: Pick<ResultSlots, 'action'>;
}

/**
 * 内部加载块配置。
 * @en Internal loading block configuration.
 */
export interface AsyncLoadingBlockPart {
  /**
   * 加载块 props。
   * @en Loading block props.
   */
  props?: Partial<LoadingBlockProps>;
  /**
   * 加载块事件。
   * @en Loading block events.
   */
  events?: EventHandlers<LoadingBlockEmits>;
}

/**
 * 内部加载遮罩配置。
 * @en Internal loading overlay configuration.
 */
export interface AsyncLoadingOverlayPart {
  /**
   * 加载遮罩 props。
   * @en Loading overlay props.
   */
  props?: Partial<LoadingOverlayProps>;
  /**
   * 加载遮罩事件。
   * @en Loading overlay events.
   */
  events?: EventHandlers<LoadingOverlayEmits>;
}

/**
 * 内部组件配置。
 * @en Internal component configuration.
 */
export interface SubComponents {
  /**
   * 内部结果状态（错误态）。
   * @en Internal result state (error).
   */
  result?: AsyncResultPart;
  /**
   * 内部加载块。
   * @en Internal loading block.
   */
  loadingBlock?: AsyncLoadingBlockPart;
  /**
   * 内部加载遮罩。
   * @en Internal loading overlay.
   */
  loadingOverlay?: AsyncLoadingOverlayPart;
}

/** 异步内容属性。 */
export interface Props<T = unknown> {
  /**
   * 主接口，成功后渲染默认插槽。
   * @default undefined
   */
  action?: () => Promise<T>;
  /**
   * 加载展示形态。
   * @default 'page'
   */
  mode?: AsyncContentMode;
  /** 错误标题。
   * @en Error title. */
  errorTitle?: string;
  /** 错误说明；为空时使用异常信息。 */
  errorText?: string;
  /** 错误操作按钮文案；为空时不显示按钮。 */
  errorButtonText?: string;
  /** 错误态图片地址。 */
  errorImage?: string;
  /**
   * 加载态延迟显示（毫秒）；请求在此时间内完成时不闪加载态。
   * @default 0
   * @en Delay before showing the loading state; fast requests never flash it.
   */
  delay?: number;
  /**
   * 是否挂载后自动执行。
   * @default true
   */
  autoLoad?: boolean;
  /**
   * keep-alive 恢复时是否重新执行（首次激活不重复执行）。
   * @default false
   */
  refreshOnActivated?: boolean;
  /**
   * 内部组件配置。
   * @en Internal component configuration.
   */
  subComponents?: SubComponents;
}

/** 异步内容事件。 */
export interface Emits<T = unknown> {
  /** 主接口成功。 */
  success: [payload: T];
  /** 主接口失败。 */
  error: [error: unknown];
  /** 触发重试（含按钮点击与 `reload()` 调用）。 */
  retry: [];
}

/** 异步内容插槽。 */
export interface Slots {
  /** 成功内容。 */
  default: () => unknown;
  /** 自定义加载态，可传骨架屏等。 */
  loading?: () => unknown;
  /** 自定义错误态。 */
  error?: () => unknown;
  /** 内部结果状态操作区。
   * @en Inner result action area. */
  'sub-component-result-action'?: () => unknown;
}

/** 异步内容暴露。 */
export interface Expose {
  /** 根元素。 */
  root: HTMLElement | null;
  /** 内部组件实例。 */
  subComponents: {
    result: ComponentPublicInstance | null;
    loadingBlock: ComponentPublicInstance | null;
    loadingOverlay: ComponentPublicInstance | null;
  };
  /** 重新执行主接口。 */
  reload: () => Promise<void>;
  /** 当前状态。 */
  status: AsyncContentStatus;
}
</script>

<script setup lang="ts" generic="T = unknown">
import { ULoadingBlock } from '@uilo/kit-loading-block';
import { ULoadingOverlay } from '@uilo/kit-loading-overlay';
import { UResult } from '@uilo/kit-result';
import { mergeSubProps } from '@uilo/kit-sub-components';
import { computed, onActivated, onMounted, onUnmounted, ref } from 'vue';
import { useComponentProps } from '@uilo/kit-config';
const rawProps = withDefaults(defineProps<Props<T>>(), {
  mode: 'page',
  errorTitle: '',
  errorText: '',
  errorButtonText: '',
  delay: 0,
  autoLoad: true,
  refreshOnActivated: false,
  subComponents: () => ({}),
});
const emit = defineEmits<Emits<T>>();
const props = useComponentProps('UAsyncContent', rawProps);
const status = ref<AsyncContentStatus>(props.autoLoad && props.delay <= 0 ? 'loading' : 'idle');
const errorMessage = ref('');
const rootEl = ref<HTMLElement | null>(null);
const resultRef = ref<ComponentPublicInstance | null>(null);
const loadingBlockRef = ref<ComponentPublicInstance | null>(null);
const loadingOverlayRef = ref<ComponentPublicInstance | null>(null);
let latestRequest = 0;
let activatedOnce = false;
let delayTimer: ReturnType<typeof setTimeout> | undefined;

const clearDelay = (): void => {
  if (delayTimer) {
    clearTimeout(delayTimer);
    delayTimer = undefined;
  }
};

const execute = async (): Promise<void> => {
  if (!props.action) {
    status.value = 'success';
    return;
  }
  const request = ++latestRequest;
  errorMessage.value = '';
  clearDelay();
  if (props.delay > 0) {
    status.value = 'idle';
    delayTimer = setTimeout(() => {
      if (request === latestRequest) status.value = 'loading';
      delayTimer = undefined;
    }, props.delay);
  } else {
    status.value = 'loading';
  }
  try {
    const payload = await props.action();
    if (request !== latestRequest) return;
    clearDelay();
    status.value = 'success';
    emit('success', payload);
  } catch (error) {
    if (request !== latestRequest) return;
    clearDelay();
    status.value = 'error';
    errorMessage.value = error instanceof Error ? error.message : String(error);
    emit('error', error);
  }
};

const reload = async (): Promise<void> => {
  emit('retry');
  await execute();
};

const resultProps = computed<Partial<ResultProps>>(() => {
  const own: Partial<ResultProps> = { status: 'error' };
  if (props.errorTitle) own.title = props.errorTitle;
  if (props.errorText || errorMessage.value) {
    own.description = props.errorText || errorMessage.value;
  }
  if (props.errorImage) own.image = props.errorImage;
  if (props.errorButtonText) own.actionText = props.errorButtonText;
  return mergeSubProps(props.subComponents?.result?.props, own);
});

const loadingBlockProps = computed<Partial<LoadingBlockProps>>(() =>
  mergeSubProps(props.subComponents?.loadingBlock?.props, { open: true }),
);

const loadingOverlayProps = computed<Partial<LoadingOverlayProps>>(() =>
  mergeSubProps(props.subComponents?.loadingOverlay?.props, { open: true, inline: false }),
);

const resultActionSlot = computed(() => props.subComponents?.result?.slots?.action);

onMounted(() => {
  if (props.autoLoad) void execute();
});

onUnmounted(clearDelay);

onActivated(() => {
  if (!activatedOnce) {
    activatedOnce = true;
    return;
  }
  if (props.refreshOnActivated && status.value !== 'loading') void execute();
});

defineExpose({
  get root(): HTMLElement | null {
    return rootEl.value;
  },
  get subComponents() {
    return {
      result: resultRef.value,
      loadingBlock: loadingBlockRef.value,
      loadingOverlay: loadingOverlayRef.value,
    };
  },
  reload,
  get status() {
    return status.value;
  },
});
</script>

<template>
  <div
    ref="rootEl"
    class="u-async-content"
    :data-state="status"
    :aria-busy="status === 'loading' ? 'true' : 'false'"
  >
    <slot v-if="status === 'success'" />
    <template v-else-if="status === 'loading'">
      <slot name="loading">
        <ULoadingOverlay
          v-if="mode === 'page'"
          ref="loadingOverlayRef"
          v-bind="loadingOverlayProps"
          v-on="subComponents.loadingOverlay?.events ?? {}"
        />
        <ULoadingBlock
          v-else
          ref="loadingBlockRef"
          v-bind="loadingBlockProps"
          v-on="subComponents.loadingBlock?.events ?? {}"
        />
      </slot>
    </template>
    <template v-else-if="status === 'error'">
      <slot name="error">
        <UResult
          ref="resultRef"
          v-bind="resultProps"
          @action="reload"
          v-on="subComponents.result?.events ?? {}"
        >
          <template v-if="$slots['sub-component-result-action']" #action>
            <slot name="sub-component-result-action" />
          </template>
          <template v-else-if="resultActionSlot" #action>
            <component :is="resultActionSlot" />
          </template>
        </UResult>
      </slot>
    </template>
  </div>
</template>

<style scoped>
.u-async-content {
  display: block;
  min-width: 0;
}
</style>
