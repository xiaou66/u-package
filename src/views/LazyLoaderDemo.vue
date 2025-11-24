<template>
  <div class="lazy-loader-demo">
    <h1>LazyLoader 组件演示</h1>
    <p class="description">
      优化版的懒加载组件，使用全局 IntersectionObserver 管理器，解决大量使用时的性能问题。
    </p>

    <!-- 控制面板 -->
    <div class="controls">
      <el-button @click="addItems(10)" type="primary">添加 10 个</el-button>
      <el-button @click="addItems(50)" type="primary">添加 50 个</el-button>
      <el-button @click="addItems(100)" type="primary">添加 100 个</el-button>
      <el-button @click="clearAll" type="danger">清空</el-button>
      <el-button @click="showStats" type="default">显示统计</el-button>
      <el-button @click="autoScroll" type="success">自动滚动</el-button>
    </div>

    <!-- 统计信息 -->
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-label">总项目</div>
        <div class="stat-value">{{ items.length }}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">已加载</div>
        <div class="stat-value">{{ loadedCount }}</div>
      </div>
      <div class="stat-card" v-if="observerStats">
        <div class="stat-label">Observer 数量</div>
        <div class="stat-value">{{ observerStats.observerCount }}</div>
      </div>
      <div class="stat-card" v-if="observerStats">
        <div class="stat-label">观察元素</div>
        <div class="stat-value">{{ observerStats.elementCount }}</div>
      </div>
      <div class="stat-card" v-if="observerStats">
        <div class="stat-label">内存估算</div>
        <div class="stat-value">{{ observerStats.memoryEstimate }}</div>
      </div>
    </div>

    <!-- 性能提示 -->
    <el-alert v-if="items.length > 200" type="warning" title="性能提示" show-icon :closable="false">
      当前项目数量较多 ({{ items.length }})，请观察性能表现。优化版本应该能很好地处理大量组件。
    </el-alert>

    <!-- 加载日志 -->
    <div class="log-section">
      <h3>加载日志 (最新 10 条)</h3>
      <div class="log-container">
        <div v-for="log in recentLogs" :key="log.id" class="log-item">
          <span class="log-time">[{{ log.time }}]</span>
          <span class="log-message">{{ log.message }}</span>
        </div>
        <div v-if="logs.length === 0" class="log-empty">暂无日志</div>
      </div>
    </div>

    <!-- 测试项目网格 -->
    <div class="items-grid">
      <div v-for="item in items" :key="item.id" class="item-wrapper">
        <LazyLoader
          :distance="item.distance"
          w="100%"
          h="200px"
          @load="onItemLoad(item)"
        >
          <div class="lazy-content" :style="{ background: item.gradient }">
            <div class="content-header">
              <h3>项目 #{{ item.id }}</h3>
              <span class="distance-badge">{{ item.distance }}px</span>
            </div>
            <div class="content-body">
              <p><strong>颜色:</strong> {{ item.color }}</p>
              <p><strong>加载时间:</strong> {{ item.loadTime || '未加载' }}</p>
              <div class="heavy-simulation">
                <div v-for="i in 16" :key="i" class="sim-block">
                  {{ i }}
                </div>
              </div>
            </div>
          </div>
        </LazyLoader>
      </div>
    </div>

    <!-- 使用说明 -->
    <div class="usage-section">
      <h3>使用说明</h3>
      <div class="usage-content">
        <h4>基本用法:</h4>
        <pre><code>&lt;LazyLoader w="300px" h="200px" :distance="100"&gt;
  &lt;YourComponent /&gt;
&lt;/LazyLoader&gt;</code></pre>

        <h4>主要改进:</h4>
        <ul>
          <li>✅ 全局 IntersectionObserver 管理器，减少内存占用</li>
          <li>✅ 自动资源清理，避免内存泄漏</li>
          <li>✅ 相同配置的组件共享 Observer 实例</li>
          <li>✅ 支持大量组件同时使用</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { LazyLoader } from '@xiaou66/u-web-ui'

// 临时模拟统计函数，因为可能还没有正确导出
const getIntersectionObserverStats = () => {
  return {
    observerCount: 'N/A',
    elementCount: 'N/A',
    memoryEstimate: 'N/A'
  }
}

interface TestItem {
  id: number
  color: string
  gradient: string
  distance: number
  loadTime?: string
}

interface LogItem {
  id: number
  time: string
  message: string
}

const items = ref<TestItem[]>([])
const loadedItems = ref(new Set<number>())
const observerStats = ref<any>(null)
const logs = ref<LogItem[]>([])
let logId = 0

const loadedCount = computed(() => loadedItems.value.size)
const recentLogs = computed(() => logs.value.slice(0, 10))

// 颜色和渐变配置
const colorConfig = {
  red: { name: '红色', gradient: 'linear-gradient(135deg, #ff6b6b, #ee5a52)' },
  blue: { name: '蓝色', gradient: 'linear-gradient(135deg, #4ecdc4, #44a08d)' },
  green: { name: '绿色', gradient: 'linear-gradient(135deg, #96ceb4, #85c1a3)' },
  purple: { name: '紫色', gradient: 'linear-gradient(135deg, #a8e6cf, #88d8c0)' },
  orange: { name: '橙色', gradient: 'linear-gradient(135deg, #feca57, #ff9ff3)' },
  pink: { name: '粉色', gradient: 'linear-gradient(135deg, #ff9ff3, #f368e0)' },
  cyan: { name: '青色', gradient: 'linear-gradient(135deg, #54a0ff, #2e86de)' }
}

const getRandomColor = () => {
  const colors = Object.keys(colorConfig)
  return colors[Math.floor(Math.random() * colors.length)]
}

const addLog = (message: string) => {
  logs.value.unshift({
    id: ++logId,
    time: new Date().toLocaleTimeString(),
    message
  })

  if (logs.value.length > 50) {
    logs.value = logs.value.slice(0, 50)
  }
}

const addItems = (count: number) => {
  const startTime = performance.now()
  const startId = items.value.length

  for (let i = 0; i < count; i++) {
    const colorKey = getRandomColor()
    const config = colorConfig[colorKey as keyof typeof colorConfig]
    const distance = [0, 50, 100, 200][Math.floor(Math.random() * 4)]

    items.value.push({
      id: startId + i + 1,
      color: config.name,
      gradient: config.gradient,
      distance
    })
  }

  const endTime = performance.now()
  addLog(`添加 ${count} 个项目，耗时 ${(endTime - startTime).toFixed(2)}ms`)
  updateStats()
}

const clearAll = () => {
  items.value = []
  loadedItems.value.clear()
  observerStats.value = null
  addLog('已清空所有项目')
}

const onItemLoad = (item: TestItem) => {
  loadedItems.value.add(item.id)
  item.loadTime = new Date().toLocaleTimeString()
  addLog(`项目 #${item.id} 已加载`)
  updateStats()
}

const updateStats = () => {
  try {
    observerStats.value = getIntersectionObserverStats()
  } catch (error) {
    console.warn('无法获取统计信息:', error)
  }
}

const showStats = () => {
  updateStats()
  if (observerStats.value) {
    addLog(`统计 - Observer: ${observerStats.value.observerCount}, 元素: ${observerStats.value.elementCount}`)
  }
}

const autoScroll = () => {
  addLog('开始自动滚动测试...')

  let scrollTop = 0
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight

  const scrollInterval = setInterval(() => {
    scrollTop += 300
    window.scrollTo({ top: scrollTop, behavior: 'smooth' })

    if (scrollTop >= maxScroll) {
      clearInterval(scrollInterval)
      addLog('自动滚动测试完成')
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }, 2000)
    }
  }, 800)
}

// 初始化
addItems(8)
addLog('LazyLoader 演示页面已加载')
updateStats()
</script>

<style scoped>
.lazy-loader-demo {
  padding: 24px;
  max-width: 1400px;
  margin: 0 auto;
}

.description {
  color: #666;
  font-size: 16px;
  margin-bottom: 24px;
  line-height: 1.6;
}

.controls {
  display: flex;
  gap: 12px;
  margin-bottom: 24px;
  flex-wrap: wrap;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 16px;
  margin-bottom: 24px;
}

.stat-card {
  background: #f8f9fa;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid #e9ecef;
  text-align: center;
}

.stat-label {
  font-size: 14px;
  color: #666;
  margin-bottom: 8px;
}

.stat-value {
  font-size: 24px;
  font-weight: bold;
  color: #007bff;
}

.log-section {
  margin-bottom: 32px;
}

.log-section h3 {
  margin-bottom: 16px;
  color: #333;
}

.log-container {
  background: #f8f9fa;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  padding: 16px;
  max-height: 200px;
  overflow-y: auto;
}

.log-item {
  font-family: 'Monaco', 'Menlo', monospace;
  font-size: 13px;
  margin-bottom: 4px;
  line-height: 1.4;
}

.log-time {
  color: #666;
  margin-right: 8px;
}

.log-message {
  color: #333;
}

.log-empty {
  color: #999;
  text-align: center;
  font-style: italic;
}

.items-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 20px;
  margin-bottom: 40px;
}

.item-wrapper {
  border: 2px solid #e9ecef;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  transition: transform 0.2s, box-shadow 0.2s;
}

.item-wrapper:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(0,0,0,0.15);
}

.lazy-content {
  padding: 20px;
  color: white;
  height: 200px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
}

.content-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.content-header h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
}

.distance-badge {
  background: rgba(255,255,255,0.2);
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

.content-body p {
  margin: 8px 0;
  font-size: 14px;
  opacity: 0.9;
}

.heavy-simulation {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
  margin-top: auto;
}

.sim-block {
  background: rgba(255,255,255,0.2);
  padding: 8px;
  border-radius: 4px;
  text-align: center;
  font-size: 12px;
  font-weight: 500;
}

.usage-section {
  background: #f8f9fa;
  padding: 24px;
  border-radius: 12px;
  border: 1px solid #e9ecef;
}

.usage-section h3 {
  margin-top: 0;
  color: #333;
}

.usage-content h4 {
  color: #555;
  margin: 20px 0 12px 0;
}

.usage-content pre {
  background: #2d3748;
  color: #e2e8f0;
  padding: 16px;
  border-radius: 8px;
  overflow-x: auto;
  font-size: 14px;
  line-height: 1.5;
}

.usage-content ul {
  list-style: none;
  padding: 0;
}

.usage-content li {
  padding: 8px 0;
  font-size: 14px;
  line-height: 1.5;
}
</style>
