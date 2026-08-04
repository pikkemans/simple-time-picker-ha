# Contributing

Thanks for taking a look. This is a small, deliberately narrow card — it sets a
Home Assistant time helper and does nothing else. Bug fixes and accessibility
improvements are very welcome; features that widen the scope may not be.

## Getting set up

```bash
npm install
npm test          # unit tests for time parsing and dial geometry
npm run typecheck # tsc --noEmit
npm run build     # -> dist/simple-time-picker-card.js
```

You do not need a Home Assistant instance to work on this. Serve the repo and
open `dev/demo.html`: it stubs `hass` with two time helpers, logs every
`callService` call, and can simulate external state changes, unavailable
entities and failing writes.

```bash
npx serve .   # then open http://localhost:3000/dev/demo.html
```

## Before you open a pull request

1. **Rebuild the bundle.** `dist/simple-time-picker-card.js` is committed
   because HACS installs it directly. CI rebuilds it and fails if the committed
   file differs from a fresh build, so run `npm run build` and include the
   result in your commit.
2. **Run `npm test` and `npm run typecheck`.** Both must pass.
3. **Put logic that can be tested without a DOM in `src/time.ts`.** All the
   trigonometry and time parsing lives there precisely so it can be unit tested;
   please keep it that way rather than adding untestable maths to the component.
4. **Check it in both light and dark themes.** Colours come from Home Assistant
   theme custom properties — please don't hardcode any.

## Layout

| File                                    | Purpose                                                    |
| --------------------------------------- | ---------------------------------------------------------- |
| `src/time.ts`                           | Pure parsing and dial geometry. No DOM, fully unit tested.  |
| `src/time-dial.ts`                       | `<stp-time-dial>`, the SVG dial. Knows nothing about HA.    |
| `src/simple-time-picker-card.ts`        | The card: readout, pop-up, service call.                    |
| `src/simple-time-picker-card-editor.ts` | The visual editor, built on `<ha-form>`.                    |
| `src/types.ts`                          | The slice of the HA frontend API this card uses.            |

## Commit messages

Conventional-commit prefixes (`feat:`, `fix:`, `docs:`, `build:`) with a body
that explains *why*, not just what. If you fixed a bug, saying how you
reproduced it is much more useful than a description of the diff.
