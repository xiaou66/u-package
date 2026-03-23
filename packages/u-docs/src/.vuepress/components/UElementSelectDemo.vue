<script setup lang="ts">
import "@xiaou66/u-element-plus/select";

import { ref } from "vue";

type DemoMode = "base" | "tag" | "transparent";

const props = withDefaults(
  defineProps<{
    mode?: DemoMode;
  }>(),
  {
    mode: "base",
  },
);

const options = [
  { label: "Select", value: "select" },
  { label: "Input", value: "input" },
  { label: "Tabs", value: "tabs" },
];

const baseValue = ref("select");
const tagValues = ref(["select", "tabs"]);
const transparentValue = ref("input");
</script>

<template>
  <div class="u-element-select-demo">
    <article class="u-element-select-demo__card">
      <div class="u-element-select-demo__meta">
        <p class="u-element-select-demo__eyebrow">增强点</p>
        <h3 class="u-element-select-demo__title">
          <template v-if="props.mode === 'base'">基础容器增强</template>
          <template v-else-if="props.mode === 'tag'">Tag 选择增强</template>
          <template v-else>透明筛选增强</template>
        </h3>
        <p class="u-element-select-demo__description">
          <template v-if="props.mode === 'base'">
            `u-select` 和 `u-select-popper` 组合后，输入区与下拉层会保持一致的表面语言。
          </template>
          <template v-else-if="props.mode === 'tag'">
            `u-select__tag` 为多选 tag 场景补齐输入区内边距，让已选项不贴边。
          </template>
          <template v-else>
            `u-select__transparent` 会把输入区底色切成透明，适合放进工具栏或表头筛选区。
          </template>
        </p>
      </div>

      <el-select
        v-if="props.mode === 'base'"
        v-model="baseValue"
        class="u-select"
        popper-class="u-select-popper"
        placeholder="请选择"
      >
        <el-option
          v-for="option in options"
          :key="option.value"
          :label="option.label"
          :value="option.value"
        />
      </el-select>

      <el-select
        v-else-if="props.mode === 'tag'"
        v-model="tagValues"
        class="u-select u-select__tag"
        multiple
        popper-class="u-select-popper u-select-popper__small"
        placeholder="请选择多个组件"
      >
        <el-option
          v-for="option in options"
          :key="option.value"
          :label="option.label"
          :value="option.value"
        />
      </el-select>

      <el-select
        v-else
        v-model="transparentValue"
        class="u-select u-select__transparent"
        popper-class="u-select-popper u-select-popper__mini"
        placeholder="请选择"
      >
        <el-option
          v-for="option in options"
          :key="option.value"
          :label="option.label"
          :value="option.value"
        />
      </el-select>

      <p class="u-element-select-demo__current">
        当前值：
        <strong v-if="props.mode === 'base'">{{ baseValue }}</strong>
        <strong v-else-if="props.mode === 'tag'">{{ tagValues.join(" / ") }}</strong>
        <strong v-else>{{ transparentValue }}</strong>
      </p>
    </article>
  </div>
</template>

<style scoped>
.u-element-select-demo {
  max-width: 520px;
}

.u-element-select-demo__card {
  display: grid;
  gap: 12px;
  padding: 18px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  background:
    linear-gradient(180deg, var(--vp-c-bg-soft) 0%, var(--vp-c-bg) 100%);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.04);
}

.u-element-select-demo__meta {
  display: grid;
  gap: 8px;
}

.u-element-select-demo__eyebrow,
.u-element-select-demo__current,
.u-element-select-demo__description {
  margin: 0;
  color: var(--vp-c-text-2);
  font-size: 14px;
  line-height: 1.6;
}

.u-element-select-demo__title {
  margin: 0;
  color: var(--vp-c-text-1);
  font-size: 16px;
  font-weight: 600;
  line-height: 1.4;
}

.u-element-select-demo :deep(.el-select) {
  width: 100%;
}

.u-element-select-demo__current strong {
  color: var(--vp-c-text-1);
  font-weight: 600;
}
</style>

