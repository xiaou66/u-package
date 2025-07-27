<script setup lang="ts">
import { SettingGroup, SettingItem, SwitchEnable } from '@xiaou66/u-web-ui'
import { ref } from 'vue'
const value = ref(false)
console.log(value)
function handleChange(v: boolean) {
  console.log(v)
}
</script>

<template>
  <SwitchEnable v-model:value="value"
                @change="(value) => handleChange(value as any)"></SwitchEnable>
  <SettingGroup title="我是设置分组">
    <SettingItem  title="我是设置" desc="我是设置描述">
      <t-input class="u-t-input"></t-input>
    </SettingItem>
  </SettingGroup>
</template>

<style scoped lang="less">

</style>
