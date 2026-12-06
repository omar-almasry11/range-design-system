<template>
  <FilterItemSelected label="Clear All" @click="emits('clearAll')" />
</template>
<script lang="ts" setup>
import FilterItemSelected from './FilterItemSelected.vue';

const emits = defineEmits(['clearAll'])
</script>
