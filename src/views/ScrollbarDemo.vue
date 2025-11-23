<script setup lang="ts">
import { ref } from 'vue';
import { Scrollbar } from '@xiaou66/u-web-ui';

const scrollbarRef = ref();
const currentSize = ref<'default' | 'small'>('default');

function handleScroll(ev: Event) {
  console.log('Scrollbar scrolled:', ev);
}

function scrollToTop() {
  scrollbarRef.value?.scrollTop(0);
}

function scrollToBottom() {
  scrollbarRef.value?.scrollTop(1000);
}

function scrollToLeft() {
  scrollbarRef.value?.scrollLeft(0);
}

function scrollToRight() {
  scrollbarRef.value?.scrollLeft(500);
}

function toggleSize() {
  currentSize.value = currentSize.value === 'default' ? 'small' : 'default';
}
</script>

<template>
  <div class="demo-container">
    <h1>Scrollbar 滚动条组件演示</h1>
    <t-input></t-input>
    <div class="demo-section">
      <h2>基础用法 - 嵌入式滚动条</h2>
      <p>默认的嵌入式滚动条，鼠标悬停时显示</p>

      <div class="scrollbar-container">
        <Scrollbar
          ref="scrollbarRef"
          style="max-height: 200px;"
          @scroll="handleScroll"
        >
          <div class="content">
            <div v-for="i in 20" :key="i" class="content-item">
              <h4>内容项 {{ i }}</h4>
              <p>这是一个很长的内容项，用来测试横向滚动功能。Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.321312312321321321312312321321321312312321312312312321312332131231232132132131231232131231231232131233213123123213123123123213123</p>
            </div>
          </div>
        </Scrollbar>
      </div>

      <div class="controls">
        <button @click="scrollToTop">滚动到顶部</button>
        <button @click="scrollToBottom">滚动到底部</button>
        <button @click="scrollToLeft">滚动到左侧</button>
        <button @click="scrollToRight">滚动到右侧</button>
      </div>
    </div>

    <div class="demo-section">
      <h2>轨道式滚动条</h2>
      <p>显示滚动条轨道的样式</p>
      <div class="scrollbar-container">
        <Scrollbar
          type="track"
          style="height: 200px;"
          @scroll="handleScroll"
        >
          <div class="content">
            <div v-for="i in 15" :key="i" class="content-item">
              <h4>轨道式内容项 {{ i }}</h4>
              <p>这是轨道式滚动条的内容。可以看到滚动条轨道始终可见。</p>
            </div>
          </div>
        </Scrollbar>
      </div>
    </div>

    <div class="demo-section">
      <h2>禁用滚动方向</h2>
      <p>可以禁用横向或纵向滚动</p>

      <div class="scrollbar-container">
        <Scrollbar
          :disable-horizontal="true"
          style="height: 150px;"
          @scroll="handleScroll"
        >
          <div class="content">
            <div v-for="i in 10" :key="i" class="content-item">
              <h4>仅纵向滚动 {{ i }}</h4>
              <p>这个滚动条禁用了横向滚动，只能纵向滚动。即使内容很长也不会显示横向滚动条。321312312321321321312312321321321312312321312312312321312332131231232132132131231232131231231232131233213123123213123123123213123</p>
            </div>
          </div>
        </Scrollbar>
      </div>
    </div>

    <div class="demo-section">
      <h2>滚动条尺寸</h2>
      <p>支持 default 和 small 两种尺寸，small 尺寸整体缩小 20%</p>

      <div class="size-controls">
        <button
          @click="toggleSize"
          :class="{ active: currentSize === 'default' }"
        >
          Default 尺寸
        </button>
        <button
          @click="toggleSize"
          :class="{ active: currentSize === 'small' }"
        >
          Small 尺寸
        </button>
        <span class="current-size">当前尺寸: {{ currentSize }}</span>
      </div>

      <div class="size-demo">
        <div class="size-demo-item">
          <h3>嵌入式 ({{ currentSize }})</h3>
          <div class="scrollbar-container">
            <Scrollbar
              :size="currentSize"
              type="embed"
              style="height: 200px;"
              @scroll="handleScroll"
            >
              <div class="content">
                <div v-for="i in 15" :key="i" class="content-item">
                  <h4>{{ currentSize }} 尺寸内容项 {{ i }}</h4>
                  <p>这是 {{ currentSize }} 尺寸的嵌入式滚动条演示。可以看到滚动条的大小变化。</p>
                </div>
              </div>
            </Scrollbar>
          </div>
        </div>

        <div class="size-demo-item">
          <h3>轨道式 ({{ currentSize }})</h3>
          <div class="scrollbar-container">
            <Scrollbar
              :size="currentSize"
              type="track"
              style="height: 200px;"
              @scroll="handleScroll"
            >
              <div class="content">
                <div v-for="i in 15" :key="i" class="content-item">
                  <h4>{{ currentSize }} 尺寸内容项 {{ i }}</h4>
                  <p>这是 {{ currentSize }} 尺寸的轨道式滚动条演示。可以看到滚动条轨道的大小变化。</p>
                </div>
              </div>
            </Scrollbar>
          </div>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h2>尺寸对比</h2>
      <p>同时展示两种尺寸的滚动条，便于对比</p>

      <div class="comparison-demo">
        <div class="comparison-item">
          <h3>Default 尺寸</h3>
          <div class="scrollbar-container">
            <Scrollbar
              size="default"
              type="track"
              style="height: 180px;"
            >
              <div class="content">
                <div v-for="i in 12" :key="i" class="content-item">
                  <h4>Default 内容项 {{ i }}</h4>
                  <p>这是默认尺寸的滚动条，轨道宽度为 15px。</p>
                </div>
              </div>
            </Scrollbar>
          </div>
        </div>

        <div class="comparison-item">
          <h3>Small 尺寸</h3>
          <div class="scrollbar-container">
            <Scrollbar
              size="small"
              type="track"
              style="height: 180px;"
            >
              <div class="content">
                <div v-for="i in 12" :key="i" class="content-item">
                  <h4>Small 内容项 {{ i }}</h4>
                  <p>这是小尺寸的滚动条，轨道宽度为 12px (80% 缩放)。</p>
                </div>
              </div>
            </Scrollbar>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.demo-container {
  padding: 20px;
  max-width: 800px;
  margin: 0 auto;
}

.demo-section {
  margin-bottom: 40px;

  h2 {
    color: var(--u-text-color-primary);
    margin-bottom: 8px;
  }

  p {
    color: var(--u-text-color-secondary);
    margin-bottom: 16px;
  }
}

.scrollbar-container {
  border: 1px solid var(--u-color-neutral-3);
  border-radius: var(--u-radius-default);
  overflow: hidden;
  margin-bottom: 16px;
}

.scrollbar-container .content {
  padding: 16px;
  max-width: none !important; // 覆盖全局样式
  overflow-x: visible !important; // 覆盖全局样式
}

.content-item {
  margin-bottom: 16px;
  padding: 12px;
  background: var(--u-bg-color-2);
  border-radius: var(--u-radius-small);

  h4 {
    margin: 0 0 8px 0;
    color: var(--u-text-color-primary);
  }

  p {
    margin: 0;
    color: var(--u-text-color-secondary);
    line-height: 1.5;
  }
}

.controls {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;

  button {
    padding: 8px 16px;
    background: var(--u-bg-color-3);
    border: 1px solid var(--u-color-neutral-3);
    border-radius: var(--u-radius-small);
    color: var(--u-text-color-primary);
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
      background: var(--u-bg-color-3-hover);
      color: var(--u-text-color-hover);
    }

    &:active {
      background: var(--u-bg-color-3-active);
    }
  }
}

.size-controls {
  display: flex;
  gap: 12px;
  align-items: center;
  margin-bottom: 20px;
  padding: 16px;
  background: var(--u-bg-color-2);
  border-radius: var(--u-radius-default);

  button {
    padding: 8px 16px;
    background: var(--u-bg-color-3);
    border: 1px solid var(--u-color-neutral-3);
    border-radius: var(--u-radius-small);
    color: var(--u-text-color-primary);
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
      background: var(--u-bg-color-3-hover);
      color: var(--u-text-color-hover);
    }

    &.active {
      background: var(--u-color-primary);
      color: white;
      border-color: var(--u-color-primary);
    }
  }

  .current-size {
    color: var(--u-text-color-secondary);
    font-size: 14px;
    margin-left: auto;
  }
}

.size-demo {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
}

.size-demo-item {
  h3 {
    margin: 0 0 12px 0;
    color: var(--u-text-color-primary);
    font-size: 16px;
  }
}

.comparison-demo {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
}

.comparison-item {
  h3 {
    margin: 0 0 12px 0;
    color: var(--u-text-color-primary);
    font-size: 16px;
    text-align: center;
  }
}
</style>
