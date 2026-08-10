<script setup>
import { computed } from 'vue'
import ProductHero from './ProductHero.vue'
import InfoSection from './InfoSection.vue'
import FeatureSection from './FeatureSection.vue'
import CraftStepsSection from './CraftStepsSection.vue'
import EquipmentSection from './EquipmentSection.vue'
import FooterSection from './FooterSection.vue'
import { store } from '@/store/useStore'

const props = defineProps({
  product: { type: Object, required: true },
})

const category = computed(() =>
  store.categories.find((item) => item.id === props.product?.categoryId),
)

const modules = computed(() => category.value?.modules || {})
</script>

<template>
  <article class="detail-page">
    <ProductHero :product="product" :category="category" />
    <InfoSection
      v-if="modules.info?.enabled"
      :module="modules.info"
      :product="product"
    />
    <FeatureSection v-if="modules.features?.enabled" :module="modules.features" />
    <CraftStepsSection v-if="modules.craft?.enabled" :module="modules.craft" />
    <EquipmentSection v-if="modules.equipment?.enabled" :module="modules.equipment" />
    <FooterSection v-if="modules.footer?.enabled" :category="category" />
  </article>
</template>

<style scoped>
.detail-page {
  width: 750px;
  margin: 0 auto;
  background: var(--paper);
}
</style>
