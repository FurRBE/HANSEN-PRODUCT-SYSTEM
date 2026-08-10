import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { initStore } from './store/useStore'
import './styles/base.css'

initStore().then(() => {
  createApp(App).use(router).mount('#app')
})
