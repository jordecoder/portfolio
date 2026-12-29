# Jordan Goh's portfolio

My portfolio and résumé. Every claim on the site opens its evidence: the commit, pull request, document, data or video behind it. Where nothing public exists, the site says so.

Built with Next.js (App Router), React, Tailwind CSS and TypeScript.

## Run it

You need Node.js 20.9 or later.

```sh
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run build && npm start
```

## Pages

| Address | What it is |
| --- | --- |
| `/` | Claims joined to their sources, selected work, a search over the evidence, repositories and experience |
| `/work/[slug]` | Six case studies |
| `/resume` | The résumé, which prints on A4 |
| `/fit` | Paste a job description and see which requirements have evidence. The text stays in the browser |
| `/resume.json`, `/llms.txt` | The same facts for machines |

## Edit the content

All facts live in `content/`. Pages only display them, so change a fact there and it changes everywhere.

| File | Holds |
| --- | --- |
| `profile.ts` | Name, links, headline, and `disclosure`, which keeps private details off every page |
| `sources.ts` | Every public item the site can link to |
| `claims.ts` | Each claim, the sources behind it and its limit |
| `work.ts` | The case studies |
| `resume.ts` | Education, roles, projects and skills |
| `repos.ts` | The repositories shown, with fallback figures |
| `data/` | The recorded figures behind the charts |

The PDFs in `public/` do not update by themselves. They are saved prints of `/resume`, one for each reader lens, so make them again after a change to the résumé:

| File | Printed from |
| --- | --- |
| `jordan-goh-resume.pdf` | `/resume` (data engineering) |
| `jordan-goh-resume-ai.pdf` | `/resume?lens=ai` |
| `jordan-goh-resume-software.pdf` | `/resume?lens=software` |

They link only to outside sources and email, never to this site, so a saved copy cannot point at an old address.

## How the evidence works

1. A **source** is something a reader can open. It has a kind, a title, a sentence on what it shows, and a link.
2. A **claim** lists the `id` of each source behind it. TypeScript rejects an `id` that is not in `sources.ts`.
3. A claim's **limit** says what the evidence does not show. It appears wherever the sources do.
4. A claim with nothing public behind it uses the source `no-public`, and the site shows "No public link" instead of a link.

To add a claim, add its sources first, then the claim, then its `id` to a project in `work.ts` or a bullet in `resume.ts`. Link to a fixed commit where you can, so the evidence cannot change after you cite it.

## Environment variables

All optional. Set them in `.env.local` on your computer, which git ignores, or in the project settings on Vercel.

| Name | What it does |
| --- | --- |
| `GITHUB_TOKEN` | Raises GitHub's request limit for the "last push" dates. It needs no scopes. It is read on the server only, so never give it a `NEXT_PUBLIC_` name. Without a token, or when GitHub cannot be reached, the site uses the figures in `repos.ts` |
| `NEXT_PUBLIC_SITE_URL` | The full address of the site, such as `https://example.com`, for the sitemap and share images. Without it, the site uses the production address that Vercel provides |

## Deploy on Vercel

Import the repository in Vercel and keep the settings it suggests for Next.js. There is nothing else to configure. Each push to the main branch then updates the live site, and each pull request gets its own preview address.

## Fonts

Mona Sans and Commit Mono, both under the SIL Open Font License. The licence texts are in `fonts/`. `fonts/share-image-sans.ttf` is a fixed cut of Mona Sans, renamed as its licence asks. It is used only to draw the share images, which cannot read `.woff2` files.
