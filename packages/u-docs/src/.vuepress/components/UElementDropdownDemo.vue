<script setup lang="ts">
import "@xiaou66/u-element-plus/dropdown";

type DemoMode = "base" | "small";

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
  <div class="u-element-dropdown-demo">
    <article class="u-element-dropdown-demo__card">
      <div class="u-element-dropdown-demo__meta">
        <p class="u-element-dropdown-demo__eyebrow">增强点</p>
        <h3 class="u-element-dropdown-demo__title">
          <template v-if="props.mode === 'base'">菜单表面增强</template>
          <template v-else>紧凑菜单增强</template>
        </h3>
        <p class="u-element-dropdown-demo__description">
          <template v-if="props.mode === 'base'">
            `u-dropdown-popper` 统一菜单 padding、圆角和 hover 态。
          </template>
          <template v-else>
            `u-dropdown-popper__small` 会收紧菜单条目高度，适合高密度工具区。
          </template>
        </p>
      </div>

      <el-dropdown
        trigger="click"
        :popper-class="props.mode === 'base'
          ? 'u-dropdown-popper'
          : 'u-dropdown-popper u-dropdown-popper__small'"
      >
        <el-button type="primary">
          {{ props.mode === 'base' ? '操作菜单' : '紧凑菜单' }}
        </el-button>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item>编辑</el-dropdown-item>
            <el-dropdown-item>复制</el-dropdown-item>
            <el-dropdown-item>删除</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </article>
  </div>
</template>

<style scoped>
.u-element-dropdown-demo {
  max-width: 560px;
}

.u-element-dropdown-demo__card {
  display: grid;
  gap: 12px;
  padding: 18px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  background: linear-gradient(180deg, var(--vp-c-bg-soft) 0%, var(--vp-c-bg) 100%);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.04);
}

.u-element-dropdown-demo__meta {
  display: grid;
  gap: 8px;
}

.u-element-dropdown-demo__eyebrow,
.u-element-dropdown-demo__description {
  margin: 0;
  color: var(--vp-c-text-2);
  font-size: 14px;
  line-height: 1.6;
}

.u-element-dropdown-demo__title {
  margin: 0;
  color: var(--vp-c-text-1);
  font-size: 16px;
  font-weight: 600;
  line-height: 1.4;
}
</style>

