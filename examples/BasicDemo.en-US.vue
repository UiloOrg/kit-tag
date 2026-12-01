<script setup lang="ts">
import { UTag } from '@uilo/kit-tag';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Semantic variants</h3>
      <div class="tag-row">
        <UTag>Default</UTag>
        <UTag variant="brand">Brand</UTag>
        <UTag variant="info">In progress</UTag>
        <UTag variant="success">Published</UTag>
        <UTag variant="warning">In review</UTag>
        <UTag variant="danger">Failed</UTag>
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Sizes</h3>
      <div class="tag-row">
        <UTag size="sm" variant="brand">Small</UTag>
        <UTag variant="brand">Medium</UTag>
      </div>
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-4);
}

.demo-item {
  display: grid;
  gap: var(--uilo-space-2);
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.tag-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-2);
}
</style>
