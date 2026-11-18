/** 异步内容状态。 */
export type AsyncContentStatus = 'idle' | 'loading' | 'success' | 'error';

/** 加载展示形态：`page` 全屏遮罩，`block` 内联块。 */
export type AsyncContentMode = 'page' | 'block';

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
  /** 自定义加载态。 */
  loading: () => unknown;
  /** 自定义错误态。 */
  error: () => unknown;
}

/** 异步内容暴露。 */
export interface Expose {
  /** 重新执行主接口。 */
  reload: () => Promise<void>;
  /** 当前状态。 */
  status: AsyncContentStatus;
}
