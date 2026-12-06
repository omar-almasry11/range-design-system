<script setup lang="ts">
import BrandLogo from '../BrandLogo.vue'
import type { BrandLogoMark } from '../BrandLogo.vue'
import FoundationPage from './FoundationPage.vue'

const marks: {
  mark: BrandLogoMark
  name: string
  use: string
  inverts: boolean
}[] = [
  {
    mark: 'range',
    name: 'Range wordmark',
    use: 'The header and the footer.',
    inverts: true,
  },
  {
    mark: 'by-ensemble',
    name: '“by ensemble” lockup',
    use: 'Sits beside the Range wordmark.',
    inverts: true,
  },
  {
    mark: 'ensemble',
    name: 'Ensemble wordmark',
    use: 'Inside the Ensemble Exclusive pill.',
    inverts: true,
  },
  {
    mark: 'ensemble-exclusive-seal',
    name: 'Ensemble Exclusive seal',
    use: 'Marks exclusive amenities. Fixed black and white artwork.',
    inverts: false,
  },
]
</script>

<template>
  <FoundationPage title="Logos">
    <template #lead>
      The brand marks the site draws, all through one component,
      <code>BrandLogo</code>. The artwork is copied from the source SVGs and is
      never redrawn, recoloured or stretched.
    </template>

    <section class="foundation-section">
      <h2 class="foundation-h2">The marks</h2>
      <p class="foundation-text">
        Pick a mark with the <code>mark</code> prop. On a dark background use
        <code>inverted</code> for a white fill. Size a mark with a width or
        height class and let the other dimension follow.
      </p>
      <div class="mt-6 grid gap-4 scr-768:grid-cols-2">
        <div
          v-for="item in marks"
          :key="item.mark"
          class="foundation-card overflow-hidden"
        >
          <div
            class="grid"
            :class="item.inverts ? 'grid-cols-2' : 'grid-cols-1'"
          >
            <div class="flex h-36 items-center justify-center bg-white p-6">
              <BrandLogo :mark="item.mark" />
            </div>
            <div
              v-if="item.inverts"
              class="flex h-36 items-center justify-center bg-primary p-6"
            >
              <BrandLogo :mark="item.mark" inverted />
            </div>
          </div>
          <div class="border-t border-neutral-300 p-4">
            <p class="m-0 text-base font-medium">{{ item.name }}</p>
            <p class="m-0 mt-1 text-sml leading-[1.4] font-light">
              {{ item.use }}
            </p>
            <p class="foundation-code m-0 mt-2">
              &lt;BrandLogo mark="{{ item.mark }}" /&gt;
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="foundation-section">
      <h2 class="foundation-h2">Accessible names</h2>
      <p class="foundation-text">
        A mark announces its own name to screen readers. Where text beside it
        already says the same thing, such as the seal next to an “Exclusive
        Amenities” heading, pass <code>decorative</code> so it is not read
        twice. Props and live controls are on the
        <code>Content/BrandLogo</code> page.
      </p>
    </section>
  </FoundationPage>
</template>
