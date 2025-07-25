<template>
  <div class="auto-generated-demo">
    <h1>🤖 自动生成类型系统演示</h1>
    
    <section class="demo-section">
      <h2>✨ 自动生成的组件类型提示</h2>
      <p>以下组件的类型都是通过脚本自动生成的，享受完整的智能提示！</p>
    </section>

    <!-- DemoCard 组件演示 -->
    <section class="demo-section">
      <h3>📦 DemoCard 组件</h3>
      <DemoCard v-bind="demoCardProps" @action="handleDemoAction" @cardClick="handleCardClick">
      </DemoCard>
    </section>

    <!-- UtoolsLayout 组件演示 -->
    <section class="demo-section">
      <h3>🏗️ UtoolsLayout 组件</h3>
      <div style="height: 300px; border: 1px solid #e0e0e0; border-radius: 8px; overflow: hidden;">
        <UtoolsLayout v-bind="utoolsLayoutProps">
          <div style="padding: 20px;">
            <h4>主内容区域</h4>
            <p>这里是 UtoolsLayout 的主内容区域</p>
          </div>
        </UtoolsLayout>
      </div>
    </section>

    <!-- 类型信息展示 -->
    <section class="demo-section">
      <h3>🔍 类型信息</h3>
      <div class="type-info">
        <h4>自动生成的类型:</h4>
        <pre>{{ typeInfo }}</pre>
      </div>
    </section>

    <!-- 使用方式演示 -->
    <section class="demo-section">
      <h3>💡 使用方式</h3>
      <div class="usage-examples">
        <h4>方法1: useComponentProps (推荐)</h4>
        <pre><code>const props = useComponentProps('DemoCard', {
  title: 'My Card', // ✨ 智能提示
  content: 'Card content', // ✨ 智能提示
  highlighted: true // ✨ 智能提示
})</code></pre>

        <h4>方法2: 直接类型注解</h4>
        <pre><code>const props: DemoCardProps = {
  title: 'My Card', // ✨ 智能提示
  content: 'Card content', // ✨ 智能提示
  highlighted: true // ✨ 智能提示
}</code></pre>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { 
  DemoCard,
  UtoolsLayout,
  useComponentProps,
  type DemoCardProps,
  type UtoolsLayoutProps,
  type DemoCardEmits,
  type ComponentTypeMap
} from '@xiaou66/u-utools-ui'

// 🎯 演示自动生成的类型提示
// 在这里输入时会有完整的智能提示！

// DemoCard 组件 props - 使用 useComponentProps
const demoCardProps = useComponentProps('DemoCard', {
  title: '自动生成的类型提示', // ✨ 智能提示: string
  content: '这个组件的类型是通过脚本自动生成的，无需手动维护！', // ✨ 智能提示: string
  badge: 'AUTO', // ✨ 智能提示: string | undefined
  highlighted: true, // ✨ 智能提示: boolean | undefined
  showFooter: true, // ✨ 智能提示: boolean | undefined
  actionText: '点击测试' // ✨ 智能提示: string | undefined
})

// UtoolsLayout 组件 props - 使用直接类型注解
const utoolsLayoutProps: UtoolsLayoutProps = {
  title: '自动生成类型系统', // ✨ 智能提示: string | undefined
  avatar: 'https://www.u-tools.cn/assets/favicon.png' // ✨ 智能提示: string | undefined
}

// 事件处理函数 - 类型安全的事件处理
function handleDemoAction(cardTitle: string) {
  console.log('DemoCard action clicked:', cardTitle)
  alert(`卡片操作: ${cardTitle}`)
}

function handleCardClick(event: MouseEvent) {
  console.log('DemoCard clicked:', event)
}

// 类型信息展示
const typeInfo = computed(() => {
  const info = {
    '🤖 自动生成的组件': ['DemoCard', 'UtoolsLayout', 'UtoolsBaseLayout'],
    '📝 自动提取的类型': [
      'DemoCardProps (ComponentProps<typeof DemoCard>)',
      'DemoCardEmits (ComponentEmit<typeof DemoCard>)',
      'DemoCardSlots (ComponentSlots<typeof DemoCard>)',
      'UtoolsLayoutProps (ComponentProps<typeof UtoolsLayout>)',
      'UtoolsLayoutEmits (ComponentEmit<typeof UtoolsLayout>)',
      'UtoolsLayoutSlots (ComponentSlots<typeof UtoolsLayout>)'
    ],
    '🔧 工具函数': [
      'useComponentProps()',
      'createComponentProps()',
      'useReactiveComponentProps()',
      'getComponentDefaultProps()',
      'validateComponentProps()'
    ],
    '✨ 特性': [
      '自动扫描组件导出',
      '自动生成类型定义',
      '开发时热更新',
      '完整的智能提示',
      '类型安全保证'
    ]
  }
  
  return JSON.stringify(info, null, 2)
})

// 演示类型映射的使用
function demonstrateTypeMapping() {
  // ComponentTypeMap 的使用示例
  type DemoCardType = ComponentTypeMap['DemoCard']
  type UtoolsLayoutType = ComponentTypeMap['UtoolsLayout']
  
  // 这些类型都是自动生成的！
  console.log('ComponentTypeMap 演示完成')
}

// 演示错误检查
function demonstrateErrorChecking() {
  // 以下代码会产生类型错误，展示类型安全性
  
  // ❌ 错误的属性名
  // const wrongProps = useComponentProps('DemoCard', {
  //   wrongProp: 'this will cause error'
  // })
  
  // ❌ 错误的类型
  // const wrongTypeProps: DemoCardProps = {
  //   title: 123, // 应该是 string
  //   content: true // 应该是 string
  // }
  
  console.log('类型检查演示完成')
}
</script>

<style scoped>
.auto-generated-demo {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.demo-section {
  margin-bottom: 40px;
  padding: 20px;
  border: 1px solid #e0e0e0;
  border-radius: 12px;
  background-color: #fafafa;
}

.demo-section h2 {
  color: #333;
  margin-top: 0;
  border-bottom: 2px solid #007bff;
  padding-bottom: 10px;
}

.demo-section h3 {
  color: #555;
  margin-top: 0;
}

.type-info {
  background-color: #f8f9fa;
  padding: 16px;
  border-radius: 8px;
  border-left: 4px solid #007bff;
}

.type-info pre {
  background-color: #e9ecef;
  padding: 12px;
  border-radius: 6px;
  overflow-x: auto;
  font-family: 'Courier New', monospace;
  font-size: 14px;
  margin: 0;
}

.usage-examples h4 {
  color: #666;
  margin-top: 20px;
  margin-bottom: 10px;
}

.usage-examples pre {
  background-color: #2d3748;
  color: #e2e8f0;
  padding: 16px;
  border-radius: 8px;
  overflow-x: auto;
  font-family: 'Courier New', monospace;
  font-size: 14px;
}

.usage-examples code {
  color: #e2e8f0;
}

h1 {
  text-align: center;
  color: #333;
  margin-bottom: 30px;
}
</style>
