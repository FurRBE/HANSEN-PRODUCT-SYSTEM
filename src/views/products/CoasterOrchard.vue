<script setup>
import ProductDetailLayout from '@/components/product/ProductDetailLayout.vue'
import { products } from '@/data/products'

const product = products.find((item) => item.slug === 'coaster-orchard')
</script>

<template>
  <ProductDetailLayout :product="product" />
</template>
