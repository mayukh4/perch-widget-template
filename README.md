# perch-widget-template

The starting point for a **[Perch](https://github.com/mayukh4/perch)**
widget in its own repo. Use this template (green button, top right), and
you get a working widget, the right folder shape, and CI that proves your
widget builds against real Perch on every push.

## The shape

```
widget/
├── widget.json    the manifest — generates your whole settings UI
├── Widget.tsx     your component. Renders a Tile, uses tokens
└── server.ts      optional — fetches, holds secrets, does things
screenshot.png     your widget on a panel; the registry shows this
LICENSE            MIT by default; yours to change
```

The contract lives in Perch's
**[docs/WIDGETS.md](https://github.com/mayukh4/perch/blob/main/docs/WIDGETS.md)**
and it is complete — the manifest reference, the field types, secrets,
actions, sizing. Point Claude Code or codex at it and this folder, and it
has everything it needs.

## Developing

A widget develops inside a Perch checkout — that is where the hot reload
and the dev kiosk live:

```bash
git clone https://github.com/mayukh4/perch && cd perch && npm install
git clone https://github.com/YOU/YOUR-WIDGET /tmp/yourwidget
ln -s /tmp/yourwidget/widget widgets/yourwidget
npm run registry && npm run dev     # kiosk :5180, console :5181
```

Edit in your repo; the symlink keeps Perch seeing it live. Check it at
several sizes, check it in day **and** night, handle `data === null`, and
read the house style in Perch's `CLAUDE.md` — tokens, never literals.

## Shipping

1. Rename the id in `widget.json` (and the folder in your repo stays
   `widget/` — the id is the name that matters).
2. Screenshot it — on the real panel if you have one, the dev kiosk if not.
3. Push, let CI go green, then **create a GitHub release** (`v1.0.0`).
4. Add the `perch-widget` topic to your repo and enable issues.
5. List it: one JSON file in
   [perch-widgets](https://github.com/mayukh4/perch-widgets/blob/main/SUBMITTING.md).
