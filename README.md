# Nuxt UI Cheat Sheet

[Open the cheat sheet](https://nuxtui.fyi/) to explore 134 Nuxt UI components one at a time. Change props, compare variants, and see where each Vue slot appears in the rendered component.

[![Hero preview in dark mode showing the orientation and reverse controls, the Slots menu, and labeled top, body, default, and bottom slots](docs/images/hero-preview.png)](https://nuxtui.fyi/#page-hero)

## Try the Hero example

1. Open [Hero](https://nuxtui.fyi/#page-hero). On desktop, search the sidebar. On mobile, use the component picker.
2. Set **orientation** to **horizontal**, then set **reverse** to **true**. On a wide screen, the text and default slot swap sides.
3. Open **Slots** and toggle **body**. The **Body Slot** label shows where your content goes. The line underneath shows the Vue tag that puts it there.

Changing a control reloads the example. The refresh button restarts it with your selections intact. **Reset** restores the starting example.

## Using More props

Open **More props** and choose a prop from **Prop**. For fixed choices, pick a value from the dropdown. For **Text or JSON**, enter **only the value** and click **Apply**. The prop name is already selected.

| Component | Prop | What to enter |
| --- | --- | --- |
| Hero | `title` | `Build your first page` |
| Hero | `class` | `rounded-xl bg-muted` |
| Hero | `ui` | `{"title":"text-primary","description":"italic"}` |
| Hero | `links` | `[{"label":"Read the docs","to":"https://ui.nuxt.com"}]` |
| Pagination | `total` | `120` |

Use double quotes around JSON keys and string values. Leave out comments and trailing commas. Plain text needs no quotes. The field parses `true`, `false`, `null`, and numbers as JSON values. To display a number as text, enter it in quotes, such as `"120"`.

**Omit** removes the sample value for one prop so you can see what the component does without it. **Default** restores that prop’s starting value. JavaScript expressions, functions, and Vue markup cannot run in this field.

### Style individual parts with `ui`

The `class` prop styles the component’s outer element. The `ui` prop lets you target individual parts by name. In **Hero → More props → ui**, paste this object into **Text or JSON** and click **Apply**.

```json
{
  "title": "text-primary",
  "description": "italic"
}
```

The title should turn yellow and the description should become italic. If the title is hidden, click **Reset** and try again. A custom `header` slot can replace the entire heading area.

In a Vue file, bind the object with `:ui`. The colon tells Vue to pass an object. The cheat sheet handles that binding for you.

```vue
<UPageHero
  title="Build your first page"
  description="Start with a Hero."
  :ui="{ title: 'text-primary', description: 'italic' }"
/>
```

Each component has its own styling keys. Click the component name beside the heading, such as **UPageHero**, and look under **Theme** for the available keys. Use Tailwind classes already included in the preview build. A class the app has never compiled may have no visible effect.

### Put content in a slot

Use **Slots** to locate where content belongs. For example, **Left Slot** in [Page](https://nuxtui.fyi/#page) corresponds to `<template #left>`. In your Vue file, place the content between the opening and closing template tags.

```vue
<UPage>
  <template #left>
    <nav aria-label="On this page">
      <a href="#overview">Overview</a>
    </nav>
  </template>

  <article id="overview">Page content goes in the default slot.</article>
</UPage>
```

## Run locally

Use Node.js 24 and pnpm.

```sh
pnpm install
pnpm dev
```

Open the URL printed by Nuxt. See the [project guide](docs/cheat-sheet.md) for catalog updates, browser tests, and GitHub Pages deployment.
