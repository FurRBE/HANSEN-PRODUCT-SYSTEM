<script setup>
defineProps({
  overline: { type: String, required: true },
  title: { type: String, required: true },
  intro: { type: String, default: '' },
})
</script>

<template>
  <header class="section-head">
    <div class="overline">{{ overline }}</div>
    <h2 class="title">{{ title }}</h2>
    <div class="rule"></div>
    <p v-if="intro" class="intro">{{ intro }}</p>
  </header>
</template>

<style scoped>
.section-head {
  padding: 72px 56px 8px;
}

.overline {
  font-family: var(--serif);
  font-size: 20px;
  letter-spacing: 0.32em;
  text-transform: uppercase;
  color: var(--accent);
}

.title {
  margin-top: 16px;
  font-size: 40px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--ink);
}

.rule {
  margin-top: 26px;
  width: 64px;
  height: 3px;
  background: var(--accent);
}

.intro {
  margin-top: 28px;
  font-size: 25px;
  line-height: 1.85;
  color: var(--ink-soft);
}
</style>
