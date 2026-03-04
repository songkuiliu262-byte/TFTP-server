<template>
  <div class="field">
    <label :for="id">{{ label }}</label>

    <select v-if="type === 'select'" :id="id" :value="modelValue"
            @change="$emit('update:modelValue', +$event.target.value)">
      <option v-for="opt in options" :key="opt.value" :value="opt.value">
        {{ opt.label }}
      </option>
    </select>

    <input v-else :id="id" :type="type" :value="modelValue"
           :min="min" :max="max" :step="step"
           @input="$emit('update:modelValue', +$event.target.value)" />
  </div>
</template>

<script setup>
defineProps({
  id:         { type: String,  required: true },
  label:      { type: String,  required: true },
  modelValue: { type: Number,  required: true },
  type:       { type: String,  default: 'number' },
  options:    { type: Array,   default: () => [] },
  min:        { type: Number,  default: undefined },
  max:        { type: Number,  default: undefined },
  step:       { type: Number,  default: undefined }
})
defineEmits(['update:modelValue'])
</script>

<style scoped>
.field { display: flex; flex-direction: column; gap: 6px; }

label {
  font-size: .76rem;
  letter-spacing: .1em;
  text-transform: uppercase;
  color: var(--cream);
  opacity: .65;
}

input, select {
  background: rgba(7,16,24,.65);
  border: 1px solid rgba(201,168,76,.2);
  border-radius: 2px;
  color: var(--ivory);
  font-family: 'Cormorant Garamond', serif;
  font-size: 1rem;
  padding: 9px 13px;
  outline: none;
  width: 100%;
  transition: border-color .25s, box-shadow .25s;
  -webkit-appearance: none;
}
input:focus, select:focus {
  border-color: var(--gold);
  box-shadow: 0 0 0 3px rgba(201,168,76,.12);
}

select {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath fill='%23c9a84c' d='M5 6L0 0h10z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 13px center;
  padding-right: 34px;
  cursor: pointer;
}
option { background: var(--navy); }
</style>
