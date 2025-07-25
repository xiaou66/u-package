<template>
  <div class="test-container">
    <h1>Vue Component Type Helpers 测试 - 完整版</h1>
    
    <!-- 测试1: 使用 useComponentProps -->
    <section>
      <h2>测试1: useComponentProps</h2>
      <UtoolsLayout v-bind="propsMethod1">
        <div>使用 useComponentProps 的组件</div>
      </UtoolsLayout>
    </section>

    <!-- 测试2: 使用 createComponentProps -->
    <section>
      <h2>测试2: createComponentProps</h2>
      <UtoolsLayout v-bind="propsMethod2">
        <div>使用 createComponentProps 的组件</div>
      </UtoolsLayout>
    </section>

    <!-- 测试3: 直接类型注解 -->
    <section>
      <h2>测试3: 直接类型注解</h2>
      <UtoolsLayout v-bind="propsMethod3">
        <div>使用直接类型注解的组件</div>
      </UtoolsLayout>
    </section>

    <!-- 测试4: 响应式 props -->
    <section>
      <h2>测试4: 响应式 props</h2>
      <UtoolsLayout v-bind="reactiveProps">
        <div>响应式 props</div>
      </UtoolsLayout>
      <button @click="updateProps">更新 Props</button>
    </section>

    <!-- 测试5: 基础布局组件 -->
    <section>
      <h2>测试5: UtoolsBaseLayout</h2>
      <UtoolsBaseLayout v-bind="baseLayoutProps">
        <template #left>
          <div>左侧内容</div>
        </template>
        <div>主要内容</div>
      </UtoolsBaseLayout>
    </section>

    <!-- 测试6: 类型信息展示 -->
    <section>
      <h2>测试6: 类型信息展示</h2>
      <div class="type-info">
        <h3>UtoolsLayout 类型信息:</h3>
        <pre>{{ typeInfo }}</pre>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { 
  UtoolsLayout,
  UtoolsBaseLayout,
  useComponentProps,
  createComponentProps,
  useReactiveComponentProps,
  getComponentDefaultProps,
  validateComponentProps,
  type UtoolsLayoutProps,
  type UtoolsLayoutEmits,
  type UtoolsLayoutSlots,
  type UtoolsBaseLayoutProps,
  type UtoolsBaseLayoutEmits,
  type UtoolsBaseLayoutSlots
} from '@xiaou66/u-utools-ui'

// 测试1: 使用 useComponentProps
// 在这里输入时应该有完整的智能提示
const propsMethod1 = useComponentProps('UtoolsLayout', {
  title: '测试标题 - useComponentProps', // 智能提示: string | undefined
  avatar: 'https://example.com/avatar1.png' // 智能提示: string | undefined
})

// 测试2: 使用 createComponentProps
// 在这里输入时应该有完整的智能提示
const propsMethod2 = createComponentProps('UtoolsLayout', {
  title: '测试标题 - createComponentProps', // 智能提示: string | undefined
  avatar: 'https://example.com/avatar2.png' // 智能提示: string | undefined
})

// 测试3: 直接使用类型注解
// 在这里输入时应该有类型提示
const propsMethod3: UtoolsLayoutProps = {
  title: '测试标题 - 类型注解', // 智能提示: string | undefined
  avatar: 'https://example.com/avatar3.png' // 智能提示: string | undefined
}

// 测试4: 响应式 props
const reactivePropsRef = ref<UtoolsLayoutProps>({
  title: '响应式标题',
  avatar: 'https://example.com/reactive-avatar.png'
})

const reactiveProps = useReactiveComponentProps('UtoolsLayout', reactivePropsRef)

// 测试5: UtoolsBaseLayout props
const baseLayoutProps: UtoolsBaseLayoutProps = {
  // UtoolsBaseLayout 的 props（如果有的话）
}

// 更新响应式 props
function updateProps() {
  reactivePropsRef.value = {
    title: `更新时间: ${new Date().toLocaleTimeString()}`,
    avatar: 'https://example.com/updated-avatar.png'
  }
}

// 测试默认值获取
const defaultProps = getComponentDefaultProps('UtoolsLayout')
console.log('UtoolsLayout 默认 props:', defaultProps)

// 测试 props 验证
const validationResult = validateComponentProps('UtoolsLayout', propsMethod1)
console.log('Props 验证结果:', validationResult)

// 类型信息展示
const typeInfo = computed(() => {
  return {
    'UtoolsLayoutProps': 'ComponentProps<typeof UtoolsLayout>',
    'UtoolsLayoutEmits': 'ComponentEmit<typeof UtoolsLayout>',
    'UtoolsLayoutSlots': 'ComponentSlots<typeof UtoolsLayout>',
    'UtoolsBaseLayoutProps': 'ComponentProps<typeof UtoolsBaseLayout>',
    'UtoolsBaseLayoutEmits': 'ComponentEmit<typeof UtoolsBaseLayout>',
    'UtoolsBaseLayoutSlots': 'ComponentSlots<typeof UtoolsBaseLayout>',
    '说明': '所有类型都是通过 vue-component-type-helpers 自动提取的'
  }
})

// 演示类型提示的效果
function demonstrateTypeHints() {
  // 当你在这里输入时，应该看到智能提示
  const testProps = useComponentProps('UtoolsLayout', {
    // 输入 "t" 应该提示 "title"
    // 输入 "a" 应该提示 "avatar"
    title: '', // 这里应该显示类型为 string | undefined
    avatar: '' // 这里应该显示类型为 string | undefined
  })
  
  // 演示 Emits 类型的使用
  const emitsExample: UtoolsLayoutEmits = {}
  
  // 演示 Slots 类型的使用
  const slotsExample: UtoolsLayoutSlots = {}
  
  return { testProps, emitsExample, slotsExample }
}

// 演示错误检查
function demonstrateErrorChecking() {
  // 错误的属性名应该被标记为错误
  // const wrongProps = useComponentProps('UtoolsLayout', {
  //   wrongProp: 'this should cause a type error'
  // })
  
  // 错误的类型应该被标记为错误
  // const wrongTypeProps: UtoolsLayoutProps = {
  //   title: 123, // 应该是 string | undefined，不是 number
  //   avatar: true // 应该是 string | undefined，不是 boolean
  // }
}
</script>

<style scoped>
.test-container {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

section {
  margin-bottom: 30px;
  padding: 20px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  background-color: #f9f9f9;
}

h1 {
  color: #333;
  text-align: center;
  margin-bottom: 30px;
}

h2 {
  color: #666;
  margin-bottom: 15px;
  border-bottom: 2px solid #007bff;
  padding-bottom: 5px;
}

h3 {
  color: #555;
  margin-bottom: 10px;
}

button {
  margin-top: 10px;
  padding: 8px 16px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s;
}

button:hover {
  background-color: #0056b3;
}

.type-info {
  background-color: #f8f9fa;
  padding: 15px;
  border-radius: 5px;
  border-left: 4px solid #007bff;
}

pre {
  background-color: #e9ecef;
  padding: 10px;
  border-radius: 4px;
  overflow-x: auto;
  font-family: 'Courier New', monospace;
  font-size: 14px;
}
</style>
