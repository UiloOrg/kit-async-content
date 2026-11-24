import type { LoadingBlockEmits, LoadingBlockProps } from '@uilo/kit-loading-block';
import type { LoadingOverlayEmits, LoadingOverlayProps } from '@uilo/kit-loading-overlay';
import type { ResultEmits, ResultProps, ResultSlots } from '@uilo/kit-result';
import type { EventHandlers } from '@uilo/kit-sub-components';
import type { ComponentPublicInstance } from 'vue';

/** 异步内容状态。 */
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

/** 内部加载块配置。 */
export interface AsyncLoadingBlockPart {
  /** 加载块 props。 */
  props?: Partial<LoadingBlockProps>;
  /** 加载块事件。 */
  events?: EventHandlers<LoadingBlockEmits>;
}

/** 内部加载遮罩配置。 */
export interface AsyncLoadingOverlayPart {
  /** 加载遮罩 props。 */
  props?: Partial<LoadingOverlayProps>;
  /** 加载遮罩事件。 */
  events?: EventHandlers<LoadingOverlayEmits>;
}

/** 内部组件配置。 */
export interface SubComponents {
  /** 内部结果状态（错误态）。 */
  result?: AsyncResultPart;
  /** 内部加载块。 */
  loadingBlock?: AsyncLoadingBlockPart;
  /** 内部加载遮罩。 */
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
   * 是否挂载后自动执行。
   * @default true
   */
  autoLoad?: boolean;
  /**
   * keep-alive 恢复时是否重新执行（首次激活不重复执行）。
   * @default false
   */
  refreshOnActivated?: boolean;
  /** 内部组件配置。 */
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
