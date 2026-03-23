<script setup lang="ts">
import "@xiaou66/u-element-plus/collapse";

type DemoMode = "base" | "action";

const props = withDefaults(
  defineProps<{
    mode?: DemoMode;
  }>(),
  {
    mode: "base",
  },
);
</script>

<template>
  <div class="u-element-collapse-demo">
    <article class="u-element-collapse-demo__card">
      <div class="u-element-collapse-demo__meta">
        <p class="u-element-collapse-demo__eyebrow">增强点</p>
        <h3 class="u-element-collapse-demo__title">
          <template v-if="props.mode === 'base'">卡片化边框增强</template>
          <template v-else>标题动作显隐增强</template>
        </h3>
        <p class="u-element-collapse-demo__description">
          <template v-if="props.mode === 'base'">
            `u-collapse` 让折叠面板更像卡片分组，边框和内容节奏会更统一。
          </template>
          <template v-else>
            `.action` 会在折叠项 hover 时显现，适合放轻量操作。
          </template>
        </p>
      </div>

      <el-collapse class="u-collapse">
        <el-collapse-item title="基础配置" name="base">
          <p class="u-element-collapse-demo__body">
            这里是基础折叠内容，适合展示分组信息。
          </p>
        </el-collapse-item>
        <el-collapse-item title="高级配置" name="advanced">
          <div class="u-element-collapse-demo__row">
            <span>这里可以放更多配置项。</span>
            <span v-if="props.mode === 'action'" class="action">编辑</span>
          </div>
        </el-collapse-item>
      </el-collapse>
    </article>
  </div>
</template>

<style scoped>
.u-element-collapse-demo {
  max-width: 560px;
}

.u-element-collapse-demo__card {
  display: grid;
  gap: 12px;
  padding: 18px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  background: linear-gradient(180deg, var(--vp-c-bg-soft) 0%, var(--vp-c-bg) 100%);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.04);
}

.u-element-collapse-demo__meta {
  display: grid;
  gap: 8px;
}

.u-element-collapse-demo__eyebrow,
.u-element-collapse-demo__description,
.u-element-collapse-demo__body {
  margin: 0;
  color: var(--vp-c-text-2);
  font-size: 14px;
  line-height: 1.6;
}

.u-element-collapse-demo__title {
  margin: 0;
  color: var(--vp-c-text-1);
  font-size: 16px;
  font-weight: 600;
  line-height: 1.4;
}

.u-element-collapse-demo :deep(.el-collapse) {
  width: 100%;
}

.u-element-collapse-demo__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.u-element-collapse-demo__row .action {
  opacity: 0.35;
  transition: opacity 0.2s ease;
  color: var(--vp-c-text-1);
  font-size: 13px;
  font-weight: 600;
}

.u-element-collapse-demo__row:hover .action {
  opacity: 1;
}
</style>

