<script lang="ts" setup>
import { onMounted, watch, nextTick, getCurrentInstance, computed } from 'vue'
import DynamicIcon from '../internal/DynamicIcon/DynamicIcon.vue'

export interface AccordionItemData {
  title: string
  /** Required in the default variant; omit when using variant="simple" */
  icon?: string
  /** Rendered with v-html when no default slot is provided */
  content?: string
  /** Domain-specific data exposed through the scoped slot */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  sectionData?: any
}

const props = withDefaults(
  defineProps<{
    items: AccordionItemData[]
    /**
     * default — shows section icons, first panel open, content indented to 4/5 width.
     * simple  — no section icons, all panels start closed, full-width content.
     *           Used for terms & conditions style accordions.
     */
    variant?: 'default' | 'simple'
    /**
     * Heading level for the default variant title wrapper.
     * Use 'h3' when the accordion sits under an existing h2 on the page.
     */
    headingLevel?: 'h2' | 'h3'
  }>(),
  {
    variant: 'default',
    headingLevel: 'h2',
  },
)

// The vertical stroke of the "+": it collapses to leave a "−" while Preline
// marks the panel open (`.hs-accordion.active`).
const INDICATOR_VERTICAL =
  'origin-center transition-transform duration-moderate ease-[ease] [transform-box:fill-box] motion-reduce:transition-none in-[.hs-accordion.active]:[transform:scaleY(0)]'

// The heading element's own font (it sets the line the toggle sits on).
const HEADING: Record<'h2' | 'h3', string> = {
  h2: 'font-primary text-4xl',
  h3: 'font-primary scr-320:text-[1.125rem] scr-768:text-2xl',
}

const isSimple = computed(() => props.variant === 'simple')

// Unique prefix per instance so IDs don't clash when multiple Accordions are on the same page
const uid = `acc-${getCurrentInstance()?.uid ?? Date.now()}`

const numbersMap = [
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
  'nine',
  'ten',
]

const headingId = (index: number) => `hs-${uid}-heading-${numbersMap[index]}`
const collapseId = (index: number) => `hs-${uid}-collapse-${numbersMap[index]}`

// In the default variant the first panel starts open; in simple all start closed.
const isInitiallyActive = (index: number) => !isSimple.value && index === 0

onMounted(() => {
  window.HSStaticMethods?.autoInit()
})

watch(
  () => props.items,
  async () => {
    await nextTick()
    window.HSStaticMethods?.autoInit()
  },
)
</script>

<template>
  <div class="hs-accordion-group w-full">
    <div v-for="(item, index) in items" :key="index">
      <div
        :id="headingId(index)"
        :class="`hs-accordion ${isInitiallyActive(index) ? 'active' : ''}`"
      >
        <!-- ── Default variant button (with section icon, absolute +/−) ── -->
        <component
          :is="headingLevel"
          v-if="!isSimple"
          class="m-0"
          :class="HEADING[headingLevel]"
        >
          <button
            class="hs-accordion-toggle relative inline-flex w-full items-center justify-start gap-x-sp-l rounded-none border-t-0 border-r-0 border-b border-l-0 border-solid border-black bg-white px-0 py-sp-sm text-start type-heading-2 text-primary outline-0 hover:border-b-primary hover:bg-white hover:text-primary disabled:pointer-events-none disabled:opacity-50 max-scr-1024:gap-x-sp-2xs hs-accordion-active:text-primary [&_svg]:stroke-[1.5px]"
            :aria-expanded="isInitiallyActive(index) ? 'true' : 'false'"
            :aria-controls="collapseId(index)"
          >
            <DynamicIcon
              class="stroke-[1.5px]"
              :data="{ iconName: item.icon, iconColor: 'black' }"
            />

            <span
              data-part="title"
              class="m-0 min-w-0 flex-1 text-start [font:inherit]"
              >{{ item.title }}</span
            >

            <span
              class="absolute right-0 flex-none -translate-y-1 pr-sp-ml max-scr-1024:pr-sp-s"
              aria-hidden="true"
            >
              <span class="relative block size-4">
                <svg
                  class="absolute inset-0 block size-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M5 12H19"
                    stroke="var(--color-primary)"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    :class="INDICATOR_VERTICAL"
                    d="M12 5V19"
                    stroke="var(--color-primary)"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </span>
            </span>
          </button>
        </component>

        <!-- ── Simple variant button (no section icon, border-b, inline +/−) ── -->
        <component
          :is="headingLevel"
          v-else
          class="m-0"
          :class="HEADING[headingLevel]"
        >
          <button
            class="hs-accordion-toggle inline-flex w-full items-center justify-start gap-x-sp-l rounded-none border-t-0 border-r-0 border-b border-l-0 border-solid border-primary bg-white px-0 py-sp-sm text-start type-heading-2 text-primary outline-0 hover:border-b-primary hover:bg-white hover:text-primary disabled:pointer-events-none disabled:opacity-50 hs-accordion-active:text-primary [&_svg]:stroke-[1.5px]"
            :aria-expanded="isInitiallyActive(index) ? 'true' : 'false'"
            :aria-controls="collapseId(index)"
          >
            <span
              data-part="title"
              class="m-0 min-w-0 flex-1 text-start [font:inherit]"
              >{{ item.title }}</span
            >

            <span class="ml-auto size-4 flex-none" aria-hidden="true">
              <span class="relative ml-auto block size-4">
                <svg
                  class="absolute inset-0 block size-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M5 12H19"
                    stroke="var(--color-primary)"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    :class="INDICATOR_VERTICAL"
                    d="M12 5V19"
                    stroke="var(--color-primary)"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </span>
            </span>
          </button>
        </component>

        <div
          :id="collapseId(index)"
          :class="[
            'hs-accordion-content w-full overflow-hidden transition-[height] duration-moderate [&_p]:type-button [&_p]:leading-body [&_strong]:font-medium',
            !isInitiallyActive(index) ? 'hidden' : '',
          ]"
          role="region"
          :aria-labelledby="headingId(index)"
        >
          <!-- Default: indented 4/5-width panel  -->
          <div
            v-if="!isSimple"
            class="hs-accordion-content-inner py-sp-ml type-button leading-body text-primary scr-320:w-full scr-320:px-sp-ml scr-1024:w-4/5 scr-1024:px-0 scr-1024:pl-[107px] [&_p]:mt-[1rem]! [&_p]:mb-[1.5rem]! [&_p]:text-[18px]! [&_p]:leading-[25px]!"
          >
            <slot :item="item" :index="index">
              <div
                class="[&_a:not(:has(>*)):hover]:underline [&_a:not(:has(>*)):hover]:decoration-1"
                v-html="item.content"
              />
            </slot>
          </div>

          <!-- Simple: full-width panel, outer container provides side padding -->
          <div
            v-else
            class="hs-accordion-content-inner w-full py-sp-ml type-button leading-body text-primary [&_p]:mt-[1rem]! [&_p]:mb-[1.5rem]! [&_p]:text-[18px]! [&_p]:leading-[25px]!"
          >
            <slot :item="item" :index="index">
              <div
                class="[&_a:not(:has(>*)):hover]:underline [&_a:not(:has(>*)):hover]:decoration-1"
                v-html="item.content"
              />
            </slot>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
