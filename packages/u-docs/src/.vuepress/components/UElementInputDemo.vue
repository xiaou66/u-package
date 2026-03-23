<script setup lang="ts">
import "@xiaou66/u-element-plus/input";

import { ref } from "vue";

type DemoMode = "base" | "transparent";

const props = withDefaults(
  defineProps<{
    mode?: DemoMode;
  }>(),
  {
    mode: "base",
  },
);

const baseValue = ref("深色主题");
const transparentValue = ref("表头筛选");
</script>

<template>
  <div class="u-element-input-demo">
    <article class="u-element-input-demo__card">
      <div class="u-element-input-demo__meta">
        <p class="u-element-input-demo__eyebrow">增强点</p>
        <h3 class="u-element-input-demo__title">
          <template v-if="props.mode === 'base'">基础容器增强</template>
          <template v-else>透明输入增强</template>
        </h3>
        <p class="u-element-input-demo__description">
          <template v-if="props.mode === 'base'">
            `u-input` 统一输入区的底色、悬停态和聚焦态。
          </template>
          <template v-else>
            `u-input__transparent` 会把输入区切成透明底，适合工具栏和表头筛选。
          </template>
        </p>
      </div>

      <el-input
        v-if="props.mode === 'base'"
        v-model="baseValue"
        class="u-input"
        placeholder="请输入内容"
      />

      <el-input
        v-else
        v-model="transparentValue"
        class="u-input u-input__transparent"
        placeholder="透明输入框"
      />

      <p class="u-element-input-demo__current">
        当前值：
        <strong v-if="props.mode === 'base'">{{ baseValue }}</strong>
        <strong v-else>{{ transparentValue }}</strong>
      </p>
    </article>
  </div>
</template>

<style scoped>
.u-element-input-demo {
  max-width: 520px;
}

.u-element-input-demo__card {
  display: grid;
  gap: 12px;
  padding: 18px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  background: linear-gradient(180deg, var(--vp-c-bg-soft) 0%, var(--vp-c-bg) 100%);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.04);
}

.u-element-input-demo__meta {
  display: grid;
  gap: 8px;
}

.u-element-input-demo__eyebrow,
.u-element-input-demo__current,
.u-element-input-demo__description {
  margin: 0;
  color: var(--vp-c-text-2);
  font-size: 14px;
  line-height: 1.6;
}

.u-element-input-demo__title {
  margin: 0;
  color: var(--vp-c-text-1);
  font-size: 16px;
  font-weight: 600;
  line-height: 1.4;
}

.u-element-input-demo :deep(.el-input) {
  width: 100%;
}

.u-element-input-demo__current strong {
  color: var(--vp-c-text-1);
  font-weight: 600;
}
</style>

