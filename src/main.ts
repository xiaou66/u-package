import { createApp } from 'vue'
import App from './app.vue'
import router from "@/router";

// 导入组件库全局样式
import '@xiaou66/u-web-ui/dist/u-web-ui.css'
import 'element-plus/theme-chalk/dark/css-vars.css'

const app = createApp(App)

app.use(router);
app.mount('#app')
