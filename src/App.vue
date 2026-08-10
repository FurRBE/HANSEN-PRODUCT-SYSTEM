<script setup>
import { computed, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import ErrorBoundary from '@/components/common/ErrorBoundary.vue'

const route = useRoute()

const showNav = computed(() => route.name !== 'product-preview')

watchEffect(() => {
  document.title = route.meta?.title || '翰森 · 商品系统'
})
</script>

<template>
  <div class="app">
    <nav v-if="showNav" class="topnav">
      <div class="nav-inner">
        <router-link to="/" class="logo">翰森 · 商品系统</router-link>
        <div class="links">
          <router-link to="/">工作台</router-link>
          <router-link to="/categories">产品种类</router-link>
          <router-link to="/products">产品</router-link>
        </div>
      </div>
    </nav>
    <ErrorBoundary>
      <router-view />
    </ErrorBoundary>
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
  background: var(--app-bg);
}

.topnav {
  position: sticky;
  top: 0;
  z-index: 10;
  background: var(--card);
  border-bottom: 1px solid var(--hairline);
}

.nav-inner {
  max-width: 1120px;
  margin: 0 auto;
  padding: 0 32px;
  height: 60px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--ink);
}

.links {
  display: flex;
  gap: 26px;
}

.links a {
  font-size: 14px;
  color: var(--muted);
  transition: color 0.2s;
}

.links a.router-link-active {
  color: var(--accent);
  font-weight: 700;
}
</style>
