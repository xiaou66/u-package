<script setup lang="ts">
import { computed, ref, toRefs, watch, useSlots } from 'vue';
import { getBuildCurrentClassPrefix } from '@utils';
import { isFunction, isNull, isUndefined } from '@utils';
import type { SwitchPlusProps, SwitchPlusEmits, SwitchPlusSlots } from './SwitchPlus';

// 定义组件选项
defineOptions({
  name: 'SwitchPlus',
});

// 定义 model
const modelValue = defineModel<string | number | boolean>('modelValue', {
  default: false,
});

// 定义 props (排除 modelValue)
const props = withDefaults(defineProps<Omit<SwitchPlusProps, 'modelValue'>>(), {
  defaultChecked: false,
  disabled: false,
  loading: false,
  type: 'circle',
  size: 'medium',
  checkedValue: true,
  uncheckedValue: false,
});

// 定义 emits (排除 update:modelValue)
const emit = defineEmits<Omit<SwitchPlusEmits, 'update:modelValue'>>();

// 定义插槽
defineSlots<SwitchPlusSlots>();

// 获取插槽
const slots = useSlots();

// 响应式引用
const { disabled, size } = toRefs(props);
const buildClassPrefix = getBuildCurrentClassPrefix('switch-plus');
const prefixCls = buildClassPrefix();

const mergedDisabled = computed(() => disabled.value);
const mergedSize = computed(() => props.size);

// 初始化 modelValue 如果未设置
if (modelValue.value === false && props.defaultChecked) {
  modelValue.value = props.checkedValue;
}

const computedCheck = computed<boolean>(
  () => modelValue.value === props.checkedValue
);
const _loading = ref(false);
const computedLoading = computed(() => _loading.value || props.loading);

const handleChange = (checked: boolean, ev: Event) => {
  const newValue = checked ? props.checkedValue : props.uncheckedValue;
  modelValue.value = newValue;
  emit('change', newValue, ev);
};

const handleClick = async (ev: Event) => {
  if (computedLoading.value || mergedDisabled.value) {
    return;
  }
  const checked = !computedCheck.value;
  const checkedValue = checked ? props.checkedValue : props.uncheckedValue;
  const shouldChange = props.beforeChange;

  if (isFunction(shouldChange)) {
    _loading.value = true;
    try {
      const result = await shouldChange(checkedValue);
      if (result ?? true) {
        handleChange(checked, ev);
      }
    } finally {
      _loading.value = false;
    }
  } else {
    handleChange(checked, ev);
  }
};

const handleFocus = (ev: FocusEvent) => {
  emit('focus', ev);
};

const handleBlur = (ev: FocusEvent) => {
  emit('blur', ev);
};

// 监听 modelValue 变化，处理 null/undefined 情况
watch(modelValue, (value) => {
  if (isUndefined(value) || isNull(value)) {
    modelValue.value = props.uncheckedValue;
  }
});

const cls = computed(() => [
  prefixCls,
  `${prefixCls}-type-${props.type}`,
  {
    [`${prefixCls}-small`]: mergedSize.value === 'small',
    [`${prefixCls}-checked`]: computedCheck.value,
    [`${prefixCls}-disabled`]: mergedDisabled.value,
    [`${prefixCls}-loading`]: computedLoading.value,
    [`${prefixCls}-custom-color`]:
      props.type === 'line' && (props.checkedColor || props.uncheckedColor),
  },
]);

const buttonStyle = computed(() => {
  if (computedCheck.value && props.checkedColor) {
    return props.type === 'line'
      ? { '--custom-color': props.checkedColor }
      : { backgroundColor: props.checkedColor };
  }
  if (!computedCheck.value && props.uncheckedColor) {
    return props.type === 'line'
      ? { '--custom-color': props.uncheckedColor }
      : { backgroundColor: props.uncheckedColor };
  }
  return undefined;
});
</script>

<template>
  <button
    type="button"
    role="switch"
    :aria-checked="computedCheck"
    :class="cls"
    :style="buttonStyle"
    :disabled="mergedDisabled"
    @click="handleClick"
    @focus="handleFocus"
    @blur="handleBlur"
  >
    <span :class="`${prefixCls}-handle`">
      <span :class="`${prefixCls}-handle-icon`">
        <span v-if="computedLoading" class="i-u-loading animate-spin" />
        <template v-else>
          <slot v-if="computedCheck" name="checked-icon" />
          <slot v-else name="unchecked-icon" />
        </template>
      </span>
    </span>
    <!--  prettier-ignore  -->
    <template
      v-if="
        type !== 'line' &&
        size !== 'small' &&
        (slots.checked || checkedText || slots.unchecked || uncheckedText)
      "
    >
      <span :class="`${prefixCls}-text-holder`">
        <slot v-if="computedCheck" name="checked">{{ checkedText }}</slot>
        <slot v-else name="unchecked">{{ uncheckedText }}</slot>
      </span>
      <span :class="`${prefixCls}-text`">
        <slot v-if="computedCheck" name="checked">{{ checkedText }}</slot>
        <slot v-else name="unchecked">{{ uncheckedText }}</slot>
      </span>
    </template>
  </button>
</template>
