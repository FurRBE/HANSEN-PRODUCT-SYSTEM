<script setup>
import ProductHero from './ProductHero.vue'
import InfoSection from './InfoSection.vue'
import FeatureSection from './FeatureSection.vue'
import CraftStepsSection from './CraftStepsSection.vue'
import EquipmentSection from './EquipmentSection.vue'
import FooterSection from './FooterSection.vue'

defineProps({
  product: { type: Object, required: true },
})
</script>

<template>
  <article class="detail-page">
    <ProductHero :product="product" />
    <InfoSection :product="product" />
    <FeatureSection :product="product" />
    <CraftStepsSection :product="product" />
    <EquipmentSection :product="product" />
    <FooterSection :product="product" />
  </article>
</template>

<style scoped>
.detail-page {
  width: 750px;
  margin: 0 auto;
  background: var(--paper);
}
</style>
