import { getCurrentInstance } from 'vue'
import { upperFirst } from 'es-toolkit'

/**
 *
 * 用户是否绑定了指定事件 <br/>
 * 如果使用 defineEmits 定义后 vue3 会将事件自动加 on 前缀 <br/>
 * 原生事件会放到 attrs 中而自定义的事件并不会放到 attrs 中, 他会当作 props 放到当前 vNode 中 。 <br/>
 * @param eventName 事件名称
 * @see https://stackoverflow.com/questions/46706737/check-if-a-component-has-an-event-listener-attached-to-it/76208995#76208995
 */
export function isEventExist(eventName: string) {
  if (!eventName.startsWith("on")) {
    eventName = `on${upperFirst(eventName)}`;
  }
  const currentInstance = getCurrentInstance()
  if (!currentInstance) {
    return false;
  }
  if (eventName in (currentInstance.attrs || [])) {
    return true;
  }

  return eventName in (currentInstance.vnode?.props || {});
}
