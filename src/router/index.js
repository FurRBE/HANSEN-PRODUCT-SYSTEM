import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import CategoryListView from '@/views/admin/CategoryListView.vue'
import CategoryFormView from '@/views/admin/CategoryFormView.vue'
import ProductListView from '@/views/admin/ProductListView.vue'
import ProductFormView from '@/views/admin/ProductFormView.vue'
import ProductDetailView from '@/views/ProductDetailView.vue'

const routes = [
  {
    path: '/',
    name: 'dashboard',
    component: HomeView,
    meta: { title: '工作台｜瀚森商品系统' },
  },
  {
    path: '/categories',
    name: 'categories',
    component: CategoryListView,
    meta: { title: '产品种类｜瀚森商品系统' },
  },
  {
    path: '/categories/new',
    name: 'category-new',
    component: CategoryFormView,
    meta: { title: '新增产品种类｜瀚森商品系统' },
  },
  {
    path: '/categories/:id',
    name: 'category-edit',
    component: CategoryFormView,
    meta: { title: '编辑产品种类｜瀚森商品系统' },
  },
  {
    path: '/products',
    name: 'products',
    component: ProductListView,
    meta: { title: '产品｜瀚森商品系统' },
  },
  {
    path: '/products/new',
    name: 'product-new',
    component: ProductFormView,
    meta: { title: '新增产品｜瀚森商品系统' },
  },
  {
    path: '/products/:id',
    name: 'product-edit',
    component: ProductFormView,
    meta: { title: '编辑产品｜瀚森商品系统' },
  },
  {
    path: '/p/:productId',
    name: 'product-preview',
    component: ProductDetailView,
    meta: { title: '商品详情预览｜瀚森' },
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
