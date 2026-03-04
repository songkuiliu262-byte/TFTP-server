// src/composables/useOnnxModel.js
import { ref } from 'vue'
import * as ort from 'onnxruntime-web'

// Preprocessing statistics (must match training data)
const STATS = {
  age:  { mean: 29.7, std: 14.5 },
  fare: { mean: 32.2, std: 49.7 }
}

function standardize(value, mean, std) {
  return (value - mean) / std
}

export function useOnnxModel() {
  const session   = ref(null)
  const status    = ref('loading')   // 'loading' | 'ready' | 'error'
  const errorMsg  = ref('')

  async function loadModel() {
    try {
      status.value = 'loading'
      session.value = await ort.InferenceSession.create(
        '/titanic_model.onnx',
        { executionProviders: ['wasm'] }
      )
      status.value = 'ready'
    } catch (e) {
      status.value = 'error'
      errorMsg.value = e.message
      console.error('Failed to load ONNX model:', e)
    }
  }

  async function predict(inputs) {
    if (!session.value) throw new Error('Model not loaded')

    const { pclass, sex, age, sibsp, parch, fare, embarked } = inputs

    const stdAge  = standardize(age,  STATS.age.mean,  STATS.age.std)
    const stdFare = standardize(fare, STATS.fare.mean, STATS.fare.std)

    const data = new Float32Array([pclass, sex, stdAge, sibsp, parch, stdFare, embarked])
    const tensor = new ort.Tensor('float32', data, [1, 7])

    const feeds   = { [session.value.inputNames[0]]: tensor }
    const results = await session.value.run(feeds)
    const prob    = results[session.value.outputNames[0]].data[0]

    return prob
  }

  return { status, errorMsg, loadModel, predict }
}
