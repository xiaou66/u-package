<script setup lang="ts">
import "@xiaou66/u-element-plus/tabs";

import { ref } from "vue";

const active = ref("overview");
</script>

<template>
  <div class="u-element-tabs-demo">
    <article class="u-element-tabs-demo__card">
      <div class="u-element-tabs-demo__meta">
        <p class="u-element-tabs-demo__eyebrow">增强点</p>
        <h3 class="u-element-tabs-demo__title">导航容器增强</h3>
        <p class="u-element-tabs-demo__description">
          `u-tabs` 调整了 Tab 区域的内边距，并把激活态和悬停态统一到品牌色上，让页面级导航更轻。
        </p>
      </div>

      <el-tabs v-model="active" class="u-tabs">
        <el-tab-pane label="概览" name="overview">
          <p>概览内容展示在这里，适合放置摘要、状态和关键指标。</p>
        </el-tab-pane>
        <el-tab-pane label="配置" name="settings">
          <p>配置页可承载更细的表单或者操作说明。</p>
        </el-tab-pane>
        <el-tab-pane label="历史" name="history">
          <p>历史页适合展示变更记录和追踪信息。</p>
        </el-tab-pane>
      </el-tabs>
    </article>
  </div>
</template>

<style scoped>
.u-element-tabs-demo {
  max-width: 640px;
}

.u-element-tabs-demo__card {
  display: grid;
  gap: 12px;
  padding: 18px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  background:
    linear-gradient(180deg, var(--vp-c-bg-soft) 0%, var(--vp-c-bg) 100%);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.04);
}

.u-element-tabs-demo__meta {
  display: grid;
  gap: 8px;
}

.u-element-tabs-demo__eyebrow,
.u-element-tabs-demo__description {
  margin: 0;
  color: var(--vp-c-text-2);
  font-size: 14px;
  line-height: 1.6;
}

.u-element-tabs-demo__title {
  margin: 0;
  color: var(--vp-c-text-1);
  font-size: 16px;
  font-weight: 600;
  line-height: 1.4;
}

.u-element-tabs-demo :deep(.el-tabs) {
  width: 100%;
}

.u-element-tabs-demo :deep(.el-tab-pane) {
  color: var(--vp-c-text-1);
  font-size: 14px;
  line-height: 1.7;
}
</style>

