<script lang="ts">
/** 标签语义类型。
 * @en Tag semantic variant. */
export type TagVariant = 'neutral' | 'brand' | 'info' | 'success' | 'warning' | 'danger';

/** 标签尺寸。
 * @en Tag size. */
export type TagSize = 'sm' | 'md';

/** 标签属性。
 * @en Tag props. */
export interface Props {
  /**
   * 语义类型。
   * @default 'neutral'
   * @en Semantic variant.
   */
  variant?: TagVariant;
  /**
   * 尺寸。
   * @default 'md'
   * @en Size.
   */
  size?: TagSize;
  /** 是否显示关闭按钮。
   * @default false
   * @en Whether to show the close button.
   */
  closable?: boolean;
  /** 关闭按钮的无障碍名称；默认取当前语言的“移除”。
   * @en Accessible name for the close button; defaults to the current locale "remove" label. */
  closeLabel?: string;
  /** 是否禁用交互。
   * @default false
   * @en Whether interaction is disabled.
   */
  disabled?: boolean;
  /** 是否使用胶囊圆角。
   * @default false
   * @en Whether to use a pill radius.
   */
  round?: boolean;
  /** 是否显示边框。
   * @default true
   * @en Whether to show a border.
   */
  bordered?: boolean;
  /** 是否作为可点击标签；开启后提供键盘与 role 支持。
   * @default false
   * @en Whether the tag is clickable; enables keyboard and role support.
   */
  clickable?: boolean;
}

/** 标签事件。
 * @en Tag events. */
export interface Emits {
  /** 点击标签。
   * @en Emitted when the tag is activated. */
  click: [event: MouseEvent | KeyboardEvent];
  /** 点击关闭按钮；是否移除由调用方决定。
   * @en Emitted when the close button is clicked; removal is controlled by the caller. */
  close: [];
}

/** 标签插槽。
 * @en Tag slots. */
export interface Slots {
  /** 标签内容。
   * @en Tag content. */
  default: () => unknown;
  /** 前置图标。
   * @en Leading icon. */
  icon: () => unknown;
}
</script>

<script setup lang="ts">
import { useUiloLocale, useComponentProps, useComponentSize } from '@uilo/kit-config';
import { computed } from 'vue';

const rawProps = withDefaults(defineProps<Props>(), {
  variant: 'neutral',
  size: 'md',
  closable: false,
  closeLabel: '',
  disabled: false,
  round: false,
  bordered: true,
  clickable: false,
});
const emit = defineEmits<Emits>();
const props = useComponentProps('UTag', rawProps);
const resolvedSize = useComponentSize(props, ['sm', 'md', 'lg'], 'UTag');
const { locale } = useUiloLocale();
defineSlots<Slots>();

const interactive = computed(() => props.clickable && !props.disabled);
const tabindex = computed(() => (interactive.value ? 0 : undefined));
const resolvedCloseLabel = computed(() => props.closeLabel || locale.value.common.remove);

const onClick = (event: MouseEvent): void => {
  if (!interactive.value) return;
  emit('click', event);
};

const onKeydown = (event: KeyboardEvent): void => {
  if (!interactive.value || (event.key !== 'Enter' && event.key !== ' ')) return;
  event.preventDefault();
  emit('click', event);
};

const onClose = (): void => {
  if (props.disabled) return;
  emit('close');
};
</script>

<template>
  <span
    class="u-tag"
    :class="[
      `u-tag--${variant}`,
      `u-tag--${resolvedSize}`,
      {
        'is-round': round,
        'is-bordered': bordered,
        'is-clickable': interactive,
        'is-disabled': disabled,
      },
    ]"
    :role="clickable ? 'button' : undefined"
    :tabindex="tabindex"
    :aria-disabled="disabled ? 'true' : undefined"
    @click="onClick"
    @keydown="onKeydown"
  >
    <span v-if="$slots.icon" class="u-tag__icon" aria-hidden="true"><slot name="icon" /></span>
    <span class="u-tag__label"><slot /></span>
    <button
      v-if="closable"
      type="button"
      class="u-tag__close"
      :disabled="disabled"
      :aria-label="resolvedCloseLabel"
      @click.stop="onClose"
    >
      <svg
        viewBox="0 0 12 12"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        aria-hidden="true"
      >
        <path d="m3 3 6 6M9 3 3 9" stroke-linecap="round" />
      </svg>
    </button>
  </span>
</template>

<style scoped>
.u-tag {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-1);
  box-sizing: border-box;
  height: var(--uilo-size-24);
  padding: 0 var(--uilo-space-2);
  color: var(--uilo-color-text-secondary);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-12);
  line-height: var(--uilo-line-height-none);
  white-space: nowrap;
  background: var(--uilo-color-bg-subtle);
  border: var(--uilo-border-width-hairline) solid transparent;
  border-radius: var(--uilo-radius-sm);

  --uilo-tag-brand-tint-l: 0.95;
  --uilo-tag-brand-tint-c: 0.02;
  --uilo-tag-brand-tint-dark-l: 0.28;
  --uilo-tag-brand-tint-dark-c: 0.04;
}

.u-tag--sm {
  height: var(--uilo-size-20);
  padding: 0 var(--uilo-space-1);
  font-size: var(--uilo-font-size-12);
}

.u-tag.is-round {
  border-radius: var(--uilo-radius-full);
}

.u-tag.is-bordered {
  border-color: var(--uilo-color-border-default);
}

.u-tag--brand {
  color: var(--uilo-color-action-primary);
  background: color-mix(
    in oklab,
    var(--uilo-color-action-primary) 12%,
    var(--uilo-color-bg-surface)
  );
}

/* 浅底只继承品牌色相：与无彩色做 oklch 混色时色相会被插值拉偏成粉色 */
@supports (background: light-dark(red, blue)) and (background: oklch(from red l c h)) {
  .u-tag--brand {
    background: light-dark(
      oklch(
        from var(--uilo-color-action-primary) var(--uilo-tag-brand-tint-l)
          var(--uilo-tag-brand-tint-c) h
      ),
      oklch(
        from var(--uilo-color-action-primary) var(--uilo-tag-brand-tint-dark-l)
          var(--uilo-tag-brand-tint-dark-c) h
      )
    );
  }
}

.u-tag--brand.is-bordered {
  border-color: color-mix(in oklch, var(--uilo-color-action-primary) 30%, transparent);
}

.u-tag--info {
  color: var(--uilo-color-state-info-fg);
  background: var(--uilo-color-state-info-bg);
}

.u-tag--info.is-bordered {
  border-color: var(--uilo-color-state-info);
}

.u-tag--success {
  color: var(--uilo-color-state-success-fg);
  background: var(--uilo-color-state-success-bg);
}

.u-tag--success.is-bordered {
  border-color: var(--uilo-color-state-success);
}

.u-tag--warning {
  color: var(--uilo-color-state-warning-fg);
  background: var(--uilo-color-state-warning-bg);
}

.u-tag--warning.is-bordered {
  border-color: var(--uilo-color-state-warning);
}

.u-tag--danger {
  color: var(--uilo-color-state-danger-fg);
  background: var(--uilo-color-state-danger-bg);
}

.u-tag--danger.is-bordered {
  border-color: var(--uilo-color-state-danger);
}

.u-tag.is-clickable {
  cursor: pointer;
  user-select: none;
}

.u-tag.is-clickable:hover {
  filter: brightness(0.96);
}

.u-tag.is-clickable:active {
  filter: brightness(0.92);
}

.u-tag.is-clickable:focus-visible {
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-focus-ring);
  outline-offset: var(--uilo-focus-ring-offset);
}

.u-tag.is-disabled {
  cursor: not-allowed;
  opacity: 0.5;
}

.u-tag__icon {
  display: inline-flex;
  align-items: center;
  font-size: var(--uilo-icon-size-16);
}

.u-tag__icon > * {
  width: 1em;
  height: 1em;
}

.u-tag--sm .u-tag__icon {
  font-size: var(--uilo-font-size-12);
}

.u-tag__label {
  overflow: hidden;
  text-overflow: ellipsis;
}

.u-tag__close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--uilo-size-14);
  height: var(--uilo-size-14);
  margin-inline-end: calc(var(--uilo-space-1) * -1);
  padding: 0;
  color: inherit;
  background: transparent;
  border: 0;
  border-radius: var(--uilo-radius-xs);
  cursor: pointer;
  opacity: 0.7;
}

.u-tag__close:hover {
  opacity: 1;
  filter: brightness(0.85);
}

.u-tag__close:focus-visible {
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-focus-ring);
  outline-offset: var(--uilo-focus-ring-offset);
}

.u-tag__close:disabled {
  cursor: not-allowed;
}

.u-tag__close svg {
  width: var(--uilo-size-10);
  height: var(--uilo-size-10);
}
</style>
