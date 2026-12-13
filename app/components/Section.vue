<script setup lang="ts">
import type { PageFeatureProps, ButtonProps } from '@nuxt/ui'

const features = ref<PageFeatureProps[]>([
  {
    title: 'Icons',
    description: 'Nuxt UI integrates with Nuxt Icon to access over 200,000+ icons from Iconify.',
    icon: 'i-lucide-smile',
    to: '/docs/getting-started/integrations/icons'
  },
  {
    title: 'Fonts',
    description: 'Nuxt UI integrates with Nuxt Fonts to provide plug-and-play font optimization.',
    icon: 'i-lucide-a-large-small',
    to: '/docs/getting-started/integrations/fonts'
  },
  {
    title: 'Color Mode',
    description: 'Nuxt UI integrates with Nuxt Color Mode to switch between light and dark.',
    icon: 'i-lucide-sun-moon',
    to: '/docs/getting-started/integrations/color-mode'
  }
])

const links = ref<ButtonProps[]>([
  {
    label: 'Explore components',
    to: '/docs/components/app',
    color: 'neutral',
    variant: 'subtle',
    trailingIcon: 'i-lucide-arrow-right'
  }
])
</script>

<template>
<UPageSection
:features="features"
:links="links"
class="my-10" >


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

    <template v-slot:leading>
      <h2 class="mb-4">Leading</h2>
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




    <template v-slot:features>
      <h2 class="mb-4">Features</h2>
      <div class="flex items-center gap-4">
        <USkeleton class="size-12 rounded-full" />
        <div class="grid gap-2">
          <USkeleton class="h-4 w-[250px]" />
          <USkeleton class="h-4 w-[200px]" />
        </div>
      </div>
    </template>



    <template v-slot:footer>
      <div class="flex items-center gap-4">
        <h2 class="mb-4">Footer</h2>
        <USkeleton class="size-12 rounded-full" />
        <div class="grid gap-2">
          <USkeleton class="h-4 w-[250px]" />
          <USkeleton class="h-4 w-[200px]" />
        </div>
      </div>
    </template>


    <template v-slot:links>
      <h2 class="mb-4">Links</h2>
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


</UPageSection>
</template>
