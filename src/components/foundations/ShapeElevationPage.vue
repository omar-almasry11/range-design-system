<script setup lang="ts">
import FoundationPage from './FoundationPage.vue'
import TokenTable from './docs/TokenTable.vue'
import { radii, shadows, tokenValue } from './tokens'

const corners = radii.map(([name, roundedClass, use]) => ({
  token: name,
  cssVar: `--radius-${name}`,
  classes: [roundedClass],
  value: tokenValue(`radius-${name}`),
  use,
}))

const elevations = shadows.map(([name, shadowClass, use]) => ({
  token: name,
  cssVar: `--shadow-${name}`,
  classes: [shadowClass],
  value: tokenValue(`shadow-${name}`),
  use,
}))
</script>

<template>
  <FoundationPage title="Shape & elevation">
    <template #lead>
      Range is square and flat. Photographs keep their corners and sit on the
      page, not above it. Rounding and shadow are saved for the things you can
      press or that float.
    </template>

    <section class="foundation-section">
      <h2 class="foundation-h2">Radius</h2>
      <p class="foundation-text">
        A corner says what a thing is: square for content, round for a control.
        The radius grows with the size of what it rounds.
      </p>
      <TokenTable :rows="corners" caption="Corner radii">
        <template #sample="{ row }">
          <span
            class="block size-12 border border-neutral-400 bg-accent"
            :class="row.classes?.[0]"
          />
        </template>
      </TokenTable>
    </section>

    <section class="foundation-section">
      <h2 class="foundation-h2">Shadow</h2>
      <p class="foundation-text">
        There is one shadow. Depth on a Range page comes from photography and a
        change of surface; a shadow only marks something that sits on top of the
        page.
      </p>
      <TokenTable :rows="elevations" caption="Shadows">
        <template #sample="{ row }">
          <span
            class="m-2 block size-12 rounded-brd-sm bg-white"
            :class="row.classes?.[0]"
          />
        </template>
      </TokenTable>
    </section>
  </FoundationPage>
</template>
