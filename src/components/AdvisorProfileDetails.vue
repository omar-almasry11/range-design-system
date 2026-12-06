<script lang="ts" setup>
import { computed, ref } from 'vue'
import CtaButton from './CtaButton.vue'
import DynamicIcon from '../internal/DynamicIcon/DynamicIcon.vue'
import PillBadge from './PillBadge.vue'

export interface AdvisorHours {
  day: string
  start: string
  end: string
}

/**
 * The body of an advisor's profile: About, languages, business hours,
 * destination specialties, specialization icons and certifications (three,
 * then Show More).
 */
const props = withDefaults(
  defineProps<{
    /** HTML. */
    aboutHtml?: string
    languages?: string[]
    hours?: AdvisorHours[]
    timezone?: string
    destinations?: string[]
    /** Label and DynamicIcon name per specialization. */
    specialities?: { label: string; icon: string }[]
    certificates?: string[]
    certificatesShown?: number
  }>(),
  {
    aboutHtml: '',
    languages: () => [],
    hours: () => [],
    timezone: '',
    destinations: () => [],
    specialities: () => [],
    certificates: () => [],
    certificatesShown: 3,
  },
)

const allCertificates = ref(false)
const visibleCertificates = computed(() =>
  allCertificates.value
    ? props.certificates
    : props.certificates.slice(0, props.certificatesShown),
)
const plural = (count: number, word: string) =>
  count === 1 ? word : `${word}s`
</script>

<template>
  <div class="mx-auto flex w-full max-w-inset flex-col gap-sp-3xl text-primary">
    <!-- Figma advisor profile (627:7325): Subtitle 2 headings, Body 3 copy,
         Heading 4 specialities, certification cards in Caption 2 /
         Heading 2. -->
    <div v-if="aboutHtml" class="flex flex-col gap-sp-l">
      <h2 class="m-0 type-subtitle-2">About</h2>
      <div
        class="m-0 type-body-3 [&_a:not(:has(>*)):hover]:underline [&_a:not(:has(>*)):hover]:decoration-1"
        v-html="aboutHtml"
      />
    </div>

    <p v-if="languages.length" class="m-0 type-body-3 italic">
      <span class="not-italic"
        >{{ plural(languages.length, 'Language') }}:</span
      >
      {{ languages.join(', ') }}
    </p>

    <div v-if="hours.length" data-part="hours">
      <!-- The one Regular line in the hours block (Figma sets it in the same
           text). -->
      <p class="m-0 mb-sp-l type-body-3 font-normal">Business Hours</p>
      <p v-for="slot in hours" :key="slot.day" class="m-0 type-body-3">
        <span class="inline-block min-w-[10rem]">{{ slot.day }}</span>
        {{ slot.start }} - {{ slot.end }}
      </p>
      <p v-if="timezone" class="m-0 type-body-3">{{ timezone }}</p>
    </div>

    <div
      v-if="destinations.length || specialities.length"
      class="grid grid-cols-1 gap-sp-3xl scr-1024:grid-cols-2"
    >
      <div v-if="destinations.length">
        <h2 class="m-0 mb-sp-xl type-subtitle-2">
          {{ plural(destinations.length, 'Destination') }}
        </h2>
        <div class="flex flex-wrap gap-x-sp-ml gap-y-sp-l">
          <PillBadge
            v-for="destination in destinations"
            :key="destination"
            :label="destination"
          />
        </div>
      </div>
      <div v-if="specialities.length">
        <h2 class="m-0 mb-sp-xl type-subtitle-2">
          {{ plural(specialities.length, 'Specialization') }}
        </h2>
        <ul class="m-0 grid list-none grid-cols-3 gap-y-sp-xl p-0">
          <li
            v-for="speciality in specialities"
            :key="speciality.label"
            class="flex w-[100px] flex-col items-center text-center"
          >
            <DynamicIcon
              class="stroke-[1.5px]"
              :data="{
                iconName: speciality.icon,
                iconColor: 'var(--color-primary)',
                width: 75,
                height: 75,
              }"
            />
            <span class="pt-sp-m type-heading-4">{{ speciality.label }}</span>
          </li>
        </ul>
      </div>
    </div>

    <div
      v-if="certificates.length"
      data-part="certificates"
      class="flex flex-col gap-sp-xl"
    >
      <h2 class="m-0 type-subtitle-2">
        {{ plural(certificates.length, 'Certification') }}
      </h2>
      <ul
        class="m-0 grid list-none grid-cols-1 gap-sp-m p-0 scr-576:grid-cols-2 scr-1024:grid-cols-3"
      >
        <li
          v-for="certificate in visibleCertificates"
          :key="certificate"
          data-part="certificate"
          class="flex aspect-square flex-col gap-sp-m rounded-brd-sm bg-primary p-sp-l text-white"
        >
          <span class="flex items-center gap-sp-s type-caption-2">
            <DynamicIcon
              class="stroke-[1.5px]"
              :data="{
                iconName: 'ensemble-exclusive-3',
                iconColor: 'var(--color-primary)',
              }"
            />
            ENSEMBLE CERTIFICATE
          </span>
          <span class="type-heading-2">{{ certificate }}</span>
        </li>
      </ul>
      <CtaButton
        v-if="certificates.length > certificatesShown"
        class="mx-auto"
        secondary
        load-more
        @click="allCertificates = !allCertificates"
      >
        {{ allCertificates ? 'Show Less' : 'Show More' }}
      </CtaButton>
    </div>
  </div>
</template>
