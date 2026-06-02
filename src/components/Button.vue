<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    class="btn"
    :class="buttonClasses"
  >
    <!-- Loading spinner -->
    <span v-if="loading" class="spinner-sm mr-2" />

    <!-- Icon (left) -->
    <Icon
      v-if="icon && iconPosition === 'left' && !loading"
      :name="icon"
      class="w-5 h-5"
    />

    <!-- Default slot (text) -->
    <span v-if="$slots.default" :class="{ 'ml-2': icon && iconPosition === 'left' }">
      <slot />
    </span>

    <!-- Icon (right) -->
    <Icon
      v-if="icon && iconPosition === 'right' && !loading"
      :name="icon"
      class="w-5 h-5 ml-2"
    />
  </button>
</template>

<script setup lang="ts">
interface Props {
  type?: 'button' | 'submit' | 'reset'
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success'
  size?: 'sm' | 'md' | 'lg'
  icon?: string
  iconPosition?: 'left' | 'right'
  loading?: boolean
  disabled?: boolean
  block?: boolean
  rounded?: 'sm' | 'md' | 'lg' | 'full'
}

const props = withDefaults(defineProps<Props>(), {
  type: 'button',
  variant: 'primary',
  size: 'md',
  iconPosition: 'left',
  loading: false,
  disabled: false,
  block: false,
  rounded: 'md',
})

const buttonClasses = computed(() => {
  const classes: string[] = []

  // Variant
  const variants: Record<string, string> = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    outline: 'btn-outline',
    ghost: 'btn-ghost',
    danger: 'btn-danger',
    success: 'btn-success',
  }
  classes.push(variants[props.variant] || variants.primary)

  // Size
  const sizes: Record<string, string> = {
    sm: 'btn-sm',
    md: '',
    lg: 'btn-lg',
  }
  if (sizes[props.size]) {
    classes.push(sizes[props.size])
  }

  // Block
  if (props.block) {
    classes.push('w-full')
  }

  // Rounded
  const roundedMap: Record<string, string> = {
    sm: 'rounded-sm',
    md: 'rounded-lg',
    lg: 'rounded-xl',
    full: 'rounded-full',
  }
  classes.push(roundedMap[props.rounded] || 'rounded-lg')

  return classes.join(' ')
})
</script>