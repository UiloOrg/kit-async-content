/** 内部组件事件处理器映射。 */
export type EventHandlers<E> = {
  [K in keyof E]?: (...args: E[K] extends unknown[] ? E[K] : never) => void;
};

/** 合并内部 props：内部配置先放，外层自身值覆盖；保护项丢弃。 */
export const mergeSubProps = <T extends object>(
  inner: Partial<T> | undefined,
  own: T,
  protectedKeys: readonly (keyof T)[] = [],
): T => {
  const extras = Object.fromEntries(
    Object.entries(inner ?? {}).filter(([key]) => !protectedKeys.includes(key as keyof T)),
  ) as Partial<T>;
  return { ...extras, ...own };
};

/** 合并内部事件：内部处理器先执行，用户处理器随后；两者都执行。 */
export const mergeSubEvents = <H extends Record<string, (...args: never[]) => void>>(
  inner: Partial<H> | undefined,
  own: Partial<H>,
): Partial<H> => {
  const result = { ...(inner ?? {}) } as Partial<H>;
  for (const key of Object.keys(own) as (keyof H)[]) {
    const handler = own[key];
    if (!handler) continue;
    const user = inner?.[key];
    result[key] = ((...args: never[]) => {
      handler(...args);
      user?.(...args);
    }) as H[keyof H];
  }
  return result;
};
