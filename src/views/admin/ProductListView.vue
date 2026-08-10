<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import Thumb from '@/components/common/Thumb.vue'
import { deleteProduct, store } from '@/store/useStore'

const route = useRoute()

const groups = computed(() => {
  const categoryFilter = route.query.category
  const products = store.products.filter(
    (item) => !categoryFilter || item.categoryId === categoryFilter,
  )
  return store.categories
    .map((category) => ({
      category,
      products: products.filter((item) => item.categoryId === category.id),
    }))
    .filter((group) => group.products.length > 0 || !categoryFilter)
})

function categoryName(categoryId) {
  const category = store.categories.find((item) => item.id === categoryId)
  return category ? `${category.productType} · ${category.ipSeries}` : '未分类'
}

function remove(product) {
  if (confirm(`确定删除商品「${product.name}」？`)) {
    deleteProduct(product.id)
  }
}
</script>

<template>
  <div class="page">
    <div class="page-head">
      <div>
        <h1>产品</h1>
        <p class="sub">同一种类下的商品共享详情内容，仅主图、名称、副标题不同。</p>
      </div>
      <router-link to="/products/new" class="btn primary">＋ 新增产品</router-link>
    </div>

    <div v-if="store.products.length === 0" class="empty">
      还没有产品，先新增产品种类，再添加产品。
    </div>

    <section v-for="group in groups" :key="group.category.id" class="group">
      <div class="group-head">
        <h2>{{ group.category.productType }} · {{ group.category.ipSeries }}</h2>
        <span class="group-count">{{ group.products.length }} 件</span>
      </div>
      <div class="grid">
        <div v-for="product in group.products" :key="product.id" class="card">
          <router-link :to="`/p/${product.id}`" class="thumb">
            <Thumb :src="product.image" />
          </router-link>
          <div class="body">
            <h3>{{ product.name }}</h3>
            <p class="subtitle">{{ product.subtitle || '—' }}</p>
            <div class="actions">
              <router-link :to="`/products/${product.id}`" class="btn small">
                编辑
              </router-link>
              <router-link :to="`/p/${product.id}`" class="btn small">
                预览
              </router-link>
              <button type="button" class="btn small danger" @click="remove(product)">
                删除
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.page {
  max-width: 1120px;
  margin: 0 auto;
  padding: 48px 32px 96px;
}

.page-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 36px;
}

h1 {
  margin: 0;
  font-size: 30px;
  letter-spacing: 0.06em;
}

.sub {
  margin: 10px 0 0;
  font-size: 14px;
  color: var(--muted);
}

.btn {
  display: inline-block;
  padding: 12px 24px;
  font-size: 14px;
  color: var(--ink);
  background: var(--card);
  border: 1px solid var(--ink);
  border-radius: 999px;
  cursor: pointer;
}

.btn.primary {
  color: #ffffff;
  background: var(--ink);
  border-color: var(--ink);
}

.btn.small {
  padding: 7px 16px;
  font-size: 13px;
}

.btn.danger {
  color: #a03b3b;
  border-color: #d9a5a5;
}

.empty {
  padding: 60px;
  text-align: center;
  color: var(--muted);
  background: var(--card);
  border: 1px dashed var(--hairline);
  border-radius: 18px;
}

.group {
  margin-bottom: 44px;
}

.group-head {
  display: flex;
  align-items: center;
  margin-bottom: 18px;
}

.group-head h2 {
  margin: 0;
  font-size: 18px;
  letter-spacing: 0.05em;
}

.group-count {
  margin-left: 12px;
  padding: 4px 10px;
  font-size: 12px;
  color: var(--muted);
  background: var(--panel-soft);
  border-radius: 999px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 20px;
}

.card {
  overflow: hidden;
  background: var(--card);
  border: 1px solid var(--hairline);
  border-radius: 16px;
}

.thumb {
  display: block;
  height: 180px;
  overflow: hidden;
}

.thumb :deep(img) {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.body {
  padding: 18px 20px 20px;
}

.body h3 {
  margin: 0;
  font-size: 17px;
}

.subtitle {
  margin: 8px 0 0;
  font-size: 13px;
  line-height: 1.6;
  color: var(--muted);
}

.actions {
  margin-top: 16px;
  display: flex;
  gap: 8px;
}
</style>
