<script setup lang="ts">
import "@xiaou66/u-element-plus/popover";

</script>

<template>
  <div class="u-element-popover-demo">
    <article class="u-element-popover-demo__card">
      <div class="u-element-popover-demo__meta">
        <p class="u-element-popover-demo__eyebrow">增强点</p>
        <h3 class="u-element-popover-demo__title">零间距气泡增强</h3>
        <p class="u-element-popover-demo__description">
          `u-el-popover-p0` 会清掉 Popover 的默认内边距，适合放卡片式内容或预览块。
        </p>
      </div>

      <el-popover
        trigger="click"
        placement="bottom-start"
        popper-class="u-el-popover-p0"
        :width="280"
      >
        <template #reference>
          <el-button type="primary">打开 Popover</el-button>
        </template>

        <div class="u-element-popover-demo__panel">
          <div class="u-element-popover-demo__hero">
            <p class="u-element-popover-demo__label">Zero Padding</p>
            <h4 class="u-element-popover-demo__panel-title">边界贴合的预览块</h4>
            <p class="u-element-popover-demo__panel-desc">
              这里的内容直接贴着 Popover 边缘渲染，适合放图、表格或自定义布局。
            </p>
          </div>
        </div>
      </el-popover>
    </article>
  </div>
</template>

<style scoped>
.u-element-popover-demo {
  max-width: 520px;
}

.u-element-popover-demo__card {
  display: grid;
  gap: 12px;
  padding: 18px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  background: linear-gradient(180deg, var(--vp-c-bg-soft) 0%, var(--vp-c-bg) 100%);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.04);
}

.u-element-popover-demo__meta {
  display: grid;
  gap: 8px;
}

.u-element-popover-demo__eyebrow,
.u-element-popover-demo__description {
  margin: 0;
  color: var(--vp-c-text-2);
  font-size: 14px;
  line-height: 1.6;
}

.u-element-popover-demo__title {
  margin: 0;
  color: var(--vp-c-text-1);
  font-size: 16px;
  font-weight: 600;
  line-height: 1.4;
}

.u-element-popover-demo__panel {
  overflow: hidden;
  border-radius: 14px;
  background: linear-gradient(180deg, #f8fafc 0%, #eef2ff 100%);
}

.u-element-popover-demo__hero {
  display: grid;
  gap: 6px;
  padding: 16px;
}

.u-element-popover-demo__label {
  margin: 0;
  color: var(--vp-c-text-2);
  font-size: 12px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.u-element-popover-demo__panel-title {
  margin: 0;
  color: var(--vp-c-text-1);
  font-size: 15px;
  font-weight: 600;
}

.u-element-popover-demo__panel-desc {
  margin: 0;
  color: var(--vp-c-text-2);
  font-size: 13px;
  line-height: 1.6;
}
</style>

