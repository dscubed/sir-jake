# Maintaining the recruitment site

A short guide for whoever looks after this site next. For setup and scripts, see the [README](README.md).

## Where things live

| What                                                         | File                                                           |
| ------------------------------------------------------------ | -------------------------------------------------------------- |
| Roles, questions, dates, interview options, graduation years | `src/lib/config/recruitment.ts`                                |
| Landing page text (hero, about, process, FAQ, final CTA)     | `src/lib/config/landing.ts`                                    |
| Collection notice (form and `/privacy`)                      | `src/lib/config/notice.ts`                                     |
| Club name, Discord link                                      | `src/lib/config/site.ts`                                       |
| Notion property names                                        | `src/lib/server/notion/properties.ts`                          |
| Colours, fonts, spacing                                      | `src/app.css` (design notes in `docs/DESIGN.md`)               |
| Logo, favicon                                                | `src/lib/assets/`                                              |
| Pages                                                        | `src/routes/` (`/`, `/apply`, `/privacy`, plus the error page) |

Most changes are config only. You rarely need to touch a component.

## Roles

Each role is one `role(...)` entry in `recruitment.ts`:

```ts
role(
	'events', // id: stable slug, never change it mid-round
	'Events', // name: must match the Notion select option exactly
	'What the team does.', // landing page description, may contain {link}
	{ intro: WHO, points: ['...'] }, // "What we're looking for"
	'The question this role asks applicants.',
	{ team: 'Products', link: { label: 'Site', href: 'https://...' } } // optional
);
```

- **Adding or removing a role** updates the landing cards, the team count and the form dropdowns on its own.
- **The name must match Notion.** It's saved to the **First preference** and **Second preference** selects, so add or rename the option in Notion first, then deploy.
- **Each role has exactly one question.** It's shown when an applicant picks that role.
- **Subteams:** set `team` and name the role `"<team>: <subteam>"`, e.g. `Products: IT`. The form and Notion use the full name, and the landing card shows just `IT`. The config test fails if the name doesn't start with the team.
- **`link`** replaces `{link}` in the description with a link, e.g. `'… see the {link}.'`. The config test fails if only one of the two is there.

The general question everyone answers is `generalQuestion` in the same file.

## Dates

All in `recruitment.ts`:

- **`opensAt` / `closesAt`:** when the form accepts applications. Use ISO format with the Melbourne offset, e.g. `2027-02-20T09:00:00+11:00` (+11:00 in daylight saving, +10:00 otherwise). The server enforces these. The landing buttons switch between "Apply now" and "Applications closed" by themselves.
- **`interviews.group` / `interviews.individual`:** the options applicants tick. They must match the Notion **Group interview availability** and **Individual interview availability** options exactly.
- **`outcomesDate`:** display only, shown on the "Thanks for applying" screen.
- **`graduationOptions`:** must match the Notion **Expected graduation** options.

## Starting a new recruitment round

1. Make a new Applications database in Notion, or clear the old one. Check its select options match the config.
2. In Vercel, set `NOTION_DATA_SOURCE_ID` (production) to the new database. Keep `NOTION_TEST_DATA_SOURCE_ID` pointing at a test copy.
3. In `recruitment.ts`, update the dates, interview options, graduation years and roles.
4. Update `cycle` in `recruitment.ts` **and** its type in `src/lib/config/types.ts`.
5. Change `DRAFT_KEY` in `src/lib/apply/draft.ts` so old saved drafts don't load into the new form.
6. Update the year in the landing page `<title>` (`src/routes/+page.svelte`) and the footer copyright (`src/lib/components/layout/SiteFooter.svelte`).
7. Read through `landing.ts` (FAQ, process) for anything out of date.

## Environment variables

Set in Vercel for production and preview. Locally they go in `.env`, copied from `.env.example`. Never commit `.env`.

| Variable                     | Purpose                                                                   |
| ---------------------------- | ------------------------------------------------------------------------- |
| `APPLICANT_REPO`             | `notion` writes to Notion, `fake` keeps applications in memory            |
| `NOTION_TOKEN`               | Notion integration token (server only)                                    |
| `NOTION_DATA_SOURCE_ID`      | Real Applications database, used only when `VERCEL_ENV=production`        |
| `NOTION_TEST_DATA_SOURCE_ID` | Test database, used everywhere else                                       |
| `TURNSTILE_SECRET_KEY`       | Cloudflare Turnstile secret (server only)                                 |
| `PUBLIC_TURNSTILE_SITE_KEY`  | Turnstile site key, sent to the browser                                   |
| `FAKE_NOW`                   | Pretend it's this time, to test open/closed states. Ignored in production |

Only variables starting with `PUBLIC_` reach the browser. Never give a secret that prefix.

## Testing your change

- **Open and closed states:**
  - On the landing page in dev, add `?window=open`, `?window=closed` or `?window=upcoming` to the URL.
  - For the form, set `FAKE_NOW` in `.env` to a time inside or outside the window.
- **Before opening a PR:** run `pnpm lint`, `pnpm check` and `pnpm test`. CI runs these plus the browser tests (`pnpm test:e2e`).
- **After changing the Notion database or `properties.ts`:** run `pnpm test:notion`. It writes to the TEST database.

## Things to know

- **The landing page is prerendered** at build time. Content changes go live when Vercel redeploys, usually on merge to `main`.
- **The form validates twice.** The browser and the server use the same rules (`src/lib/domain/schema.ts`), so change a limit there and both sides follow.
- **Resumes are capped at 4 MB** because Vercel rejects request bodies over 4.5 MB. Don't raise `maxResumeBytes`.
- **Server code stays on the server.** Anything under `src/lib/server/` must only be imported from `+page.server.ts` files, never from components.
