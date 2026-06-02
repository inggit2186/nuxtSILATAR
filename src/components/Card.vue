<template>
  <div :class="cardClasses">
    <!-- Header -->
    <div v-if="title || $slots.header" class="card-header">
      <slot name="header">
        <div class="flex items-center justify-between">
          <h3 class="font-semibold text-gray-800">{{ title }}</h3>
          <slot name="header-action" />
        </div>
        <p v-if="subtitle" class="text-sm text-gray-500 font-normal mt-1">
          {{ subtitle }}
        </p>
      </slot>
    </div>

    <!-- Body -->
    <div :class="bodyClass">
      <slot />
    </div>

    <!-- Footer -->
    <div v-if="$slots.footer" class="card-footer">
      <slot name="footer" />
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  title?: string
  subtitle?: string
  hoverable?: boolean
  noPadding?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  hoverable: false,
  noPadding: false,
})

const cardClasses = computed(() => {
  const classes = props.hoverable ? 'card-hover' : 'card'
  return classes
})

const bodyClass = computed(() => {
  if (props.noPadding) return 'p-0'
  return 'card-body'
})
</script>