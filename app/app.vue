<script setup lang="ts">
import catalog from '~/data/catalog.json'
import { examples, initialSlots } from '~/data/examples'

useHead({
  htmlAttrs: { lang: 'en' },
  link: [{ rel: 'icon', href: './favicon.ico' }]
})
const entries = catalog.map(item => ({
  ...item,
  props: item.props as unknown as Record<string, string[]>,
  label: ['PageHero', 'PageSection', 'PageCTA'].includes(item.name) ? item.name.slice(4) : item.name.replace(/([a-z])([A-Z])/g, '$1 $2')
}))
const featured: Record<string, number> = { PageHero: 0, PageSection: 1, PageCTA: 2 }
const active = ref('PageHero')
const entry = computed(() => entries.find(item => item.name === active.value)!)
const search = ref('')
const categories = ['page', ...new Set(entries.map(item => item.category).filter(key => key !== 'page'))]
const groups = computed(() => categories.map(category => ({
  category,
  items: entries.filter(item => item.category === category && (item.name + item.label + 'U' + item.name).toLowerCase().includes(search.value.toLowerCase().trim()))
    .sort((a, b) => (featured[a.name] ?? 3) - (featured[b.name] ?? 3))
})).filter(group => group.items.length))
const overrides = ref<Record<string, unknown>>({})
const slots = ref<string[]>([...initialSlots.PageHero!])
const revision = ref(0)
const defaults = computed(() => examples[active.value] ?? {})
const bindings = computed(() => ({ ...defaults.value, ...overrides.value }))
watch([overrides, slots], () => revision.value++)
function reset() {
  overrides.value = {}
  slots.value = [...initialSlots[active.value] || []]
}
function choose(name: string) {
  active.value = name
  reset()
  history.replaceState(null, '', '#' + entry.value.slug)
  window.scrollTo(0, 0)
}
function readHash() {
  const match = entries.find(item => item.slug === location.hash.slice(1))
  if (match) choose(match.name)
}
onMounted(() => {
  readHash()
  window.addEventListener('hashchange', readHash)
})
onUnmounted(() => window.removeEventListener('hashchange', readHash))
useSeoMeta({ title: () => entry.value.label + ' · Nuxt UI Cheat Sheet' })
</script>

<template>
  <UApp>
    <header class="sticky top-0 z-30 border-b border-default bg-default">
      <nav class="mx-auto flex max-w-screen-2xl h-16 px-5 lg:px-8 items-center gap-2">
        <UIcon
          name="i-simple-icons-nuxt"
          class="size-8 text-primary"
        />
        <strong class="text-highlighted text-lg tracking-tight">Nuxt UI</strong>
        <span class="text-dimmed mx-1">/</span>
        <span class="text-sm font-medium">Cheat sheet</span>
        <UButton
          label="Documentation"
          to="https://ui.nuxt.com/docs/components"
          target="_blank"
          variant="ghost"
          color="neutral"
          trailing-icon="i-lucide-arrow-up-right"
          class="hidden sm:inline-flex ms-auto"
        />
        <UColorModeButton class="ms-auto sm:ms-0" />
      </nav>
    </header>
    <main class="mx-auto max-w-screen-2xl lg:grid lg:grid-cols-[16rem_minmax(0,1fr)]">
      <aside class="hidden lg:block sticky top-16 h-[calc(100dvh-4rem)] border-e border-default overflow-y-auto px-5 pb-8">
        <header class="sticky top-0 z-10 bg-default pt-6 pb-4">
          <UInput
            v-model="search"
            placeholder="Find a component"
            aria-label="Find a component"
            icon="i-lucide-search"
            class="w-full"
          />
        </header>
        <nav
          aria-label="Components"
          class="space-y-5"
        >
          <section
            v-for="group in groups"
            :key="group.category"
          >
            <h2 class="px-2 mb-2 text-xs font-semibold uppercase tracking-wider text-muted">
              {{ group.category }}
            </h2>
            <UButton
              v-for="item in group.items"
              :key="item.name"
              :label="item.label"
              :color="item.name === active ? 'primary' : 'neutral'"
              :variant="item.name === active ? 'soft' : 'ghost'"
              :aria-current="item.name === active ? 'page' : undefined"
              class="w-full mb-0.5"
              @click="choose(item.name)"
            />
          </section>
          <p
            v-if="!groups.length"
            class="text-sm text-muted"
          >
            No components found.
          </p>
        </nav>
      </aside>
      <article class="min-w-0 px-5 py-6 lg:p-10 space-y-6">
        <USelectMenu
          :model-value="active"
          :items="entries"
          value-key="name"
          aria-label="Component"
          class="lg:hidden w-full"
          @update:model-value="choose"
        />
        <header class="flex flex-wrap gap-3 items-center">
          <h1 class="font-bold text-3xl tracking-tight text-highlighted">
            {{ entry.label }}
          </h1>
          <UButton
            :label="'U' + active"
            :to="'https://ui.nuxt.com/docs/components/' + entry.slug"
            target="_blank"
            trailing-icon="i-lucide-arrow-up-right"
            class="font-mono"
            color="neutral"
            variant="soft"
            size="xs"
          />
          <UButton
            class="ms-auto"
            icon="i-lucide-rotate-ccw"
            label="Reset"
            color="neutral"
            variant="ghost"
            @click="reset"
          />
        </header>
        <PreviewControls
          :key="active"
          v-model:overrides="overrides"
          v-model:slots="slots"
          :available-slots="entry.slots"
          :options="entry.props"
          :defaults="defaults"
        />
        <section
          aria-label="Live preview"
          class="rounded-xl overflow-hidden border border-default"
        >
          <header class="flex items-center gap-2 bg-muted border-b border-default px-4 py-2 text-sm font-medium">
            <UIcon
              name="i-lucide-eye"
              class="size-4 text-muted"
            /> Preview
            <UButton
              class="ms-auto"
              aria-label="Reload example"
              icon="i-lucide-refresh-cw"
              size="xs"
              variant="ghost"
              color="neutral"
              @click="revision++"
            />
          </header>
          <section
            id="example"
            :class="{ wide: ['page', 'layout', 'dashboard', 'editor'].includes(entry.category) }"
            class="relative grid place-items-center min-h-80 p-4 sm:p-8 overflow-auto"
          >
            <NuxtErrorBoundary :key="revision">
              <PreviewExample
                :name="active"
                :bindings="bindings"
                :slots="slots"
                @reload="revision++"
              />
              <template #error>
                <UAlert
                  title="This combination could not render."
                  :actions="[{ label: 'Reset', onClick: reset }]"
                />
              </template>
            </NuxtErrorBoundary>
          </section>
        </section>
      </article>
    </main>
  </UApp>
</template>
