<script setup lang="ts">
import "@xiaou66/u-element-plus/drawer";

import { ref } from "vue";

const visible = ref(true);
</script>

<template>
  <div class="u-element-drawer-demo">
    <article class="u-element-drawer-demo__card">
      <div class="u-element-drawer-demo__meta">
        <p class="u-element-drawer-demo__eyebrow">增强点</p>
        <h3 class="u-element-drawer-demo__title">零内边距抽屉增强</h3>
        <p class="u-element-drawer-demo__description">
          `u-el-drawer-p0` 清掉抽屉 header 和 body 的默认留白，适合自定义布局。
        </p>
      </div>

      <div class="u-element-drawer-demo__preview">
        <el-drawer v-model="visible" class="u-el-drawer-p0" title="抽屉标题" :with-header="true">
          <div class="u-element-drawer-demo__body">
            <div class="u-element-drawer-demo__hero">
              <strong>自定义内容区</strong>
              <span>适合表单、详情、图表。</span>
            </div>
            <el-button type="primary" @click="visible = false">关闭</el-button>
          </div>
        </el-drawer>
      </div>
    </article>
  </div>
</template>

<style scoped>
.u-element-drawer-demo {
  max-width: 560px;
}

.u-element-drawer-demo__card {
  display: grid;
  gap: 12px;
  padding: 18px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  background: linear-gradient(180deg, var(--vp-c-bg-soft) 0%, var(--vp-c-bg) 100%);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.04);
}

.u-element-drawer-demo__meta {
  display: grid;
  gap: 8px;
}

.u-element-drawer-demo__eyebrow,
.u-element-drawer-demo__description {
  margin: 0;
  color: var(--vp-c-text-2);
  font-size: 14px;
  line-height: 1.6;
}

.u-element-drawer-demo__title {
  margin: 0;
  color: var(--vp-c-text-1);
  font-size: 16px;
  font-weight: 600;
  line-height: 1.4;
}

.u-element-drawer-demo__preview {
  display: flex;
  justify-content: flex-start;
}

.u-element-drawer-demo__body {
  display: grid;
  gap: 16px;
  padding: 16px;
}

.u-element-drawer-demo__hero {
  display: grid;
  gap: 8px;
  color: var(--vp-c-text-1);
}
</style>

