<script setup lang="ts">
import "@xiaou66/u-element-plus/message-box";

import { ElMessageBox } from "element-plus";

const openMessageBox = async () => {
  try {
    await ElMessageBox.confirm("是否继续执行这项操作？", "顶部确认", {
      modalClass: "is-message-box",
      customClass: "top-message-box",
      confirmButtonText: "继续",
      cancelButtonText: "取消",
    });
  } catch {
    // 用户取消时不需要额外处理
  }
};
</script>

<template>
  <div class="u-element-message-box-demo">
    <article class="u-element-message-box-demo__card">
      <div class="u-element-message-box-demo__meta">
        <p class="u-element-message-box-demo__eyebrow">增强点</p>
        <h3 class="u-element-message-box-demo__title">顶部弹层增强</h3>
        <p class="u-element-message-box-demo__description">
          `is-message-box` 和 `top-message-box` 组合后，会把 Message Box 上移并调整遮罩对齐方式。
        </p>
      </div>

      <el-button type="primary" @click="openMessageBox">打开 MessageBox</el-button>
    </article>
  </div>
</template>

<style scoped>
.u-element-message-box-demo {
  max-width: 520px;
}

.u-element-message-box-demo__card {
  display: grid;
  gap: 12px;
  padding: 18px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  background: linear-gradient(180deg, var(--vp-c-bg-soft) 0%, var(--vp-c-bg) 100%);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.04);
}

.u-element-message-box-demo__meta {
  display: grid;
  gap: 8px;
}

.u-element-message-box-demo__eyebrow,
.u-element-message-box-demo__description {
  margin: 0;
  color: var(--vp-c-text-2);
  font-size: 14px;
  line-height: 1.6;
}

.u-element-message-box-demo__title {
  margin: 0;
  color: var(--vp-c-text-1);
  font-size: 16px;
  font-weight: 600;
  line-height: 1.4;
}
</style>

