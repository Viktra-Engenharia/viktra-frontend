// Measurement helper: pushes events to the GTM dataLayer. GTM (loaded by Analytics.astro) turns them into
// GA4 events. Never put personal data here (no names, phones, e-mails, bill amounts or message text).

import { tagWhatsAppLink } from './utm';

export type TrackEvent =
  | 'hero_view'
  | 'calculator_start'
  | 'calculator_result'
  | 'whatsapp_click'
  | 'maps_click'
  | 'phone_click'
  | 'email_click';

export type TrackData = Record<string, string | number | boolean>;

export function track(event: TrackEvent, data: TrackData = {}): void {
  (window.dataLayer ??= []).push({ event, ...data });
  if (import.meta.env.DEV) {
    console.debug('[track]', event, data);
  }
}

/**
 * Tracks clicks on any element with `data-track="<event>"` (+ optional `data-track-location`),
 * using one delegated listener so components don't need their own scripts.
 */
export function initClickTracking(): void {
  document.addEventListener('click', (clickEvent) => {
    const target = clickEvent.target;
    if (!(target instanceof Element)) return;

    const element = target.closest<HTMLElement>('[data-track]');
    if (!element) return;

    const event = element.dataset.track as TrackEvent;
    const location = element.dataset.trackLocation;
    if (event === 'whatsapp_click' && element instanceof HTMLAnchorElement) tagWhatsAppLink(element);
    track(event, location ? { location } : {});
  });
}
