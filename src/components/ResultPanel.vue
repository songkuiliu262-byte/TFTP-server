<template>
  <Transition name="fade">
    <div v-if="result !== null" class="result-panel" :class="survived ? 'survived' : 'perished'">

      <!-- Icon -->
      <div class="icon">{{ survived ? '⚓' : '🌊' }}</div>

      <!-- Verdict -->
      <div class="verdict">{{ survived ? 'SURVIVED' : 'DID NOT SURVIVE' }}</div>
      <div class="prob-text">生存概率 {{ pct }}%</div>

      <!-- Progress bar -->
      <div class="bar-track">
        <div class="bar-fill"
             :style="{ width: animated ? pct + '%' : '0%',
                       background: survived
                         ? 'linear-gradient(90deg,#7ab87a,#aedcae)'
                         : 'linear-gradient(90deg,#4a6fa5,#6a9fd8)' }">
        </div>
      </div>

      <!-- Divider -->
      <div class="mini-divider">
        <span></span><span class="diamond"></span><span></span>
      </div>

      <!-- Passenger summary -->
      <p class="summary">
        {{ summary }}
      </p>
    </div>
  </Transition>
</template>

<script setup>
import { computed, ref, watch, nextTick } from 'vue'

const props = defineProps({
  result: { type: Object, default: null }   // { probability, inputs }
})

const animated = ref(false)

const survived = computed(() => props.result?.probability > 0.5)
const pct      = computed(() => props.result
  ? (props.result.probability * 100).toFixed(1)
  : 0)

const CLASS_LABELS     = ['', '头等舱', '二等舱', '三等舱']
const SEX_LABELS       = ['男性', '女性']
const EMBARKED_LABELS  = ['瑟堡', '皇后镇', '南安普顿']

const summary = computed(() => {
  if (!props.result) return ''
  const { pclass, sex, age, sibsp, parch, fare, embarked } = props.result.inputs
  return `${age} 岁${SEX_LABELS[sex]}乘客，乘坐${CLASS_LABELS[pclass]}，`
    + `在${EMBARKED_LABELS[embarked]}登船，票价 £${Number(fare).toFixed(2)}，`
    + `同行家属 ${sibsp + parch} 人。`
})

// Trigger bar animation after mount
watch(() => props.result, async () => {
  animated.value = false
  await nextTick()
  setTimeout(() => { animated.value = true }, 60)
})
</script>

<style scoped>
.result-panel {
  margin-top: 28px;
  border-radius: 4px;
  padding: 28px 24px;
  text-align: center;
  border: 1px solid;
}

.survived {
  background: rgba(122,184,122,.07);
  border-color: rgba(122,184,122,.3);
}
.perished {
  background: rgba(74,106,165,.07);
  border-color: rgba(74,106,165,.3);
}

.icon { font-size: 2.4rem; margin-bottom: 10px; }

.verdict {
  font-family: 'Playfair Display', serif;
  font-size: 1.55rem;
  letter-spacing: .1em;
}
.survived .verdict { color: #9dd49d; }
.perished .verdict { color: #7aaed8; }

.prob-text {
  font-style: italic;
  color: var(--cream);
  opacity: .75;
  font-size: .95rem;
  margin: 6px 0 16px;
}

/* Bar */
.bar-track {
  height: 4px;
  background: rgba(255,255,255,.08);
  border-radius: 2px;
  max-width: 300px;
  margin: 0 auto 18px;
  overflow: hidden;
}
.bar-fill {
  height: 100%;
  border-radius: 2px;
  transition: width 1.1s cubic-bezier(.22,.61,.36,1);
}

/* Mini divider */
.mini-divider {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-bottom: 14px;
}
.mini-divider span:not(.diamond) {
  height: 1px;
  width: 60px;
  background: rgba(201,168,76,.25);
}
.diamond {
  width: 5px; height: 5px;
  background: var(--gold);
  transform: rotate(45deg);
  opacity: .5;
}

.summary {
  font-size: .88rem;
  color: var(--cream);
  opacity: .6;
  font-style: italic;
  max-width: 380px;
  margin: 0 auto;
}

/* Transition (defined globally but scoped variant) */
.fade-enter-active { transition: opacity .4s ease, transform .4s ease; }
.fade-enter-from   { opacity: 0; transform: translateY(14px); }
</style>
