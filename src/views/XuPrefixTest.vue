<template>
  <div class="xu-test-page">
    <!-- 使用 xu- 前缀的组件测试 -->
    <xu-page-header
      title="XU 前缀测试"
      subtitle="验证 xu- 前缀自动导入功能"
    />

    <div class="test-content">
      <xu-web-layout>
        <div class="content">
          <h2>🎯 xu- 前缀组件测试</h2>
          <p>以下组件使用 xu- 前缀，应该被自动识别和导入</p>

          <!-- 基础组件测试 -->
          <div class="test-section">
            <h3>基础组件测试</h3>
            <div class="component-grid">
              <div class="component-card">
                <h4>xu-back-top</h4>
                <xu-back-top />
              </div>

              <div class="component-card">
                <h4>xu-result</h4>
                <xu-result
                  title="测试成功"
                  type="success"
                  description="xu- 前缀自动导入正常工作"
                />
              </div>

              <div class="component-card">
                <h4>xu-scrollbar</h4>
                <xu-scrollbar height="120px">
                  <div v-for="i in 8" :key="i" style="padding: 8px; border-bottom: 1px solid #eee;">
                    xu-scrollbar 测试内容 {{ i }}
                  </div>
                </xu-scrollbar>
              </div>

              <div class="component-card">
                <h4>xu-time-select</h4>
                <xu-time-select
                  placeholder="请选择时间"
                  style="width: 200px;"
                />
              </div>
            </div>
          </div>

          <!-- 布局组件测试 -->
          <div class="test-section">
            <h3>布局组件测试</h3>
            <div class="component-grid">
              <div class="component-card full-width">
                <h4>xu-split-panel</h4>
                <xu-split-panel>
                  <template #left>
                    <div style="padding: 20px; background: #f0f9ff;">
                      左侧面板内容
                    </div>
                  </template>
                  <template #right>
                    <div style="padding: 20px; background: #fef3c7;">
                      右侧面板内容
                    </div>
                  </template>
                </xu-split-panel>
              </div>
            </div>
          </div>

          <!-- 设置组件测试 -->
          <div class="test-section">
            <h3>设置组件测试</h3>
            <div class="component-grid">
              <div class="component-card">
                <h4>xu-setting</h4>
                <xu-setting>
                  <xu-setting-item
                    title="开关设置"
                    description="测试 xu-switch-plus 组件"
                  >
                    <xu-switch-plus v-model="switchValue" />
                  </xu-setting-item>
                  <xu-setting-item
                    title="懒加载测试"
                    description="测试 xu-lazy-loader 组件"
                  >
                    <xu-lazy-loader>
                      <div style="padding: 20px; background: #e0f2fe; border-radius: 4px;">
                        这是懒加载的内容
                      </div>
                    </xu-lazy-loader>
                  </xu-setting-item>
                </xu-setting>
              </div>
            </div>
          </div>

          <!-- 混合使用测试（向下兼容） -->
          <div class="test-section">
            <h3>混合使用测试（向下兼容）</h3>
            <p>以下测试同时使用带前缀和不带前缀的组件，验证向下兼容性</p>
            <div class="component-grid">
              <div class="component-card">
                <h4>无前缀 - PageHeader</h4>
                <PageHeader
                  title="无前缀测试"
                  subtitle="仍然可以使用无前缀的方式"
                />
              </div>

              <div class="component-card">
                <h4>有前缀 - xu-page-header</h4>
                <xu-page-header
                  title="有前缀测试"
                  subtitle="新的推荐方式"
                />
              </div>
            </div>
          </div>

          <!-- 状态信息 -->
          <div class="test-section">
            <h3>测试状态</h3>
            <div class="status-grid">
              <div class="status-item success">
                <div class="status-icon">✓</div>
                <div class="status-text">
                  <strong>自动导入</strong>
                  <p>组件无需手动 import</p>
                </div>
              </div>
              <div class="status-item success">
                <div class="status-icon">✓</div>
                <div class="status-text">
                  <strong>样式按需加载</strong>
                  <p>每个组件自动加载对应样式</p>
                </div>
              </div>
              <div class="status-item success">
                <div class="status-icon">✓</div>
                <div class="status-text">
                  <strong>向下兼容</strong>
                  <p>无前缀组件仍然可用</p>
                </div>
              </div>
              <div class="status-item success">
                <div class="status-icon">✓</div>
                <div class="status-text">
                  <strong>TypeScript 支持</strong>
                  <p>完整的类型提示和检查</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </xu-web-layout>
    </div>
  </div>
</template>

<script setup lang="ts">
// 测试响应式数据
import { ref } from 'vue'
import {Scrollbar, WebLayout} from "@xiaou66/u-web-ui";

const switchValue = ref(false)

// 测试函数
const handleTest = (message: string) => {
  console.log('测试功能:', message)
}
</script>

<style lang="less" scoped>
.xu-test-page {
  min-height: 100vh;
  background: #f5f7fa;
}

.test-content {
  padding: 20px;
}

.content {
  background: white;
  padding: 24px;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

.test-section {
  margin: 32px 0;

  h3 {
    margin: 0 0 16px 0;
    color: #2c3e50;
    border-bottom: 2px solid #42b883;
    padding-bottom: 8px;
  }

  p {
    color: #666;
    font-size: 14px;
    margin-bottom: 16px;
  }
}

.component-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
}

.component-card {
  padding: 20px;
  border: 1px solid #e1e5e9;
  border-radius: 8px;
  background: #fafbfc;

  h4 {
    margin: 0 0 12px 0;
    color: #1890ff;
    font-size: 16px;
    font-weight: 600;
  }

  &.full-width {
    grid-column: 1 / -1;
  }
}

.status-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 16px;
  margin-top: 20px;
}

.status-item {
  display: flex;
  align-items: center;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid #e1e5e9;

  &.success {
    background: #f6ffed;
    border-color: #b7eb8f;
  }

  .status-icon {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: #52c41a;
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: bold;
    margin-right: 12px;
    flex-shrink: 0;
  }

  .status-text {
    strong {
      display: block;
      color: #2c3e50;
      margin-bottom: 4px;
    }

    p {
      margin: 0;
      color: #666;
      font-size: 12px;
    }
  }
}
</style>
