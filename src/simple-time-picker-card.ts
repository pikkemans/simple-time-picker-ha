import { LitElement, html, css, nothing } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';

import './time-dial.ts';
import './simple-time-picker-card-editor.ts';
import type { DialEventDetail, DialMode } from './time-dial.ts';
import { formatHHMMSS, formatUnit, parseTime, snapMinute } from './time.ts';
import type {
  HassEntity,
  HomeAssistant,
  NameAlign,
  SimpleTimePickerCardConfig,
} from './types.ts';

const CARD_VERSION = '1.2.0';
const DOMAIN = 'input_datetime';

export const NAME_ALIGNMENTS: NameAlign[] = ['left', 'center', 'right'];
const DEFAULT_NAME_ALIGN: NameAlign = 'center';

@customElement('simple-time-picker-card')
export class SimpleTimePickerCard extends LitElement {
  @property({ attribute: false }) accessor hass: HomeAssistant | undefined;

  @state() private accessor config: SimpleTimePickerCardConfig | undefined;

  /** The helper's value, as shown on the collapsed card. */
  @state() private accessor hour = 0;
  @state() private accessor minute = 0;

  /** The value being edited in the dialog. Discarded unless the user hits OK. */
  @state() private accessor draftHour = 0;
  @state() private accessor draftMinute = 0;

  @state() private accessor dialogOpen = false;
  @state() private accessor mode: DialMode = 'hour';
  @state() private accessor error: string | undefined;

  @query('dialog') private accessor dialogEl!: HTMLDialogElement | null;

  /**
   * The `HH:MM:SS` this card last sent. Until the entity agrees, incoming
   * states are still the pre-write value and must not overwrite the optimistic
   * local one.
   */
  private pending: string | undefined;

  /** Last entity state adopted locally, to detect external changes cheaply. */
  private lastSeenState: string | undefined;

  /** Safety timer to release the pending lock if the server's update fails to arrive. */
  private pendingTimer: number | undefined;

  static getConfigElement() {
    return document.createElement('simple-time-picker-card-editor');
  }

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

    const align = config.name_align ?? DEFAULT_NAME_ALIGN;
    if (!NAME_ALIGNMENTS.includes(align)) {
      throw new Error(
        `simple-time-picker-card: "name_align" must be one of ${NAME_ALIGNMENTS.join(
          ', '
        )}`
      );
    }

    this.config = {
      ...config,
      minute_step: Math.floor(step),
      name_align: align,
    };
    // A fresh config means a fresh entity; drop state tied to the old one.
    this.pending = undefined;
    this.lastSeenState = undefined;
    this.error = undefined;
    this.dialogOpen = false;
    this.mode = 'hour';
  }

  /** Collapsed card is a header plus one line of numerals. */
  getCardSize(): number {
    return 2;
  }

  getGridOptions(): { columns: number; rows: 'auto'; min_columns: number } {
    return { columns: 6, rows: 'auto', min_columns: 3 };
  }

  override willUpdate(changed: Map<string, unknown>): void {
    if (changed.has('hass') || changed.has('config')) {
      this.syncFromEntity();
    }
  }

  /**
   * Adopt the entity's value. Safe to do at any time now that edits live in a
   * separate draft — the collapsed card always mirrors the helper.
   */
  private syncFromEntity(): void {
    const entity = this.entity;
    if (!entity) return;

    const state = entity.state;
    if (state === this.lastSeenState) return;

    // A helper that has gone unavailable carries no time. Keep showing the last
    // known one rather than snapping to 00:00.
    if (state === 'unavailable' || state === 'unknown') return;

    if (this.pending !== undefined) {
      // Our write landed: the entity now agrees with us. Resume tracking.
      if (state === this.pending) {
        this.pending = undefined;
        this.lastSeenState = state;
        if (this.pendingTimer !== undefined) {
          window.clearTimeout(this.pendingTimer);
          this.pendingTimer = undefined;
        }
      }
      // Otherwise this is still the pre-write value; ignore it.
      return;
    }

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

  private get nameAlign(): NameAlign {
    return this.config?.name_align ?? DEFAULT_NAME_ALIGN;
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    if (this.pendingTimer !== undefined) {
      window.clearTimeout(this.pendingTimer);
      this.pendingTimer = undefined;
    }
  }

  private get unavailable(): boolean {
    const entity = this.entity;
    return (
      entity === undefined ||
      entity.state === 'unavailable' ||
      entity.state === 'unknown'
    );
  }

  /**
   * Drive the native dialog from state. `showModal()` puts it in the browser's
   * top layer, so it cannot be clipped by the dashboard's stacking contexts the
   * way an absolutely positioned overlay inside the card would be.
   */
  override updated(changed: Map<string, unknown>): void {
    if (!changed.has('dialogOpen')) return;
    const dialog = this.dialogEl;
    if (!dialog) return;

    if (this.dialogOpen && !dialog.open) {
      dialog.showModal();
      // Land focus on the dial so it is immediately keyboard-drivable, once the
      // dial has rendered the SVG that takes focus.
      const dial = this.renderRoot.querySelector('stp-time-dial');
      if (dial) void dial.updateComplete.then(() => dial.focusDial());
    } else if (!this.dialogOpen && dialog.open) {
      dialog.close();
    }
  }

  override render() {
    if (!this.config) return nothing;

    const entity = this.entity;
    const missing = this.hass !== undefined && entity === undefined;
    const name =
      this.config.name ?? entity?.attributes.friendly_name ?? this.config.entity;

    if (missing) {
      return html`
        <ha-card>
          ${this.renderHeader(name)}
          <div class="notice">
            Entity <code>${this.config.entity}</code> not found. Create a time
            helper in Settings → Devices &amp; services → Helpers.
          </div>
        </ha-card>
      `;
    }

    return html`
      <ha-card>
        ${this.renderHeader(name)}
        <div class="content">
          ${this.renderReadout({
            hour: this.hour,
            minute: this.minute,
            disabled: this.unavailable,
            onSelect: (unit) => this.openDialog(unit),
            active: undefined,
          })}
          ${this.unavailable
            ? html`<div class="notice">This helper is currently unavailable.</div>`
            : nothing}
          ${this.error
            ? html`<div class="notice error">${this.error}</div>`
            : nothing}
        </div>
      </ha-card>
      ${this.renderDialog(name)}
    `;
  }

  /**
   * The card header.
   *
   * Rendered here rather than via `<ha-card .header>` because that markup lives
   * inside ha-card's own shadow DOM, where this element cannot reach it to
   * change the alignment. The styling below mirrors ha-card's own header and
   * reads the same theme custom properties, so themes still apply.
   *
   * An empty `name` hides the header entirely, matching ha-card's behaviour.
   */
  private renderHeader(name: string) {
    if (!name) return nothing;
    return html`
      <h2 class="card-header align-${this.nameAlign}">${name}</h2>
    `;
  }

  /**
   * The `HH:MM` numerals. Used both on the collapsed card (where a tap opens
   * the dialog) and inside it (where a tap switches which unit the dial edits).
   */
  private renderReadout(options: {
    hour: number;
    minute: number;
    disabled: boolean;
    active: DialMode | undefined;
    onSelect: (unit: DialMode) => void;
  }) {
    const segment = (unit: DialMode, value: number) => html`
      <button
        class="segment ${options.active === unit ? 'active' : ''}"
        type="button"
        ?disabled=${options.disabled}
        aria-label=${unit === 'hour' ? 'Hours' : 'Minutes'}
        aria-pressed=${options.active
          ? options.active === unit
            ? 'true'
            : 'false'
          : nothing}
        title=${options.active ? nothing : 'Change time'}
        @click=${() => options.onSelect(unit)}
      >
        ${formatUnit(value)}
      </button>
    `;

    return html`
      <div class="display" role="group" aria-label="Time">
        ${segment('hour', options.hour)}
        <span class="colon">:</span>
        ${segment('minute', options.minute)}
      </div>
    `;
  }

  private renderDialog(name: string) {
    return html`
      <dialog
        aria-label=${`Set ${name}`}
        @close=${this.onDialogClose}
        @cancel=${this.onDialogCancel}
        @click=${this.onDialogBackdropClick}
      >
        <div class="sheet" @click=${(e: Event) => e.stopPropagation()}>
          <h2 class="dialog-title">Select time</h2>
          ${this.renderReadout({
            hour: this.draftHour,
            minute: this.draftMinute,
            disabled: false,
            active: this.mode,
            onSelect: (unit) => {
              this.mode = unit;
            },
          })}
          <stp-time-dial
            .hour=${this.draftHour}
            .minute=${this.draftMinute}
            .mode=${this.mode}
            .minuteStep=${this.minuteStep}
            @dial-change=${this.onDialChange}
            @dial-commit=${this.onDialCommit}
            @dial-advance=${this.onDialAdvance}
          ></stp-time-dial>
          <div class="actions">
            <button class="text-button" type="button" @click=${this.cancel}>
              Cancel
            </button>
            <button class="text-button" type="button" @click=${this.confirm}>
              OK
            </button>
          </div>
        </div>
      </dialog>
    `;
  }

  private openDialog(unit: DialMode): void {
    if (this.unavailable) return;
    // Start from the helper's current value every time the dialog opens.
    this.draftHour = this.hour;
    this.draftMinute = this.minute;
    this.mode = unit;
    this.error = undefined;
    this.dialogOpen = true;
  }

  private cancel(): void {
    this.dialogOpen = false;
  }

  private confirm(): void {
    this.dialogOpen = false;
    void this.writeTime(this.draftHour, this.draftMinute);
  }

  /** Esc closes without saving, matching Cancel. */
  private onDialogCancel(event: Event): void {
    event.preventDefault();
    this.dialogOpen = false;
  }

  /** Keep state in step when the dialog closes by any route. */
  private onDialogClose(): void {
    this.dialogOpen = false;
  }

  /**
   * A click that reaches the dialog element itself landed on the backdrop —
   * clicks on the sheet stop propagating. Treat it as Cancel.
   */
  private onDialogBackdropClick(event: Event): void {
    if (event.target === this.dialogEl) this.dialogOpen = false;
  }

  private onDialChange(event: CustomEvent<DialEventDetail>) {
    this.draftHour = event.detail.hour;
    this.draftMinute = event.detail.minute;
  }

  private onDialAdvance() {
    this.mode = this.mode === 'hour' ? 'minute' : 'hour';
  }

  /**
   * Nothing is written until OK. A finished pointer gesture on the hour ring
   * advances to minutes, which is how the Material 3 picker behaves.
   */
  private onDialCommit(event: CustomEvent<DialEventDetail>) {
    this.draftHour = event.detail.hour;
    this.draftMinute = event.detail.minute;
    if (event.detail.source === 'pointer' && this.mode === 'hour') {
      this.mode = 'minute';
    }
  }

  private async writeTime(hour: number, minute: number): Promise<void> {
    const entity = this.entity;
    if (!this.hass || !this.config || !entity) return;

    if (this.pendingTimer !== undefined) {
      window.clearTimeout(this.pendingTimer);
      this.pendingTimer = undefined;
    }

    const time = formatHHMMSS(hour, minute);
    if (time === entity.state) {
      this.pending = undefined;
      this.lastSeenState = entity.state;
      return;
    }

    // Show the new value straight away; reconciled once HA echoes it back.
    this.hour = hour;
    this.minute = minute;
    this.pending = time;
    this.error = undefined;

    // Safety fallback: if Home Assistant doesn't respond or agrees with a different
    // state within 3 seconds, release the lock and force synchronization.
    this.pendingTimer = window.setTimeout(() => {
      this.pendingTimer = undefined;
      this.pending = undefined;
      // Clearing `lastSeenState` too is what actually makes the resync happen:
      // the entity may still hold its pre-write value, and syncFromEntity()
      // bails on `state === lastSeenState`, leaving the stale optimistic value
      // on screen. Forgetting it forces the helper's value to be re-adopted.
      this.lastSeenState = undefined;
      this.syncFromEntity();
    }, 3000);

    try {
      await this.hass.callService(DOMAIN, 'set_datetime', {
        entity_id: this.config.entity,
        time,
      });
    } catch (err) {
      // The write failed, so the entity is still the source of truth.
      if (this.pendingTimer !== undefined) {
        window.clearTimeout(this.pendingTimer);
        this.pendingTimer = undefined;
      }
      this.pending = undefined;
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

    /* Mirrors ha-card's built-in .card-header, including the theme variables it
       reads, so a custom theme restyles this header the same way it would a
       native one. Only the alignment is ours. */
    .card-header {
      display: block;
      margin: 0;
      padding: 12px 16px 16px;
      color: var(--ha-card-header-color, var(--primary-text-color, #212121));
      font-family: var(--ha-card-header-font-family, inherit);
      font-size: var(--ha-card-header-font-size, 24px);
      font-weight: normal;
      letter-spacing: -0.012em;
      line-height: 1.4;
      /* Long friendly names should wrap rather than overflow the card. */
      overflow-wrap: anywhere;
    }

    .card-header.align-left {
      text-align: left;
    }

    .card-header.align-center {
      text-align: center;
    }

    .card-header.align-right {
      text-align: right;
    }

    .content {
      padding: 0 16px 16px;
      container-type: inline-size;
    }

    .display {
      display: flex;
      align-items: baseline;
      justify-content: center;
      gap: 2px;
    }

    .segment {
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
      margin-top: 12px;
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

    /* ---- Pop-up ------------------------------------------------------- */

    dialog {
      border: none;
      padding: 0;
      background: transparent;
      max-width: none;
      max-height: none;
      color: var(--primary-text-color, #212121);
    }

    dialog::backdrop {
      background: rgba(0, 0, 0, 0.55);
    }

    .sheet {
      /* MD3 dialog surface. */
      box-sizing: border-box;
      width: min(92vw, 328px);
      max-height: 90vh;
      overflow-y: auto;
      padding: 20px 20px 12px;
      border-radius: 28px;
      background: var(--card-background-color, var(--ha-card-background, #fff));
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.28);
      container-type: inline-size;
    }

    .dialog-title {
      margin: 0 0 12px;
      font-size: 0.8125rem;
      font-weight: 500;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--secondary-text-color, #727272);
    }

    .sheet .display {
      margin-bottom: 16px;
    }

    .actions {
      display: flex;
      justify-content: flex-end;
      gap: 8px;
      margin-top: 12px;
    }

    .text-button {
      appearance: none;
      border: none;
      background: none;
      border-radius: 20px;
      padding: 10px 16px;
      font-family: inherit;
      font-size: 0.875rem;
      font-weight: 500;
      letter-spacing: 0.02em;
      color: var(--primary-color, #03a9f4);
      cursor: pointer;
      transition: background-color 120ms ease-out;
    }

    .text-button:hover {
      background: color-mix(
        in srgb,
        var(--primary-color, #03a9f4) 12%,
        transparent
      );
    }

    .text-button:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: 1px;
    }

    @media (prefers-reduced-motion: reduce) {
      .segment,
      .text-button {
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
