/**
 * The slice of the Home Assistant frontend API this card actually touches.
 *
 * Deliberately hand-written rather than pulled from `custom-card-helpers`,
 * which tends to lag HA frontend releases. If the card starts using more of
 * `hass`, widen these declarations.
 */

export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: {
    friendly_name?: string;
    has_time?: boolean;
    has_date?: boolean;
    [key: string]: unknown;
  };
  last_changed: string;
  last_updated: string;
}

export interface HomeAssistant {
  states: Record<string, HassEntity>;
  themes?: unknown;
  language?: string;
  locale?: { language: string };
  callService(
    domain: string,
    service: string,
    serviceData?: Record<string, unknown>,
    target?: Record<string, unknown>
  ): Promise<unknown>;
}

export interface LovelaceCardConfig {
  type: string;
  [key: string]: unknown;
}

export type NameAlign = 'left' | 'center' | 'right';

export interface SimpleTimePickerCardConfig extends LovelaceCardConfig {
  entity: string;
  name?: string;
  name_align?: NameAlign;
  minute_step?: number;
}

export interface LovelaceCardEditor extends HTMLElement {
  setConfig(config: LovelaceCardConfig): void;
  hass?: HomeAssistant;
}

/** Entry in the `window.customCards` registry that feeds HA's card picker. */
export interface CustomCardEntry {
  type: string;
  name: string;
  description?: string;
  preview?: boolean;
  documentationURL?: string;
}

declare global {
  interface Window {
    customCards?: CustomCardEntry[];
  }
}
