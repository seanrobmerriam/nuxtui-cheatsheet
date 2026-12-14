# Nuxt UI cheat sheet

Use Node 24 and pnpm. Run `pnpm install` and `pnpm dev`. Pick one component in the sidebar or use the mobile selector. Component links use the URL fragment, for example `/#page-hero`.

The main controls change common variants. More props lists the remaining props. Use the value picker for fixed choices, or apply text or JSON for custom data. Omit removes a sample value and Default restores it. Slots toggles labeled replacements. A parent slot such as header replaces its nested title and description. Some slots only appear after opening or interacting with the example.

Each change remounts the example. Reload preserves controls and Reset restores the starting example. Callback props and runtime objects such as the editor instance require code. Arbitrary combinations of props may be incompatible.

## Maintaining the catalog

- Update the public names in `scripts/catalog.ts` when upgrading Nuxt UI. Run `pnpm catalog` to regenerate the lazy imports and controls from the installed Vue files, declaration files and Nuxt themes. Review the diff for inherited and generic options.
- Put sample values in `app/data/examples.ts` and component-specific children or providers in `app/components/PreviewExample.vue`.
- Run `pnpm lint`, `pnpm typecheck` and `pnpm build`. Start `pnpm preview` and run `pnpm test:previews` in a second terminal with Chrome installed. Set `PREVIEW_URL` for another port.

## GitHub Pages

The repository uses GitHub Actions as its Pages source. The [CI workflow](../.github/workflows/ci.yml) runs lint, type checking and a static build on every push. Only main uploads the generated site from `.output/public` and deploys it. To redeploy, select **Actions → ci → Run workflow** and choose **main**.

The project currently inherits the account domain at [seanmerriam.com/nuxtui-cheatsheet/](https://seanmerriam.com/nuxtui-cheatsheet/). The workflow sets `NUXT_APP_BASE_URL` from the repository name. Keep public asset URLs relative to the project path. Component links use hashes, so opening a link such as `#page-section` loads the same static HTML.

To reproduce the [Nuxt GitHub Pages build](https://nuxt.com/deploy/github-pages) locally, run these commands from the repository root.

```sh
NUXT_APP_BASE_URL=/nuxtui-cheatsheet/ pnpm build:pages
site=$(mktemp -d)
cp -R .output/public "$site/nuxtui-cheatsheet"
python3 -m http.server 3488 --bind 127.0.0.1 --directory "$site"
```

In a second terminal run `PREVIEW_URL=http://127.0.0.1:3488/nuxtui-cheatsheet/ pnpm test:previews`.
