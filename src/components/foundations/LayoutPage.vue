<script setup lang="ts">
import FoundationPage from './FoundationPage.vue'
import CopyToken from './docs/CopyToken.vue'
import TokenTable from './docs/TokenTable.vue'
import {
  breakpoints,
  containers,
  layoutTokens,
  spacingOther,
  tokenValue,
  toPx,
} from './tokens'

const widths = containers.map(([name, utility, use]) => ({
  token: name,
  cssVar: `--container-${name}`,
  classes: [utility],
  value: toPx(tokenValue(`container-${name}`)),
  use,
}))

const screens = breakpoints.map(([name, use]) => ({
  token: name,
  cssVar: `--breakpoint-${name}`,
  classes: [`${name}:`, `max-${name}:`],
  value: tokenValue(`breakpoint-${name}`),
  use,
}))

// The measured sizes of specific things: the header and the logo.
const fixed = spacingOther
  .filter(([name]) => /^sp-(hd|logo)/.test(name))
  .map(([name, use]) => ({
    token: name,
    cssVar: `--spacing-${name}`,
    classes: [`h-${name}`],
    value: toPx(tokenValue(`spacing-${name}`)),
    use,
  }))
</script>

<template>
  <FoundationPage title="Layout">
    <template #lead>
      How a page is framed: the gutter at its edges, the width its content runs
      to, the space between its sections, and the screen widths where those
      change.
    </template>

    <section class="foundation-section">
      <h2 class="foundation-h2">The page frame</h2>
      <p class="foundation-text">
        Three values change with the screen, so a page never sets them by
        breakpoint itself. They switch from their mobile values to their desktop
        ones at 1024px.
      </p>
      <div class="ds-token-scroll">
        <table class="ds-table ds-token-table">
          <thead>
            <tr>
              <th scope="col">Token</th>
              <th scope="col">Class</th>
              <th scope="col">Phone</th>
              <th scope="col">Tablet</th>
              <th scope="col">Desktop</th>
              <th scope="col">Use</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="token in layoutTokens" :key="token.name">
              <th scope="row"><CopyToken :value="token.name" /></th>
              <td>
                <span class="ds-token-stack">
                  <CopyToken
                    v-for="name in token.classes.split(', ')"
                    :key="name"
                    :value="name"
                  />
                </span>
              </td>
              <td class="ds-token-value">{{ token.mobile }}px</td>
              <td class="ds-token-value">{{ token.tablet }}px</td>
              <td class="ds-token-value">{{ token.desktop }}px</td>
              <td>{{ token.use }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div
        class="mt-6 overflow-hidden rounded-brd-sm bg-neutral-100 pt-section"
      >
        <section v-for="n in 2" :key="n" class="pb-section">
          <div class="page-container">
            <div
              class="flex flex-col gap-section-header bg-white outline-1 outline-neutral-400 outline-dashed"
            >
              <p class="m-0 type-heading-2">Section {{ n }}</p>
              <div class="h-sp-3xl bg-neutral-300" />
            </div>
          </div>
        </section>
        <p class="foundation-detail m-0 page-container pb-sp-l">
          Live, at this window’s width. White: the content area inside the
          gutters. Grey between: the space between sections. Inside: the gap
          under a heading.
        </p>
      </div>
      <p class="foundation-text">
        In a page you rarely write these classes. The
        <code>Section</code> component applies all three, and
        <code>page-container</code> is the wrapper for anything outside one:
        full width, the gutter, and content capped at
        <code>max-w-content</code> and centred.
      </p>
    </section>

    <section class="foundation-section">
      <h2 class="foundation-h2">Content widths</h2>
      <p class="foundation-text">
        Three measures. Photography runs wide; text that is read stays narrow
        enough to follow from one line to the next.
      </p>
      <TokenTable
        :rows="widths"
        :columns="['token', 'cssVar', 'classes', 'value', 'use']"
        caption="Content widths"
      />
    </section>

    <section class="foundation-section">
      <h2 class="foundation-h2">Breakpoints</h2>
      <p class="foundation-text">
        Written as a prefix, mobile first: <code>scr-768:grid-cols-2</code>,
        <code>scr-1024:px-sp-l</code>. Start from the phone layout and add what
        changes as the screen widens. Type and the page frame already respond on
        their own, so most components need one breakpoint or none.
      </p>
      <TokenTable
        :rows="screens"
        :columns="['token', 'cssVar', 'classes', 'value', 'use']"
        :labels="{ classes: 'Prefix', value: 'From' }"
        caption="Breakpoints"
      />
    </section>

    <section class="foundation-section">
      <h2 class="foundation-h2">Fixed sizes</h2>
      <p class="foundation-text">
        The measured sizes of two specific things, the header and the logo, for
        whatever has to line up with them.
      </p>
      <TokenTable
        :rows="fixed"
        :columns="['token', 'cssVar', 'value', 'use']"
        caption="Fixed sizes"
      />
    </section>
  </FoundationPage>
</template>
