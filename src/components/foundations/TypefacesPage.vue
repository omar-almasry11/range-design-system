<script setup lang="ts">
import FoundationPage from './FoundationPage.vue'
import TokenTable from './docs/TokenTable.vue'
import { declaredTokens, tokenNote, tokenValue } from './tokens'

// "64 → 72": the sample style's size on a phone and on a desktop.
const [sampleMobile, sampleDesktop] = tokenNote('type-display-3').split(' → ')

const families = [
  {
    name: 'Fields',
    token: 'font-primary',
    sampleClass: 'type-display-4',
    role: 'The editorial voice',
    use: 'Display and headings. A serif with the calm of a printed magazine, set Light at display sizes and Regular for headings.',
    weights: ['Light 300', 'Regular 400'],
  },
  {
    name: 'Gibson',
    token: 'font-secondary',
    sampleClass: 'type-subtitle-2',
    role: 'The working voice',
    use: 'Everything else: subtitles, body text, captions and buttons. Set Book for reading and Regular for labels.',
    weights: ['Book 300', 'Regular 400'],
  },
].map((family) => ({ ...family, stack: tokenValue(family.token) }))

const familyRows = families.map((family) => ({
  token: family.token,
  cssVar: `--${family.token}`,
  classes: [family.token],
  value: family.stack,
  use: family.use,
}))

const LEADING_USE: Record<string, string> = {
  display: 'Display and headings, and single-line labels.',
  'body-lg': 'Large body text that wraps.',
  body: 'Text that is read: paragraphs, descriptions, small print.',
}
const TRACKING_USE: Record<string, string> = {
  text: 'Gibson at reading sizes.',
  caption: 'Captions and eyebrows.',
  'caption-wide': 'The largest caption, on a hero.',
}

const leading = declaredTokens('leading-').map((name) => ({
  token: `leading-${name}`,
  cssVar: `--leading-${name}`,
  classes: [`leading-${name}`],
  value: tokenValue(`leading-${name}`),
  use: LEADING_USE[name] ?? '',
}))

const tracking = declaredTokens('tracking-').map((name) => ({
  token: `tracking-${name}`,
  cssVar: `--tracking-${name}`,
  classes: [`tracking-${name}`],
  value: tokenValue(`tracking-${name}`),
  use: TRACKING_USE[name] ?? '',
}))
</script>

<template>
  <FoundationPage title="Typefaces">
    <template #lead>
      Two families, four weights. A serif for the editorial voice and a sans for
      everything that has to work. These are the raw materials; the type styles
      on the next page are what a component uses.
    </template>

    <section class="foundation-section">
      <h2 class="foundation-h2">The two families</h2>
      <div class="mt-6 grid gap-4 scr-768:grid-cols-2">
        <div
          v-for="family in families"
          :key="family.name"
          class="foundation-card p-6"
        >
          <p class="foundation-eyebrow">{{ family.role }}</p>
          <p class="m-0 text-primary" :class="family.sampleClass">
            {{ family.name }}
          </p>
          <p
            class="m-0 mt-4 break-words text-primary"
            :class="
              family.token === 'font-primary'
                ? 'type-heading-3'
                : 'type-subtitle-3'
            "
          >
            Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm Nn Oo Pp Qq Rr Ss Tt Uu Vv Ww
            Xx Yy Zz 0123456789
          </p>
          <p class="foundation-detail m-0 mt-4">
            {{ family.weights.join(' · ') }}
          </p>
        </div>
      </div>
      <TokenTable
        :rows="familyRows"
        :columns="['token', 'cssVar', 'classes', 'value', 'use']"
        caption="Font families"
      />
      <p class="foundation-text">
        Both are served by Adobe Fonts. A component rarely needs a family class
        on its own: a type style already sets it.
      </p>
    </section>

    <section class="foundation-section">
      <h2 class="foundation-h2">Line height</h2>
      <p class="foundation-text">
        Titles are set solid, so a headline holds together as one shape. Text
        that is read gets room.
      </p>
      <TokenTable
        :rows="leading"
        :columns="['token', 'cssVar', 'classes', 'value', 'use']"
        caption="Line heights"
      />
    </section>

    <section class="foundation-section">
      <h2 class="foundation-h2">Letter spacing</h2>
      <p class="foundation-text">
        Captions are widely spaced, which is what lets a 12px label read as a
        signpost above a 96px title.
      </p>
      <TokenTable
        :rows="tracking"
        :columns="['token', 'cssVar', 'classes', 'value', 'use']"
        caption="Letter spacing"
      />
    </section>

    <section class="foundation-section">
      <h2 class="foundation-h2">Fluid sizes</h2>
      <p class="foundation-text">
        A type size is not a step at a breakpoint. It grows in a straight line
        from its mobile size on a 393px screen to its desktop size at 1440px,
        and holds outside that range. A title is in proportion on every screen,
        and a type style needs no breakpoint variants.
      </p>
      <div class="ds-figure">
        <p class="m-0 type-display-3 text-primary">The Savoy</p>
        <p class="ds-figure-caption">
          Resize the window: this line is {{ sampleMobile }}px on a phone and
          {{ sampleDesktop }}px on a desktop, and every width between gets a
          size between.
        </p>
      </div>
      <p class="foundation-text">
        Sizes are written in <code>rem</code> plus a share of the viewport, not
        the viewport alone, so browser zoom and a reader’s own font size still
        scale the text.
      </p>
    </section>
  </FoundationPage>
</template>
