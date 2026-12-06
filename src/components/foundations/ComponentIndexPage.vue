<script setup lang="ts">
import FoundationPage from './FoundationPage.vue'
import { components } from './componentIndex'

const facts = [
  { value: components.length, label: 'Components' },
  {
    value: components.reduce((sum, c) => sum + c.variants, 0),
    label: 'Variants in Storybook',
  },
  {
    value: components.filter((c) => c.tested).length,
    label: 'With unit tests',
  },
]
</script>

<template>
  <FoundationPage title="Component index">
    <template #lead>
      Every component in the library, on one page. The list is built from the
      component files, so a component that exists is on it.
    </template>

    <section class="foundation-section">
      <dl class="ds-facts">
        <div v-for="fact in facts" :key="fact.label">
          <dt>{{ fact.label }}</dt>
          <dd>{{ fact.value }}</dd>
        </div>
      </dl>
      <p class="foundation-text">
        Every component here is built on the design tokens, has a page in
        Storybook and is compared against a screenshot on each change. A variant
        is one story: a state or an arrangement the component is known to
        handle.
      </p>
    </section>

    <section class="foundation-section">
      <h2 class="foundation-h2">Components</h2>
      <div class="ds-token-scroll">
        <table class="ds-table ds-token-table">
          <caption class="sr-only">
            Design-system components
          </caption>
          <thead>
            <tr>
              <th scope="col">Component</th>
              <th scope="col">Category</th>
              <th scope="col">Variants</th>
              <th scope="col">Unit tests</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in components" :key="row.name">
              <th scope="row">
                <a class="ds-index-link" :href="row.href" target="_top">
                  {{ row.name }}
                </a>
              </th>
              <td class="ds-token-value">{{ row.category }}</td>
              <td class="ds-token-value">{{ row.variants }}</td>
              <td class="ds-token-value">{{ row.tested ? 'Yes' : 'No' }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </FoundationPage>
</template>
