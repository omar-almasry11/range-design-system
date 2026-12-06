<script setup lang="ts">
import FoundationPage from './FoundationPage.vue'
import CopyToken from './docs/CopyToken.vue'
import TokenTable from './docs/TokenTable.vue'
import {
  colourRoles,
  contrast,
  contrastInks,
  contrastSurfaces,
  tokenValue,
} from './tokens'

// `white` is Tailwind's own colour; every other name is in tokens.css.
const hex = (name: string) =>
  name === 'white' ? '#ffffff' : tokenValue(`color-${name}`)

const roles = colourRoles.map((group) => ({
  ...group,
  rows: group.roles.map(([name, className, use]) => ({
    token: name,
    key: className,
    cssVar: `--color-${name}`,
    classes: [className],
    value: hex(name),
    kind: className.split('-')[0],
    use,
  })),
}))

// WCAG 2.1 AA: 4.5:1 for text, 3:1 for large text (24px, or 19px bold).
const grade = (ratio: number) =>
  ratio >= 4.5
    ? { label: 'Any text', kind: 'pass' }
    : ratio >= 3
      ? { label: 'Large text only', kind: 'large' }
      : { label: 'Not for text', kind: 'fail' }

const matrix = contrastInks.map((ink) => ({
  ink,
  cells: contrastSurfaces.map((surface) => {
    const ratio = contrast(hex(ink), hex(surface))
    return {
      surface,
      ratio: ratio.toFixed(1),
      same: ink === surface,
      ...grade(ratio),
    }
  }),
}))
</script>

<template>
  <FoundationPage title="Applying color">
    <template #lead>
      Choose a colour by what it does on the page, not by how it looks. The same
      token can be a surface in one place and a rule in another; the tables
      below name each job and the class that does it.
    </template>

    <section class="foundation-section">
      <h2 class="foundation-h2">A page in three surfaces</h2>
      <p class="foundation-text">
        A page reads top to bottom as a run of full-width sections. Most are
        white. A change of surface is a signal that the subject has changed, so
        it is used a few times on a page, never for decoration.
      </p>
      <div class="ds-figure">
        <div class="overflow-hidden border border-neutral-300 bg-white">
          <div class="flex items-center justify-between gap-sp-m p-sp-ml">
            <div class="flex flex-col gap-sp-s">
              <span class="type-caption-1 text-primary uppercase">
                Travel guide
              </span>
              <span class="type-heading-2 text-primary">Lisbon</span>
              <span class="type-subtitle-4 text-neutral-600">
                White: the page, with Primary and Neutral 600 text.
              </span>
            </div>
            <CopyToken value="bg-white" />
          </div>
          <div
            class="flex items-center justify-between gap-sp-m bg-accent p-sp-ml"
          >
            <div class="flex flex-col gap-sp-s">
              <span class="type-heading-3 text-primary">The latest offers</span>
              <span class="type-subtitle-4 text-primary">
                Accent: a featured band. Cards on it are white.
              </span>
            </div>
            <CopyToken value="bg-accent" />
          </div>
          <div
            class="flex items-center justify-between gap-sp-m bg-primary p-sp-ml"
          >
            <div class="flex flex-col gap-sp-s">
              <span class="type-heading-3 text-white">
                Start planning your trip
              </span>
              <span class="type-subtitle-4 text-white">
                Primary: a statement or a call to action, with white text.
              </span>
            </div>
            <CopyToken value="bg-primary" />
          </div>
        </div>
        <p class="ds-figure-caption">
          Drawn with the real classes. In a page, the
          <code>Section</code> component sets the surface with its
          <code>background</code> prop.
        </p>
      </div>
    </section>

    <section
      v-for="group in roles"
      :key="group.title"
      class="foundation-section"
    >
      <h2 class="foundation-h2">{{ group.title }}</h2>
      <p class="foundation-text">{{ group.description }}</p>
      <TokenTable
        :rows="group.rows.map((row) => ({ ...row, token: row.key }))"
        :columns="['sample', 'classes', 'cssVar', 'value', 'use']"
        :caption="`Colours for ${group.title.toLowerCase()}`"
      >
        <template #sample="{ row }">
          <span
            v-if="row.kind === 'bg'"
            class="ds-sample"
            :style="{ background: row.value }"
          />
          <span
            v-else-if="row.kind === 'text'"
            class="ds-sample flex items-center justify-center type-heading-3"
            :style="{
              color: row.value,
              background:
                row.value === '#ffffff' ? 'var(--color-primary)' : '#ffffff',
            }"
          >
            Aa
          </span>
          <span
            v-else
            class="ds-sample bg-white"
            :style="{ borderColor: row.value }"
          />
        </template>
      </TokenTable>
    </section>

    <section class="foundation-section">
      <h2 class="foundation-h2">States</h2>
      <p class="foundation-text">
        A website has few states, and none of them needs a colour of its own.
      </p>
      <div class="ds-token-scroll">
        <table class="ds-table">
          <thead>
            <tr>
              <th scope="col">State</th>
              <th scope="col">What changes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Hover, on a link</th>
              <td>
                The underline appears or goes, and an arrow moves a few pixels.
                The colour stays.
              </td>
            </tr>
            <tr>
              <th scope="row">Hover, on a card</th>
              <td>
                The photograph darkens to 75% brightness. The whole card is the
                link, so the whole card answers.
              </td>
            </tr>
            <tr>
              <th scope="row">Hover, on a button</th>
              <td>
                A filled button and an outlined one swap: fill becomes outline,
                outline becomes fill.
              </td>
            </tr>
            <tr>
              <th scope="row">Keyboard focus</th>
              <td>
                A 2px outline in the text colour of the surface it is on:
                Primary on white and cream, white on a dark band.
              </td>
            </tr>
            <tr>
              <th scope="row">Error</th>
              <td>
                The field’s border and its message turn
                <code>error</code>, and the message says what to fix.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="foundation-section">
      <h2 class="foundation-h2">Contrast</h2>
      <p class="foundation-text">
        Text needs 4.5:1 against its background; large text (24px, or 19px
        bold), icons and borders that carry meaning need 3:1 (WCAG 2.1 AA). The
        ratios below are worked out from the token file, so they follow any
        change to a colour.
      </p>
      <div class="ds-token-scroll">
        <table class="ds-table">
          <caption class="sr-only">
            Contrast of each text colour on each surface
          </caption>
          <thead>
            <tr>
              <th scope="col">Text</th>
              <th
                v-for="surface in contrastSurfaces"
                :key="surface"
                scope="col"
              >
                on {{ surface }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in matrix" :key="row.ink">
              <th scope="row">
                <code>{{ row.ink }}</code>
              </th>
              <td v-for="cell in row.cells" :key="cell.surface">
                <span v-if="cell.same" aria-label="Same colour">–</span>
                <span v-else class="ds-grade" :class="`ds-grade--${cell.kind}`">
                  {{ cell.ratio }}:1 · {{ cell.label }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="foundation-text">
        Of the status colours only <code>error</code> passes as text on white.
        Use <code>success</code> and <code>warning</code> for an icon, a border
        or a fill, and keep the message itself in <code>primary</code>.
      </p>
    </section>

    <section class="foundation-section">
      <h2 class="foundation-h2">In code</h2>
      <div class="ds-do-dont">
        <div class="ds-do">
          <p class="ds-do-dont-label">Do</p>
          <code>bg-accent text-primary</code>
          <code>text-neutral-600</code>
          <code>border border-neutral-300</code>
          <code>@apply bg-primary text-white;</code>
        </div>
        <div class="ds-dont">
          <p class="ds-do-dont-label">Don't</p>
          <code>bg-[#f9f5ef] text-[#020617]</code>
          <code>text-neutral-500 (too light to read)</code>
          <code>text-gray-600 border-slate-200</code>
          <code>style="color: #4f4f4f"</code>
        </div>
      </div>
    </section>
  </FoundationPage>
</template>
