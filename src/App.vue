<template>
  <div class="page-wrap">

    <!-- ── Header ──────────────────────────────── -->
    <header>
      <div class="crest">⚓</div>
      <div class="divider">
        <span class="line"></span>
        <span class="diamond"></span>
        <span class="line rev"></span>
      </div>
      <h1>泰坦尼克号<br/>生存预测器</h1>
      <p class="subtitle">R.M.S. Titanic · April 15, 1912</p>
      <StatusBadge :status="status" />
    </header>

    <!-- ── Prediction Card ──────────────────────── -->
    <div class="card">
      <p class="section-title">乘客信息</p>

      <div class="form-grid">
        <FormField id="pclass" label="舱位等级" type="select"
          v-model="form.pclass" :options="pcOpts" />

        <FormField id="sex" label="性别" type="select"
          v-model="form.sex" :options="sexOpts" />

        <FormField id="age" label="年龄" type="number"
          v-model="form.age" :min="1" :max="100" />

        <FormField id="fare" label="票价 (£)" type="number"
          v-model="form.fare" :min="0" :step="0.01" />

        <FormField id="sibsp" label="兄弟姐妹 / 配偶数" type="number"
          v-model="form.sibsp" :min="0" :max="10" />

        <FormField id="parch" label="父母 / 子女数" type="number"
          v-model="form.parch" :min="0" :max="10" />

        <FormField id="embarked" label="登船港口" type="select"
          v-model="form.embarked" :options="embOpts" class="full" />
      </div>

      <!-- Submit button -->
      <div class="btn-wrap">
        <button class="btn-predict" @click="handlePredict" :disabled="status !== 'ready' || predicting">
          <span>{{ predicting ? '预测中…' : '⚓ 预测命运' }}</span>
        </button>
      </div>

      <!-- Error toast -->
      <Transition name="fade">
        <div v-if="errorText" class="error-msg">{{ errorText }}</div>
      </Transition>

      <!-- Result -->
      <ResultPanel :result="result" />
    </div>

    <!-- ── Footer ───────────────────────────────── -->
    <footer>
      PyTorch 神经网络 · 导出为 ONNX · 在浏览器中本地运行
    </footer>

  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import StatusBadge from './components/StatusBadge.vue'
import FormField   from './components/FormField.vue'
import ResultPanel from './components/ResultPanel.vue'
import { useOnnxModel } from './composables/useOnnxModel.js'

// ── Model ──────────────────────────────────────────
const { status, loadModel, predict } = useOnnxModel()
onMounted(() => loadModel())

// ── Form State ─────────────────────────────────────
const form = reactive({
  pclass:   3,
  sex:      0,
  age:      30,
  fare:     32.20,
  sibsp:    0,
  parch:    0,
  embarked: 2
})

// ── Select Options ─────────────────────────────────
const pcOpts  = [
  { value: 1, label: '一等舱' },
  { value: 2, label: '二等舱' },
  { value: 3, label: '三等舱' }
]
const sexOpts = [
  { value: 0, label: '男' },
  { value: 1, label: '女' }
]
const embOpts = [
  { value: 0, label: '瑟堡 (C)' },
  { value: 1, label: '皇后镇 (Q)' },
  { value: 2, label: '南安普顿 (S)' }
]

// ── Prediction ─────────────────────────────────────
const result    = ref(null)
const predicting = ref(false)
const errorText  = ref('')

async function handlePredict() {
  if (status.value !== 'ready') return
  predicting.value = true
  errorText.value  = ''
  try {
    const probability = await predict({ ...form })
    result.value = { probability, inputs: { ...form } }
  } catch (e) {
    errorText.value = '预测失败：' + e.message
  } finally {
    predicting.value = false
  }
}
</script>

<style scoped>
/* ─── Page wrap ──────────────────────────────────── */
.page-wrap {
  position: relative;
  z-index: 1;
  max-width: 680px;
  margin: 0 auto;
  padding: 52px 24px 80px;
}

/* ─── Header ─────────────────────────────────────── */
header { text-align: center; margin-bottom: 48px; }

.crest {
  font-size: 2.8rem;
  line-height: 1;
  margin-bottom: 10px;
  animation: bob 4s ease-in-out infinite;
}
@keyframes bob {
  0%,100% { transform: translateY(0); }
  50%      { transform: translateY(-7px); }
}

.divider {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-bottom: 14px;
}
.line {
  height: 1px; width: 80px;
  background: linear-gradient(to right, transparent, var(--gold));
}
.line.rev { background: linear-gradient(to left, transparent, var(--gold)); }
.diamond {
  width: 6px; height: 6px;
  background: var(--gold);
  transform: rotate(45deg);
}

h1 {
  font-family: 'Playfair Display', Georgia, serif;
  font-size: clamp(2rem, 6vw, 2.9rem);
  font-weight: 700;
  letter-spacing: .04em;
  line-height: 1.1;
  color: var(--ivory);
}

.subtitle {
  font-style: italic;
  font-size: .95rem;
  color: var(--gold);
  letter-spacing: .12em;
  text-transform: uppercase;
  margin-top: 8px;
}

/* ─── Card ───────────────────────────────────────── */
.card {
  background: linear-gradient(135deg,
    rgba(21,35,56,.92) 0%,
    rgba(10,20,36,.96) 100%);
  border: 1px solid rgba(201,168,76,.22);
  border-radius: 4px;
  padding: 36px;
  box-shadow:
    0 0 0 1px rgba(201,168,76,.05),
    0 12px 48px rgba(0,0,0,.55),
    inset 0 1px 0 rgba(201,168,76,.08);
  position: relative;
  overflow: hidden;
}

/* Corner ornaments */
.card::before, .card::after {
  content: '';
  position: absolute;
  width: 28px; height: 28px;
  border-color: rgba(201,168,76,.28);
  border-style: solid;
}
.card::before { top: 10px;    left: 10px;  border-width: 1px 0 0 1px; }
.card::after  { bottom: 10px; right: 10px; border-width: 0 1px 1px 0; }

.section-title {
  font-family: 'Playfair Display', serif;
  font-size: .72rem;
  letter-spacing: .22em;
  text-transform: uppercase;
  color: var(--gold);
  margin-bottom: 22px;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(201,168,76,.18);
}

/* ─── Form Grid ──────────────────────────────────── */
.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}
.full { grid-column: 1 / -1; }

/* ─── Button ─────────────────────────────────────── */
.btn-wrap { margin-top: 30px; text-align: center; }

.btn-predict {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: transparent;
  border: 1px solid var(--gold);
  color: var(--gold);
  font-family: 'Playfair Display', serif;
  font-size: 1rem;
  letter-spacing: .15em;
  text-transform: uppercase;
  padding: 12px 42px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: color .3s;
}
.btn-predict::before {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--gold);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform .35s cubic-bezier(.77,0,.175,1);
  z-index: 0;
}
.btn-predict:not(:disabled):hover::before { transform: scaleX(1); }
.btn-predict:not(:disabled):hover { color: var(--navy); }
.btn-predict span { position: relative; z-index: 1; }
.btn-predict:disabled {
  opacity: .45;
  cursor: not-allowed;
}

/* ─── Error ──────────────────────────────────────── */
.error-msg {
  margin-top: 14px;
  padding: 10px 14px;
  border: 1px solid rgba(201,112,112,.4);
  border-radius: 2px;
  color: #e09090;
  font-size: .88rem;
  text-align: center;
}

/* ─── Footer ─────────────────────────────────────── */
footer {
  text-align: center;
  margin-top: 36px;
  font-size: .78rem;
  color: var(--cream);
  opacity: .3;
  letter-spacing: .08em;
}

/* ─── Responsive ─────────────────────────────────── */
@media (max-width: 480px) {
  .form-grid { grid-template-columns: 1fr; }
  .full { grid-column: 1; }
  .card { padding: 24px 18px; }
}

/* fade transition */
.fade-enter-active, .fade-leave-active { transition: opacity .3s, transform .3s; }
.fade-enter-from { opacity: 0; transform: translateY(8px); }
.fade-leave-to   { opacity: 0; }
</style>
