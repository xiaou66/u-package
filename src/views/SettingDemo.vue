<script setup lang="ts">
import { SettingGroup, SettingItem } from '@xiaou66/u-web-ui'
import { ref, watch } from 'vue'
const value = ref(false)

// 监听 value 变化
watch(value, (newVal) => {
  console.log('v-model value changed:', newVal)
})

function handleChange(v: boolean) {
  console.log('change event:', v)
}

function toggleValue() {
  value.value = !value.value
}

const value2 = ref('1')
const value3 = ref(1)
const value4 = ref([])
</script>

<template>
  <div style="padding: 20px">
    <h3>SwitchEnable 测试</h3>
    <p>当前值: {{ value }}</p>

    <el-select v-model:model-value="value4" collapse-tags
               collapse-tags-tooltip
               multiple
               :max-collapse-tags="1"
               class="u-select u-select__tag"
               popper-class="u-select-popper"
               style="width: 100%" allow-create filterable>
      <el-option :value="1">11</el-option>
      <el-option :value="2">22</el-option>
    </el-select>
    <br /><br />
    <el-button @click="toggleValue">手动切换值</el-button>

    <br /><br />
    <div style="background: #ffffff">
      <el-select
        v-model="value3"
        popper-class="u-select-popper u-select-popper__small"
        :show-arrow="false"
        :offset="4"
      >
        <el-option :value="1">1</el-option>
        <el-option :value="2">2</el-option>
        <el-option :value="3">3</el-option>
      </el-select>
    </div>
    <SettingGroup title="我是设置分组">
      <SettingItem title="我是设置" desc="我是设置描述" size="small" background="transparent">
        <el-input class="u-t-input"></el-input>
      </SettingItem>
      <SettingItem title="我是设置" desc="我是设置描述" size="small">
        <el-input class="u-t-input"></el-input>
      </SettingItem>
    </SettingGroup>
    <el-radio-group class="u-web-radio-group" v-model="value2" size="default">
      <el-radio-button value="1">utools 截图</el-radio-button>
      <el-radio-button value="2">222</el-radio-button>
    </el-radio-group>
    <el-collapse class="u-t-collapse">
      <el-collapse-item name="1" title="我是折叠面板">
        <p>我是折叠面板的内容</p>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<style lang="less">

</style>
