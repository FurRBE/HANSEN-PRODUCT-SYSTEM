<script setup>
import { products } from '@/data/products'
import ExportTool from '@/components/export/ExportTool.vue'
</script>

<template>
  <div class="home">
    <header class="home-head">
      <div class="head-inner">
        <div class="overline">HANSON · PRODUCT DETAILS</div>
        <h1>翰森商品详情页工作台</h1>
        <p class="sub">
          为小程序商城商品详情页而设计：手机竖屏 750px 版式，每一件商品一个独立页面，一键导出组图上传商城后台。
        </p>
      </div>
    </header>

    <main class="main">
      <section class="block">
        <h2 class="block-title">七款商品</h2>
        <div class="grid">
          <router-link
            v-for="item in products"
            :key="item.slug"
            :to="`/p/${item.slug}`"
            class="card"
          >
            <div class="thumb">
              <img :src="item.image" :alt="item.name" />
            </div>
            <div class="card-body">
              <span class="series">{{ item.series }}</span>
              <h3>{{ item.name }}</h3>
              <span class="view">查看详情页 →</span>
            </div>
          </router-link>
        </div>
      </section>

      <section class="block">
        <h2 class="block-title">组图导出</h2>
        <ExportTool />
      </section>

      <section class="block guide">
        <h2 class="block-title">补充工艺照片</h2>
        <p class="guide-intro">
          将照片放入
          <code>public/设备与工艺过程照片/</code>
          下对应文件夹，页面会自动识别，无需改代码：
        </p>
        <ul>
          <li>
            <b>马克杯工艺流程照片 / 水壶工艺流程照片：</b>
            按步骤命名
            <code>print.jpg · cut.jpg · tape.jpg · bake-front.jpg · bake-back.jpg · cool.jpg</code>
          </li>
          <li>
            <b>杯垫工艺流程照片：</b>
            <code>print.jpg · cut.jpg · tape.jpg · press.jpg · cool.jpg</code>
          </li>
          <li>
            <b>设备图：</b>
            <code>printer.jpg</code>（打印机）、<code>press.jpg</code>（烫画机）
          </li>
          <li>也支持 <code>.png</code>；照片缺失时详情页会显示占位框，不影响整体版式。</li>
        </ul>
      </section>
    </main>
  </div>
</template>

<style scoped>
.home {
  min-height: 100vh;
}

.home-head {
  padding: 88px 32px 64px;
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
  font-size: 40px;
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
  padding: 56px 32px 96px;
}

.block {
  margin-bottom: 72px;
}

.block-title {
  margin-bottom: 28px;
  font-size: 24px;
  letter-spacing: 0.08em;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 24px;
}

.card {
  overflow: hidden;
  background: var(--card);
  border: 1px solid var(--hairline);
  border-radius: 18px;
  transition:
    transform 0.2s,
    box-shadow 0.2s;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 16px 36px rgba(32, 29, 24, 0.12);
}

.thumb {
  height: 190px;
  overflow: hidden;
}

.thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card-body {
  padding: 20px 22px 22px;
}

.series {
  font-size: 12px;
  letter-spacing: 0.14em;
  color: var(--accent);
}

h3 {
  margin-top: 10px;
  font-size: 19px;
  font-weight: 700;
  letter-spacing: 0.03em;
}

.view {
  display: inline-block;
  margin-top: 14px;
  font-size: 13px;
  color: var(--muted);
}

.guide {
  padding: 36px 40px;
  background: var(--card);
  border: 1px solid var(--hairline);
  border-radius: 24px;
}

.guide-intro {
  font-size: 15px;
  line-height: 1.9;
  color: var(--ink-soft);
}

.guide ul {
  margin: 18px 0 0;
  padding-left: 20px;
  font-size: 14px;
  line-height: 2.1;
  color: var(--ink-soft);
}

code {
  padding: 2px 8px;
  font-size: 13px;
  background: #f1ebe0;
  border-radius: 6px;
}
</style>
