<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import ProductDetailLayout from '@/components/product/ProductDetailLayout.vue'
import QuickExport from '@/components/export/QuickExport.vue'
import { store } from '@/store/useStore'

const route = useRoute()

const product = computed(() =>
  store.products.find((item) => item.id === route.params.productId),
)
</script>

<template>
  <div class="preview-page">
    <div v-if="product" class="stage">
      <router-link to="/products" class="back">← 返回产品列表</router-link>
      <ProductDetailLayout :product="product" />
      <QuickExport :product="product" />
    </div>
    <div v-else class="missing">未找到该产品</div>
  </div>
</template>

<style scoped>
.preview-page {
  min-height: 100vh;
  background: var(--app-bg);
}

.stage {
  padding-bottom: 80px;
}

.back {
  display: inline-block;
  margin: 20px 0 12px 24px;
  padding: 8px 16px;
  font-size: 13px;
  color: var(--ink-soft);
  background: var(--card);
  border: 1px solid var(--hairline);
  border-radius: 999px;
}

.missing {
  padding: 120px 0;
  text-align: center;
  color: var(--muted);
}
</style>
