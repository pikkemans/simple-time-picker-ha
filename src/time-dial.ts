import { LitElement, html, svg, css } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import type { SVGTemplateResult } from 'lit';

import {
  INNER_RING_RATIO,
  formatDisplay,
  hourDialPosition,
  hourFromPoint,
  isInnerHour,
  minuteFromPoint,
  pointFor,
  snapMinute,
  wrapStep,
} from './time.ts';

export type DialMode = 'hour' | 'minute';

/** What produced a commit. Pointer releases are already one-per-gesture;
 *  keystrokes arrive in bursts and need coalescing by the consumer. */
export type CommitSource = 'pointer' | 'keyboard';

export interface DialEventDetail {
  hour: number;
  minute: number;
  source?: CommitSource;
}

/** Dial geometry, in SVG user units. The card scales it with CSS. */
const VIEW = 256;
const CENTRE = VIEW / 2;
const OUTER_RADIUS = 104;
const INNER_RADIUS = OUTER_RADIUS * INNER_RING_RATIO;
const KNOB_RADIUS = 19;
const CENTRE_DOT_RADIUS = 3.5;

/**
 * A Material Design 3 clock dial for picking a 24-hour time.
 *
 * Purely presentational: it holds no Home Assistant state and performs no
 * service calls. It reports `dial-change` while the user is dragging and
 * `dial-commit` once, on release — the parent decides what those mean.
 */
@customElement('stp-time-dial')
export class StpTimeDial extends LitElement {
  @property({ type: Number }) accessor hour = 0;
  @property({ type: Number }) accessor minute = 0;
  @property({ type: String }) accessor mode: DialMode = 'hour';
  @property({ type: Number, attribute: 'minute-step' }) accessor minuteStep = 1;
  @property({ type: Boolean, reflect: true }) accessor disabled = false;

  /** True while a pointer drag is in flight, so the knob can grow. */
  @state() private accessor dragging = false;

  private pointerId: number | null = null;

  static override styles = css`
    :host {
      display: block;
      /* The dial face: a subtle tonal surface derived from the theme accent,
         mirroring MD3's surface-variant without hardcoding a colour. */
      --stp-dial-face: color-mix(
        in srgb,
        var(--primary-color, #03a9f4) 12%,
        var(--card-background-color, var(--ha-card-background, #fff))
      );
      --stp-accent: var(--primary-color, #03a9f4);
    }

    :host([disabled]) {
      opacity: 0.5;
      pointer-events: none;
    }

    svg {
      display: block;
      width: 100%;
      height: auto;
      max-width: 264px;
      margin: 0 auto;
      /* Keep the dashboard from scrolling when a drag starts on the dial. */
      touch-action: none;
      -webkit-user-select: none;
      user-select: none;
      outline: none;
      cursor: pointer;
    }

    .face {
      fill: var(--stp-dial-face);
    }

    .hand {
      stroke: var(--stp-accent);
      stroke-width: 2;
      stroke-linecap: round;
    }

    .knob {
      fill: var(--stp-accent);
    }

    .centre {
      fill: var(--stp-accent);
    }

    /* A hollow ring marks a minute that has no printed label, so the
       selection stays legible between the 5-minute marks. */
    .knob-hollow {
      fill: var(--card-background-color, var(--ha-card-background, #fff));
      stroke: var(--stp-accent);
      stroke-width: 2;
    }

    .label {
      fill: var(--primary-text-color, #212121);
      font-size: 15px;
      font-weight: 500;
      text-anchor: middle;
      dominant-baseline: central;
      font-family: var(--paper-font-body1_-_font-family, inherit);
    }

    .label.inner {
      fill: var(--secondary-text-color, #727272);
      font-size: 12.5px;
      font-weight: 400;
    }

    .label.selected {
      /* Sits on top of the accent-filled knob. */
      fill: var(--text-primary-color, #fff);
      font-weight: 500;
    }

    .tick {
      fill: var(--secondary-text-color, #727272);
      opacity: 0.55;
    }

    .hand,
    .knob,
    .knob-hollow {
      transition: all 120ms ease-out;
    }

    .dragging .hand,
    .dragging .knob,
    .dragging .knob-hollow {
      transition: none;
    }

    svg:focus-visible .face {
      /* Focus ring drawn on the face itself so it follows the circle. */
      stroke: var(--stp-accent);
      stroke-width: 2;
      stroke-dasharray: 3 3;
    }

    @media (prefers-reduced-motion: reduce) {
      .hand,
      .knob,
      .knob-hollow {
        transition: none;
      }
    }
  `;

  /**
   * Move focus to the dial itself. Exposed so a parent can hand over keyboard
   * focus without reaching into this element's shadow root.
   */
  focusDial(): void {
    this.renderRoot.querySelector<SVGSVGElement>('svg')?.focus();
  }

  override render() {
    const selected = this.mode === 'hour' ? this.hour : this.minute;
    const size = this.mode === 'hour' ? 24 : 60;

    return html`
      <svg
        viewBox="0 0 ${VIEW} ${VIEW}"
        class=${this.dragging ? 'dragging' : ''}
        role="slider"
        tabindex=${this.disabled ? -1 : 0}
        aria-label=${this.mode === 'hour' ? 'Hour' : 'Minute'}
        aria-valuemin="0"
        aria-valuemax=${size - 1}
        aria-valuenow=${selected}
        aria-valuetext=${formatDisplay(this.hour, this.minute)}
        aria-disabled=${this.disabled ? 'true' : 'false'}
        @pointerdown=${this.onPointerDown}
        @pointermove=${this.onPointerMove}
        @pointerup=${this.onPointerUp}
        @pointercancel=${this.onPointerUp}
        @keydown=${this.onKeyDown}
      >
        <circle class="face" cx=${CENTRE} cy=${CENTRE} r=${OUTER_RADIUS + 24} />
        ${this.renderSelection()}
        ${this.mode === 'hour' ? this.renderHourLabels() : this.renderMinuteRing()}
        <circle
          class="centre"
          cx=${CENTRE}
          cy=${CENTRE}
          r=${CENTRE_DOT_RADIUS}
        />
      </svg>
    `;
  }

  /** The hand and knob pointing at the current value. */
  private renderSelection(): SVGTemplateResult {
    const isHour = this.mode === 'hour';
    const position = isHour ? hourDialPosition(this.hour) : this.minute;
    const steps = isHour ? 12 : 60;
    const radius =
      isHour && isInnerHour(this.hour) ? INNER_RADIUS : OUTER_RADIUS;

    const { x, y } = pointFor(position, steps, radius);
    const cx = CENTRE + x;
    const cy = CENTRE + y;

    // Stop the hand at the edge of the knob rather than under it.
    const handLength = Math.max(radius - KNOB_RADIUS, 0);
    const handEnd = pointFor(position, steps, handLength);

    // Minutes without a printed label get a hollow knob (MD3 behaviour).
    const hollow = !isHour && this.minute % 5 !== 0;

    return svg`
      <line
        class="hand"
        x1=${CENTRE}
        y1=${CENTRE}
        x2=${CENTRE + handEnd.x}
        y2=${CENTRE + handEnd.y}
      />
      <circle
        class=${hollow ? 'knob-hollow' : 'knob'}
        cx=${cx}
        cy=${cy}
        r=${hollow ? KNOB_RADIUS * 0.32 : KNOB_RADIUS}
      />
    `;
  }

  /** Two rings of hour labels: 1–12 outside, 00 and 13–23 inside. */
  private renderHourLabels(): SVGTemplateResult[] {
    const labels: SVGTemplateResult[] = [];
    for (let hour = 0; hour < 24; hour++) {
      const inner = isInnerHour(hour);
      const radius = inner ? INNER_RADIUS : OUTER_RADIUS;
      const { x, y } = pointFor(hourDialPosition(hour), 12, radius);
      const selected = hour === this.hour;
      labels.push(svg`
        <text
          class="label ${inner ? 'inner' : ''} ${selected ? 'selected' : ''}"
          x=${CENTRE + x}
          y=${CENTRE + y}
          aria-hidden="true"
        >${String(hour).padStart(2, '0')}</text>
      `);
    }
    return labels;
  }

  /** Minute labels every 5, with small dots for the minutes in between. */
  private renderMinuteRing(): SVGTemplateResult[] {
    const marks: SVGTemplateResult[] = [];
    for (let minute = 0; minute < 60; minute++) {
      const { x, y } = pointFor(minute, 60, OUTER_RADIUS);
      if (minute % 5 === 0) {
        marks.push(svg`
          <text
            class="label ${minute === this.minute ? 'selected' : ''}"
            x=${CENTRE + x}
            y=${CENTRE + y}
            aria-hidden="true"
          >${String(minute).padStart(2, '0')}</text>
        `);
      } else if (minute !== this.minute) {
        marks.push(
          svg`<circle class="tick" cx=${CENTRE + x} cy=${CENTRE + y} r="1.5" aria-hidden="true" />`
        );
      }
    }
    return marks;
  }

  private onPointerDown(event: PointerEvent) {
    if (this.disabled) return;
    event.preventDefault();
    const svgEl = event.currentTarget as SVGSVGElement;
    svgEl.setPointerCapture(event.pointerId);
    svgEl.focus();
    this.pointerId = event.pointerId;
    this.dragging = true;
    this.applyPointer(event);
  }

  private onPointerMove(event: PointerEvent) {
    if (!this.dragging || event.pointerId !== this.pointerId) return;
    event.preventDefault();
    this.applyPointer(event);
  }

  private onPointerUp(event: PointerEvent) {
    if (!this.dragging || event.pointerId !== this.pointerId) return;
    event.preventDefault();
    const svgEl = event.currentTarget as SVGSVGElement;
    if (svgEl.hasPointerCapture(event.pointerId)) {
      svgEl.releasePointerCapture(event.pointerId);
    }
    this.dragging = false;
    this.pointerId = null;
    this.applyPointer(event);
    this.commit('pointer');
  }

  /** Map a pointer event onto an hour or minute and emit `dial-change`. */
  private applyPointer(event: PointerEvent) {
    const svgEl = event.currentTarget as SVGSVGElement;
    const rect = svgEl.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    // Convert client pixels into SVG user units, then to an offset from the
    // dial centre. The viewBox is square and preserveAspectRatio is default,
    // so a single scale factor is correct for both axes.
    const scale = VIEW / rect.width;
    const dx = (event.clientX - rect.left) * scale - CENTRE;
    const dy = (event.clientY - rect.top) * scale - CENTRE;

    if (this.mode === 'hour') {
      const hour = hourFromPoint(dx, dy, OUTER_RADIUS);
      if (hour === this.hour) return;
      this.hour = hour;
    } else {
      const minute = minuteFromPoint(dx, dy, this.minuteStep);
      if (minute === this.minute) return;
      this.minute = minute;
    }
    this.emit('dial-change');
  }

  private onKeyDown(event: KeyboardEvent) {
    if (this.disabled) return;

    const isHour = this.mode === 'hour';
    const size = isHour ? 24 : 60;
    const small = isHour ? 1 : Math.max(1, Math.floor(this.minuteStep) || 1);
    const large = isHour ? 6 : 15;

    let delta = 0;
    switch (event.key) {
      case 'ArrowUp':
      case 'ArrowRight':
        delta = small;
        break;
      case 'ArrowDown':
      case 'ArrowLeft':
        delta = -small;
        break;
      case 'PageUp':
        delta = large;
        break;
      case 'PageDown':
        delta = -large;
        break;
      case 'Home':
        event.preventDefault();
        this.setValue(0);
        this.commit('keyboard');
        return;
      case 'End':
        event.preventDefault();
        this.setValue(size - 1);
        this.commit('keyboard');
        return;
      case 'Enter':
      case ' ':
        // MD3 moves from hours to minutes once the hour is chosen.
        event.preventDefault();
        this.emit('dial-advance');
        return;
      default:
        return;
    }

    event.preventDefault();
    const current = isHour ? this.hour : this.minute;
    this.setValue(wrapStep(current, delta, size));
    // Held arrow keys repeat, so the consumer coalesces these.
    this.commit('keyboard');
  }

  private setValue(value: number) {
    if (this.mode === 'hour') {
      if (value === this.hour) return;
      this.hour = value;
    } else {
      const snapped = snapMinute(value, this.minuteStep);
      if (snapped === this.minute) return;
      this.minute = snapped;
    }
    this.emit('dial-change');
  }

  private commit(source: CommitSource) {
    this.emit('dial-commit', source);
  }

  private emit(
    type: 'dial-change' | 'dial-commit' | 'dial-advance',
    source?: CommitSource
  ) {
    this.dispatchEvent(
      new CustomEvent<DialEventDetail>(type, {
        detail: { hour: this.hour, minute: this.minute, source },
        bubbles: true,
        composed: true,
      })
    );
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'stp-time-dial': StpTimeDial;
  }
}
