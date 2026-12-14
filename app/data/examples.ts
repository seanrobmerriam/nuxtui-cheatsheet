const links = [
  { label: 'Get started', icon: 'i-lucide-rocket' },
  { label: 'Learn more', color: 'neutral', variant: 'outline' }
]
const heading = { title: 'Title', description: 'Description' }
const hero = { ...heading, headline: 'Headline', links, orientation: 'vertical', reverse: false }
const features = ['Components', 'Variants', 'Slots'].map((title, index) => ({
  title, description: 'This is a feature slot.', icon: ['i-lucide-box', 'i-lucide-palette', 'i-lucide-layout-grid'][index]
}))
const items = features.map(({ title, icon }, index) => ({ label: title, icon, value: String(index), content: 'Explore ' + title.toLowerCase() + '.' }))
const groups = [{ id: 'examples', label: 'Examples', items }]
const navigation = features.map(({ title, description }) => ({ title, description, path: '#' + title }))
const message = { id: '1', role: 'assistant', parts: [{ type: 'text', text: 'Which component would you like to explore?' }] }
const plan = { title: 'Starter', price: '$12', billingCycle: '/ month', features: ['All components', 'Theme presets'], button: links[0] }
const article = { title: 'Introducing the component library', description: 'Build a page with reusable components.', date: '2026-01-15' }
const input = { placeholder: 'Enter text' }
const select = { items, placeholder: 'Select an option' }
const image = { light: './favicon.ico', dark: './favicon.ico', alt: 'Nuxt' }
const overlay = { title: 'Title', description: 'Description' }
const button = { label: 'Button', color: 'primary', variant: 'solid', size: 'md' }
const search = { groups, title: 'Search examples', description: 'Select an example' }

export const examples: Record<string, Record<string, unknown>> = {
  PageHero: hero,
  PageSection: { ...hero, features, icon: 'i-lucide-rocket' },
  PageCTA: { ...heading, links, orientation: 'horizontal', reverse: false },
  PageHeader: { ...heading, headline: 'Headline', links },
  PageCard: { ...features[0], variant: 'subtle' },
  PageFeature: features[0]!,
  PageAside: { class: 'block' },
  PageAnchors: { links: items.map(item => ({ ...item, to: '#' + item.value })) },
  PageLinks: { title: 'Resources', links: items },
  PageLogos: { title: 'Built with', items: ['i-simple-icons-nuxt', 'i-simple-icons-vuedotjs', 'i-simple-icons-tailwindcss'] },
  BlogPost: article,
  ChangelogVersion: { ...article, badge: 'v1.0' },
  PricingPlan: plan,
  PricingTable: { tiers: [{ ...plan, id: 'starter' }], sections: [{ title: 'Library', features: [{ title: 'Components', tiers: { starter: true } }] }] },
  AuthForm: { title: 'Sign in', fields: [{ name: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com' }] },
  Accordion: { items, defaultValue: '0' },
  Carousel: { items, dots: true, arrows: true, class: 'max-w-[75%]' },
  Chart: { data: [{ day: 'Mon', visits: 12 }, { day: 'Tue', visits: 28 }, { day: 'Wed', visits: 18 }, { day: 'Thu', visits: 36 }], categories: ['visits'], index: 'day', type: 'line' },
  Empty: { title: 'No results', description: 'Try a different search.', icon: 'i-lucide-search' },
  Table: { data: features.map(({ title, description }) => ({ title, description })) },
  Timeline: { items: features },
  Tree: { items: [{ label: 'Library', defaultExpanded: true, children: items }] },
  User: { name: 'Alex Morgan', description: 'Designer', avatar: { alt: 'Alex Morgan' } },
  Alert: { ...heading, icon: 'i-lucide-info' },
  Avatar: { alt: 'Alex Morgan' },
  Badge: { label: 'Badge' },
  Banner: { title: 'New components available', icon: 'i-lucide-sparkles' },
  Button: button,
  Card: { ...heading, variant: 'subtle' },
  Chip: { text: '3' },
  Collapsible: { defaultOpen: true },
  Icon: { name: 'i-lucide-rocket', size: 32 },
  Kbd: { value: 'meta' },
  Progress: { modelValue: 65, status: true },
  ProgressGroup: { items: [{ label: 'Used', value: 50 }, { label: 'Reserved', value: 25, color: 'secondary' }] },
  Separator: { label: 'Or' },
  Skeleton: { class: 'h-12 w-48' },
  Toggle: { 'icon': 'i-lucide-bold', 'aria-label': 'Bold' },
  ToggleGroup: { items },
  Main: { class: 'min-h-48' },
  Error: { class: 'min-h-48', error: { statusCode: 404, statusMessage: 'Page not found' }, clear: false },
  Header: { title: 'Library', class: 'static' },
  Sidebar: { title: 'Sidebar', ui: { container: 'relative h-64 flex' } },
  Splitter: { items: [{}, {}], class: 'h-52' },
  Breadcrumb: { items },
  CommandPalette: { groups },
  FooterColumns: { columns: [{ label: 'Resources', children: items }] },
  Link: { to: 'https://ui.nuxt.com', target: '_blank' },
  NavigationMenu: { items },
  Pagination: { total: 100 },
  Stepper: { items: features.map(feature => ({ ...feature, content: feature.description })) },
  Tabs: { items },
  ChatAttachment: { name: 'Notes.pdf', type: 'application/pdf', description: '24 KB' },
  ChatMessage: message,
  ChatMessages: { messages: [message] },
  ChatPrompt: { placeholder: 'Ask a question' },
  ChatReasoning: { text: 'Comparing the available variants.', duration: 3, defaultOpen: true },
  ChatShimmer: { text: 'Loading components…' },
  ChatTool: { text: 'Search library', defaultOpen: true },
  Checkbox: { label: 'Remember me' },
  CheckboxGroup: { items },
  FileUpload: { label: 'Select a file', description: 'Choose a local file' },
  Form: { state: {} },
  FormField: { label: 'Name', help: 'Enter your full name.' },
  Input: input,
  InputMenu: select,
  InputNumber: { defaultValue: 5 },
  InputTags: { defaultValue: ['Vue', 'Nuxt'], placeholder: 'Add a tag' },
  InputRating: { defaultValue: 3 },
  Listbox: { items },
  PinInput: { length: 4 },
  RadioGroup: { items },
  Select: select,
  SelectMenu: select,
  Slider: { defaultValue: 40 },
  Switch: { label: 'Notifications' },
  Textarea: input,
  ColorModeAvatar: image,
  ColorModeImage: { ...image, class: 'size-16' },
  ContentNavigation: { navigation },
  ContentSearch: { navigation, files: [], links },
  ContentSurround: { surround: navigation.slice(0, 2) },
  ContentToc: { links: navigation.map(({ title }) => ({ id: title, text: title, depth: 2 })) },
  ContextMenu: { items },
  DropdownMenu: { items },
  Modal: overlay,
  Slideover: overlay,
  Drawer: overlay,
  Toast: { ...heading, duration: 6000 },
  Tooltip: { text: 'Tooltip content' },
  DashboardNavbar: { title: 'Overview' },
  DashboardSearch: search,
  DashboardPanel: { class: 'min-h-64' },
  DashboardSidebar: { collapsible: true, class: 'min-h-64 flex' },
  DashboardSidebarToggle: { class: 'lg:flex' },
  DashboardSidebarCollapse: { class: 'flex' },
  DashboardResizeHandle: { class: 'relative w-2 h-40 bg-accented' },
  Editor: { contentType: 'html', modelValue: '<p>Edit this text.</p>' },
  EditorToolbar: { items: [{ kind: 'mark', mark: 'bold', icon: 'i-lucide-bold' }] },
  EditorEmojiMenu: { items: [{ name: 'wave', emoji: '👋', shortcodes: ['wave'] }] },
  EditorMentionMenu: { items: [{ id: 'alex', label: 'Alex' }] },
  EditorSuggestionMenu: { items: [{ type: 'paragraph', label: 'Paragraph', kind: 'paragraph' }] },
  LocaleSelect: { locales: [{ code: 'en', name: 'English' }, { code: 'fr', name: 'Français' }], modelValue: 'en' }
}

const pageSlots = ['top', 'body', 'default', 'bottom']
export const initialSlots: Record<string, string[]> = {
  PageHero: pageSlots, PageSection: pageSlots, PageCTA: pageSlots,
  Page: ['left', 'default', 'right'], PageAside: ['top', 'default', 'bottom'],
  Card: ['default', 'footer'], DashboardPanel: ['header', 'body', 'footer'],
  Splitter: ['panel-0', 'panel-1'], Footer: ['left', 'default', 'right'],
  DashboardToolbar: ['left', 'right'], DashboardSidebar: ['header', 'default', 'footer'],
  Modal: ['body'], Slideover: ['body'], Drawer: ['body'], Popover: ['content'], Collapsible: ['content']
}
for (const name of ['App', 'Container', 'Theme', 'Main', 'PageBody', 'ChatTool', 'Sidebar', 'DashboardGroup', 'ScrollArea']) {
  initialSlots[name] = ['default']
}
