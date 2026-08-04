import { LitElement, html, css, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';

import './time-dial.ts';
import type { DialEventDetail, DialMode } from './time-dial.ts';
import { formatHHMMSS, formatUnit, parseTime, snapMinute } from './time.ts';
import type {
  HassEntity,
  HomeAssistant,
  SimpleTimePickerCardConfig,
} from './types.ts';

const CARD_VERSION = '1.0.0';
const DOMAIN = 'input_datetime';

/**
 * Held arrow keys repeat, so keyboard commits are coalesced. Pointer releases
 * are already one-per-gesture and are written through immediately.
 */
const KEYBOARD_COMMIT_DEBOUNCE_MS = 400;

@customElement('simple-time-picker-card')
export class SimpleTimePickerCard extends LitElement {
  @property({ attribute: false }) accessor hass: HomeAssistant | undefined;

  @state() private accessor config: SimpleTimePickerCardConfig | undefined;
  @state() private accessor hour = 0;
  @state() private accessor minute = 0;
  @state() private accessor mode: DialMode = 'hour';
  @state() private accessor error: string | undefined;

  /**
   * The `HH:MM:SS` this card last sent. While it differs from the entity state
   * we are waiting for HA to catch up, and must not clobber the local value
   * with the stale one.
   */
  private pending: string | undefined;

  /** Last entity state adopted into local state, to detect external changes. */
  private lastSeenState: string | undefined;

  /**
   * The user has edited the value locally and it has not been confirmed by the
   * entity yet. Set on the first change, cleared once our write lands (or
   * fails). While dirty, incoming entity states are never adopted — otherwise
   * an unrelated state push mid-drag would yank the dial out from under them.
   */
  private dirty = false;

  private commitTimer: number | undefined;

  static getStubConfig(hass?: HomeAssistant): SimpleTimePickerCardConfig {
    const candidates = hass
      ? Object.keys(hass.states).filter((id) => id.startsWith(`${DOMAIN}.`))
      : [];
    // Prefer a genuine time-only helper; fall back to any input_datetime so the
    // card picker still has something to preview.
    const entity =
      candidates.find(
        (id) =>
          hass?.states[id]?.attributes.has_time === true &&
          hass?.states[id]?.attributes.has_date !== true
      ) ?? candidates[0];
    return { type: 'custom:simple-time-picker-card', entity: entity ?? '' };
  }

  setConfig(config: SimpleTimePickerCardConfig): void {
    if (!config?.entity) {
      throw new Error('simple-time-picker-card: "entity" is required');
    }
    if (!config.entity.startsWith(`${DOMAIN}.`)) {
      throw new Error(
        `simple-time-picker-card: "entity" must be an ${DOMAIN} time helper, got "${config.entity}"`
      );
    }
    const step = Number(config.minute_step ?? 1);
    if (!Number.isFinite(step) || step < 1 || step > 30) {
      throw new Error(
        'simple-time-picker-card: "minute_step" must be a number between 1 and 30'
      );
    }

    this.config = { ...config, minute_step: Math.floor(step) };
    // A fresh config means a fresh entity; drop state tied to the old one.
    this.pending = undefined;
    this.dirty = false;
    this.lastSeenState = undefined;
    this.error = undefined;
    this.mode = 'hour';
  }

  /** Masonry view: roughly 50px units of height. */
  getCardSize(): number {
    return 7;
  }

  /**
   * Sections view sizing. Height is left to `auto` because the dial is square
   * and its height therefore follows the column width. `min_columns` keeps the
   * grid from shrinking the dial to an untappable size.
   */
  getGridOptions(): { columns: number; rows: 'auto'; min_columns: number } {
    return { columns: 6, rows: 'auto', min_columns: 4 };
  }

  override willUpdate(changed: Map<string, unknown>): void {
    if (changed.has('hass') || changed.has('config')) {
      this.syncFromEntity();
    }
  }

  /**
   * Adopt the entity's value into local state — but never while a drag is in
   * flight, and never a value we already know is stale because our own write
   * has not landed yet.
   */
  private syncFromEntity(): void {
    const entity = this.entity;
    if (!entity) return;

    const state = entity.state;
    if (state === this.lastSeenState) return;

    // A helper that has gone unavailable carries no time. Keep showing the last
    // known one (the dial renders disabled) rather than snapping to 00:00.
    if (state === 'unavailable' || state === 'unknown') return;

    if (this.pending !== undefined) {
      // Our write landed: the entity now agrees with us. Resume tracking.
      if (state === this.pending) {
        this.pending = undefined;
        this.dirty = false;
        this.lastSeenState = state;
      }
      // Otherwise this is still the pre-write value; ignore it.
      return;
    }

    // Edited locally but not written yet — the local value wins.
    if (this.dirty) return;

    const { hour, minute } = parseTime(state);
    this.hour = hour;
    this.minute = snapMinute(minute, this.minuteStep);
    this.lastSeenState = state;
  }

  private get entity(): HassEntity | undefined {
    if (!this.hass || !this.config?.entity) return undefined;
    return this.hass.states[this.config.entity];
  }

  private get minuteStep(): number {
    return this.config?.minute_step ?? 1;
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    if (this.commitTimer !== undefined) {
      clearTimeout(this.commitTimer);
      this.commitTimer = undefined;
    }
  }

  override render() {
    if (!this.config) return nothing;

    const entity = this.entity;
    const missing = this.hass !== undefined && entity === undefined;
    const unavailable =
      entity !== undefined &&
      (entity.state === 'unavailable' || entity.state === 'unknown');
    const name =
      this.config.name ?? entity?.attributes.friendly_name ?? this.config.entity;

    if (missing) {
      return html`
        <ha-card .header=${name}>
          <div class="notice">
            Entity <code>${this.config.entity}</code> not found. Create a time
            helper in Settings → Devices &amp; services → Helpers.
          </div>
        </ha-card>
      `;
    }

    return html`
      <ha-card .header=${name}>
        <div class="content">
          ${this.renderDisplay(unavailable)}
          <stp-time-dial
            .hour=${this.hour}
            .minute=${this.minute}
            .mode=${this.mode}
            .minuteStep=${this.minuteStep}
            .disabled=${unavailable}
            @dial-change=${this.onDialChange}
            @dial-commit=${this.onDialCommit}
            @dial-advance=${this.onDialAdvance}
          ></stp-time-dial>
          ${unavailable
            ? html`<div class="notice">This helper is currently unavailable.</div>`
            : nothing}
          ${this.error
            ? html`<div class="notice error">${this.error}</div>`
            : nothing}
        </div>
      </ha-card>
    `;
  }

  /** The big HH:MM readout; each half is a button that switches dial mode. */
  private renderDisplay(disabled: boolean) {
    const segment = (unit: DialMode, value: number) => html`
      <button
        class="segment ${this.mode === unit ? 'active' : ''}"
        type="button"
        ?disabled=${disabled}
        aria-pressed=${this.mode === unit ? 'true' : 'false'}
        aria-label=${unit === 'hour' ? 'Select hour' : 'Select minute'}
        @click=${() => {
          this.mode = unit;
        }}
      >
        ${formatUnit(value)}
      </button>
    `;

    return html`
      <div class="display" role="group" aria-label="Selected time">
        ${segment('hour', this.hour)}
        <span class="colon">:</span>
        ${segment('minute', this.minute)}
      </div>
    `;
  }

  private onDialChange(event: CustomEvent<DialEventDetail>) {
    this.dirty = true;
    this.hour = event.detail.hour;
    this.minute = event.detail.minute;
  }

  private onDialAdvance() {
    this.mode = this.mode === 'hour' ? 'minute' : 'hour';
  }

  private onDialCommit(event: CustomEvent<DialEventDetail>) {
    this.hour = event.detail.hour;
    this.minute = event.detail.minute;

    if (this.commitTimer !== undefined) {
      clearTimeout(this.commitTimer);
      this.commitTimer = undefined;
    }

    if (event.detail.source === 'keyboard') {
      this.commitTimer = window.setTimeout(() => {
        this.commitTimer = undefined;
        void this.writeTime();
      }, KEYBOARD_COMMIT_DEBOUNCE_MS);
      return;
    }

    // A pointer gesture has ended — write straight through, no added latency.
    void this.writeTime();
  }

  private async writeTime(): Promise<void> {
    const entity = this.entity;
    if (!this.hass || !this.config || !entity) return;

    const time = formatHHMMSS(this.hour, this.minute);
    if (time === entity.state) {
      // Nothing to write — the user landed back on the current value.
      this.pending = undefined;
      this.dirty = false;
      this.lastSeenState = entity.state;
      return;
    }

    this.pending = time;
    this.error = undefined;
    try {
      await this.hass.callService(DOMAIN, 'set_datetime', {
        entity_id: this.config.entity,
        time,
      });
    } catch (err) {
      // The write failed, so the entity is still the source of truth.
      this.pending = undefined;
      this.dirty = false;
      this.lastSeenState = undefined;
      this.error = `Could not set the time: ${
        err instanceof Error ? err.message : String(err)
      }`;
      this.syncFromEntity();
    }
  }

  static override styles = css`
    ha-card {
      overflow: hidden;
    }

    .content {
      padding: 0 16px 20px;
      /* The numerals size against the card, not the viewport, so the card
         stays legible in a narrow sections-grid cell as well as a wide one. */
      container-type: inline-size;
    }

    .display {
      display: flex;
      align-items: baseline;
      justify-content: center;
      gap: 2px;
      margin: 4px 0 16px;
    }

    .segment {
      /* MD3 time-input field: tonal background, 3.5rem numerals. */
      appearance: none;
      border: 2px solid transparent;
      border-radius: 8px;
      background: color-mix(
        in srgb,
        var(--primary-text-color, #212121) 8%,
        transparent
      );
      color: var(--primary-text-color, #212121);
      font-family: inherit;
      font-size: clamp(1.25rem, 18cqw, 3.25rem);
      font-weight: 400;
      line-height: 1.1;
      padding: 4px clamp(4px, 3cqw, 10px);
      cursor: pointer;
      transition: background-color 120ms ease-out, border-color 120ms ease-out,
        color 120ms ease-out;
    }

    .segment:hover:not(:disabled) {
      background: color-mix(
        in srgb,
        var(--primary-color, #03a9f4) 14%,
        transparent
      );
    }

    .segment.active {
      background: color-mix(
        in srgb,
        var(--primary-color, #03a9f4) 20%,
        transparent
      );
      border-color: var(--primary-color, #03a9f4);
      color: var(--primary-color, #03a9f4);
    }

    .segment:disabled {
      cursor: default;
      color: var(--disabled-text-color, #bdbdbd);
    }

    .segment:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: 2px;
    }

    .colon {
      font-size: clamp(1rem, 15cqw, 3rem);
      line-height: 1.1;
      color: var(--secondary-text-color, #727272);
      padding: 0 2px;
    }

    .notice {
      margin-top: 16px;
      color: var(--secondary-text-color, #727272);
      font-size: 0.875rem;
      text-align: center;
      line-height: 1.4;
    }

    .notice.error {
      color: var(--error-color, #db4437);
    }

    code {
      font-family: var(--code-font-family, monospace);
      word-break: break-all;
    }

    @media (prefers-reduced-motion: reduce) {
      .segment {
        transition: none;
      }
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    'simple-time-picker-card': SimpleTimePickerCard;
  }
}

window.customCards = window.customCards ?? [];
window.customCards.push({
  type: 'simple-time-picker-card',
  name: 'Simple Time Picker',
  description: 'A Material Design clock dial for setting a time helper.',
  preview: true,
  documentationURL:
    'https://github.com/pikkemans/simple-time-picker-ha#readme',
});

console.info(
  `%c SIMPLE-TIME-PICKER-CARD %c ${CARD_VERSION} `,
  'color: white; background: #03a9f4; font-weight: 700;',
  'color: #03a9f4; background: white; font-weight: 700;'
);
