<template>
  <div class="w-full">
    <!-- Label -->
    <label v-if="label" :for="id" class="label">
      {{ label }}
      <span v-if="required" class="text-danger-500">*</span>
    </label>

    <!-- Select -->
    <div class="relative">
      <select
        :id="id"
        v-model="model"
        :disabled="disabled"
        :required="required"
        :class="selectClasses"
      >
        <!-- Placeholder option -->
        <option v-if="placeholder" value="" disabled>
          {{ placeholder }}
        </option>

        <!-- Options -->
        <option
          v-for="option in options"
          :key="option.value"
          :value="option.value"
          :disabled="option.disabled"
        >
          {{ option.label }}
        </option>
      </select>

      <!-- Dropdown icon -->
      <div class="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
        <Icon name="heroicons:chevron-down" class="w-5 h-5 text-gray-400" />
      </div>
    </div>

    <!-- Error message -->
    <p v-if="error" class="error-text">{{ error }}</p>

    <!-- Help text -->
    <p v-else-if="helpText" class="text-sm text-gray-500 mt-1">
      {{ helpText }}
    </p>
  </div>
</template>

<script setup lang="ts">
import type { SelectOption } from '~/types'

interface Props {
  modelValue?: string | number | null
  label?: string
  placeholder?: string
  options?: SelectOption[]
  disabled?: boolean
  required?: boolean
  error?: string
  helpText?: string
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: null,
  placeholder: 'Pilih...',
  options: () => [],
  disabled: false,
  required: false,
})

const emit = defineEmits(['update:modelValue'])

const model = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})

const id = computed(() => `select-${Math.random().toString(36).substr(2, 9)}`)

const selectClasses = computed(() => {
  const classes = ['input pr-10 cursor-pointer']

  if (props.error) {
    classes.push('input-error')
  }

  return classes.join(' ')
})
</script>