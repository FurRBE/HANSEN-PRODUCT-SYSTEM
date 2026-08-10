<script setup>
import SectionHeader from './SectionHeader.vue'

defineProps({
  module: { type: Object, required: true },
})
</script>

<template>
  <section class="feature-section" data-section="features">
    <SectionHeader
      :overline="module.overline || 'Highlights'"
      :title="module.title || '工艺亮点'"
    />
    <div class="cards">
      <div v-for="(item, i) in module.items" :key="item.id || item.title" class="card">
        <span class="idx">0{{ i + 1 }}</span>
        <h3 class="f-title">{{ item.title }}</h3>
        <p class="f-desc">{{ item.desc }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cards {
  display: flex;
  margin: 36px 48px 0;
}

.card {
  flex: 1;
  margin-right: 24px;
  padding: 32px 28px;
  background: var(--card);
  border: 1px solid var(--hairline);
  border-radius: 20px;
}

.card:last-child {
  margin-right: 0;
}

.idx {
  font-family: var(--serif);
  font-style: italic;
  font-size: 30px;
  color: var(--accent-soft);
}

.f-title {
  margin-top: 16px;
  font-size: 29px;
  font-weight: 700;
  letter-spacing: 0.04em;
}

.f-desc {
  margin-top: 14px;
  font-size: 22px;
  line-height: 1.6;
  color: var(--muted);
}
</style>
