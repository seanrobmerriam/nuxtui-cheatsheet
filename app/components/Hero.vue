<script setup lang="ts">
import type { ButtonProps } from '@nuxt/ui'

const links = ref<ButtonProps[]>([
  {
    label: 'Get started',
    to: '/docs/getting-started',
    icon: 'i-lucide-square-play'
  },
  {
    label: 'Learn more',
    to: '/docs/getting-started/theme/design-system',
    color: 'neutral',
    variant: 'subtle',
    trailingIcon: 'i-lucide-arrow-right'
  }
])
</script>

<template>
  <UPageHero
  >

    <template v-slot:top>
      <h2 class="mb-4">Top</h2>
      <div class="flex items-center gap-4">
        <USkeleton class="size-12 rounded-full" />
        <div class="grid gap-2">
          <USkeleton class="h-4 w-[250px]" />
          <USkeleton class="h-4 w-[200px]" />
        </div>
      </div>
    </template>


    <template v-slot:header>
      <h2 class="mb-4">Header</h2>
      <div class="flex items-center gap-4">
        <USkeleton class="size-12 rounded-full" />
        <div class="grid gap-2">
          <USkeleton class="h-4 w-[250px]" />
          <USkeleton class="h-4 w-[200px]" />
        </div>
      </div>
    </template>


    <template v-slot:headline>
      <h2 class="mb-4">Headline</h2>
      <div class="flex items-center gap-4">
        <USkeleton class="size-12 rounded-full" />
        <div class="grid gap-2">
          <USkeleton class="h-4 w-[250px]" />
          <USkeleton class="h-4 w-[200px]" />
        </div>
      </div>
    </template>


    <template v-slot:title>
      <h2 class="mb-4">Title</h2>
      <div class="flex items-center gap-4">
        <USkeleton class="size-12 rounded-full" />
        <div class="grid gap-2">
          <USkeleton class="h-4 w-[250px]" />
          <USkeleton class="h-4 w-[200px]" />
        </div>
      </div>
    </template>


    <template v-slot:description>
      <h2 class="mb-4">Description</h2>
      <div class="flex items-center gap-4">
        <USkeleton class="size-12 rounded-full" />
        <div class="grid gap-2">
          <USkeleton class="h-4 w-[250px]" />
          <USkeleton class="h-4 w-[200px]" />
        </div>
      </div>
    </template>


    <template v-slot:body>
      <h2 class="mb-4">Body</h2>
      <div class="flex items-center gap-4">
        <USkeleton class="size-12 rounded-full" />
        <div class="grid gap-2">
          <USkeleton class="h-4 w-[250px]" />
          <USkeleton class="h-4 w-[200px]" />
        </div>
      </div>
    </template>


    <template v-slot:footer>
      <h2 class="mb-4">Footer</h2>
      <div class="flex items-center gap-4">
        <USkeleton class="size-12 rounded-full" />
        <div class="grid gap-2">
          <USkeleton class="h-4 w-[250px]" />
          <USkeleton class="h-4 w-[200px]" />
        </div>
      </div>
    </template>


    <template v-slot:links>
      <h2 class="mb-4">links</h2>
      <div class="flex items-center gap-4">
        <USkeleton class="size-12 rounded-full" />
        <div class="grid gap-2">
          <USkeleton class="h-4 w-[250px]" />
          <USkeleton class="h-4 w-[200px]" />
        </div>
      </div>
    </template>


    <template v-slot:default>
      <h2 class="mb-4">Default</h2>
      <div class="flex items-center gap-4">
        <USkeleton class="size-12 rounded-full" />
        <div class="grid gap-2">
          <USkeleton class="h-4 w-[250px]" />
          <USkeleton class="h-4 w-[200px]" />
        </div>
      </div>
    </template>


    <template v-slot:bottom>
      <h2 class="mb-4">Bottom</h2>
      <div class="flex items-center gap-4">
        <USkeleton class="size-12 rounded-full" />
        <div class="grid gap-2">
          <USkeleton class="h-4 w-[250px]" />
          <USkeleton class="h-4 w-[200px]" />
        </div>
      </div>
    </template>

  </UPageHero>
</template>
