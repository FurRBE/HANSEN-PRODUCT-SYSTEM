<script setup>
defineProps({
  category: { type: Object, default: null },
})
</script>

<template>
  <footer class="footer" data-section="footer">
    <div class="brand">
      HANSON · {{ category?.manufacturer || '翰森工作室' }}
    </div>
    <p class="slogan">每一件器物，都经得起日常的使用与时间的注视</p>
    <div class="divider"></div>
    <p class="meta">热升华定制 · 高温转印 · 图案永久附着</p>
    <p class="notice">图片为实拍参考，颜色以实物为准</p>
  </footer>
</template>

<style scoped>
.footer {
  padding: 88px 48px 96px;
  text-align: center;
}

.brand {
  font-size: 22px;
  letter-spacing: 0.2em;
  color: var(--ink);
}

.slogan {
  margin-top: 22px;
  font-size: 24px;
  line-height: 1.8;
  color: var(--ink-soft);
  letter-spacing: 0.04em;
}

.divider {
  margin: 34px auto 0;
  width: 48px;
  height: 2px;
  background: var(--accent-soft);
}

.meta {
  margin-top: 34px;
  font-size: 21px;
  letter-spacing: 0.14em;
  color: var(--muted);
}

.notice {
  margin-top: 16px;
  font-size: 19px;
  color: var(--footnote);
}
</style>
