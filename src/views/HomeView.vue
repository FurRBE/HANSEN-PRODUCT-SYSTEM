<script setup>
import Thumb from '@/components/common/Thumb.vue'
import ExportTool from '@/components/export/ExportTool.vue'
import { colorSchemes } from '@/data/schemes'
import { setColorScheme, store } from '@/store/useStore'

const schemeColors = (scheme) => [scheme.vars['--paper'], scheme.vars['--accent']]
</script>

<template>
  <div class="home">
    <header class="home-head">
      <div class="head-inner">
        <div class="overline">HANSEN · PRODUCT SYSTEM</div>
        <h1>瀚森商品详情页工作台</h1>
        <p class="sub">
          在产品种类中配置详情页的模块与内容，在产品中添加商品，然后一键导出组图上传商城后台。
        </p>
      </div>
    </header>

    <main class="main">
      <section class="scheme-row">
        <span class="scheme-label">配色方案</span>
        <button
          v-for="scheme in colorSchemes"
          :key="scheme.id"
          type="button"
          class="scheme"
          :class="{ active: store.colorSchemeId === scheme.id }"
          @click="setColorScheme(scheme.id)"
        >
          <span class="dots">
            <i v-for="(color, i) in schemeColors(scheme)" :key="i" :style="{ background: color }"></i>
          </span>
          <span>{{ scheme.name }}</span>
        </button>
      </section>

      <section class="stats">
        <router-link to="/categories" class="stat">
          <b>{{ store.categories.length }}</b>
          <span>产品种类</span>
        </router-link>
        <router-link to="/products" class="stat">
          <b>{{ store.products.length }}</b>
          <span>产品</span>
        </router-link>
        <router-link to="/categories/new" class="stat action">
          <span>＋ 新增种类</span>
        </router-link>
        <router-link to="/products/new" class="stat action">
          <span>＋ 新增产品</span>
        </router-link>
      </section>

      <section class="block">
        <h2 class="block-title">最近产品</h2>
        <div v-if="store.products.length === 0" class="empty">
          还没有产品，先去添加产品种类与产品。
        </div>
        <div v-else class="grid">
          <router-link
            v-for="item in store.products"
            :key="item.id"
            :to="`/p/${item.id}`"
            class="card"
          >
            <div class="thumb">
              <Thumb :src="item.image" />
            </div>
            <div class="card-body">
              <h3>{{ item.name }}</h3>
              <p class="subtitle">{{ item.subtitle }}</p>
              <span class="view">预览详情页 →</span>
            </div>
          </router-link>
        </div>
      </section>

      <section class="block">
        <h2 class="block-title">组图导出</h2>
        <ExportTool />
      </section>

      <section class="block guide">
        <h2 class="block-title">使用流程</h2>
        <ol>
          <li>
            在<b>产品种类</b>中创建种类：填写商品类型、IP 系列、生产厂家，勾选需要的模块，
            并在每个模块里上传工艺流程、设备与耗材等图片、编辑文案。
          </li>
          <li>
            在<b>产品</b>中添加商品：选择所属种类，填写名称、副标题，上传商品主图。
          </li>
          <li>
            在<b>配色方案</b>中切换整体风格，然后进入<b>组图导出</b>选择商品导出 ZIP 图片包。
          </li>
        </ol>
        <p class="note">
          提示：通过界面上传的图片保存在浏览器本地数据库中，请在本机同一浏览器操作；
          导出的组图会下载到本地，上传商城后台不受影响。
        </p>
      </section>
    </main>
  </div>
</template>

<style scoped>
.home {
  min-height: 100vh;
}

.home-head {
  padding: 72px 32px 48px;
  background: var(--ink);
  color: #ffffff;
}

.head-inner {
  max-width: 1120px;
  margin: 0 auto;
}

.overline {
  font-family: var(--serif);
  font-size: 14px;
  letter-spacing: 0.34em;
  text-transform: uppercase;
  color: var(--accent-soft);
}

h1 {
  margin-top: 18px;
  font-size: 38px;
  font-weight: 700;
  letter-spacing: 0.06em;
}

.sub {
  margin-top: 18px;
  max-width: 640px;
  font-size: 15px;
  line-height: 1.9;
  color: rgba(255, 255, 255, 0.72);
}

.main {
  max-width: 1120px;
  margin: 0 auto;
  padding: 40px 32px 96px;
}

.scheme-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  margin-bottom: 26px;
}

.scheme-label {
  margin-right: 16px;
  font-size: 14px;
  letter-spacing: 0.1em;
  color: var(--muted);
}

.scheme {
  display: flex;
  align-items: center;
  margin: 0 10px 10px 0;
  padding: 9px 16px;
  font-size: 13px;
  color: var(--ink-soft);
  background: var(--card);
  border: 1px solid var(--hairline);
  border-radius: 999px;
  cursor: pointer;
}

.scheme.active {
  border-color: var(--accent);
  color: var(--accent);
}

.dots {
  display: inline-flex;
  margin-right: 8px;
}

.dots i {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 1px solid rgba(0, 0, 0, 0.12);
}

.dots i + i {
  margin-left: 4px;
}

.stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 56px;
}

.stat {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 26px 12px;
  background: var(--card);
  border: 1px solid var(--hairline);
  border-radius: 16px;
}

.stat b {
  font-size: 30px;
  font-family: var(--serif);
  color: var(--ink);
}

.stat span {
  margin-top: 6px;
  font-size: 13px;
  color: var(--muted);
}

.stat.action {
  color: #ffffff;
  background: var(--ink);
  border-color: var(--ink);
}

.stat.action span {
  margin-top: 0;
  font-size: 15px;
  color: #ffffff;
}

.block {
  margin-bottom: 64px;
}

.block-title {
  margin-bottom: 24px;
  font-size: 22px;
  letter-spacing: 0.08em;
}

.empty {
  padding: 40px;
  text-align: center;
  color: var(--muted);
  background: var(--card);
  border: 1px dashed var(--hairline);
  border-radius: 16px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 20px;
}

.card {
  overflow: hidden;
  background: var(--card);
  border: 1px solid var(--hairline);
  border-radius: 16px;
  transition:
    transform 0.2s,
    box-shadow 0.2s;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 14px 30px rgba(0, 0, 0, 0.1);
}

.thumb {
  height: 170px;
  overflow: hidden;
}

.thumb :deep(img) {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card-body {
  padding: 18px 20px 20px;
}

.card-body h3 {
  margin: 0;
  font-size: 17px;
  letter-spacing: 0.02em;
}

.subtitle {
  margin: 8px 0 0;
  font-size: 13px;
  line-height: 1.6;
  color: var(--muted);
}

.view {
  display: inline-block;
  margin-top: 12px;
  font-size: 13px;
  color: var(--accent);
}

.guide {
  padding: 36px 40px;
  background: var(--card);
  border: 1px solid var(--hairline);
  border-radius: 20px;
}

.guide ol {
  margin: 0;
  padding-left: 22px;
  font-size: 14px;
  line-height: 2.1;
  color: var(--ink-soft);
}

.guide .note {
  margin: 18px 0 0;
  padding-top: 16px;
  font-size: 13px;
  line-height: 1.8;
  color: var(--muted);
  border-top: 1px solid var(--hairline);
}
</style>
