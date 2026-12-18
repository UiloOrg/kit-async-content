import { ULoadingBlock } from '@uilo/kit-loading-block';
import { ULoadingOverlay } from '@uilo/kit-loading-overlay';
import { flushPromises, mount } from '@vue/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { KeepAlive, defineComponent, h, ref } from 'vue';

import { UAsyncContent } from '../src';

afterEach(() => {
  vi.useRealTimers();
});

describe('UAsyncContent', () => {
  it('自动加载成功后渲染默认插槽并抛出 success', async () => {
    const wrapper = mount(UAsyncContent, {
      props: { action: () => Promise.resolve('ok') },
      slots: { default: () => '内容' },
    });
    await vi.waitFor(() => expect(wrapper.text()).toContain('内容'));
    expect(wrapper.emitted('success')?.[0]).toEqual(['ok']);
    expect(wrapper.attributes('data-state')).toBe('success');
  });

  it('失败时展示异常信息，重试成功后渲染内容', async () => {
    const action = vi
      .fn<() => Promise<string>>()
      .mockRejectedValueOnce(new Error('网络错误'))
      .mockResolvedValueOnce('ok');
    const wrapper = mount(UAsyncContent, {
      props: { action, errorButtonText: '重试' },
      slots: { default: () => '内容' },
    });
    await vi.waitFor(() => expect(wrapper.text()).toContain('网络错误'));
    expect(wrapper.emitted('error')).toHaveLength(1);
    await wrapper.find('button').trigger('click');
    await vi.waitFor(() => expect(wrapper.text()).toContain('内容'));
    expect(wrapper.emitted('retry')).toHaveLength(1);
    expect(action).toHaveBeenCalledTimes(2);
  });

  it('autoLoad=false 初始为 idle，reload 后加载', async () => {
    const action = vi.fn<() => Promise<string>>().mockResolvedValue('ok');
    const wrapper = mount(UAsyncContent, {
      props: { action, autoLoad: false },
      slots: { default: () => '内容' },
    });
    await flushPromises();
    expect(wrapper.text()).toBe('');
    expect(wrapper.attributes('data-state')).toBe('idle');
    await (wrapper.vm as unknown as { reload: () => Promise<void> }).reload();
    await vi.waitFor(() => expect(wrapper.text()).toContain('内容'));
    expect(action).toHaveBeenCalledTimes(1);
  });

  it('delay 内完成时不闪加载态', async () => {
    vi.useFakeTimers();
    const action = vi.fn<() => Promise<string>>().mockResolvedValue('ok');
    const wrapper = mount(UAsyncContent, {
      props: { action, delay: 200 },
      slots: { default: () => '内容' },
    });
    expect(wrapper.attributes('data-state')).toBe('idle');
    await flushPromises();
    expect(wrapper.attributes('data-state')).toBe('success');
    vi.runAllTimers();
    await flushPromises();
    expect(wrapper.attributes('data-state')).toBe('success');
    expect(wrapper.text()).toContain('内容');
  });

  it('超过 delay 后展示加载态', async () => {
    vi.useFakeTimers();
    let resolveAction: ((value: string) => void) | undefined;
    const action = () => new Promise<string>((resolve) => (resolveAction = resolve));
    const wrapper = mount(UAsyncContent, {
      props: { action, delay: 200, mode: 'block' },
    });
    expect(wrapper.attributes('data-state')).toBe('idle');
    vi.advanceTimersByTime(200);
    await flushPromises();
    expect(wrapper.attributes('data-state')).toBe('loading');
    expect(wrapper.attributes('aria-busy')).toBe('true');
    resolveAction?.('ok');
    await flushPromises();
    expect(wrapper.attributes('data-state')).toBe('success');
    expect(wrapper.attributes('aria-busy')).toBe('false');
  });

  it('block 模式加载时渲染加载块', async () => {
    let resolveAction: ((value: string) => void) | undefined;
    const action = () => new Promise<string>((resolve) => (resolveAction = resolve));
    const wrapper = mount(UAsyncContent, { props: { action, mode: 'block' } });
    await vi.waitFor(() => expect(wrapper.find('.u-loading-block').exists()).toBe(true));
    resolveAction?.('ok');
    await vi.waitFor(() => expect(wrapper.find('.u-loading-block').exists()).toBe(false));
  });

  it('page 模式加载时渲染全屏遮罩', async () => {
    const action = () => new Promise<string>(() => undefined);
    const wrapper = mount(UAsyncContent, { props: { action } });
    await vi.waitFor(() => expect(document.querySelector('.u-loading-overlay')).not.toBeNull());
    wrapper.unmount();
  });

  it('缺少 action 时直接进入 success', async () => {
    const wrapper = mount(UAsyncContent, { slots: { default: () => '内容' } });
    await vi.waitFor(() => expect(wrapper.text()).toContain('内容'));
    expect(wrapper.attributes('data-state')).toBe('success');
  });

  it('keep-alive 恢复时按 refreshOnActivated 重新执行', async () => {
    const show = ref(true);
    const action = vi.fn<() => Promise<string>>().mockResolvedValue('ok');
    const Host = defineComponent({
      render: () =>
        h(KeepAlive, null, [
          show.value
            ? h(UAsyncContent, { action, refreshOnActivated: true }, { default: () => '内容' })
            : null,
        ]),
    });
    const wrapper = mount(Host);
    await vi.waitFor(() => expect(action).toHaveBeenCalledTimes(1));
    show.value = false;
    await flushPromises();
    show.value = true;
    await vi.waitFor(() => expect(action).toHaveBeenCalledTimes(2));
    wrapper.unmount();
  });

  it('暴露根元素与当前状态', async () => {
    const wrapper = mount(UAsyncContent, {
      props: { action: () => Promise.resolve('ok') },
      slots: { default: () => '内容' },
    });
    await vi.waitFor(() => expect(wrapper.text()).toContain('内容'));
    const exposed = wrapper.vm as unknown as {
      root: HTMLElement | null;
      status: string;
    };
    expect(exposed.root).toBe(wrapper.element);
    expect(exposed.status).toBe('success');
    wrapper.unmount();
  });
});

describe('UAsyncContent subComponents API', () => {
  it('subComponents 配置内部结果状态，模板插槽与 ref 可用', async () => {
    const wrapper = mount(UAsyncContent, {
      props: {
        action: () => Promise.reject(new Error('失败')),
        subComponents: { result: { props: { image: '/empty.svg', actionText: '重新加载' } } },
      },
      slots: { 'sub-component-result-action': () => '联系支持' },
    });
    await vi.waitFor(() => expect(wrapper.text()).toContain('失败'));
    expect(wrapper.find('.u-result').exists()).toBe(true);
    expect(wrapper.text()).toContain('联系支持');

    const exposed = wrapper.vm as unknown as {
      subComponents: { result: unknown | null };
    };
    expect(exposed.subComponents.result).toBeTruthy();
  });
});

describe('UAsyncContent subComponents slots', () => {
  it('属性 slots 函数可渲染内部插槽', async () => {
    const wrapper = mount(UAsyncContent, {
      props: {
        action: () => Promise.reject(new Error('失败')),
        subComponents: {
          result: {
            props: { title: '加载没有成功' },
            slots: { action: () => h('span', { class: 'prop-slot' }, '属性插槽') },
          },
        },
      },
    });
    await vi.waitFor(() => expect(wrapper.find('.prop-slot').text()).toBe('属性插槽'));
  });

  it('模板插槽优先于属性 slots 函数', async () => {
    const wrapper = mount(UAsyncContent, {
      props: {
        action: () => Promise.reject(new Error('失败')),
        subComponents: {
          result: { slots: { action: () => h('span', { class: 'prop-slot' }, '属性插槽') } },
        },
      },
      slots: { 'sub-component-result-action': () => '模板插槽' },
    });
    await vi.waitFor(() => expect(wrapper.text()).toContain('模板插槽'));
    expect(wrapper.find('.prop-slot').exists()).toBe(false);
  });
});

describe('UAsyncContent 内部加载组件', () => {
  it('subComponents 配置 loadingOverlay 与 loadingBlock', () => {
    const pending = (): Promise<unknown> => new Promise(() => undefined);
    const overlay = mount(UAsyncContent, {
      props: {
        action: pending,
        subComponents: { loadingOverlay: { props: { text: '遮罩加载' } } },
      },
    });
    expect(overlay.findComponent(ULoadingOverlay).props('text')).toBe('遮罩加载');
    const overlayExposed = overlay.vm as unknown as {
      subComponents: { loadingOverlay: unknown; loadingBlock: unknown };
    };
    expect(overlayExposed.subComponents.loadingOverlay).toBeTruthy();

    const block = mount(UAsyncContent, {
      props: {
        action: pending,
        mode: 'block',
        subComponents: { loadingBlock: { props: { text: '块加载' } } },
      },
    });
    expect(block.findComponent(ULoadingBlock).props('text')).toBe('块加载');
    const blockExposed = block.vm as unknown as {
      subComponents: { loadingOverlay: unknown; loadingBlock: unknown };
    };
    expect(blockExposed.subComponents.loadingBlock).toBeTruthy();
  });
});
