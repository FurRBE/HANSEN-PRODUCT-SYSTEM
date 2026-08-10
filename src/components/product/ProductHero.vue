<script setup>
import { useImageSrc } from '@/store/useStore'

const props = defineProps({
  product: { type: Object, required: true },
  category: { type: Object, default: null },
})

const heroImage = useImageSrc(() => props.product?.image)
</script>

<template>
  <section class="hero" data-section="hero">
    <img class="hero-img" :src="heroImage" :alt="product?.name" />
    <div class="hero-mask"></div>
    <div class="hero-top">
      <span class="brand">
        HANSON · {{ category?.manufacturer || '翰森工作室' }}
      </span>
      <span class="tag">热升华定制</span>
    </div>
    <div class="hero-bottom">
      <span class="pill">
        {{ category?.ipSeries || category?.productType }}
      </span>
      <h1 class="name">{{ product?.name }}</h1>
      <p class="tagline">{{ product?.subtitle }}</p>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  width: 750px;
  height: 980px;
  overflow: hidden;
}

.hero-img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero-mask {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    180deg,
    rgba(24, 20, 14, 0.18) 0%,
    rgba(24, 20, 14, 0.02) 34%,
    rgba(24, 20, 14, 0.55) 82%,
    rgba(24, 20, 14, 0.72) 100%
  );
}

.hero-top {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 52px 56px 0;
  color: #ffffff;
}

.brand {
  font-size: 22px;
  letter-spacing: 0.14em;
}

.tag {
  font-size: 20px;
  letter-spacing: 0.2em;
  padding: 10px 22px;
  border: 1px solid rgba(255, 255, 255, 0.55);
  border-radius: 999px;
}

.hero-bottom {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 0 56px 72px;
  color: #ffffff;
}

.pill {
  display: inline-block;
  padding: 12px 26px;
  font-size: 21px;
  letter-spacing: 0.18em;
  background: rgba(255, 255, 255, 0.14);
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 999px;
}

.name {
  margin-top: 26px;
  font-size: 58px;
  font-weight: 700;
  letter-spacing: 0.1em;
}

.tagline {
  margin-top: 20px;
  font-size: 26px;
  letter-spacing: 0.06em;
  color: rgba(255, 255, 255, 0.88);
}
</style>
