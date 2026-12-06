<script setup lang="ts">
import FoundationPage from './FoundationPage.vue'
import CopyToken from './docs/CopyToken.vue'
import { typeGroups, typeRecipe } from './tokens'

const count = typeGroups.reduce((n, group) => n + group.styles.length, 0)

const groups = typeGroups.map((group) => ({
  ...group,
  styles: group.styles.map((style) => ({
    ...style,
    recipe: typeRecipe(style.name),
  })),
}))
</script>

<template>
  <FoundationPage title="Type styles">
    <template #lead>
      A type style is a complete decision: one class sets the family, weight,
      size, line height and letter spacing together. There are {{ count }}.
    </template>

    <section class="foundation-section">
      <h2 class="foundation-h2">Type roles</h2>
      <p class="foundation-text">
        Each role has a job on the page. Pick the role first, then the size
        within it.
      </p>
      <div class="ds-figure">
        <div
          class="grid gap-sp-l bg-white p-sp-l scr-1024:grid-cols-[1fr_auto]"
        >
          <div class="flex flex-col items-start gap-sp-m">
            <span class="type-caption-2 text-primary uppercase">
              Travel guide
            </span>
            <span class="type-display-4 text-primary">Lisbon</span>
            <span class="max-w-[36rem] type-body-3 text-primary">
              Seven hills, one river and a tram that still climbs to the castle:
              where to stay, eat and wander.
            </span>
            <span class="mt-sp-m type-heading-2 text-primary">
              Where to stay
            </span>
            <span class="max-w-[36rem] type-subtitle-3 text-neutral-600">
              Three hotels chosen by advisors who have slept in them.
            </span>
            <span
              class="rounded-brd-round border border-primary px-sp-ml py-sp-sm type-button text-primary"
            >
              Explore all hotels
            </span>
          </div>
          <ul
            class="m-0 flex list-none flex-col gap-sp-s p-0 type-subtitle-4 text-neutral-600"
          >
            <li>
              <strong class="font-normal text-primary">Caption</strong>
              signposts: eyebrows, bylines
            </li>
            <li>
              <strong class="font-normal text-primary">Display</strong> opens a
              page
            </li>
            <li>
              <strong class="font-normal text-primary">Body</strong> is read
            </li>
            <li>
              <strong class="font-normal text-primary">Heading</strong> titles a
              section or a card
            </li>
            <li>
              <strong class="font-normal text-primary">Subtitle</strong>
              supports a title
            </li>
            <li>
              <strong class="font-normal text-primary">Button</strong> labels an
              action
            </li>
          </ul>
        </div>
        <p class="ds-figure-caption">
          Drawn with the real classes, top to bottom: Caption 2, Display 4, Body
          3, Heading 2, Subtitle 3, Button.
        </p>
      </div>
    </section>

    <section class="foundation-section">
      <h2 class="foundation-h2">Using a type style</h2>
      <p class="foundation-text">
        Choose the style the design uses, whatever the HTML tag: an
        <code>h2</code> can be <code>type-heading-1</code>. The tag says what
        the text is; the class says how it looks. Add nothing on top of a style
        except <code>uppercase</code> on a caption used as an eyebrow.
      </p>
      <div class="ds-do-dont">
        <div class="ds-do">
          <p class="ds-do-dont-label">Do</p>
          <code>&lt;h2 class="type-heading-1"&gt;</code>
          <code>&lt;p class="type-subtitle-3 text-neutral-600"&gt;</code>
          <code>&lt;span class="type-caption-1 uppercase"&gt;</code>
          <code>@apply type-heading-3;</code>
        </div>
        <div class="ds-dont">
          <p class="ds-do-dont-label">Don't</p>
          <code>type-heading-1 font-bold leading-tight</code>
          <code>text-[32px] scr-1024:text-[48px]</code>
          <code>text-2xl font-serif</code>
          <code>type-heading-2 scr-1024:type-heading-1 (already fluid)</code>
        </div>
      </div>
    </section>

    <section
      v-for="group in groups"
      :key="group.title"
      class="foundation-section"
    >
      <h2 class="foundation-h2">{{ group.title }}</h2>
      <p class="foundation-text">{{ group.description }}</p>
      <div
        v-for="style in group.styles"
        :key="style.name"
        class="border-b border-neutral-300 py-6"
      >
        <p class="m-0 pb-1 break-words text-primary" :class="style.sampleClass">
          {{ style.sample }}
        </p>
        <div class="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
          <CopyToken :value="style.name" />
          <CopyToken :value="`--${style.name}`" />
          <span class="foundation-detail">{{ style.recipe.font }}</span>
          <span class="foundation-detail">{{ style.recipe.size }}px</span>
          <span class="foundation-detail">
            line height {{ style.recipe.lineHeight }}
          </span>
          <span class="foundation-detail">
            letter spacing {{ style.recipe.letterSpacing }}
          </span>
        </div>
        <p class="m-0 mt-2 text-sml leading-[1.4] font-light">
          {{ style.usage }}
        </p>
      </div>
    </section>

    <section class="foundation-section">
      <h2 class="foundation-h2">Reading a style</h2>
      <p class="foundation-text">
        Under each sample: the class, which copies on click; the variable that
        holds its size alone; then what the class sets. A size written as
        <code>32 → 48</code> is its size on a phone and on a desktop, with every
        screen between getting a size between.
      </p>
    </section>
  </FoundationPage>
</template>
