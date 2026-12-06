# SitecoreAI Architect Lab

Alderwell is a fictional commercial storefront for an independent Sitecore-inspired architecture and interview practice project.

## Run locally

Use Node.js 22.18 or later and pnpm 12.23.0, the version declared in the root manifest.

```sh
pnpm install
pnpm dev
```

Open `http://localhost:3000`. Run `pnpm test` for catalogue and approval checks, `pnpm test:integration` for GraphQL publishing checks, `pnpm typecheck` for route and TypeScript checks, and `pnpm build` for a production build.

Run `pnpm exec playwright install chromium` once and then `pnpm test:e2e`. Each run starts with a fresh production build so cached homepage content from an earlier run cannot leak into the test. Playwright starts a separate server on port 3100, checks the publish-to-homepage workflow, and exercises the catalogue at mobile width. GitHub Actions runs the same suite.

## Workspace

| Workspace | Responsibility |
| --- | --- |
| `apps/rendering-host` | Next.js storefront, studio and lab screens, learning page, and HTTP GraphQL route |
| `apps/cms-admin` | Mock campaign generation, brand guidance and checks, approval, drafts, and publishing |
| `apps/experience-edge` | Published banner schema and GraphQL execution |
| `packages/shared-types` | Banner contract and initial published content |

The root holds the cross-workspace tests and pnpm and Turborepo configuration. See the [target monorepo structure](requirements.md#target-monorepo-structure) for future modules.

## Architecture

```mermaid
flowchart LR
    Studio["Studio"] -->|Generate and approve| Draft["CMS draft"]
    Draft -->|Publish| Published["Published banner"]
    Published --> Edge["GraphQL delivery"]
    Edge --> Home["Next.js homepage render"]
    Edge --> Lab["GraphQL lab"]
    Studio -->|Revalidate homepage on publish| Home
```

The studio, lab, and storefront share one Next.js host. The CMS and simulated Experience Edge have separate workspace packages and run in the same Node process.

## Campaign demo

1. Note the current homepage banner and open `/studio`.
2. Generate a campaign from `Pantry favourites for everyday meals`. Review the mock output, retrieved guidance and compliance checks.
3. Approve the proposal. Check that the draft preview updates while the homepage and `/lab` still show the old published version.
4. Publish the draft. Check the redirected homepage and open `/lab` to run the GraphQL query and inspect the revalidation request.
5. Open `/learn` for the source walkthrough, stale-content exercise, and interview pitch.

The homepage and `POST /api/graphql` share the same GraphQL executor. The Studio publish action calls Next.js route revalidation. Use a single local Node process for the demo. Campaign data and activity reset on restart, while a production build can retain a revalidated homepage on disk. Rebuild before restarting the production demo to reset both. The studio is unauthenticated and intended for running locally.

## Week 1 walkthrough

The source paths in this walkthrough are relative to `apps/rendering-host`.

1. Open the homepage. Find the hero layout block in `content/homepage.ts` and the initial published banner fields in `packages/shared-types/banner.ts` at the workspace root.
2. Open the catalogue. Search for `cocoa` with Daily nutrition selected. Change the category to Pantry blends to see the empty state.
3. Open Oat & Cocoa from the homepage and follow the related item to Pear & Ginger. Try an unknown slug to see the 404.
4. Follow the flow from `app/page.tsx` to `HomeSection` in `components/commercial.tsx`. The block kind acts like a rendering definition, and the structured block data plays the role of the rendering data source. The catalogue and product routes share product records and the product grid.

**Interview practice** — Explain how you would add a new home rendering without editing the homepage route. Then explain why product details can be prerendered while catalogue results use request-time URL parameters.

**Troubleshooting exercise** — Temporarily change a featured product slug to an unknown value in `content/homepage.ts`. Run `pnpm test` from the workspace root to locate the invalid content reference, then restore the slug.

## Release verification

| Check | Status |
| --- | --- |
| Catalogue filters, content references, approval, and draft isolation | Four unit tests passed |
| Published-only GraphQL schema and version transition | Two integration tests passed with the installed dependencies |
| Configured dependencies and lockfile | Lockfile included in the first push |
| Production build and browser smoke tests | Build passed and both browser checks reported success after a clean build. The Windows test runner was stopped after it hung during shutdown |
| GitHub Actions run | Validate workspace #1 passed on commit `53f866d`. Follow-up smoke-test changes await their own CI run |

Before tagging the first release, verify the Actions run and rehearse the walkthrough in `/learn` from a fresh checkout.
