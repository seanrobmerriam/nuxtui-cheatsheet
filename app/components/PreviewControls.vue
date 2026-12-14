<script setup lang="ts">
const props = defineProps<{ options: Record<string, string[]>, availableSlots: string[], defaults: Record<string, unknown> }>()
const overrides = defineModel<Record<string, unknown>>('overrides', { required: true })
const slots = defineModel<string[]>('slots', { required: true })
const slotItems = computed(() => props.availableSlots.map(slotLabel))
const priority = ['orientation', 'reverse', 'variant', 'color', 'size', 'type', 'side', 'position', 'direction', 'layout', 'mode', 'contentType', 'role', 'status', 'granularity', 'disabled', 'loading']
const keys = computed(() => Object.keys(props.options).filter(key => !/^on[A-Z]/.test(key)))
const main = computed(() => priority.filter(key => props.options[key]?.length).slice(0, 4))
const extra = computed(() => keys.value.filter(key => !main.value.includes(key)))
const selected = ref(extra.value[0])
const draft = ref('')
const error = ref(false)

function current(key: string) {
  const value = key in overrides.value ? overrides.value[key] : props.defaults[key]
  return value === undefined ? (key in overrides.value ? 'Omit' : 'Default') : String(value)
}
function update(key: string, value: string) {
  const next = { ...overrides.value }
  if (value === 'Default') Reflect.deleteProperty(next, key)
  else if (value === 'Omit') next[key] = undefined
  else next[key] = value === 'true' ? true : value === 'false' ? false : value
  overrides.value = next
}
watchEffect(() => {
  const key = selected.value
  if (!key) return
  const value = key in overrides.value ? overrides.value[key] : props.defaults[key]
  draft.value = typeof value === 'string' ? value : JSON.stringify(value) ?? ''
  error.value = false
})
function apply() {
  if (!selected.value) return
  try {
    const text = draft.value.trim()
    const value = /^(\[|\{|"|-?\d+(\.\d+)?$|true$|false$|null$)/.test(text) ? JSON.parse(text) : text
    overrides.value = { ...overrides.value, [selected.value]: value }
    error.value = false
  } catch {
    error.value = true
  }
}
</script>

<template>
  <section
    aria-label="Example controls"
    class="flex flex-wrap gap-3 items-end"
  >
    <UFormField
      v-for="key in main"
      :key="key"
      :label="key"
    >
      <USelect
        :aria-label="key"
        :model-value="current(key)"
        :items="['Default', ...options[key]!]"
        class="w-33"
        @update:model-value="update(key, $event)"
      />
    </UFormField>
    <UFormField
      v-if="availableSlots.length"
      label="Slots"
    >
      <USelect
        v-model="slots"
        multiple
        aria-label="Slots"
        value-key="value"
        :items="slotItems"
        :ui="{
          content: 'w-72 max-w-[calc(100vw-2rem)]',
          itemLabel: 'text-primary font-semibold',
          itemDescription: 'whitespace-normal wrap-anywhere'
        }"
        class="w-35"
      >
        <template #default>
          {{ slots.length }} selected
        </template>
        <template #item-description="{ item }">
          <code class="text-xs">{{ item.description }}</code>
        </template>
      </USelect>
    </UFormField>
    <UPopover v-if="extra.length">
      <UButton
        icon="i-lucide-sliders-horizontal"
        label="More props"
        color="neutral"
        variant="outline"
      />
      <template #content>
        <form
          class="p-4 w-72 space-y-4"
          @submit.prevent="apply"
        >
          <UFormField label="Prop">
            <USelectMenu
              v-model="selected"
              :items="extra"
              class="w-full"
            />
          </UFormField>
          <template v-if="selected">
            <UFormField
              v-if="options[selected]?.length"
              label="Value"
            >
              <USelect
                :key="selected"
                :model-value="current(selected)"
                :items="['Default', 'Omit', ...options[selected]!]"
                class="w-full"
                @update:model-value="update(selected, $event)"
              />
            </UFormField>
            <template v-else>
              <UFormField
                label="Text or JSON"
                :error="error && 'Check the JSON syntax.'"
              >
                <UTextarea
                  v-model="draft"
                  class="w-full"
                />
              </UFormField>
              <UButton
                type="submit"
                label="Apply"
              />
              <UButton
                color="neutral"
                variant="ghost"
                label="Omit"
                @click="update(selected, 'Omit')"
              />
              <UButton
                color="neutral"
                variant="ghost"
                label="Default"
                @click="update(selected, 'Default')"
              />
            </template>
          </template>
        </form>
      </template>
    </UPopover>
  </section>
</template>
