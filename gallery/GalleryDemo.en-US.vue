<script setup lang="ts">
import { UTag } from '@uilo/kit-tag';
</script>

<template>
  <div class="gallery-demo">
    <UTag variant="brand">Brand</UTag>
    <UTag variant="success">Published</UTag>
    <UTag variant="warning">In review</UTag>
  </div>
</template>

<style scoped>
.gallery-demo {
  box-sizing: border-box;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: var(--uilo-space-2);
  width: calc(180 * var(--uilo-unit));
  padding: var(--uilo-space-3);
  background: var(--uilo-color-bg-surface);
  border-radius: var(--uilo-radius-lg);
  box-shadow: var(--uilo-shadow-sm);
}

.gallery-demo > * {
  flex-shrink: 0;
}
</style>
