<script setup lang="ts">
import { ref } from 'vue'
import FoundationPage from './FoundationPage.vue'
import CopyToken from './docs/CopyToken.vue'
import TokenTable from './docs/TokenTable.vue'
import { durations, easings, motionPatterns, tokenValue } from './tokens'

const speeds = durations.map(([name, durationClass, use]) => ({
  token: name,
  cssVar: `--transition-duration-${name}`,
  classes: [durationClass],
  value: tokenValue(`transition-duration-${name}`),
  use,
}))

const curves = easings.map(([name, easeClass, use]) => ({
  token: name,
  cssVar: `--ease-${name}`,
  classes: [easeClass],
  value: tokenValue(`ease-${name}`),
  use,
}))

// Each table has one Play button: its samples run together, so the
// difference between two rows is something you can see.
const playing = ref({ duration: false, easing: false })
const play = (table: 'duration' | 'easing') => {
  playing.value[table] = !playing.value[table]
}
</script>

<template>
  <FoundationPage title="Motion">
    <template #lead>
      A Range page is read, not operated. Motion is there to answer the reader:
      this is a link, that opened, the slide changed. It is short, it is quiet,
      and nothing on the page waits for it.
    </template>

    <section class="foundation-section">
      <h2 class="foundation-h2">Principles</h2>
      <ul class="ds-principles">
        <li>
          <strong>Motion is a reply</strong>
          <span>
            Something moves because the reader did something: pointed, pressed,
            swiped. The few things that move on their own, a rotating phrase or
            a countdown, are small and stay in one place.
          </span>
        </li>
        <li>
          <strong>Short enough to miss</strong>
          <span>
            Half a second is the ceiling for anything the reader is waiting on.
            Most changes take 200 to 300 milliseconds.
          </span>
        </li>
        <li>
          <strong>Move what is cheap to move</strong>
          <span>
            Opacity, position and colour. Height changes only to open or close
            something the reader asked for.
          </span>
        </li>
        <li>
          <strong>Everything works without it</strong>
          <span>
            A reader who asks for reduced motion gets the same page, with the
            end state shown at once.
          </span>
        </li>
      </ul>
    </section>

    <section class="foundation-section">
      <h2 class="foundation-h2">Duration</h2>
      <p class="foundation-text">
        Four steps. The smaller the thing and the closer it is to the pointer,
        the faster it changes; the more of the page that changes, the longer it
        takes.
      </p>
      <p>
        <button
          type="button"
          class="ds-play"
          :aria-pressed="playing.duration"
          @click="play('duration')"
        >
          {{ playing.duration ? 'Reset' : 'Play' }}
        </button>
      </p>
      <TokenTable :rows="speeds" caption="Durations">
        <template #sample="{ row }">
          <span class="ds-motion-track">
            <span
              class="ds-motion-dot ease-standard"
              :class="[
                row.classes?.[0],
                { 'ds-motion-dot--end': playing.duration },
              ]"
            />
          </span>
        </template>
      </TokenTable>
    </section>

    <section class="foundation-section">
      <h2 class="foundation-h2">Easing</h2>
      <p class="foundation-text">
        A curve decides where the time goes. Standard spends it evenly and suits
        a change of state. Expressive spends most of it arriving, which is what
        makes a slide feel like it has weight. The samples run over 1.2 seconds
        so the difference shows.
      </p>
      <p>
        <button
          type="button"
          class="ds-play"
          :aria-pressed="playing.easing"
          @click="play('easing')"
        >
          {{ playing.easing ? 'Reset' : 'Play' }}
        </button>
      </p>
      <TokenTable :rows="curves" caption="Easing curves">
        <template #sample="{ row }">
          <span class="ds-motion-track">
            <span
              class="ds-motion-dot ds-motion-dot--long"
              :class="[
                row.classes?.[0],
                { 'ds-motion-dot--end': playing.easing },
              ]"
            />
          </span>
        </template>
      </TokenTable>
    </section>

    <section class="foundation-section">
      <h2 class="foundation-h2">What moves</h2>
      <p class="foundation-text">
        A website has a small set of movements. Each has a timing, so the same
        gesture feels the same on every page.
      </p>
      <div class="ds-token-scroll">
        <table class="ds-table ds-token-table">
          <caption class="sr-only">
            Motion patterns and their timing
          </caption>
          <thead>
            <tr>
              <th scope="col">Pattern</th>
              <th scope="col">What changes</th>
              <th scope="col">Timing</th>
              <th scope="col">Where</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in motionPatterns" :key="row.pattern">
              <th scope="row">{{ row.pattern }}</th>
              <td class="ds-token-value">{{ row.changes }}</td>
              <td>
                <span class="ds-token-stack">
                  <CopyToken
                    v-for="name in row.timing"
                    :key="name"
                    :value="name"
                  />
                </span>
              </td>
              <td class="ds-token-use">{{ row.where }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="foundation-section">
      <h2 class="foundation-h2">Reduced motion</h2>
      <p class="foundation-text">
        Some readers ask their device for less movement. A component that moves
        something across the screen answers on the same element, with the
        <code>motion-reduce:</code> prefix: the transition is removed and the
        end state stays. A change of colour or a short fade can remain; it is
        travel, zoom and anything that loops that must stop.
      </p>
      <pre class="ds-code"><code>&lt;svg
  class="transition-transform duration-moderate
         in-[a:hover]:translate-x-[3px]
         motion-reduce:transition-none
         motion-reduce:in-[a:hover]:translate-x-0"
/&gt;</code></pre>
      <div class="ds-do-dont">
        <div class="ds-do">
          <p class="ds-do-dont-label">Do</p>
          Name the property and take the timing from a token.
          <code>transition-colors duration-moderate</code>
          <code>
            transition: transform var(--transition-duration-moderate)
            var(--ease-standard);
          </code>
        </div>
        <div class="ds-dont">
          <p class="ds-do-dont-label">Don't</p>
          Animate everything, or write a time of your own.
          <code>transition-all duration-[275ms]</code>
          <code>transition: all 0.4s;</code>
        </div>
      </div>
    </section>
  </FoundationPage>
</template>
