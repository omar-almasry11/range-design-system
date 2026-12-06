<script setup lang="ts">
/**
 * The reference table every Foundations page uses: a sample, the token, the
 * CSS variable, the class a component writes, the value and what it is for.
 * Token, variable and class copy on click.
 *
 * Documentation only: not a site component.
 */
import CopyToken from './CopyToken.vue'

export interface TokenRow {
  /** The token's name, as design and code both say it: `primary`, `sp-m`. */
  token: string
  /** `--color-primary`. Left out for a token that has no variable of its own. */
  cssVar?: string
  /** The classes a component writes. */
  classes?: string[]
  value?: string
  use?: string
  [extra: string]: unknown
}

export type TokenColumn =
  'sample' | 'token' | 'cssVar' | 'classes' | 'value' | 'use'

const LABELS: Record<TokenColumn, string> = {
  sample: 'Sample',
  token: 'Token',
  cssVar: 'CSS variable',
  classes: 'Class',
  value: 'Value',
  use: 'Use',
}

withDefaults(
  defineProps<{
    rows: TokenRow[]
    columns?: TokenColumn[]
    /** Replaces a column's heading, e.g. `{ token: 'Style' }`. */
    labels?: Partial<Record<TokenColumn, string>>
    /** For screen readers: what the table lists. */
    caption: string
  }>(),
  {
    columns: () => ['sample', 'token', 'cssVar', 'classes', 'value', 'use'],
    labels: () => ({}),
  },
)
</script>

<template>
  <div class="ds-token-scroll">
    <table class="ds-table ds-token-table">
      <caption class="sr-only">
        {{
          caption
        }}
      </caption>
      <thead>
        <tr>
          <th
            v-for="column in columns"
            :key="column"
            scope="col"
            :class="`ds-token-col-${column}`"
          >
            {{ labels[column] ?? LABELS[column] }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in rows" :key="row.token">
          <template v-for="column in columns" :key="column">
            <td v-if="column === 'sample'" class="ds-token-col-sample">
              <slot name="sample" :row="row" />
            </td>
            <th v-else-if="column === 'token'" scope="row">
              <CopyToken :value="row.token" />
            </th>
            <td v-else-if="column === 'cssVar'">
              <CopyToken v-if="row.cssVar" :value="row.cssVar" />
            </td>
            <td v-else-if="column === 'classes'">
              <span class="ds-token-stack">
                <CopyToken
                  v-for="name in row.classes"
                  :key="name"
                  :value="name"
                />
              </span>
            </td>
            <td v-else-if="column === 'value'" class="ds-token-value">
              <slot name="value" :row="row">{{ row.value }}</slot>
            </td>
            <td v-else class="ds-token-use">
              <slot name="use" :row="row">{{ row.use }}</slot>
            </td>
          </template>
        </tr>
      </tbody>
    </table>
  </div>
</template>
