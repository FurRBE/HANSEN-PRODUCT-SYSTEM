import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { initStore } from './store/useStore'
import './styles/base.css'

initStore().then(() => {
  const app = createApp(App)
  app.config.errorHandler = (err) => {
    console.error('未捕获的应用错误：', err)
  }
  app.use(router).mount('#app')
})
