<script setup lang="ts">
import FoundationPage from './FoundationPage.vue'
import TokenTable from './docs/TokenTable.vue'
import { spacingRanges, spacingScale, tokenValue, toPx } from './tokens'

const steps = new Map(
  spacingScale.map(([name, widthClass, use]) => [
    name,
    {
      token: name,
      cssVar: `--spacing-${name}`,
      classes: [`p-${name}`, `gap-${name}`],
      value: `${toPx(tokenValue(`spacing-${name}`))} · ${tokenValue(`spacing-${name}`)}`,
      widthClass,
      use,
    },
  ]),
)

const ranges = spacingRanges.map((range) => ({
  ...range,
  rows: range.tokens.map((name) => steps.get(name)!),
}))
</script>

<template>
  <FoundationPage title="Spacing">
    <template #lead>
      Twelve steps, from 4px to 160px. White space is how a Range page tells you
      what belongs together and where a new subject starts, so every gap comes
      from this scale.
    </template>

    <section class="foundation-section">
      <h2 class="foundation-h2">The scale</h2>
      <p class="foundation-text">
        A step works with any spacing utility: <code>p-sp-m</code>,
        <code>gap-sp-l</code>, <code>mt-sp-2xl</code>. The steps are close
        together at the small end, where a pixel shows, and far apart at the
        large end, where it does not.
      </p>
    </section>

    <section
      v-for="range in ranges"
      :key="range.title"
      class="foundation-section"
    >
      <h3 class="foundation-h3" style="margin-top: 0">
        {{ range.title }} · {{ range.range }}
      </h3>
      <p class="foundation-text">{{ range.description }}</p>
      <TokenTable :rows="range.rows" :caption="`${range.title} spacing`">
        <template #sample="{ row }">
          <span
            class="block h-4 bg-primary"
            :class="row.widthClass as string"
          />
        </template>
      </TokenTable>
    </section>

    <section class="foundation-section">
      <h2 class="foundation-h2">Who owns the space</h2>
      <p class="foundation-text">
        The parent owns the space between its children. A component owns only
        the space inside itself.
      </p>
      <ul class="ds-principles">
        <li>
          <strong>A block has no outer margin</strong>
          <span>
            No padding above its content, no margin under it. Padding belongs
            inside something with a visible edge: a panel, a band, a ruled row.
          </span>
        </li>
        <li>
          <strong>A heading has no bottom margin</strong>
          <span>
            The space under a heading depends on what follows, so it belongs to
            whatever holds them both.
          </span>
        </li>
        <li>
          <strong>The section sets the pace</strong>
          <span>
            Inside a page, <code>Section</code> sets the space around itself and
            between its heading and its blocks. One value, the same everywhere.
          </span>
        </li>
      </ul>
      <div class="ds-do-dont">
        <div class="ds-do">
          <p class="ds-do-dont-label">Do</p>
          <code>flex flex-col gap-sp-m</code>
          <code>p-sp-ml scr-1024:p-sp-l</code>
          <code>&lt;Filters class="mb-sp-2xl" /&gt; (the parent decides)</code>
        </div>
        <div class="ds-dont">
          <p class="ds-do-dont-label">Don't</p>
          <code>p-6 gap-4 (Tailwind's own numbers)</code>
          <code>mt-[13px]</code>
          <code>.card { margin-bottom: 64px } (built into the child)</code>
        </div>
      </div>
    </section>
  </FoundationPage>
</template>
