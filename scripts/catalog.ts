import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const groups = {
  'data': [
    'Accordion',
    'Carousel',
    'Chart',
    'Empty',
    'Marquee',
    'ScrollArea',
    'Table',
    'Timeline',
    'Tree',
    'User'
  ],
  'element': [
    'Alert',
    'Avatar',
    'AvatarGroup',
    'Badge',
    'Banner',
    'Button',
    'Calendar',
    'Card',
    'Chip',
    'Collapsible',
    'FieldGroup',
    'Icon',
    'Kbd',
    'Progress',
    'ProgressGroup',
    'Separator',
    'Skeleton',
    'Toggle',
    'ToggleGroup'
  ],
  'layout': [
    'App',
    'Container',
    'Error',
    'Footer',
    'Header',
    'Main',
    'Sidebar',
    'Splitter',
    'Theme'
  ],
  'page': [
    'AuthForm',
    'BlogPost',
    'BlogPosts',
    'ChangelogVersion',
    'ChangelogVersions',
    'Page',
    'PageAnchors',
    'PageAside',
    'PageBody',
    'PageCard',
    'PageColumns',
    'PageCTA',
    'PageFeature',
    'PageGrid',
    'PageHeader',
    'PageHero',
    'PageLinks',
    'PageList',
    'PageLogos',
    'PageSection',
    'PricingPlan',
    'PricingPlans',
    'PricingTable'
  ],
  'navigation': [
    'Breadcrumb',
    'CommandPalette',
    'FooterColumns',
    'Link',
    'NavigationMenu',
    'Pagination',
    'Stepper',
    'Tabs'
  ],
  'chat': [
    'ChatAttachment',
    'ChatMessage',
    'ChatMessages',
    'ChatPalette',
    'ChatPrompt',
    'ChatPromptSubmit',
    'ChatReasoning',
    'ChatShimmer',
    'ChatTool'
  ],
  'form': [
    'Checkbox',
    'CheckboxGroup',
    'ColorPicker',
    'FileUpload',
    'Form',
    'FormField',
    'Input',
    'InputDate',
    'InputMenu',
    'InputNumber',
    'InputRating',
    'InputTags',
    'InputTime',
    'Listbox',
    'PinInput',
    'RadioGroup',
    'Select',
    'SelectMenu',
    'Slider',
    'Switch',
    'Textarea'
  ],
  'color-mode': [
    'ColorModeAvatar',
    'ColorModeButton',
    'ColorModeImage',
    'ColorModeSelect',
    'ColorModeSwitch'
  ],
  'content': [
    'ContentNavigation',
    'ContentSearch',
    'ContentSearchButton',
    'ContentSurround',
    'ContentToc'
  ],
  'overlay': [
    'ContextMenu',
    'Drawer',
    'DropdownMenu',
    'Modal',
    'Popover',
    'Slideover',
    'Toast',
    'Tooltip'
  ],
  'dashboard': [
    'DashboardGroup',
    'DashboardNavbar',
    'DashboardPanel',
    'DashboardResizeHandle',
    'DashboardSearch',
    'DashboardSearchButton',
    'DashboardSidebar',
    'DashboardSidebarCollapse',
    'DashboardSidebarToggle',
    'DashboardToolbar'
  ],
  'editor': [
    'Editor',
    'EditorDragHandle',
    'EditorEmojiMenu',
    'EditorMentionMenu',
    'EditorSuggestionMenu',
    'EditorToolbar'
  ],
  'i18n': [
    'LocaleSelect'
  ]
}
const root = 'node_modules/@nuxt/ui/dist/runtime/components'
// Wrappers forward visual options to another Nuxt UI component.
const parentThemes: Record<string, string> = {
  ColorModeAvatar: 'avatar', ColorModeSwitch: 'switch', ColorModeSelect: 'select-menu',
  LocaleSelect: 'select-menu', ContentSearch: 'command-palette', Listbox: 'listbox'
}
const catalog = []
const imports = []
for (const [category, names] of Object.entries(groups)) {
  for (const name of names) {
    const slug = name.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase()
    const file = ['', 'locale/', 'content/', 'color-mode/'].map(dir => root + '/' + dir + name + '.vue').find(path => existsSync(path))
    if (!file) throw new Error(name)
    const source = readFileSync(file, 'utf8')
    const types = readFileSync(file + '.d.ts', 'utf8')
    const themeKey = source.match(/from "#build\/ui\/([^"]+)"/)?.[1] || slug
    const themePath = resolve('.nuxt/ui/' + themeKey + '.ts')
    const parent = parentThemes[name] || (/Button|Toggle|Pagination|ChatPromptSubmit|EditorToolbar|EditorDragHandle/.test(name) ? 'button' : '')
    const inherited = parent ? (await import(resolve('.nuxt/ui/' + parent + '.ts'))).default.variants : {}
    const theme = existsSync(themePath) ? (await import(themePath)).default : {}
    const slotsType = types.split(new RegExp('(interface|type) ' + name + 'Slots'))[2]?.split('\n}')[0] || ''
    const slots = new Set(Array.from(slotsType.matchAll(/^ {4}'?([\w-]+)'?\?(?:\(|:)/gm), match => match[1]))
    for (const match of source.matchAll(/<slot\s+name="([^"]+)"/g)) slots.add(match[1])
    if (/<slot(?:\s+\/|\s*>)/.test(source)) slots.add('default')
    const propTypes = types.split('interface ' + name + 'Props')[1]?.split('\n}')[0] || ''
    const props: Record<string, string[]> = {}
    for (const [, key, type] of source.matchAll(/^ {2}(\w+): \{ type: (.*?), required:/gm)) {
      if (!key) continue
      const variant = theme.variants?.[key] ?? inherited?.[key]
      const options = Object.keys(variant || {}).filter(v => v !== 'true' && v !== 'false')
      const declaration = propTypes.split('\n    ' + key + '?: ')[1]?.split(';')[0] || ''
      const literals = /^'[^']+'( \| '[^']+')+$/.test(declaration) ? declaration.split(' | ').map(v => v.slice(1, -1)) : []
      if (options.length > 1) props[key] = options
      else if (literals.length) props[key] = literals
      else if (type?.includes('Boolean') || declaration === 'boolean') props[key] = ['true', 'false']
      else if (key === 'as') props[key] = ['div', 'section', 'article', 'aside']
      else props[key] = []
    }
    for (const [, model = 'modelValue', type] of source.matchAll(/defineModel\((?:"(\w+)", )?\{ type: (\w+)/g)) {
      props[model] = type === 'Boolean' ? ['true', 'false'] : []
    }
    if (name === 'Toggle') slots.add('leading').add('default').add('trailing')
    if (props.mode && !props.mode.length) props.mode = name === 'Popover' ? ['click', 'hover'] : ['modal', 'slideover', 'drawer']
    if (props.type && ['Accordion', 'ToggleGroup', 'ContentNavigation', 'NavigationMenu'].includes(name)) props.type = ['single', 'multiple']
    if (props.type && (name.endsWith('Button') || name === 'Button' || name === 'Link' || name === 'ChatPromptSubmit')) props.type = ['button', 'submit', 'reset']
    if (props.status && name.startsWith('Chat') && !props.status.length) props.status = ['ready', 'submitted', 'streaming', 'error']
    if (name === 'Calendar') props.type = ['date', 'month', 'year']
    if (name === 'ChatMessage') props.role = ['user', 'assistant', 'system']
    if (name === 'Listbox') props.orientation = ['horizontal', 'vertical']
    if (name === 'Carousel') props.align = ['start', 'center', 'end']
    if (name === 'Editor') props.contentType = ['html', 'markdown', 'json']
    if (name === 'InputDate') props.granularity = ['day', 'hour', 'minute', 'second']
    if (name === 'InputTime') props.granularity = ['hour', 'minute', 'second']
    if (name === 'PinInput') props.type = ['text', 'number']
    if (name === 'Toast') props.type = ['foreground', 'background']
    if (name === 'Input' || name === 'InputMenu') props.type = ['text', 'email', 'password', 'search', 'number', 'tel', 'url', 'date', 'time', 'file']
    if (props.activeColor && props.color) props.activeColor = props.color
    if (props.activeVariant && props.variant) props.activeVariant = props.variant
    if (name === 'Splitter') slots.add('panel-0').add('panel-1')
    catalog.push({ name, category, slug, props, slots: [...slots] })
    imports.push('LazyU' + name)
  }
}
writeFileSync('app/data/catalog.json', '[\n' + catalog.map(entry => JSON.stringify(entry)).join(',\n') + '\n]\n')
writeFileSync('app/data/components.ts', `// Generated by scripts/catalog.ts
import type { Component } from 'vue'
import {
  ${imports.join(',\n  ')}
} from '#components'

export const components: Record<string, Component> = {
  ${imports.map(key => key.slice(5) + ': ' + key).join(',\n  ')}
}
`)
