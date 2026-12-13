# Original component drafts

These are the original standalone sketches. The live examples use app/data/examples.ts.

## Banner

```vue
<template>
<UBanner
  to="https://nuxtlabs.com/"
  target="_blank"
  title="Early-stage - Venture-backed - Bootstrapped - In-house"
  color="transparent"
  :ui
  {
  title:
  }
/>
</template>
```

## CTA

```vue
<template>
<UPageCTA>
  <template v-slot:top>
  top
  </template>
  <template v-slot:header>
  header
  </template>

  <template v-slot:title>
  title
  </template>
  <template v-slot:description>
  description
  </template>
  <template v-slot:body>
  body
  </template>
  <template v-slot:footer>
  footer
  </template>
  <template v-slot:links>
  links
  </template>
  <template v-slot:default>
  default
  </template>
  <template v-slot:bottom>
  bottom
  </template>

</UPageCTA>

</template>
```

## GridFeatures

```vue
<template>
<UPageSection
  title="Proof in the product, not the pitch."
  description="A set of fictional case-study previews included to demonstrate the theme. Replace every example with your own work before publishing.

  01 / 04"
  headline="Selected Work"
>
  <UPageGrid>
    <UPageCard
      title="Tailwind CSS"
      description="Nuxt UI integrates with latest Tailwind CSS, bringing significant improvements."
      icon="i-simple-icons-tailwindcss"
      orientation="vertical"
    >
      <img src="https://placehold.co/600x400" alt="Tailwind CSS" class="w-full" />
    </UPageCard>
    <UPageCard
      title="Tailwind CSS"
      description="Nuxt UI integrates with latest Tailwind CSS, bringing significant improvements."
      icon="i-simple-icons-tailwindcss"
      orientation="vertical"
    >
      <img src="https://placehold.co/600x400" alt="Tailwind CSS" class="w-full" />
    </UPageCard>
    <UPageCard
      title="Tailwind CSS"
      description="Nuxt UI integrates with latest Tailwind CSS, bringing significant improvements."
      icon="i-simple-icons-tailwindcss"
      orientation="vertical"
    >
      <img src="https://placehold.co/600x400" alt="Tailwind CSS" class="w-full" />
    </UPageCard>
    <UPageCard
      title="Tailwind CSS"
      description="Nuxt UI integrates with latest Tailwind CSS, bringing significant improvements."
      icon="i-simple-icons-tailwindcss"
      orientation="vertical"
    >
      <img src="https://placehold.co/600x400" alt="Tailwind CSS" class="w-full" />
    </UPageCard>
    <UPageCard
      title="Tailwind CSS"
      description="Nuxt UI integrates with latest Tailwind CSS, bringing significant improvements."
      icon="i-simple-icons-tailwindcss"
      orientation="vertical"
    >
      <img src="https://placehold.co/600x400" alt="Tailwind CSS" class="w-full" />
    </UPageCard>
    <UPageCard
      title="Tailwind CSS"
      description="Nuxt UI integrates with latest Tailwind CSS, bringing significant improvements."
      icon="i-simple-icons-tailwindcss"
      orientation="vertical"
    >
      <img src="https://placehold.co/600x400" alt="Tailwind CSS" class="w-full" />
    </UPageCard>
  </UPageGrid>
</UPageSection>
</template>
```

## Hero

```vue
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
```

## Logos

```vue
<script setup lang="ts">
const items = [
  'i-simple-icons-github',
  'i-simple-icons-discord',
  'i-simple-icons-twitter',
  'i-simple-icons-linkedin',
]
</script>

<template>
  <UPageLogos :items="items" />
</template>
```

## Section

```vue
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
```
