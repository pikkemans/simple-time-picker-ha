import { LitElement, html, css, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import type { HomeAssistant, SimpleTimePickerCardConfig } from './types.ts';

const SCHEMA = [
  {
    name: 'entity',
    selector: { entity: { domain: 'input_datetime' } },
  },
  {
    name: 'name',
    selector: { text: {} },
  },
  {
    name: 'name_align',
    selector: {
      select: {
        mode: 'dropdown',
        options: [
          { value: 'left', label: 'Left' },
          { value: 'center', label: 'Center' },
          { value: 'right', label: 'Right' },
        ],
      },
    },
  },
  {
    name: 'minute_step',
    selector: { number: { min: 1, max: 30, mode: 'box' } },
  },
];

@customElement('simple-time-picker-card-editor')
export class SimpleTimePickerCardEditor extends LitElement {
  @property({ attribute: false }) accessor hass: HomeAssistant | undefined;

  @state() private accessor config: SimpleTimePickerCardConfig | undefined;

  setConfig(config: SimpleTimePickerCardConfig): void {
    this.config = config;
  }

  protected override render() {
    if (!this.hass || !this.config) {
      return nothing;
    }

    // Prepare form data from the current config, ensuring we map values correctly
    const data = {
      entity: this.config.entity,
      name: this.config.name,
      name_align: this.config.name_align ?? 'center',
      minute_step: this.config.minute_step ?? 1,
    };

    return html`
      <ha-form
        .hass=${this.hass}
        .data=${data}
        .schema=${SCHEMA}
        .computeLabel=${this.computeLabel}
        @value-changed=${this.onValueChanged}
      ></ha-form>
    `;
  }

  private computeLabel = (schema: { name: string }): string => {
    switch (schema.name) {
      case 'entity':
        return 'Time Helper Entity';
      case 'name':
        return 'Custom Title (Optional)';
      case 'name_align':
        return 'Title Alignment';
      case 'minute_step':
        return 'Minute Step Size (1-30)';
      default:
        return schema.name;
    }
  };

  private onValueChanged(ev: CustomEvent): void {
    if (!this.config) return;
    const value = ev.detail.value;

    this.dispatchEvent(
      new CustomEvent('config-changed', {
        detail: { config: { ...this.config, ...value } },
        bubbles: true,
        composed: true,
      })
    );
  }

  static override styles = css`
    ha-form {
      display: block;
      padding: 8px 0;
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    'simple-time-picker-card-editor': SimpleTimePickerCardEditor;
  }
}
