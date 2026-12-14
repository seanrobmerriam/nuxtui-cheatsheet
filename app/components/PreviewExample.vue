<script setup lang="ts">
import type { VNodeChild } from 'vue'
import { UButton, UCard, UPageCard, UAvatar, UBadge, UChatPrompt, UPricingPlan, UBlogPost, UChangelogVersion } from '#components'
import { components } from '~/data/components'
import { examples } from '~/data/examples'

defineEmits<{ reload: [] }>()
const props = defineProps<{ name: string, bindings: Record<string, unknown>, slots: string[] }>()
const { name, bindings } = props
const value = ref(name === 'Editor' && bindings.contentType === 'json' && typeof bindings.modelValue === 'string'
  ? { type: 'doc', content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Edit this text.' }] }] }
  : bindings.modelValue)
const sidebarOpen = ref(true)
const isDashboard = name.startsWith('Dashboard')
const isEditorTool = name.startsWith('Editor') && name !== 'Editor'
const isSearch = ['DashboardSearch', 'ContentSearch'].includes(name)
const isSearchButton = ['DashboardSearchButton', 'ContentSearchButton'].includes(name)
const trigger = name === 'Tooltip' ? 'Hover me' : name === 'ContextMenu' ? 'Right-click me' : 'Open ' + name
const children: Record<string, () => VNodeChild> = {
  AvatarGroup: () => ['Alex Morgan', 'Sam Lane', 'Kai Lee'].map(alt => h(UAvatar, { key: alt, alt })),
  Chip: () => h(UAvatar, { alt: 'Alex Morgan' }),
  FieldGroup: () => [h(components.Input!, { placeholder: 'Search' }), h(UButton, { 'icon': 'i-lucide-search', 'aria-label': 'Search' })],
  Form: () => h(components.Input!, { placeholder: 'Your name' }),
  FormField: () => h(components.Input!, { placeholder: 'Your name' }),
  Link: () => 'Nuxt UI',
  Marquee: () => ['Vue', 'Nuxt', 'Tailwind CSS'].map(label => h(UBadge, { key: label, label, variant: 'subtle' })),
  ChatPalette: () => h(components.ChatMessages!, examples.ChatMessages),
  PricingPlans: () => ['Starter', 'Pro', 'Team'].map(title => h(UPricingPlan, { ...examples.PricingPlan, key: title, title })),
  BlogPosts: () => ['Introduction', 'Components', 'Theming'].map(title => h(UBlogPost, { ...examples.BlogPost, key: title, title })),
  ChangelogVersions: () => h(UChangelogVersion, examples.ChangelogVersion),
  DashboardSidebarCollapse: () => 'Collapse'
}
const contentSlots: Record<string, (scope: Record<string, unknown>) => VNodeChild> = {}
if (children[name]) contentSlots.default = children[name]
if (name === 'ChatPalette') contentSlots.prompt = () => h(UChatPrompt, { placeholder: 'Ask a question' })
if (['PageList', 'PageGrid', 'PageColumns'].includes(name)) {
  contentSlots.default = () => ['Components', 'Variants', 'Slots'].map(title => h(UPageCard, { key: title, title, description: 'Page card', icon: 'i-lucide-box' }))
}
if (['Modal', 'Slideover', 'Drawer', 'Popover', 'Tooltip', 'ContextMenu', 'DropdownMenu', 'Collapsible'].includes(name)) {
  contentSlots.default = () => h(UButton, { label: trigger })
}
if (name === 'Carousel') contentSlots.default = ({ index }) => h(UPageCard, { title: 'Slide ' + (Number(index) + 1) })
const useSlotCards = ['PageHero', 'PageSection', 'PageCTA'].includes(name)
for (const slot of props.slots) {
  const title = slot.replace(/([a-z])([A-Z])/g, '$1 $2').replaceAll('-', ' ').replace(/\b\w/g, letter => letter.toUpperCase()) + ' Slot'
  const syntax = () => h('code', { class: 'text-xs font-normal text-muted' }, `<template #${slot}>`)
  if (useSlotCards && ['top', 'body', 'default', 'bottom'].includes(slot)) {
    contentSlots[slot] = () => h(UCard, {
      'variant': 'subtle',
      'class': 'w-full',
      'data-example-slot': slot,
      'ui': { title: 'text-primary' },
      'title': title
    }, { description: syntax })
    continue
  }
  contentSlots[slot] = () => h('span', {
    'class': ['slot-marker', ['top', 'body', 'bottom', 'default', 'panel-0', 'panel-1'].includes(slot) && 'slot-block'],
    'data-example-slot': slot
  }, [h('strong', { class: 'font-semibold text-primary' }, title), syntax()])
}
const Example = (attrs: Record<string, unknown>) => h(components[name]!, {
  ...bindings,
  ...(name === 'Accordion' && bindings.type === 'multiple' && typeof bindings.defaultValue === 'string' && { defaultValue: [bindings.defaultValue] }),
  ...attrs,
  ...(name === 'Sidebar' && { 'open': bindings.open ?? sidebarOpen.value, 'onUpdate:open': (open: boolean) => { sidebarOpen.value = open } }),
  ...('modelValue' in bindings && {
    'modelValue': value.value,
    'onUpdate:modelValue': (next: unknown) => { value.value = next }
  })
}, contentSlots)
</script>

<template>
  <LazyUEditor
    v-if="isEditorTool"
    v-slot="{ editor }"
    content-type="html"
    class="w-full"
    :placeholder="'Type ' + (String(bindings.char || ({ EditorEmojiMenu: ':', EditorMentionMenu: '@', EditorSuggestionMenu: '/' } as Record<string, string>)[name] || 'some text'))"
  >
    <Example
      v-if="editor"
      :editor="editor"
    />
  </LazyUEditor>
  <UDashboardGroup
    v-else-if="isDashboard && name !== 'DashboardGroup'"
    class="relative min-h-64 w-full items-center justify-center"
    :persistent="false"
  >
    <UDashboardSearchButton v-if="isSearch" />
    <UDashboardSearch
      v-if="isSearchButton"
      v-bind="examples.DashboardSearch"
    />
    <UDashboardSidebar
      v-if="name === 'DashboardSidebarCollapse' || name === 'DashboardSidebarToggle'"
      class="min-h-64"
      collapsible
    >
      Library
    </UDashboardSidebar>
    <Example />
  </UDashboardGroup>
  <template v-else>
    <UButton
      v-if="name === 'Sidebar'"
      class="lg:hidden"
      label="Open sidebar"
      @click="sidebarOpen = true"
    />
    <UContentSearchButton v-if="isSearch" />
    <UContentSearch
      v-if="isSearchButton"
      v-bind="examples.ContentSearch"
    />
    <UButton
      v-if="name === 'Toast'"
      label="Show toast"
      @click="$emit('reload')"
    />
    <Example
      v-if="name === 'DashboardGroup'"
      class="relative h-64"
    />
    <Example v-else />
  </template>
</template>
