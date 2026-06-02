<template>
  <Teleport to="body">
    <Transition name="toast">
      <div
        v-if="toasts.length > 0"
        class="fixed top-4 right-4 z-[100] flex flex-col gap-2 max-w-sm"
      >
        <div
          v-for="toast in toasts"
          :key="toast.id"
          class="bg-white rounded-xl shadow-lg border border-gray-100 p-4 flex items-start gap-3 animate-slide-in"
        >
          <!-- Icon -->
          <div
            class="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
            :class="iconBgClass(toast.type)"
          >
            <Icon :name="iconName(toast.type)" class="w-5 h-5" :class="iconColorClass(toast.type)" />
          </div>

          <!-- Content -->
          <div class="flex-1 min-w-0">
            <h4 class="font-medium text-gray-900 text-sm">{{ toast.title }}</h4>
            <p v-if="toast.message" class="text-sm text-gray-500 mt-0.5">
              {{ toast.message }}
            </p>
          </div>

          <!-- Close button -->
          <button
            @click="removeToast(toast.id)"
            class="text-gray-400 hover:text-gray-600 transition-colors p-1"
          >
            <Icon name="heroicons:x-mark" class="w-4 h-4" />
          </button>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
const appStore = useAppStore()
const toasts = computed(() => appStore.toasts)

const removeToast = (id: string) => {
  appStore.removeToast(id)
}

const iconName = (type: string) => {
  const icons: Record<string, string> = {
    success: 'heroicons:check-circle',
    error: 'heroicons:x-circle',
    warning: 'heroicons:exclamation-triangle',
    info: 'heroicons:information-circle',
  }
  return icons[type] || icons.info
}

const iconBgClass = (type: string) => {
  const classes: Record<string, string> = {
    success: 'bg-success-100',
    error: 'bg-danger-100',
    warning: 'bg-yellow-100',
    info: 'bg-primary-100',
  }
  return classes[type] || classes.info
}

const iconColorClass = (type: string) => {
  const classes: Record<string, string> = {
    success: 'text-success-600',
    error: 'text-danger-600',
    warning: 'text-yellow-600',
    info: 'text-primary-600',
  }
  return classes[type] || classes.info
}
</script>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}

.toast-enter-from {
  opacity: 0;
  transform: translateX(100px);
}

.toast-leave-to {
  opacity: 0;
  transform: translateX(100px);
}

.animate-slide-in {
  animation: slideIn 0.3s ease;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateX(100px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}
</style>