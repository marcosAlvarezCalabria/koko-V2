# Koko Atelier Galway Public Website V2

Astro + pnpm rebuild of the Koko Atelier Galway public website.

## Stack

- Astro
- React islands for interactive sections
- Tailwind CSS
- Vitest
- pnpm

## Run locally

```bash
pnpm install
pnpm dev
```

## Check

```bash
pnpm check
```

## Review on Netlify staging

Production runs on Cloudflare Pages (`koko-v2-7fe`) from `main`. Publish to
production only after Marcos approves the preview.

The existing Netlify project `kokoatelier` is also used for a manual staging
alias. These commands do not update its published deploy or the Cloudflare site:

```bash
pnpm check
node scripts/prepare-staging.mjs
npx --yes netlify-cli@latest deploy --no-build --dir .netlify/staging --site c7e7fbaf-5b81-4347-b82a-0681fc0be906 --alias staging-koko-v2 --context deploy-preview
```

Review URL: https://staging-koko-v2--kokoatelier.netlify.app

The preparation script copies the build to `.netlify/staging` and adds a
`noindex, nofollow` header only to that copy. The URL is shareable; it is not
password protected. `.netlify` stays ignored by Git. Reuse the same alias for
future reviews. Do not use `--prod` for this workflow.
