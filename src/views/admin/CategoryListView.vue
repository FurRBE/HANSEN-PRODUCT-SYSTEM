<script setup>
import { deleteCategory, store } from '@/store/useStore'

const moduleLabels = {
  info: '商品信息',
  features: '工艺亮点',
  craft: '工艺流程',
  equipment: '设备与耗材',
  footer: '品牌页脚',
}

function productCount(categoryId) {
  return store.products.filter((item) => item.categoryId === categoryId).length
}

function remove(category) {
  if (productCount(category.id) > 0) {
    alert('该种类下还有商品，请先删除或移动这些商品')
    return
  }
  if (confirm(`确定删除种类「${category.productType} · ${category.ipSeries}」？`)) {
    deleteCategory(category.id)
  }
}
</script>

<template>
  <div class="page">
    <div class="page-head">
      <div>
        <h1>产品种类</h1>
        <p class="sub">
          同一「商品类型 + IP 系列」构成一个种类，种类下的商品共享详情页内容。
        </p>
      </div>
      <router-link to="/categories/new" class="btn primary">＋ 新增种类</router-link>
    </div>

    <div v-if="store.categories.length === 0" class="empty">
      还没有产品种类，点击右上角「新增种类」开始创建。
    </div>

    <div class="grid">
      <div v-for="category in store.categories" :key="category.id" class="card">
        <div class="card-head">
          <div>
            <span class="type">{{ category.productType }}</span>
            <h2>{{ category.ipSeries }}</h2>
          </div>
          <span class="count">{{ productCount(category.id) }} 件商品</span>
        </div>
        <p class="maker">生产厂家：{{ category.manufacturer || '未填写' }}</p>
        <div class="chips">
          <span
            v-for="[key, label] of Object.entries(moduleLabels)"
            :key="key"
            class="chip"
            :class="{ off: !category.modules[key]?.enabled }"
          >
            {{ label }}
          </span>
        </div>
        <div class="actions">
          <router-link :to="`/categories/${category.id}`" class="btn small">
            编辑
          </router-link>
          <router-link :to="`/products?category=${category.id}`" class="btn small">
            查看商品
          </router-link>
          <button type="button" class="btn small danger" @click="remove(category)">
            删除
          </button>
        </div>
      </div>
    </div>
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
  padding: 8px 18px;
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

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 22px;
}

.card {
  padding: 26px 28px;
  background: var(--card);
  border: 1px solid var(--hairline);
  border-radius: 18px;
}

.card-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.type {
  font-family: var(--serif);
  font-size: 13px;
  letter-spacing: 0.2em;
  color: var(--accent);
}

h2 {
  margin: 8px 0 0;
  font-size: 22px;
  letter-spacing: 0.04em;
}

.count {
  flex: none;
  margin-left: 16px;
  padding: 6px 12px;
  font-size: 12px;
  color: var(--muted);
  background: var(--panel-soft);
  border-radius: 999px;
}

.maker {
  margin: 14px 0 0;
  font-size: 13px;
  color: var(--muted);
}

.chips {
  margin-top: 16px;
}

.chip {
  display: inline-block;
  margin: 0 8px 8px 0;
  padding: 6px 12px;
  font-size: 12px;
  color: var(--accent);
  background: var(--panel-soft);
  border-radius: 999px;
}

.chip.off {
  color: var(--placeholder-text);
  text-decoration: line-through;
}

.actions {
  margin-top: 20px;
  display: flex;
  gap: 10px;
}
</style>
