<template>
  <div class="app-icon">
    <component
      :data="data"
      :is="illustrationComponent || iconComponent"
      :style="dynamicStyle"
    />
  </div>
</template>
<script lang="ts" setup>
import { onMounted, ref, Ref, computed } from 'vue'
import { DynamicIconI } from './DynamicIconsInterfaces'
import { illustrationsMap, iconsMap } from './DynamicIconsMap'

const props = defineProps<{
  data: DynamicIconI
}>()

const iconName: Ref<string> = ref(props.data.iconName)
const illustrationComponent = illustrationsMap[iconName.value]
const iconComponent = iconsMap[iconName.value]

const dynamicStyle = computed(() => {
  const style: { [key: string]: string } = {}

  if (props.data.height) {
    style.height = `${props.data.height}px`
  }

  if (props.data.width) {
    style.width = `${props.data.width}px`
  }

  return style
})

onMounted(() => {})
</script>
