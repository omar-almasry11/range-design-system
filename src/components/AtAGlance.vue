<script lang="ts" setup>
import DynamicIcon from '../internal/DynamicIcon/DynamicIcon.vue'

export interface AtAGlanceItemData {
  icon: string
  label: string
  value?: string | number
}

withDefaults(
  defineProps<{
    items?: AtAGlanceItemData[]
    title?: string
    showTitle?: boolean
  }>(),
  {
    items: () => [],
    title: 'At a glance',
    showTitle: true,
  },
)
</script>

<template>
  <section
    class="flex w-full flex-col items-center text-primary"
    :aria-label="showTitle ? undefined : title"
  >
    <!-- Figma ship profile "At a glance": Caption 3 heading, Heading 3 labels,
         Subtitle 4 values. -->
    <h2
      v-if="showTitle"
      class="m-0 mb-sp-l type-caption-3 uppercase scr-1024:mb-sp-2xl"
    >
      {{ title }}
    </h2>
    <!-- One column per fact up to six, so hotels (four), cruise lines (five)
         and ships (six) each sit on a single row on desktop. Five or six
         facts don't fit across a tablet: three to a row. Two to a row on
         phones. -->
    <dl
      class="m-0 grid w-full max-w-inset grid-cols-[repeat(var(--at-a-glance-columns,4),minmax(0,1fr))] gap-sp-l max-scr-576:grid-cols-2 max-scr-576:gap-x-sp-m"
      :class="{ 'max-scr-1024:grid-cols-3': items.length > 4 }"
      :style="{
        '--at-a-glance-columns': Math.min(Math.max(items.length, 1), 6),
      }"
    >
      <!-- An odd last fact sits centred under the pairs rather than alone on
           the left. -->
      <div
        v-for="item in items"
        :key="item.label"
        class="flex min-w-0 flex-col items-center gap-sp-s text-center max-scr-576:last:odd:col-span-full"
      >
        <DynamicIcon
          class="flex size-10 scr-576:size-12 [&_svg]:size-full"
          aria-hidden="true"
          :data="{
            iconName: item.icon,
            iconColor: 'var(--color-primary)',
            width: 48,
            height: 48,
          }"
        />
        <dt class="m-0 type-heading-3" v-html="item.label" />
        <dd
          class="m-0 type-subtitle-4 [&_a:not(:has(>*)):hover]:underline [&_a:not(:has(>*)):hover]:decoration-1"
          v-html="String(item.value ?? '')"
        />
      </div>
    </dl>
  </section>
</template>
