<script setup lang="ts">
import { UTag } from '@uilo/kit-tag';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">语义类型</h3>
      <div class="tag-row">
        <UTag>默认</UTag>
        <UTag variant="brand">品牌</UTag>
        <UTag variant="info">进行中</UTag>
        <UTag variant="success">已发布</UTag>
        <UTag variant="warning">待审核</UTag>
        <UTag variant="danger">失败</UTag>
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">尺寸</h3>
      <div class="tag-row">
        <UTag size="sm" variant="brand">小尺寸</UTag>
        <UTag variant="brand">中尺寸</UTag>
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
