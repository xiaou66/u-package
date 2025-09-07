<script setup lang="ts">
import { ref } from 'vue'
import { TimeSelect } from '@xiaou66/u-web-ui'

// 响应式数据
const basicValue = ref('')
const disabledValue = ref('10:30')
const readonlyValue = ref('')
const customRangeValue = ref('')
const limitedValue = ref('')
const smallValue = ref('')
const defaultValue = ref('')
const largeValue = ref('')
const darkValue = ref('')
const includeEndValue = ref('')
const clearableValue = ref('14:30')
const noClearValue = ref('16:00')

// 事件处理
const handleChange = (value: string) => {
  console.log('时间选择变化:', value)
}

const handleFocus = (event: FocusEvent) => {
  console.log('获得焦点:', event)
}

const handleBlur = (event: FocusEvent) => {
  console.log('失去焦点:', event)
}

const handleClear = () => {
  console.log('清除按钮被点击')
}
</script>

<template>
  <div class="demo-container">
    <h1>TimeSelect 时间选择器组件演示</h1>

    <div class="demo-section">
      <h2>基础用法</h2>
      <p>最简单的用法，支持键盘输入和下拉选择</p>
      <div class="demo-item">
        <TimeSelect
          v-model="basicValue"
          placeholder="选择时间"
          @change="handleChange"
          @focus="handleFocus"
          @blur="handleBlur"
          border
        />
        <div class="result">选中的值: {{ basicValue || '未选择' }}</div>
      </div>
    </div>

    <div class="demo-section">
      <h2>禁用状态</h2>
      <p>通过 disabled 属性禁用时间选择器</p>
      <div class="demo-item">
        <TimeSelect
          v-model="disabledValue"
          disabled
          placeholder="禁用状态"
        />
        <div class="result">选中的值: {{ disabledValue }}</div>
      </div>
    </div>

    <div class="demo-section">
      <h2>不可编辑</h2>
      <p>通过 editable 属性控制是否可以键盘输入，设为 false 时只能通过下拉选择</p>
      <div class="demo-item">
        <TimeSelect
          v-model="readonlyValue"
          :editable="false"
          placeholder="点击选择时间"
        />
        <div class="result">选中的值: {{ readonlyValue || '未选择' }}</div>
      </div>
    </div>

    <div class="demo-section">
      <h2>自定义时间范围</h2>
      <p>通过 start、end、step 属性自定义时间范围和间隔</p>
      <div class="demo-item">
        <TimeSelect
          v-model="customRangeValue"
          start="08:00"
          end="22:00"
          step="01:00"
          placeholder="8点到22点，间隔1小时"
        />
        <div class="result">选中的值: {{ customRangeValue || '未选择' }}</div>
      </div>
    </div>

    <div class="demo-section">
      <h2>限制时间范围</h2>
      <p>通过 min-time 和 max-time 属性限制可选择的时间范围</p>
      <div class="demo-item">
        <TimeSelect
          v-model="limitedValue"
          min-time="10:00"
          max-time="16:00"
          placeholder="只能选择10:00-16:00"
        />
        <div class="result">选中的值: {{ limitedValue || '未选择' }}</div>
      </div>
    </div>

    <div class="demo-section">
      <h2>不同尺寸</h2>
      <p>通过 size 属性控制组件大小，支持 small、default、large</p>
      <div class="demo-item">
        <div class="size-demo">
          <div class="size-item">
            <label>小尺寸:</label>
            <TimeSelect
              border
              v-model="smallValue"
              size="small"
              placeholder="小尺寸"
            />
          </div>
          <div class="size-item">
            <label>默认尺寸:</label>
            <TimeSelect
              v-model="defaultValue"
              size="default"
              placeholder="默认尺寸"
            />
          </div>
          <div class="size-item">
            <label>大尺寸:</label>
            <TimeSelect
              v-model="largeValue"
              size="large"
              placeholder="大尺寸"
            />
          </div>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h2>深色主题</h2>
      <p>通过 effect 属性设置下拉框主题</p>
      <div class="demo-item">
        <TimeSelect
          v-model="darkValue"
          effect="dark"
          placeholder="深色主题下拉框"
        />
        <div class="result">选中的值: {{ darkValue || '未选择' }}</div>
      </div>
    </div>

    <div class="demo-section">
      <h2>包含结束时间</h2>
      <p>通过 include-end-time 属性控制是否在选项中包含结束时间</p>
      <div class="demo-item">
        <TimeSelect
          v-model="includeEndValue"
          :include-end-time="true"
          start="09:00"
          end="17:30"
          step="00:30"
          placeholder="包含结束时间17:30"
        />
        <div class="result">选中的值: {{ includeEndValue || '未选择' }}</div>
      </div>
    </div>

    <div class="demo-section">
      <h2>清除功能</h2>
      <p>通过 clearable 属性控制是否显示清除按钮</p>
      <div class="demo-item">
        <div class="clear-demo">
          <div class="clear-item">
            <label>可清除:</label>
            <TimeSelect
              v-model="clearableValue"
              clearable
              placeholder="可清除"
              @clear="handleClear"
            />
          </div>
          <div class="clear-item">
            <label>不可清除:</label>
            <TimeSelect
              v-model="noClearValue"
              :clearable="false"
              placeholder="不可清除"
            />
          </div>
        </div>
        <div class="result">
          可清除的值: {{ clearableValue || '未选择' }} |
          不可清除的值: {{ noClearValue || '未选择' }}
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.demo-container {
  padding: 20px;
  max-width: 800px;
  margin: 0 auto;
}

.demo-section {
  margin-bottom: 40px;
  padding: 20px;
  border: 1px solid #e5e6ec;
  border-radius: 8px;
}

.demo-section h2 {
  margin: 0 0 10px 0;
  color: #1d2129;
  font-size: 18px;
  font-weight: 600;
}

.demo-section p {
  margin: 0 0 20px 0;
  color: #4e5969;
  line-height: 1.6;
}

.demo-item {
  margin-bottom: 20px;
}

.result {
  margin-top: 10px;
  padding: 10px;
  background-color: #f7f8fa;
  border-radius: 4px;
  font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
  font-size: 14px;
  color: #4e5969;
  border-left: 3px solid #409eff;
}

.size-demo {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.size-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.size-item label {
  min-width: 80px;
  color: #4e5969;
  font-weight: 500;
}

.clear-demo {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.clear-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.clear-item label {
  min-width: 80px;
  color: #4e5969;
  font-weight: 500;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .demo-container {
    padding: 10px;
  }

  .demo-section {
    padding: 15px;
  }

  .size-demo,
  .clear-demo {
    gap: 10px;
  }

  .size-item,
  .clear-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 5px;
  }

  .size-item label,
  .clear-item label {
    min-width: auto;
  }
}
</style>
