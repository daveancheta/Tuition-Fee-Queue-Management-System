# Redesign changelog

- **Login:** replaced the split-screen marketing panel with a calm centered staff sign-in, explicit Admin/Cashier selection, visible password control, and inline errors.
- **Dashboard:** made the live queue the hero, surfaced current staffing action, kept wait trends secondary, and added direct chart values and focusable points.
- **Queue Display:** moved into a dedicated TV surface with dark colors, oversized tabular tickets, next-in-line strip, announcement banner, and no cashier controls.
- **Counter Management / My Counter:** elevated Call next, added serving duration, recall, skip, complete, and the `N` cashier shortcut.
- **Priority Counter:** moved priority queue actions and activity into a dedicated view, with readable labels and visible lane status.
- **Queue List:** moved into its own view with status chips, search, sortable columns, pagination, and stacked ticket cards on mobile/tablet widths.
- **Self-Service Kiosk:** split ticket creation into four questions, enlarged touch controls, added a two-minute idle reset, and formatted the receipt for thermal printing.
- **Recommendations / Settings:** moved into dedicated views and replaced promotional messaging with queue-specific operational guidance.
- **Navigation / shared UI:** introduced NTC navy and accessible gold tokens, compact tablet rail, mobile drawer, reusable controls, icon set, data modules, and formatters.

## Trade-offs and remaining review

- This remains a session-only demo with seeded records, simulated login, and directional wait/staffing estimates. Recommendations are not produced by a live model.
- The browser access host was unavailable, so the requested viewport screenshots, keyboard-only end-to-end pass, and Lighthouse score could not be run. Build and TypeScript checks pass; visual review should be completed in the preview panel when it is reachable.
