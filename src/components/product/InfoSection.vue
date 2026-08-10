<script setup>
import SectionHeader from './SectionHeader.vue'

defineProps({
  module: { type: Object, required: true },
  product: { type: Object, default: null },
})
</script>

<template>
  <section class="info-section" data-section="info">
    <SectionHeader
      :overline="module.overline || 'Basic Info'"
      :title="module.title || '商品信息'"
      :intro="product?.desc || module.desc || ''"
    />
    <div class="info-card">
      <div v-for="row in module.specs" :key="row.id || row.label" class="row">
        <span class="label">{{ row.label }}</span>
        <span class="value">{{ row.value }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.info-card {
  margin: 36px 48px 0;
  background: var(--card);
  border: 1px solid var(--hairline);
  border-radius: 20px;
  overflow: hidden;
}

.row {
  display: flex;
  align-items: flex-start;
  padding: 30px 36px;
  border-bottom: 1px solid var(--hairline);
}

.row:last-child {
  border-bottom: 0;
}

.label {
  width: 180px;
  flex: none;
  font-size: 24px;
  color: var(--muted);
  letter-spacing: 0.06em;
}

.value {
  flex: 1;
  font-size: 25px;
  color: var(--ink);
  line-height: 1.5;
  letter-spacing: 0.02em;
}
</style>
