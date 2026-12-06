# NTC Cashier Operations UI

## Audit notes

Source review found these concrete problems in the original interface:

- Four equal dashboard KPI cards competed for attention instead of showing the live queue first.
- The TV queue view used staff controls, small labels, light surfaces, and a simulated preview disclaimer.
- The kiosk put every question on one form, had no idle reset, and used a generic screen panel for the ticket.
- The queue list depended on a wide table at phone and tablet widths.
- Brand hex values and unrelated slate, blue, amber, and status classes mixed presentation with meaning.
- Sidebar promo copy and repeated decorative icon tiles took space away from current operations.

The live preview could not be opened during this pass because the computer use browser host returned “unavailable.” The source review above is not a substitute for the requested visual audit; screenshots and Lighthouse review at 375, 768, 1280, and 1920 px remain to be completed when the preview host is available.

## Tokens

Tokens live in `src/index.css` under Tailwind v4 `@theme`.

- Surfaces: `surface`, `surface-raised`, and `surface-inset` use warm ivory and paper.
- Text: `ink` and `ink-muted` are dark blue charcoal and readable grey.
- Structure: `line` and `focus` define borders and keyboard focus.
- Brand: `brand`, `brand-deep`, and supporting blue tones carry NTC navy.
- Gold: `accent` is the darker accessible gold for text; `accent-bright` is reserved for markers and small emphasis.
- Status: `waiting`, `serving`, `completed`, `skipped`, `cancelled`, and `priority` each have semantic foreground and wash tokens. Status labels always include text.
- Radius: controls and panels use the compact `rounded-md` family. Surfaces use `shadow-panel`; dialogs use `shadow-dialog`.

Avoid adding raw colors to JSX. Select a semantic token by meaning, especially for status and priority.

## Type and data

- Source Sans 3 is the UI face; Barlow Condensed is for ticket numbers and large operational figures. Both load with `display=swap` and have system fallbacks.
- Display scale uses `clamp()` and tabular numerals; page titles, body, and captions use the `text-title`, body, and `text-caption` roles.
- The body uses tabular figures so times, ticket numbers, counts, and monetary values align.

## Components and files

- Shared controls and surfaces: `src/components/ui/index.tsx` exports Button, Badge, Card, Field, Select, Dialog, Tabs, Table, Stat, and EmptyState. `Icon.tsx` provides the single-stroke icon set.
- Seed records and domain types live in `src/data/seed.ts` and `src/data/types.ts`.
- Shared formatting and legacy utility classes live in `src/lib/formatters.ts` and `src/lib/styles.ts`.
- Each user surface has its own feature module under `src/features/`. `App.tsx` owns shared route state, queue actions, and the workspace shell.

## Interaction rules

- The dashboard leads with queue length and peak wait, then shows counters and service trends.
- TV mode is dark, high contrast, and ticket-first. It hides cashier call controls, announces queue changes politely, and pulses a newly called ticket for 220 ms. Reduced motion disables that animation.
- The kiosk asks for one item at a time, uses 56 px choices, resets after two idle minutes, and prints a thermal-width receipt.
- Cashiers can call next with `N` when focus is outside a form control. Counter actions remain available as labelled buttons.
- Queue filters and sortable columns work alongside a stacked mobile ticket layout. Tables keep real header cells and sort state.
- Keep focus visible, labels tied to fields, status labels textual, and short empty states actionable.
- Use motion only to confirm a user action. Respect `prefers-reduced-motion`; keep dark colors scoped to the Queue Display.
