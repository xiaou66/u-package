<script setup lang="ts">
import {
  computed,
  onMounted,
  onUnmounted,
  ref,
} from 'vue';
import type {
  CSSProperties,
} from 'vue';
import Thumb from './thumb.vue';
import { getClassPrefix, isObject } from '@utils';
import type { ThumbData, ScrollbarComponentProps, ScrollbarComponentEmits, ScrollbarInstance } from './interface'

const SCROLLBAR_THUMB_MIN_SIZE = 20;
const SCROLLBAR_TRACK_SIZE = 15;
const props = withDefaults(defineProps<ScrollbarComponentProps>(), {
  type: 'embed',
  size: 'default',
  hide: false,
  disableHorizontal: false,
  disableVertical: false,
});

const emit = defineEmits<ScrollbarComponentEmits>();

const prefixCls = getClassPrefix('scrollbar');

const trackSize = computed(() => {
  return props.size === 'small' ? SCROLLBAR_TRACK_SIZE * 0.8 : SCROLLBAR_TRACK_SIZE;
});

const containerRef = ref<HTMLElement>();
const horizontalData = ref<ThumbData>();
const verticalData = ref<ThumbData>();
const horizontalThumbRef = ref();
const verticalThumbRef = ref();
const _hasHorizontalScrollbar = ref(false);
const _hasVerticalScrollbar = ref(false);
const hasHorizontalScrollbar = computed(
  () => _hasHorizontalScrollbar.value && !props.disableHorizontal
);
const hasVerticalScrollbar = computed(
  () => _hasVerticalScrollbar.value && !props.disableVertical
);
const isBoth = ref(false);

let resizeObserver: ResizeObserver | null = null;

const getContainerSize = () => {
  if (containerRef.value) {
    const {
      clientWidth,
      clientHeight,
      offsetWidth,
      offsetHeight,
      scrollWidth,
      scrollHeight,
      scrollTop,
      scrollLeft,
    } = containerRef.value;
    _hasHorizontalScrollbar.value = scrollWidth > clientWidth;
    _hasVerticalScrollbar.value = scrollHeight > clientHeight;
    isBoth.value =
      hasHorizontalScrollbar.value && hasVerticalScrollbar.value;
    const horizontalTrackWidth =
      props.type === 'embed' && isBoth.value
        ? offsetWidth - trackSize.value
        : offsetWidth;
    const verticalTrackHeight =
      props.type === 'embed' && isBoth.value
        ? offsetHeight - trackSize.value
        : offsetHeight;

    const horizontalThumbWidth = Math.round(
      horizontalTrackWidth /
      Math.min(
        scrollWidth / clientWidth,
        horizontalTrackWidth / SCROLLBAR_THUMB_MIN_SIZE
      )
    );
    const maxHorizontalOffset = horizontalTrackWidth - horizontalThumbWidth;
    const horizontalRatio =
      (scrollWidth - clientWidth) / maxHorizontalOffset;
    const verticalThumbHeight = Math.round(
      verticalTrackHeight /
      Math.min(
        scrollHeight / clientHeight,
        verticalTrackHeight / SCROLLBAR_THUMB_MIN_SIZE
      )
    );
    const maxVerticalOffset = verticalTrackHeight - verticalThumbHeight;
    const verticalRatio = (scrollHeight - clientHeight) / maxVerticalOffset;

    horizontalData.value = {
      ratio: horizontalRatio,
      thumbSize: horizontalThumbWidth,
      max: maxHorizontalOffset,
    };
    verticalData.value = {
      ratio: verticalRatio,
      thumbSize: verticalThumbHeight,
      max: maxVerticalOffset,
    };
    if (scrollTop > 0) {
      const verticalOffset = Math.round(
        scrollTop / (verticalData.value?.ratio ?? 1)
      );
      verticalThumbRef.value?.setOffset(verticalOffset);
    }
    if (scrollLeft > 0) {
      const horizontalOffset = Math.round(
        scrollLeft / (horizontalData.value?.ratio ?? 1)
      );
      horizontalThumbRef.value?.setOffset(horizontalOffset);
    }
  }
};

const handleResize = () => {
  getContainerSize();
};

onMounted(() => {
  getContainerSize();

  // Setup ResizeObserver for container and content
  if (containerRef.value) {
    resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(containerRef.value);

    // Also observe the first child if it exists (content)
    const firstChild = containerRef.value.firstElementChild;
    if (firstChild) {
      resizeObserver.observe(firstChild as Element);
    }
  }
});

onUnmounted(() => {
  if (resizeObserver) {
    resizeObserver.disconnect();
    resizeObserver = null;
  }
});

const handleScroll = (ev: Event) => {
  if (containerRef.value) {
    if (hasHorizontalScrollbar.value && !props.disableHorizontal) {
      const horizontalOffset = Math.round(
        containerRef.value.scrollLeft / (horizontalData.value?.ratio ?? 1)
      );
      horizontalThumbRef.value?.setOffset(horizontalOffset);
    }
    if (hasVerticalScrollbar.value && !props.disableVertical) {
      const verticalOffset = Math.round(
        containerRef.value.scrollTop / (verticalData.value?.ratio ?? 1)
      );
      verticalThumbRef.value?.setOffset(verticalOffset);
    }
  }
  emit('scroll', ev);
};

const handleHorizontalScroll = (offset: number) => {
  if (containerRef.value) {
    containerRef.value.scrollTo({
      left: offset * (horizontalData.value?.ratio ?? 1),
    });
  }
};

const handleVerticalScroll = (offset: number) => {
  if (containerRef.value) {
    containerRef.value.scrollTo({
      top: offset * (verticalData.value?.ratio ?? 1),
    });
  }
};

const style = computed(() => {
  const style: CSSProperties = {};
  if (props.type === 'track') {
    if (hasHorizontalScrollbar.value) {
      style.paddingBottom = `${trackSize.value}px`;
    }
    if (hasVerticalScrollbar.value) {
      style.paddingRight = `${trackSize.value}px`;
    }
  }
  return [style, props.outerStyle];
});

const cls = computed(() => [
  `${prefixCls}`,
  `${prefixCls}-type-${props.type}`,
  `${prefixCls}-size-${props.size}`,
  {
    [`${prefixCls}-both`]: isBoth.value,
  },
  props.outerClass,
]);

/**
 * @zh 滚动
 * @en scrollTo
 * @public
 * @param {number | {left?: number;top?: number}} options
 * @param {number} y
 */
const scrollTo = (options?:| number | { left?: number; top?: number; }, y?: number) => {
  if (isObject(options)) {
    containerRef.value?.scrollTo(options);
  } else if (options || y) {
    containerRef.value?.scrollTo(options as number, y as number);
  }
};

/**
 * @zh 纵向滚动
 * @en scroll vertically
 * @public
 * @param {number} top
 */
const scrollTop = (top: number) => {
  containerRef.value?.scrollTo({
    top,
  });
};

/**
 * @zh 横向滚动
 * @en scroll horizontal
 * @public
 * @param {number} left
 */
const scrollLeft = (left: number) => {
  containerRef.value?.scrollTo({
    left,
  });
};

/**
 * @zh 手动触发滚动条尺寸重算
 * @en Manually recompute scrollbar metrics
 * @public
 */
const update = () => {
  getContainerSize();
};

// 暴露公共方法
defineExpose<ScrollbarInstance>({
  scrollTo,
  scrollTop,
  scrollLeft,
  update,
});
</script>
<template>
  <div :class="cls" :style="style">
    <div
      ref="containerRef"
      :class="`${prefixCls}-container`"
      v-bind="$attrs"
      @scroll="handleScroll"
    >
      <slot />
    </div>
    <thumb
      v-if="!hide && hasHorizontalScrollbar"
      ref="horizontalThumbRef"
      :data="horizontalData"
      direction="horizontal"
      :both="isBoth"
      :size="props.size"
      @scroll="handleHorizontalScroll"
    />
    <thumb
      v-if="!hide && hasVerticalScrollbar"
      ref="verticalThumbRef"
      :data="verticalData"
      direction="vertical"
      :both="isBoth"
      :size="props.size"
      @scroll="handleVerticalScroll"
    />
  </div>
</template>
