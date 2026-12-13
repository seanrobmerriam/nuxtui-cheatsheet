<script setup lang="ts">
useHead({
  meta: [{ name: "viewport", content: "width=device-width, initial-scale=1" }],
  link: [{ rel: "icon", href: "/favicon.ico" }],
  htmlAttrs: {
    lang: "en",
  },
});

const title = "Nuxt Starter Template";
const description =
  "A clean slate for your next Nuxt app. Everything you need to start, nothing you'll delete. Nuxt UI, Tailwind CSS, TypeScript and ESLint, configured and ready to go.";

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogImage: "https://ui.nuxt.com/assets/templates/nuxt/starter-light.png",
  twitterCard: "summary_large_image",
});
import type { PageFeatureProps, ButtonProps } from "@nuxt/ui";

const features = ref<PageFeatureProps[]>([
  {
    title: "Feature",
    description: "This is a feature slot",
    icon: "i-lucide-smile",
    to: "/docs/getting-started/integrations/icons",
  },
  {
    title: "Feature",
    description: "This is a feature slot",
    icon: "i-lucide-a-large-small",
    to: "/docs/getting-started/integrations/fonts",
  },
  {
    title: "Feature",
    description: "This is a feature slot",
    icon: "i-lucide-sun-moon",
    to: "/docs/getting-started/integrations/color-mode",
  },
]);

const links = [
  {
    label: "Link",
    to: "https://ui.nuxt.com/docs/getting-started",
    target: "_blank" as const,
  },
  {
    label: "Link",
    to: "https://ui.nuxt.com/docs/components",
    target: "_blank" as const,
  },
  {
    label: "Link",
    to: "https://ui.nuxt.com/templates",
    target: "_blank" as const,
  },
];
</script>

<template>
  <UApp>
    <div class="flex flex-col min-h-screen">
      <UHeader :ui="{ root: 'border-transparent' }">
        <template #left> SM </template>

        <template #right>
          <UButton
            v-for="link in links"
            :key="link.label"
            :to="link.to"
            :label="link.label"
            :target="link.target"
            color="neutral"
            variant="ghost"
            class="hidden lg:inline-flex font-medium text-muted hover:text-highlighted"
          />

          <USeparator orientation="vertical" class="hidden lg:block h-5 mx-2" />

          <UColorModeButton />
        </template>

        <template #body>
          <UNavigationMenu
            :items="links"
            orientation="vertical"
            class="-mx-2.5"
          />
        </template>
      </UHeader>
      <UMain class="flex-1 flex items-center min-h-0">
        <UContainer>
          <UPageBody>
            <UPageHeader title="Hero - Vertical" />
            <div class="border border-white rounded-lg p-10">
              <UPageHero
                orientation="vertical"
                title="Title"
                description="Description"
                headline="Headline"
                :links="links"
              >
                <template #top>
                  <UCard
                    variant="soft"
                    title="Top Slot"
                    description="This is the top slot."
                    class="w-full"
                  >
                    <Placeholder class="h-32" />
                  </UCard>
                </template>
                <template #body>
                  <UCard
                    variant="soft"
                    title="Body Slot"
                    description="This is the body slot."
                    class="w-full"
                  >
                    <Placeholder class="h-32" />
                  </UCard>
                </template>
                <template #bottom>
                  <UCard
                    variant="subtle"
                    title="Bottom Slot"
                    description="This is the bottom slot."
                    class="w-full"
                  >
                    <Placeholder class="h-32" />
                  </UCard>
                </template>
                <UCard
                  variant="soft"
                  title="Default Slot"
                  description="This is the default slot."
                  class="w-full"
                >
                  <Placeholder class="h-32" />
                </UCard>
              </UPageHero>
            </div>

            <UPageHeader title="Hero - Horizontal" />
            <div class="border border-white rounded-lg p-10">
              <UPageHero
                orientation="horizontal"
                title="Title"
                description="Description"
                headline="Headline"
                :links="links"
              >
                <template #top>
                  <UCard
                    variant="soft"
                    title="Top Slot"
                    description="This is the top slot."
                    class="w-full"
                  >
                    <Placeholder class="h-32" />
                  </UCard>
                </template>
                <template #body>
                  <UCard
                    variant="soft"
                    title="Body Slot"
                    description="This is the body slot."
                    class="w-full"
                  >
                    <Placeholder class="h-32" />
                  </UCard>
                </template>
                <template #bottom>
                  <UCard
                    variant="subtle"
                    title="Bottom Slot"
                    description="This is the bottom slot."
                    class="w-full"
                  >
                    <Placeholder class="h-32" />
                  </UCard>
                </template>
                <UCard
                  variant="soft"
                  title="Default Slot"
                  description="This is the default slot."
                  class="w-full"
                >
                  <Placeholder class="h-32" />
                </UCard>
              </UPageHero>
            </div>

            <UPageHeader title="Section - Vertical" />
            <div class="border border-white rounded-lg p-10">
              <UPageSection
                title="Title"
                description="Description"
                icon="i-lucide-rocket"
                orientation="vertical"
                headline="Headline"
                :features="features"
                :links="links"
              >
                <template #top>
                  <UCard
                    variant="soft"
                    title="Top Slot"
                    description="This is the top slot."
                    class="w-full"
                  >
                    <Placeholder class="h-32" />
                  </UCard>
                </template>
                <template #leading>
                  <UCard
                    variant="soft"
                    title="Leading Slot"
                    description="This is the leading slot."
                    class="w-full"
                  >
                    <Placeholder class="h-32" />
                  </UCard>
                </template>
                <template #bottom>
                  <UCard
                    variant="soft"
                    title="Bottom Slot"
                    description="This is the bottom slot."
                    class="w-full"
                  >
                    <Placeholder class="h-32" />
                  </UCard>
                </template>

                <UCard
                  variant="soft"
                  title="Default Slot"
                  description="This is the default slot."
                  class="w-full"
                >
                  <Placeholder class="h-32" />
                </UCard>
              </UPageSection>
            </div>

            <UPageHeader title="Section - Horizontal" />
            <div class="border border-white rounded-lg p-10">
              <UPageSection
                title="Title"
                description="Description"
                icon="i-lucide-rocket"
                orientation="horizontal"
                headline="Headline"
                :features="features"
                :links="links"
              >
                <template #top>
                  <UCard
                    variant="soft"
                    title="Top Slot"
                    description="This is the top slot."
                    class="w-full"
                  >
                    <Placeholder class="h-32" />
                  </UCard>
                </template>
                <template #leading>
                  <UCard
                    variant="soft"
                    title="Leading Slot"
                    description="This is the leading slot."
                    class="w-full"
                  >
                    <Placeholder class="h-32" />
                  </UCard>
                </template>
                <template #bottom>
                  <UCard
                    variant="soft"
                    title="Bottom Slot"
                    description="This is the bottom slot."
                    class="w-full"
                  >
                    <Placeholder class="h-32" />
                  </UCard>
                </template>

                <UCard
                  variant="soft"
                  title="Default Slot"
                  description="This is the default slot."
                  class="w-full"
                >
                  <Placeholder class="h-32" />
                </UCard>
              </UPageSection>
            </div>

            <UPageHeader title="CTA - Horizontal" />
            <div class="border border-white rounded-lg p-10">
              <UPageCTA
                title="Title"
                description="Description"
                icon="i-lucide-rocket"
                orientation="horizontal"
                headline="Headline"
                :features="features"
                :links="links"
              >
                <template #top>
                  <UCard
                    variant="soft"
                    title="Top Slot"
                    description="This is the top slot."
                    class="w-full"
                  >
                    <Placeholder class="h-32" />
                  </UCard>
                </template>
                <template #leading>
                  <UCard
                    variant="soft"
                    title="Leading Slot"
                    description="This is the leading slot."
                    class="w-full"
                  >
                    <Placeholder class="h-32" />
                  </UCard>
                </template>
                <template #bottom>
                  <UCard
                    variant="soft"
                    title="Bottom Slot"
                    description="This is the bottom slot."
                    class="w-full"
                  >
                    <Placeholder class="h-32" />
                  </UCard>
                </template>

                <UCard
                  variant="soft"
                  title="Default Slot"
                  description="This is the default slot."
                  class="w-full"
                >
                  <Placeholder class="h-32" />
                </UCard>
              </UPageCTA>
            </div>

            <UPageHeader title="CTA - Vertical" />
            <div class="border border-white rounded-lg p-10">
              <UPageCTA
                title="Title"
                description="Description"
                icon="i-lucide-rocket"
                orientation="vertical"
                headline="Headline"
                :features="features"
                :links="links"
              >
                <template #top>
                  <UCard
                    variant="soft"
                    title="Top Slot"
                    description="This is the top slot."
                    class="w-full"
                  >
                    <Placeholder class="h-32" />
                  </UCard>
                </template>
                <template #leading>
                  <UCard
                    variant="soft"
                    title="Leading Slot"
                    description="This is the leading slot."
                    class="w-full"
                  >
                    <Placeholder class="h-32" />
                  </UCard>
                </template>
                <template #bottom>
                  <UCard
                    variant="soft"
                    title="Bottom Slot"
                    description="This is the bottom slot."
                    class="w-full"
                  >
                    <Placeholder class="h-32" />
                  </UCard>
                </template>

                <UCard
                  variant="soft"
                  title="Default Slot"
                  description="This is the default slot."
                  class="w-full"
                >
                  <Placeholder class="h-32" />
                </UCard>
              </UPageCTA>
            </div>
          </UPageBody>
        </UContainer>
      </UMain>

      <UFooter
        :ui="{ root: 'border-t border-muted', container: 'py-4 lg:py-4' }"
      >
        <template #left>
          <p class="text-[13px] text-dimmed">
            Get started by editing
            <code class="font-mono text-xs text-toned"
              >app/pages/index.vue</code
            >
          </p>
        </template>

        <template #right>
          <p class="hidden lg:block text-[13px] text-dimmed">
            Built with
            <NuxtLink
              to="https://ui.nuxt.com"
              target="_blank"
              class="font-medium text-toned"
            >
              Nuxt UI
            </NuxtLink>
            · © {{ new Date().getFullYear() }}
          </p>
        </template>
      </UFooter>
    </div>
  </UApp>
</template>
