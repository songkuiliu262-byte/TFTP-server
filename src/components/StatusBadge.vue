<template>
  <div class="badge-wrap">
    <span class="badge" :class="badgeClass">
      <span class="dot"></span>
      {{ label }}
    </span>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  status: { type: String, required: true }
})

const map = {
  loading: { label: '模型加载中…', cls: 'loading' },
  ready:   { label: '模型就绪',    cls: 'ready'   },
  error:   { label: '加载失败',    cls: 'error'   }
}

const label     = computed(() => map[props.status]?.label ?? '—')
const badgeClass = computed(() => map[props.status]?.cls  ?? '')
</script>

<style scoped>
.badge-wrap { display: flex; justify-content: center; margin-top: 18px; }

.badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: .75rem;
  letter-spacing: .12em;
  text-transform: uppercase;
  padding: 5px 16px;
  border-radius: 2px;
  border: 1px solid currentColor;
  transition: color .4s, border-color .4s;
}

.dot {
  width: 7px; height: 7px;
  border-radius: 50%;
  background: currentColor;
}

.loading { color: var(--gold); }
.loading .dot { animation: pulse 1.5s ease-in-out infinite; }

.ready { color: var(--success); }
.error { color: #c97070; }

@keyframes pulse {
  0%,100% { opacity: 1; }
  50%      { opacity: .25; }
}
</style>
