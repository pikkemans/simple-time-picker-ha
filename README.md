# Simple Time Picker Card

A Material Design 3 clock dial for Home Assistant. Drag around the dial to set a
time helper — no number spinners.

- **24-hour dial with two rings** — `1`–`12` on the outside, `13`–`23` and `00`
  on the inside, so there is no AM/PM to think about.
- **One service call per gesture** — the helper is written once when you let go,
  not on every pixel of the drag.
- **Themed, not hardcoded** — colours come from your Home Assistant theme, so
  light, dark, and custom themes all work.
- **Keyboard and screen-reader accessible** — the dial is a real slider.
- ~35 KB, no runtime dependencies beyond the bundled Lit.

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
Picker*. Or add it by YAML:

```yaml
type: custom:simple-time-picker-card
entity: input_datetime.wake_up
```

With every option set:

```yaml
type: custom:simple-time-picker-card
entity: input_datetime.wake_up
name: Wake up
minute_step: 5
```

### Options

| Option        | Type   | Default              | Description                                                                 |
| ------------- | ------ | -------------------- | --------------------------------------------------------------------------- |
| `type`        | string | **required**         | `custom:simple-time-picker-card`                                            |
| `entity`      | string | **required**         | An `input_datetime` time helper. The card refuses other domains.            |
| `name`        | string | entity friendly name | Card header.                                                                |
| `minute_step` | number | `1`                  | Snap minutes to this increment, `1`–`30`. Also the arrow-key step size.     |

## How it works

Tap the **hours** or **minutes** half of the big readout to choose which one the
dial edits, then drag. Releasing the dial calls
`input_datetime.set_datetime` with the new `time`. Seconds are always written as
`00`.

The card shows the helper's live value, so a change made from an automation or
another dashboard appears immediately — except while you are mid-drag, where
your own input wins until it is saved.

### Keyboard

Focus the dial with <kbd>Tab</kbd>, then:

| Key                                            | Action                                |
| ---------------------------------------------- | ------------------------------------- |
| <kbd>↑</kbd> <kbd>→</kbd>                      | Next value                            |
| <kbd>↓</kbd> <kbd>←</kbd>                      | Previous value                        |
| <kbd>Page Up</kbd> <kbd>Page Down</kbd>        | Jump 6 hours / 15 minutes             |
| <kbd>Home</kbd> <kbd>End</kbd>                 | First / last value                    |
| <kbd>Enter</kbd> <kbd>Space</kbd>              | Switch between hours and minutes      |

Held keys are coalesced into a single service call.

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

| File                             | Purpose                                                             |
| -------------------------------- | ------------------------------------------------------------------- |
| `src/time.ts`                    | Pure time parsing and dial trigonometry. No DOM — fully unit tested. |
| `src/time-dial.ts`               | `<stp-time-dial>`, the SVG dial. Presentational; knows nothing of HA. |
| `src/simple-time-picker-card.ts` | The card: reads the entity, calls the service, renders the readout.  |

## License

MIT © Hans Homan
