<script setup lang="ts">
import FoundationPage from './FoundationPage.vue'
import TokenTable from './docs/TokenTable.vue'
import { colourGroups, tokenValue } from './tokens'

const groups = colourGroups.map((group) => ({
  ...group,
  rows: group.tokens.map((token) => ({
    token: token.name,
    cssVar: `--color-${token.name}`,
    classes: [`bg-${token.name}`, `text-${token.name}`, `border-${token.name}`],
    value: tokenValue(`color-${token.name}`),
    use: token.usage,
  })),
}))
</script>

<template>
  <FoundationPage title="Palette">
    <template #lead>
      Range is ink on paper. One near-black, one warm cream and a short run of
      greys leave the colour to the photography. This page lists every colour
      the site has; Applying color shows which one to reach for.
    </template>

    <section
      v-for="group in groups"
      :key="group.title"
      class="foundation-section"
    >
      <h2 class="foundation-h2">{{ group.title }}</h2>
      <p class="foundation-text">{{ group.description }}</p>
      <TokenTable :rows="group.rows" :caption="`${group.title} colours`">
        <template #sample="{ row }">
          <span
            class="ds-sample"
            :style="{ background: `var(${row.cssVar})` }"
          />
        </template>
      </TokenTable>
    </section>

    <section class="foundation-section">
      <h2 class="foundation-h2">How the palette is built</h2>
      <ul class="ds-principles">
        <li>
          <strong>Photography carries the colour</strong>
          <span>
            The interface stays neutral so a guide to Lisbon looks like Lisbon.
            A new hue competes with every image on the page.
          </span>
        </li>
        <li>
          <strong>One ink</strong>
          <span>
            Primary is text, rules, icons and buttons. There is no separate link
            or brand colour to keep in step with it.
          </span>
        </li>
        <li>
          <strong>Greys have jobs</strong>
          <span>
            Each neutral step does one thing: a background, a hairline, a field
            border, secondary text. Pick by job, not by how dark it looks.
          </span>
        </li>
        <li>
          <strong>Campaign palettes stay put</strong>
          <span>
            The awards colours belong to the awards pages. A campaign can have
            its own palette without changing the brand’s.
          </span>
        </li>
      </ul>
    </section>
  </FoundationPage>
</template>
