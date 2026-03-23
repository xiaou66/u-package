<script setup lang="ts">
import "@xiaou66/u-element-plus/message";

import { ElMessage } from "element-plus";
import { h } from "vue";

type DemoMode = "base" | "action";

const props = withDefaults(
  defineProps<{
    mode?: DemoMode;
  }>(),
  {
    mode: "base",
  },
);

const showBaseMessage = () => {
  ElMessage({
    message: "基础消息示例",
    showClose: true,
  });
};

const showActionMessage = () => {
  ElMessage({
    duration: 0,
    showClose: true,
    message: h("div", { class: "u-element-message-demo__message" }, [
      h("span", null, "导出已完成。"),
      h(
        "button",
        {
          class: "el-message__action",
          type: "button",
          onClick: () => ElMessage.closeAll(),
        },
        "关闭",
      ),
    ]),
  });
};
</script>

<template>
  <div class="u-element-message-demo">
    <article class="u-element-message-demo__card">
      <div class="u-element-message-demo__meta">
        <p class="u-element-message-demo__eyebrow">增强点</p>
        <h3 class="u-element-message-demo__title">
          <template v-if="props.mode === 'base'">基础消息增强</template>
          <template v-else>操作区域增强</template>
        </h3>
        <p class="u-element-message-demo__description">
          <template v-if="props.mode === 'base'">
            `el-message` 统一消息浮层的背景、边框、圆角和阴影。
          </template>
          <template v-else>
            `el-message__action` 适合放在消息内容里，提供轻量次要操作。
          </template>
        </p>
      </div>

      <el-button v-if="props.mode === 'base'" type="primary" @click="showBaseMessage">
        显示基础消息
      </el-button>
      <el-button v-else type="primary" @click="showActionMessage">
        显示带操作按钮的消息
      </el-button>
    </article>
  </div>
</template>

<style scoped>
.u-element-message-demo {
  max-width: 520px;
}

.u-element-message-demo__card {
  display: grid;
  gap: 12px;
  padding: 18px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  background: linear-gradient(180deg, var(--vp-c-bg-soft) 0%, var(--vp-c-bg) 100%);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.04);
}

.u-element-message-demo__meta {
  display: grid;
  gap: 8px;
}

.u-element-message-demo__eyebrow,
.u-element-message-demo__description {
  margin: 0;
  color: var(--vp-c-text-2);
  font-size: 14px;
  line-height: 1.6;
}

.u-element-message-demo__title {
  margin: 0;
  color: var(--vp-c-text-1);
  font-size: 16px;
  font-weight: 600;
  line-height: 1.4;
}

.u-element-message-demo__message {
  display: flex;
  align-items: center;
  gap: 10px;
}

.u-element-message-demo__message button {
  border: 0;
  background: transparent;
}
</style>

