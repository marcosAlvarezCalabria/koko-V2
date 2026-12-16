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

## Koko V3 staging

Production runs on Cloudflare Pages (`koko-v2-7fe`) from `main`.
Campaign changes live on the separate `codex/koko-v3-staging` branch.
Do not merge into or push to `main` until Marcos approves the preview.

Create a separate Netlify project for staging and import the GitHub repository
`marcosAlvarezCalabria/koko-V2` with these settings:

| Setting | Value |
| --- | --- |
| Branch to deploy | `codex/koko-v3-staging` |
| Base directory | Repository root (leave empty) |
| Build command | `pnpm build` |
| Publish directory | `dist` |

The new Netlify project's production branch must be `codex/koko-v3-staging`.
"Production" in that project's dashboard refers only to the staging site,
not the public Cloudflare website. Keep its assigned `netlify.app` address;
do not attach `kokoatelier.ie` or `www.kokoatelier.ie` to this new project.

Once Git deployment is connected, pushes to `codex/koko-v3-staging` update
the staging address automatically. `netlify.toml` configures the build and
adds `X-Robots-Tag: noindex, nofollow` to Netlify responses. Cloudflare does
not use that configuration file. `.netlify` stays ignored by Git.

Validate each change with `pnpm check` before pushing the staging branch.
The old Netlify project is not used by this workflow.
