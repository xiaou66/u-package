<template>
  <div :class="prefixCls">
    <div
      :class="[
        `${prefixCls}-icon`,
        {
          [`${prefixCls}-icon-${status}`]: status,
          [`${prefixCls}-icon-custom`]: status === null,
        },
      ]"
    >
      <div :class="`${prefixCls}-icon-tip`">
        <slot name="icon">
          <span v-if="status === 'info'" class="i-u-info" />
          <span v-else-if="status === 'success'" class="i-u-check" />
          <span v-else-if="status === 'warning'" class="i-u-exclamation" />
          <span v-else-if="status === 'error'" class="i-u-close" />
          <ResultForbidden v-else-if="status === '403'" />
          <ResultNotFound v-else-if="status === '404'" />
          <ResultServerError v-else-if="status === '500'" />
        </slot>
      </div>
    </div>
    <div v-if="title || $slots.title" :class="`${prefixCls}-title`">
      <slot name="title">
        {{ title }}
      </slot>
    </div>
    <div v-if="subtitle || $slots.subtitle" :class="`${prefixCls}-subtitle`">
      <slot name="subtitle">
        {{ subtitle }}
      </slot>
    </div>
    <div v-if="$slots.extra" :class="`${prefixCls}-extra`">
      <slot name="extra"></slot>
    </div>
    <div v-if="$slots.default" :class="`${prefixCls}-content`">
      <slot></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { getClassPrefix } from '@utils';
import ResultForbidden from './403.vue';
import ResultNotFound from './404.vue';
import ResultServerError from './500.vue';
import type { ResultStatus, ResultSlots } from './Result.ts';

const RESULT_STATUS = [
  'info',
  'success',
  'warning',
  'error',
  '403',
  '404',
  '500',
  null,
] as const;

interface Props {
  /**
   * @zh 结果页显示的状态
   * @en The status displayed on the result page
   * @values 'info','success','warning','error','403','404','500', null
   */
  status?: ResultStatus;
  /**
   * @zh 标题内容
   * @en Title
   */
  title?: string;
  /**
   * @zh 子标题内容
   * @en Subtitle
   */
  subtitle?: string;
}

const props = withDefaults(defineProps<Props>(), {
  status: 'info',
});

// 验证 status 属性
const isValidStatus = (value: any): value is ResultStatus => {
  return RESULT_STATUS.includes(value);
};

if (!isValidStatus(props.status)) {
  console.warn(`Invalid status: ${props.status}. Valid values are: ${RESULT_STATUS.join(', ')}`);
}

/**
 * @zh 图标
 * @en Icon
 * @slot icon
 */
/**
 * @zh 标题
 * @en Title
 * @slot title
 */
/**
 * @zh 副标题
 * @en Subtitle
 * @slot subtitle
 */
/**
 * @zh 操作区
 * @en Extra
 * @slot extra
 */
/**
 * @zh 默认插槽
 * @en Default
 * @slot default
 */
defineSlots<ResultSlots>();

const prefixCls = getClassPrefix('result');
</script>
