import './demo/mockApi.js' // 展示模式才會生效，必須是第一個 import
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import './style.css'
import App from './App.vue'
import router from './router'

const pinia = createPinia()
const app = createApp(App)


app
  .use(pinia)
  .use(router)
  .mount('#app')
