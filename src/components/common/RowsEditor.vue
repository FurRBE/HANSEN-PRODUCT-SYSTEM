<script setup>
import ImageUpload from './ImageUpload.vue'

const props = defineProps({
  rows: { type: Array, required: true },
  fields: { type: Array, required: true },
  addLabel: { type: String, default: '添加一项' },
  addFactory: { type: Function, required: true },
})

function move(row, dir) {
  const index = props.rows.indexOf(row)
  const target = index + dir
  if (index < 0 || target < 0 || target >= props.rows.length) return
  const [item] = props.rows.splice(index, 1)
  props.rows.splice(target, 0, item)
}

function remove(row) {
  const index = props.rows.indexOf(row)
  if (index >= 0) props.rows.splice(index, 1)
}
</script>

<template>
  <div class="rows-editor">
    <div v-for="(row, index) in rows" :key="row.id" class="row-card">
      <div class="row-head">
        <span class="row-index">#{{ index + 1 }}</span>
        <div class="row-actions">
          <button type="button" :disabled="index === 0" @click="move(row, -1)">上移</button>
          <button
            type="button"
            :disabled="index === rows.length - 1"
            @click="move(row, 1)"
          >
            下移
          </button>
          <button type="button" class="danger" @click="remove(row)">删除</button>
        </div>
      </div>
      <div class="fields">
        <div
          v-for="field in fields"
          :key="field.key"
          class="field"
          :class="{ wide: field.type === 'textarea' || field.type === 'image' }"
        >
          <label>{{ field.label }}</label>
          <input
            v-if="field.type === 'text' || !field.type"
            v-model="row[field.key]"
            type="text"
            :placeholder="field.placeholder || ''"
          />
          <textarea
            v-else-if="field.type === 'textarea'"
            v-model="row[field.key]"
            rows="3"
            :placeholder="field.placeholder || ''"
          ></textarea>
          <label v-else-if="field.type === 'check'" class="check">
            <input v-model="row[field.key]" type="checkbox" />
            <span>{{ field.label }}</span>
          </label>
          <ImageUpload
            v-else-if="field.type === 'image'"
            v-model="row[field.key]"
            :label="field.label"
            :height="field.height || 140"
          />
        </div>
      </div>
    </div>
    <button type="button" class="add" @click="rows.push(addFactory())">
      ＋ {{ addLabel }}
    </button>
  </div>
</template>

<style scoped>
.row-card {
  margin-bottom: 18px;
  padding: 20px 22px 22px;
  background: var(--panel-soft);
  border: 1px solid var(--hairline);
  border-radius: 14px;
}

.row-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.row-index {
  font-family: var(--serif);
  font-style: italic;
  font-size: 18px;
  color: var(--accent-soft);
}

.row-actions button {
  margin-left: 8px;
  padding: 6px 12px;
  font-size: 12px;
  color: var(--ink-soft);
  background: var(--card);
  border: 1px solid var(--hairline);
  border-radius: 999px;
  cursor: pointer;
}

.row-actions button.danger {
  color: #a03b3b;
}

.row-actions button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.fields {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.field {
  display: flex;
  flex-direction: column;
}

.field.wide {
  grid-column: 1 / -1;
}

.field label {
  margin-bottom: 8px;
  font-size: 12px;
  letter-spacing: 0.1em;
  color: var(--muted);
}

.field input,
.field textarea {
  padding: 10px 12px;
  font-size: 14px;
  color: var(--ink);
  background: var(--card);
  border: 1px solid var(--hairline);
  border-radius: 10px;
  outline: none;
}

.field input:focus,
.field textarea:focus {
  border-color: var(--accent-soft);
}

.check {
  display: flex;
  align-items: center;
  padding: 11px 0;
  font-size: 13px;
  color: var(--ink-soft);
  cursor: pointer;
}

.check input {
  margin-right: 8px;
}

.add {
  width: 100%;
  padding: 12px;
  font-size: 14px;
  color: var(--accent);
  background: transparent;
  border: 1px dashed var(--accent-soft);
  border-radius: 12px;
  cursor: pointer;
}
</style>
