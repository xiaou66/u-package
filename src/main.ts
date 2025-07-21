import { createApp } from 'vue'
import App from './app.vue'
import '@xiaou66/u-web-ui/dist/u-web-ui.css'
import router from "@/router";

const app = createApp(App)

app.use(router);
app.mount('#app')
