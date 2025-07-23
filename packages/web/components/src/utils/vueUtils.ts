import { getCurrentInstance } from 'vue'
import { upperFirst } from 'es-toolkit'

/**
 *
 * 用户是否绑定了指定事件, 如果传多个事件名称, 只要有一个事件被绑定就会返回 true <br/>
 * vue3 会将事件自动加 on 前缀 <br/>
 * 如果使用 defineEmits 定义后原生事件会放到 attrs 中而自定义的事件并不会放到 attrs 中, 他会当作 props 放到当前 vNode 中 。 <br/>
 * @param eventNameList 待检测的绑定事件名称 (支持多个)
 * @return  是否绑定事件
 * @see https://stackoverflow.com/questions/46706737/check-if-a-component-has-an-event-listener-attached-to-it/76208995#76208995
 */
export function isEventExist(...eventNameList: string[]): boolean {
  for (const eventName of eventNameList) {
    const vueEventName = eventName.startsWith("on") ?  eventName : `on${upperFirst(eventName)}`;
    const currentInstance = getCurrentInstance()

    if (!currentInstance) {
      return false;
    }
    console.log('aaa', currentInstance.attrs || [], currentInstance.vnode?.props || {});
    const attrs = currentInstance.attrs || {};
    for (const event of Object.keys(attrs).filter(item => item.startsWith("on"))) {
      // ^onBack(?!(?:.*Capture){2}|(?:.*Passive){2}|(?:.*Once){2})(?:Capture|Passive|Once){0,3}$
      if (event.match(new RegExp(`^${vueEventName}(Capture|Passive|Once){0,3}$`))) {

      }
    }

    if (vueEventName in (currentInstance.vnode?.props || {})) {
      return true;
    }
  }

  return false;
}
