<script setup lang="ts">
import AwardsCategoryCard, {
  type AwardsCategory,
} from './AwardsCategoryCard.vue'

/** The awards pillars as cards, 12px apart, the first one open. */
withDefaults(defineProps<{ categories?: AwardsCategory[] }>(), {
  categories: () => [],
})
</script>

<template>
  <div class="flex flex-col gap-sp-sm">
    <AwardsCategoryCard
      v-for="(category, index) in categories"
      :key="category.id"
      v-bind="category"
      :open="index === 0"
    />
  </div>
</template>
