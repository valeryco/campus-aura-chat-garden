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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Assistant logic (anonymization, human-review classification, mock knowledge, pipeline) lives as pure functions in `src/lib/assistant/`; UI in `src/components/assistant/` only renders it. Why: keeps the prototype's rules testable and swappable for a real model later.
- Non-official answers come from OpenRouter free models via `@openrouter/sdk` in `ai.server.ts`; the free rule lives in `free-models.ts` and is re-checked server-side before each call. Why: user requires zero-cost models only and the key stays server-side.
- Conversations persist in localStorage. Why: prototype without accounts.
- Curated Aura reference data lives in `src/data/unalKnowledge.ts`; matching and response rules stay pure in `src/lib/assistant/`. Why: separates editable institutional content from testable assistant behavior.
- Structured academic reference entries are answered locally before broad official keyword matches, after human-review checks; complete reference replies bypass model calls. Why: keeps procedural guidance short and prevents unconfirmed dates or requirements from replacing it.
