<template>
  <span
      role="button" tabindex="0"
      class="inline-flex items-center justify-center size-6 mt-1 rounded-xs text-muted hover:text-default cursor-grab active:cursor-grabbing select-none"
      title="Drag to reorder, or press Alt+Arrow Up / Alt+Arrow Down"
      aria-label="Drag to reorder, or press Alt+Arrow Up / Alt+Arrow Down"
      @keydown.alt.up.prevent="emit('move', -1)"
      @keydown.alt.down.prevent="emit('move', 1)"
  >
    <UIcon name="i-solar:grip-vertical-linear" class="size-5"/>
  </span>
</template>

<script setup lang="ts">
// a span, not a button: form controls do not start a native drag in every browser.
// it must stay the single root: otherwise data-drag-handle, set here by the list, would not reach it.
const emit = defineEmits(['move'])
</script>
