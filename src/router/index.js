import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import CoasterBanquet from '@/views/products/CoasterBanquet.vue'
import CoasterOrchard from '@/views/products/CoasterOrchard.vue'
import KettleTea from '@/views/products/KettleTea.vue'
import KettleNap from '@/views/products/KettleNap.vue'
import MugGo from '@/views/products/MugGo.vue'
import MugMorning from '@/views/products/MugMorning.vue'
import MugWelcome from '@/views/products/MugWelcome.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { title: '翰森 · 商品详情页工作台' },
  },
  {
    path: '/p/mug-go',
    name: 'mug-go',
    component: MugGo,
    meta: { title: '马克杯 · 加油！｜翰森' },
  },
  {
    path: '/p/mug-morning',
    name: 'mug-morning',
    component: MugMorning,
    meta: { title: '马克杯 · 早上好！｜翰森' },
  },
  {
    path: '/p/mug-welcome',
    name: 'mug-welcome',
    component: MugWelcome,
    meta: { title: '马克杯 · 欢迎！｜翰森' },
  },
  {
    path: '/p/kettle-tea',
    name: 'kettle-tea',
    component: KettleTea,
    meta: { title: '水壶 · 下午茶｜翰森' },
  },
  {
    path: '/p/kettle-nap',
    name: 'kettle-nap',
    component: KettleNap,
    meta: { title: '水壶 · 午休｜翰森' },
  },
  {
    path: '/p/coaster-banquet',
    name: 'coaster-banquet',
    component: CoasterBanquet,
    meta: { title: '杯垫 · 宴会｜翰森' },
  },
  {
    path: '/p/coaster-orchard',
    name: 'coaster-orchard',
    component: CoasterOrchard,
    meta: { title: '杯垫 · 苹果园｜翰森' },
  },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
