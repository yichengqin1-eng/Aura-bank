<template>
  <div class="toast-stack">
    <transition-group name="toast">
      <div
        v-for="toast in toasts"
        :key="toast.id"
        class="toast-card glass"
        :class="`toast-${toast.type}`"
      >
        <i :class="iconClass(toast.type)"></i>
        <span>{{ toast.message }}</span>
      </div>
    </transition-group>
  </div>
</template>

<script setup>
defineProps({
  toasts: {
    type: Array,
    default: () => [],
  },
});

function iconClass(type) {
  if (type === 'error') return 'fa-solid fa-circle-exclamation';
  if (type === 'success') return 'fa-solid fa-circle-check';
  return 'fa-solid fa-circle-info';
}
</script>
