<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- All visitor-facing copy lives in `src/lib/site-content.ts`; section components in `src/components/site/` only lay it out. Why: the owner's texts and prices change often and must be editable in one place.
- Booking requests go to the owner's assistant Jarvis (`src/lib/jarvis.server.ts`, secret `JARVIS_LEAD_KEY`, optional `JARVIS_URL`), which adds the client to its CRM and replies in WhatsApp; if Jarvis is unreachable they fall back to the owner's Telegram via the connector gateway (`src/lib/telegram.server.ts`). No database. Why: the owner wants every lead handled by Jarvis without losing any.
- Photos are Lovable CDN assets imported through `src/assets/*.asset.json` pointers. Why: keeps media out of the repo. Exception: the small before/after pairs in `src/assets/cases/` are bundled files, matched by `key` to `CASES` in `site-content.ts`.
- Search data (canonical, JSON-LD, og) comes from `src/lib/seo.ts`; new pages use `pageHead` and get a line in `public/sitemap.xml`. When prices change, update `OFFERS` there too. Why: search engines and AI assistants must see the same facts as visitors.
- The site is dark-only: tokens live in `:root` of `src/styles.css`, no `.dark` block. Why: one visual direction, no theme switch.
