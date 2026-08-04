# Simple Time Picker Card

[![CI](https://github.com/pikkemans/simple-time-picker-ha/actions/workflows/ci.yml/badge.svg)](https://github.com/pikkemans/simple-time-picker-ha/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![hacs](https://img.shields.io/badge/HACS-custom-41BDF5.svg)](https://hacs.xyz)

A Material Design 3 time picker for Home Assistant. The card itself stays
compact — just the name and the time — and tapping the time opens the clock dial
in a pop-up.

![Tapping the time on the card opens a Material Design clock dial, picking 14:10 and confirming with OK](https://raw.githubusercontent.com/pikkemans/simple-time-picker-ha/main/docs/demo.gif)

- **Compact by default** — a ~150px card showing only the helper's value, so it
  sits happily next to other cards.
- **Dial in a pop-up** — tap the hours or the minutes and the Material 3 clock
  dial opens focused on the half you tapped.
- **Cancel / OK** — nothing is written until you confirm, so a mis-drag costs
  nothing. <kbd>Esc</kbd> and a click outside both cancel.
- **24-hour dial with two rings** — `1`–`12` on the outside, `13`–`23` and `00`
  on the inside, so there is no AM/PM to think about.
- **Themed, not hardcoded** — colours come from your Home Assistant theme, so
  light, dark, and custom themes all work.
- **Configurable from the UI** — ships a visual editor, so YAML is optional.
- **Keyboard and screen-reader accessible** — the dial is a real slider, and the
  pop-up is a native `<dialog>` with proper focus handling.
- ~43 KB, no runtime dependencies beyond the bundled Lit.

## Requirements

A **time helper**: an `input_datetime` entity with time enabled and date
disabled. Create one under **Settings → Devices & services → Helpers → Create
helper → Date and/or time → Time**.

## Installation

### HACS

1. **HACS → Frontend → ⋮ → Custom repositories**
2. Add `https://github.com/pikkemans/simple-time-picker-ha` with category
   **Lovelace**.
3. Install **Simple Time Picker**, then reload your browser.

### Manual

1. Copy `dist/simple-time-picker-card.js` into `<config>/www/`.
2. Go to **Settings → Dashboards → ⋮ → Resources → Add resource**:
   - URL: `/local/simple-time-picker-card.js`
   - Type: **JavaScript module**
3. Reload your browser.

## Usage

The card appears in the dashboard's **Add card** picker as *Simple Time
Picker*, and comes with a visual editor — pick the helper, set a title and a
minute step without touching YAML.

If you prefer YAML:

```yaml
type: custom:simple-time-picker-card
entity: input_datetime.wake_up
```

With every option set:

```yaml
type: custom:simple-time-picker-card
entity: input_datetime.wake_up
name: Wake up
name_align: center
minute_step: 5
```

### Options

| Option        | Type   | Default              | Description                                                                 |
| ------------- | ------ | -------------------- | --------------------------------------------------------------------------- |
| `type`        | string | **required**         | `custom:simple-time-picker-card`                                            |
| `entity`      | string | **required**         | An `input_datetime` time helper. The card refuses other domains.            |
| `name`        | string | entity friendly name | Card header. Set to `""` to hide it.                                       |
| `name_align`  | string | `center`             | Header alignment: `left`, `center` or `right`.                               |
| `minute_step` | number | `1`                  | Snap minutes to this increment, `1`–`30`. Also the arrow-key step size.     |

## How it works

The card shows the helper's value. Tap the **hours** or the **minutes** and a
pop-up opens with the clock dial, already editing the half you tapped.

Inside the pop-up, drag around the dial or tap a number. Picking an hour moves
you on to the minutes automatically, as the Material 3 picker does. The readout
at the top shows what you are about to save, and you can tap either half to go
back to it.

Nothing is written until you press **OK**, which calls
`input_datetime.set_datetime` with the new `time` — seconds are always `00`.
**Cancel**, <kbd>Esc</kbd>, and clicking outside the pop-up all discard the edit
and leave the helper alone.

The card tracks the helper's live value, so a change made by an automation or
another dashboard shows up on its own. The one exception is the moment just
after you press OK: the card shows your new value immediately and waits for Home
Assistant to confirm it, ignoring other updates for up to 3 seconds. If the
confirmation never arrives — an automation overwrote it, say — the card falls
back to whatever the helper actually holds.

If a helper goes unavailable the card keeps showing its last known time and the
numbers stop being tappable.

### Keyboard

The dial takes focus as soon as the pop-up opens:

| Key                                            | Action                                |
| ---------------------------------------------- | ------------------------------------- |
| <kbd>↑</kbd> <kbd>→</kbd>                      | Next value                            |
| <kbd>↓</kbd> <kbd>←</kbd>                      | Previous value                        |
| <kbd>Page Up</kbd> <kbd>Page Down</kbd>        | Jump 6 hours / 15 minutes             |
| <kbd>Home</kbd> <kbd>End</kbd>                 | First / last value                    |
| <kbd>Enter</kbd> <kbd>Space</kbd>              | Switch between hours and minutes      |
| <kbd>Esc</kbd>                                 | Close without saving                  |

<kbd>Tab</kbd> reaches Cancel and OK.

## Development

```bash
npm install
npm run build       # -> dist/simple-time-picker-card.js
npm run watch       # rebuild on change
npm run typecheck   # tsc --noEmit
npm test            # unit tests for the dial geometry and time parsing
```

To try the card without Home Assistant, serve the repo and open
`dev/demo.html`. It stubs `hass` with two time helpers, logs every
`callService` call, and has buttons to simulate external state changes,
unavailable entities, and failing writes:

```bash
npx serve .   # then open http://localhost:3000/dev/demo.html
```

### Layout

| File                                    | Purpose                                                             |
| --------------------------------------- | ------------------------------------------------------------------- |
| `src/time.ts`                           | Pure time parsing and dial trigonometry. No DOM — fully unit tested. |
| `src/time-dial.ts`                      | `<stp-time-dial>`, the SVG dial. Presentational; knows nothing of HA. |
| `src/simple-time-picker-card.ts`        | The card: compact readout, the pop-up, and the service call.         |
| `src/simple-time-picker-card-editor.ts` | The visual editor, built on Home Assistant's `<ha-form>`.            |
| `src/types.ts`                          | The slice of the HA frontend API this card uses, declared locally.   |

The pop-up is a native `<dialog>` opened with `showModal()`, which renders it in
the browser's top layer. That is deliberate: an overlay positioned inside the
card's own shadow DOM gets clipped by `ha-card`'s `overflow: hidden` and by the
dashboard's stacking contexts.

## License

MIT © Hans Homan
