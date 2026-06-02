<template>
  <div class="w-full">
    <!-- Label -->
    <label v-if="label" :for="id" class="label">
      {{ label }}
      <span v-if="required" class="text-danger-500">*</span>
    </label>

    <!-- Input wrapper -->
    <div class="relative">
      <!-- Prefix icon -->
      <div
        v-if="prefixIcon"
        class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
      >
        <Icon :name="prefixIcon" class="w-5 h-5" />
      </div>

      <!-- Input -->
      <input
        :id="id"
        v-model="model"
        :type="type"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        :required="required"
        :class="inputClasses"
        @blur="$emit('blur', $event)"
        @focus="$emit('focus', $event)"
        @input="$emit('input', $event)"
      />

      <!-- Suffix icon / clear button -->
      <div
        v-if="suffixIcon || clearable"
        class="absolute right-3 top-1/2 -translate-y-1/2"
      >
        <button
          v-if="clearable && model"
          type="button"
          @click="model = ''"
          class="text-gray-400 hover:text-gray-600 p-1"
        >
          <Icon name="heroicons:x-mark" class="w-4 h-4" />
        </button>
        <Icon
          v-else-if="suffixIcon"
          :name="suffixIcon"
          class="w-5 h-5 text-gray-400"
        />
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
interface Props {
  modelValue?: string | number
  label?: string
  type?: string
  placeholder?: string
  disabled?: boolean
  readonly?: boolean
  required?: boolean
  error?: string
  helpText?: string
  prefixIcon?: string
  suffixIcon?: string
  clearable?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  type: 'text',
  placeholder: '',
  disabled: false,
  readonly: false,
  required: false,
  clearable: false,
})

const emit = defineEmits(['update:modelValue', 'blur', 'focus', 'input'])

const model = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})

const id = computed(() => `input-${Math.random().toString(36).substr(2, 9)}`)

const inputClasses = computed(() => {
  const classes = ['input']

  if (props.error) {
    classes.push('input-error')
  }

  if (props.prefixIcon) {
    classes.push('pl-10')
  }

  if (props.suffixIcon || props.clearable) {
    classes.push('pr-10')
  }

  return classes.join(' ')
})
</script>