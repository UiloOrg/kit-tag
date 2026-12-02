import { mount } from '@vue/test-utils';
import { h } from 'vue';
import { describe, expect, it } from 'vitest';

import { UiloConfigProvider } from '@uilo/kit-config';

import UTag from '../src/UTag.vue';

describe('UTag', () => {
  it('渲染默认语义与内容', () => {
    const wrapper = mount(UTag, { slots: { default: () => '默认' } });
    expect(wrapper.text()).toBe('默认');
    expect(wrapper.classes()).toContain('u-tag--neutral');
    expect(wrapper.classes()).toContain('u-tag--md');
    expect(wrapper.classes()).toContain('is-bordered');
  });

  it('支持语义类型与尺寸', () => {
    const wrapper = mount(UTag, { props: { variant: 'danger', size: 'sm' } });
    expect(wrapper.classes()).toContain('u-tag--danger');
    expect(wrapper.classes()).toContain('u-tag--sm');
  });

  it('关闭按钮使用默认与自定义无障碍名称', () => {
    const wrapper = mount(UTag, { props: { closable: true } });
    expect(wrapper.find('.u-tag__close').attributes('aria-label')).toBe('移除');

    const custom = mount(UTag, { props: { closable: true, closeLabel: '删除标签' } });
    expect(custom.find('.u-tag__close').attributes('aria-label')).toBe('删除标签');
  });

  it('关闭按钮触发 close 且不冒泡 click', async () => {
    const wrapper = mount(UTag, { props: { closable: true, clickable: true } });
    await wrapper.find('.u-tag__close').trigger('click');
    expect(wrapper.emitted('close')).toHaveLength(1);
    expect(wrapper.emitted('click')).toBeUndefined();
  });

  it('禁用时关闭按钮不可用', () => {
    const wrapper = mount(UTag, { props: { closable: true, disabled: true } });
    expect(wrapper.find('.u-tag__close').attributes('disabled')).toBeDefined();
    expect(wrapper.classes()).toContain('is-disabled');
  });

  it('可点击标签支持鼠标与键盘激活', async () => {
    const wrapper = mount(UTag, { props: { clickable: true }, slots: { default: () => '标签' } });
    expect(wrapper.attributes('role')).toBe('button');
    expect(wrapper.attributes('tabindex')).toBe('0');

    await wrapper.trigger('click');
    await wrapper.trigger('keydown', { key: 'Enter' });
    await wrapper.trigger('keydown', { key: ' ' });
    expect(wrapper.emitted('click')).toHaveLength(3);
  });

  it('禁用或不可点击时不触发点击', async () => {
    const wrapper = mount(UTag, { props: { clickable: true, disabled: true } });
    expect(wrapper.attributes('tabindex')).toBeUndefined();
    await wrapper.trigger('click');
    await wrapper.trigger('keydown', { key: 'Enter' });
    expect(wrapper.emitted('click')).toBeUndefined();

    const plain = mount(UTag);
    await plain.trigger('click');
    expect(plain.emitted('click')).toBeUndefined();
  });

  it('支持胶囊、无边框与图标插槽', () => {
    const wrapper = mount(UTag, {
      props: { round: true, bordered: false },
      slots: { icon: () => h('svg', { 'data-test': 'icon' }) },
    });
    expect(wrapper.classes()).toContain('is-round');
    expect(wrapper.classes()).not.toContain('is-bordered');
    expect(wrapper.find('.u-tag__icon [data-test="icon"]').exists()).toBe(true);
  });
});

describe('UTag 全局尺寸', () => {
  it('未显式设置时使用全局 size，而不是组件内置 md', () => {
    const wrapper = mount(UiloConfigProvider, {
      props: { config: { size: 'sm' } },
      slots: { default: () => h(UTag, null, { default: () => '标签' }) },
    });
    expect(wrapper.find('.u-tag').classes()).toContain('u-tag--sm');
  });

  it('componentsDefault 覆盖全局 size', () => {
    const wrapper = mount(UiloConfigProvider, {
      props: {
        config: { size: 'sm', componentsDefault: { UTag: { props: { size: 'lg' } } } },
      },
      slots: { default: () => h(UTag) },
    });
    expect(wrapper.find('.u-tag').classes()).toContain('u-tag--lg');
  });

  it('实例显式 size 优先级最高', () => {
    const wrapper = mount(UiloConfigProvider, {
      props: {
        config: { size: 'sm', componentsDefault: { UTag: { props: { size: 'lg' } } } },
      },
      slots: { default: () => h(UTag, { size: 'md' }) },
    });
    expect(wrapper.find('.u-tag').classes()).toContain('u-tag--md');
  });
});
