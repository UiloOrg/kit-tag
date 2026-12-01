<script setup lang="ts">
import { ref } from 'vue';

import { UTag } from '@uilo/kit-tag';

const tags = ref(['前端', '设计系统', '可访问性']);
const clicked = ref('');

const remove = (tag: string): void => {
  tags.value = tags.value.filter((item) => item !== tag);
};
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">可关闭</h3>
      <div class="tag-row">
        <UTag
          v-for="tag in tags"
          :key="tag"
          closable
          :close-label="`移除 ${tag}`"
          @close="remove(tag)"
        >
          {{ tag }}
        </UTag>
        <span v-if="tags.length === 0" class="hint">已全部移除</span>
      </div>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">可点击</h3>
      <div class="tag-row">
        <UTag variant="brand" clickable @click="clicked = '品牌'">品牌</UTag>
        <UTag variant="info" clickable @click="clicked = '进行中'">进行中</UTag>
        <UTag clickable disabled>禁用</UTag>
        <span v-if="clicked" class="hint">已选择：{{ clicked }}</span>
      </div>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">外观</h3>
      <div class="tag-row">
        <UTag variant="success" round>胶囊</UTag>
        <UTag variant="warning" :bordered="false">无边框</UTag>
        <UTag variant="brand">
          <template #icon>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M8 2v12M2 8h12" stroke-linecap="round" />
            </svg>
          </template>
          新建
        </UTag>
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

.hint {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
