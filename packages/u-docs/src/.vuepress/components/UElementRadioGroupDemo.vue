<script setup lang="ts">
import "@xiaou66/u-element-plus/radio-group";

import { ref } from "vue";

const value = ref("daily");
</script>

<template>
  <div class="u-element-radio-group-demo">
    <article class="u-element-radio-group-demo__card">
      <div class="u-element-radio-group-demo__meta">
        <p class="u-element-radio-group-demo__eyebrow">增强点</p>
        <h3 class="u-element-radio-group-demo__title">分组按钮容器增强</h3>
        <p class="u-element-radio-group-demo__description">
          `u-radio-group` 统一了 Radio Button 组的背景、内边距、圆角和选中态节奏，让它更像一个可收敛的筛选块。
        </p>
      </div>

      <el-radio-group v-model="value" class="u-radio-group">
        <el-radio-button label="daily" value="daily">日视图</el-radio-button>
        <el-radio-button label="weekly" value="weekly">周视图</el-radio-button>
        <el-radio-button label="monthly" value="monthly">月视图</el-radio-button>
      </el-radio-group>

      <p class="u-element-radio-group-demo__current">
        当前值：<strong>{{ value }}</strong>
      </p>
    </article>
  </div>
</template>

<style scoped>
.u-element-radio-group-demo {
  max-width: 520px;
}

.u-element-radio-group-demo__card {
  display: grid;
  gap: 12px;
  padding: 18px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  background:
    linear-gradient(180deg, var(--vp-c-bg-soft) 0%, var(--vp-c-bg) 100%);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.04);
}

.u-element-radio-group-demo__meta {
  display: grid;
  gap: 8px;
}

.u-element-radio-group-demo__eyebrow,
.u-element-radio-group-demo__current,
.u-element-radio-group-demo__description {
  margin: 0;
  color: var(--vp-c-text-2);
  font-size: 14px;
  line-height: 1.6;
}

.u-element-radio-group-demo__title {
  margin: 0;
  color: var(--vp-c-text-1);
  font-size: 16px;
  font-weight: 600;
  line-height: 1.4;
}

.u-element-radio-group-demo :deep(.el-radio-group) {
  width: 100%;
}

.u-element-radio-group-demo__current strong {
  color: var(--vp-c-text-1);
  font-weight: 600;
}
</style>

