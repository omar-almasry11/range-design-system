<template>
  <section
    :class="VARIANT[variant].root"
    :aria-label="variant === 'section' ? title || undefined : undefined"
  >
    <div :class="VARIANT[variant].inner">
      <header v-if="title || subtitle" :class="VARIANT[variant].header">
        <component
          :is="headingLevel"
          v-if="title"
          :class="VARIANT[variant].title"
        >
          {{ title }}
        </component>
        <p
          v-if="subtitle"
          data-part="subtitle"
          :class="VARIANT[variant].subtitle"
        >
          {{ subtitle }}
        </p>
      </header>

      <div :class="VARIANT[variant].body">
        <HubspotFormEmbed
          ref="embedRef"
          :portal-id="portalId"
          :form-id="formId"
          :target-id="targetId"
          :skin="resolvedSkin"
          :lazy="lazy"
          :page-url-field="pageUrlField"
          @ready="(formEl) => $emit('ready', formEl)"
          @submitted="(...args) => $emit('submitted', ...args)"
        >
          <slot />
        </HubspotFormEmbed>

        <!-- Messages that sit under the form, e.g. a submit-failure alert. -->
        <slot name="after" />
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue'
import HubspotFormEmbed, { type HubspotFormSkin } from './HubspotFormEmbed.vue'

/**
 * - `quote`: outlined card with a centred serif title (Get your Quote).
 * - `panel`: outlined box, optional left-aligned title (Contact Us, the
 *   newsletter page, the static contact form).
 * - `section`: full-width white band, centred title + standfirst over a
 *   700px form column (awards nomination).
 */
export type FormPanelVariant = 'quote' | 'panel' | 'section'

const DEFAULT_SKIN: Record<FormPanelVariant, HubspotFormSkin> = {
  quote: 'quote',
  panel: 'contact',
  section: 'labelled',
}

const VARIANT: Record<
  FormPanelVariant,
  {
    root: string
    inner: string
    header: string
    title: string
    subtitle: string
    body: string
  }
> = {
  quote: {
    root: 'flex min-h-[500px] w-full flex-col items-center justify-center rounded-brd-m border border-primary p-sp-xl text-primary max-scr-1024:min-h-0 max-scr-1024:px-sp-l max-scr-1024:py-sp-xl',
    inner: 'flex w-full flex-col items-center gap-sp-xl max-scr-1024:gap-sp-l',
    header: '',
    title: 'm-0 text-center type-heading-2',
    subtitle: '',
    body: 'w-full',
  },
  panel: {
    root: 'w-full rounded-brd-m border border-primary px-sp-l py-sp-xl text-primary',
    inner: 'flex w-full flex-col items-center gap-sp-xl',
    header: 'self-start',
    // Figma Contact / CTA Form: Heading 3.
    title: 'm-0 type-heading-3',
    subtitle: '',
    body: 'flex w-full flex-col items-center gap-sp-xl',
  },
  section: {
    root: 'flex w-full scroll-mt-[100px] flex-col items-center bg-white px-sp-m py-sp-3xl scr-768:scroll-mt-[140px] scr-768:px-sp-2xl',
    inner: 'flex w-full max-w-[1114px] flex-col items-center',
    header: 'flex flex-col items-center gap-sp-m text-center',
    title: 'm-0 mb-sp-sm type-subtitle-2 text-primary scr-768:type-subtitle-1',
    subtitle: 'm-0 max-w-[684px] type-subtitle-3 text-primary',
    body: 'mt-sp-2xl w-full max-w-[700px]',
  },
}

const props = withDefaults(
  defineProps<{
    variant?: FormPanelVariant
    title?: string
    /** Standfirst under the title (`section` variant). */
    subtitle?: string
    headingLevel?: 'h2' | 'h3'
    /** HubSpot portal id. */
    portalId?: string
    /**
     * HubSpot form GUID. Leave empty to render the default slot instead —
     * your own fields (set `skin="none"`), or static preview markup.
     */
    formId?: string
    targetId?: string
    /** Field styling. Defaults per variant: quote→quote, panel→contact, section→labelled. */
    skin?: HubspotFormSkin
    lazy?: boolean
    /** Hidden HubSpot field to fill with the current page URL. */
    pageUrlField?: string
  }>(),
  {
    variant: 'quote',
    title: '',
    subtitle: '',
    headingLevel: 'h2',
    portalId: '45008460',
    formId: '',
    targetId: undefined,
    skin: undefined,
    lazy: false,
    pageUrlField: '',
  },
)

defineEmits<{
  ready: [formEl: HTMLElement | null]
  submitted: [...args: unknown[]]
}>()

const resolvedSkin = computed(() => props.skin ?? DEFAULT_SKIN[props.variant])

const embedRef = ref<InstanceType<typeof HubspotFormEmbed> | null>(null)
defineExpose({ reset: () => embedRef.value?.reset() })
</script>
